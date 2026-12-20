import http.client
import json
import os
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer

import app

SITE = "https://site.example"
GOOD = {"name": "Ana 陈", "email": "ana@example.com", "phone": "", "enquiry": "Line one\nLine two"}


class FakeResend(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_POST(self):
        body = self.rfile.read(int(self.headers["Content-Length"]))
        self.server.seen.append((dict(self.headers), json.loads(body)))
        self.send_response(self.server.status)
        self.send_header("Content-Length", "2")
        self.end_headers()
        self.wfile.write(b"{}")


class EndpointTest(unittest.TestCase):
    def setUp(self):
        self.resend = HTTPServer(("127.0.0.1", 0), FakeResend)
        self.resend.seen, self.resend.status = [], 200
        os.environ.update(
            RESEND_API=f"http://127.0.0.1:{self.resend.server_port}/emails", RESEND_API_KEY="re_test",
            MAIL_FROM="Studio <no-reply@site.example>", MAIL_TO="owner@example.com",
            ALLOWED_ORIGINS=SITE, PER_IP_HOURLY="3", DAILY_LIMIT="5")
        self.api = app.create("127.0.0.1", 0)
        for server in (self.resend, self.api):
            threading.Thread(target=server.serve_forever, daemon=True).start()
            self.addCleanup(server.server_close)
            self.addCleanup(server.shutdown)

    def call(self, data=None, method="POST", path=app.PATH, origin=SITE, ip="1.1.1.1", raw=None):
        connection = http.client.HTTPConnection("127.0.0.1", self.api.server_port, timeout=10)
        body = raw if raw is not None else (json.dumps(data).encode() if data is not None else None)
        headers = {"Content-Type": "application/json", "X-Forwarded-For": ip}
        if origin:
            headers["Origin"] = origin
        connection.request(method, path, body, headers)
        response = connection.getresponse()
        result = response.status, json.loads(response.read()), response.headers
        connection.close()
        return result

    def test_sends_one_email_with_reply_to(self):
        status, body, headers = self.call(GOOD)
        self.assertEqual((status, body), (200, {"ok": True}))
        self.assertEqual(headers["Access-Control-Allow-Origin"], SITE)
        (sent_headers, mail), = self.resend.seen
        self.assertEqual(sent_headers["Authorization"], "Bearer re_test")
        self.assertNotIn("urllib", sent_headers["User-Agent"])
        self.assertEqual((mail["to"], mail["reply_to"]), (["owner@example.com"], "ana@example.com"))
        self.assertIn("Ana 陈", mail["subject"])
        self.assertIn("Line one\nLine two", mail["text"])

    def test_preflight_and_health(self):
        self.assertEqual(self.call(method="OPTIONS")[2]["Access-Control-Allow-Headers"], "Content-Type")
        self.assertEqual(self.call(method="GET", path="/health")[0], 200)
        self.assertEqual(self.call(GOOD, path="/other")[0], 404)

    def test_other_origins_are_refused(self):
        for origin in (None, "https://evil.example"):
            status, _, headers = self.call(GOOD, origin=origin)
            self.assertEqual(status, 403)
            self.assertIsNone(headers["Access-Control-Allow-Origin"])
        self.assertEqual(self.resend.seen, [])

    def test_bad_input_is_refused(self):
        bad = [{}, [], None, {**GOOD, "name": " "}, {**GOOD, "enquiry": ""}, {**GOOD, "email": "nope"},
               {**GOOD, "email": "a@b.co, c@d.co"}, {**GOOD, "name": "a\x00b"}, {**GOOD, "name": 7},
               {**GOOD, "enquiry": "x" * 5001}]
        for data in bad:
            self.assertEqual(self.call(raw=json.dumps(data).encode())[0], 400, data)
        self.assertEqual(self.call(raw=b"{oops")[0], 400)
        self.assertEqual(self.call(raw=b"x" * (app.MAX_BODY + 1))[0], 413)
        self.assertEqual(self.resend.seen, [])

    def test_longest_chinese_enquiry_fits(self):
        self.assertEqual(self.call({**GOOD, "enquiry": "询" * 5000})[0], 200)

    def test_honeypot_sends_nothing(self):
        self.assertEqual(self.call({**GOOD, "_honey": "x"})[0], 200)
        self.assertEqual(self.resend.seen, [])

    def test_limits_per_ip_and_per_day(self):
        self.assertEqual([self.call(GOOD)[0] for _ in range(4)], [200, 200, 200, 429])
        self.assertEqual([self.call(GOOD, ip="2.2.2.2")[0] for _ in range(3)], [200, 200, 429])
        self.assertEqual(len(self.resend.seen), 5)

    def test_windows_expire(self):
        limiter = app.Limiter(1, 2)
        self.assertEqual([limiter.allow("a", t) for t in (0, 10, 3600, 7200, 86400)], [True, False, True, False, True])

    def test_failed_send_is_reported(self):
        self.resend.status = 500
        self.assertEqual([self.call(GOOD)[0] for _ in range(6)], [502] * 6)
        self.resend.status = 200
        self.assertEqual([self.call(GOOD)[0] for _ in range(4)], [200, 200, 200, 429])

    def test_pasted_whitespace_is_collapsed(self):
        self.assertEqual(self.call({**GOOD, "name": "Ana\tChen\nBcc: x@y.co", "phone": "0400\t000 000"})[0], 200)
        mail = self.resend.seen[0][1]
        self.assertTrue(mail["subject"].endswith("Ana Chen Bcc: x@y.co"))
        self.assertIn("Phone: 0400 000 000\n", mail["text"])


if __name__ == "__main__":
    unittest.main()
