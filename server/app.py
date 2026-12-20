"""Enquiry endpoint for the nomad403 site: validates a JSON post and emails it through Resend.

Standard library only. Enquiries are never stored or logged; a failed send returns 502 so the
page can offer the direct email link instead.

Environment: RESEND_API_KEY, MAIL_FROM, MAIL_TO, ALLOWED_ORIGINS (comma separated).
Optional: RESEND_API, PORT, PER_IP_HOURLY, DAILY_LIMIT.
"""
import json
import os
import re
import threading
import time
import urllib.error
import urllib.request
from collections import deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PATH = "/studio/enquiry"
MAX_BODY = 64 * 1024
LIMITS = {"name": 100, "email": 254, "phone": 40, "enquiry": 5000}
EMAIL = re.compile(r"[^@\s<>,;\"]+@[^@\s<>,;\"]+\.[^@\s<>,;\"]+")


def env(name, default=None):
    value = os.environ.get(name, default)
    if not value:
        raise SystemExit(f"{name} is not set")
    return value


class Limiter:
    """Sliding windows in memory: per IP each hour, and a daily total that protects the Resend quota."""

    def __init__(self, per_ip, daily):
        self.per_ip, self.daily = per_ip, daily
        self.lock, self.ips, self.total = threading.Lock(), {}, deque()

    def allow(self, ip, now=None):
        now = time.monotonic() if now is None else now
        with self.lock:
            while self.total and now - self.total[0] >= 86400:
                self.total.popleft()
            for key in [k for k, hits in self.ips.items() if now - hits[-1] >= 3600]:
                del self.ips[key]
            hits = self.ips.get(ip, deque())
            while hits and now - hits[0] >= 3600:
                hits.popleft()
            if len(hits) >= self.per_ip or len(self.total) >= self.daily:
                return False
            hits.append(now)
            self.ips[ip] = hits
            self.total.append(now)
            return True

    def refund(self, ip):
        """Give back the latest attempt: a failed send must not use up the limits."""
        with self.lock:
            hits = self.ips.get(ip)
            if hits:
                hits.pop()
                if not hits:
                    del self.ips[ip]
            if self.total:
                self.total.pop()


def clean(data):
    """Return the trimmed fields, or None when the enquiry is not acceptable."""
    if not isinstance(data, dict):
        return None
    fields = {}
    for name, limit in LIMITS.items():
        value = data.get(name, "")
        if not isinstance(value, str):
            return None
        # Single-line fields may carry pasted tabs or line breaks.
        value = value.replace("\r\n", "\n").strip() if name == "enquiry" else " ".join(value.split())
        if len(value) > limit or (name != "enquiry" and re.search(r"[\x00-\x1f\x7f]", value)):
            return None
        fields[name] = value
    if not (fields["name"] and fields["enquiry"] and EMAIL.fullmatch(fields["email"])):
        return None
    return fields


def send(fields):
    body = f"Name: {fields['name']}\nEmail: {fields['email']}\nPhone: {fields['phone'] or '-'}\n\n{fields['enquiry']}\n"
    request = urllib.request.Request(
        os.environ.get("RESEND_API", "https://api.resend.com/emails"),
        data=json.dumps({
            "from": env("MAIL_FROM"),
            "to": [env("MAIL_TO")],
            "reply_to": fields["email"],
            "subject": f"nomad403 · New project enquiry · {fields['name']}",
            "text": body,
        }).encode(),
        headers={
            "Authorization": "Bearer " + env("RESEND_API_KEY"),
            "Content-Type": "application/json",
            "User-Agent": "nomad403-studio/1.0",  # Resend's edge rejects the urllib default
        })
    with urllib.request.urlopen(request, timeout=12) as response:
        response.read()


class Handler(BaseHTTPRequestHandler):
    timeout = 15  # drop clients that stall
    server_version, sys_version = "studio", ""

    def log_message(self, *args):
        pass

    def reply(self, status, **payload):
        body = json.dumps(payload).encode()
        self.send_response(status)
        origin = self.headers.get("Origin")
        if origin in self.server.origins:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Methods", "POST")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.send_header("Access-Control-Max-Age", "600")
        self.send_header("Vary", "Origin")
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self.reply(200 if self.path == "/health" else 404, ok=self.path == "/health")

    def do_OPTIONS(self):
        self.reply(200 if self.path == PATH else 404, ok=self.path == PATH)

    def do_POST(self):
        if self.path != PATH:
            return self.reply(404, ok=False)
        if self.headers.get("Origin") not in self.server.origins:
            return self.reply(403, ok=False)
        length = self.headers.get("Content-Length", "")
        if not length.isdecimal():
            return self.reply(411, ok=False)
        if int(length) > MAX_BODY:
            return self.reply(413, ok=False)
        try:
            data = json.loads(self.rfile.read(int(length)))
        except (ValueError, RecursionError):
            return self.reply(400, ok=False)
        fields = clean(data)
        if not fields:
            return self.reply(400, ok=False)
        if data.get("_honey"):
            return self.reply(200, ok=True)  # let bots think it worked
        # Caddy replaces any X-Forwarded-For sent by the client, so the last entry is the visitor.
        ip = self.headers.get("X-Forwarded-For", self.client_address[0]).split(",")[-1].strip()
        if not self.server.limiter.allow(ip):
            return self.reply(429, ok=False)
        try:
            send(fields)
        except (OSError, urllib.error.URLError) as error:
            print("send failed:", getattr(error, "code", type(error).__name__), flush=True)
            self.server.limiter.refund(ip)
            return self.reply(502, ok=False)
        print("enquiry sent", flush=True)
        self.reply(200, ok=True)


def create(host, port):
    for name in ("RESEND_API_KEY", "MAIL_FROM", "MAIL_TO"):
        env(name)
    server = ThreadingHTTPServer((host, port), Handler)
    server.daemon_threads = True
    server.origins = {o.strip() for o in env("ALLOWED_ORIGINS").split(",") if o.strip()}
    server.limiter = Limiter(int(env("PER_IP_HOURLY", "5")), int(env("DAILY_LIMIT", "30")))
    return server


if __name__ == "__main__":
    create("0.0.0.0", int(env("PORT", "8080"))).serve_forever()
