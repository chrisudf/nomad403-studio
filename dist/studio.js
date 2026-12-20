const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const header = $('header'), menu = $('.menu'), dialog = $('dialog')
let zh = false, current = -1
try { zh = localStorage.getItem('nomad403-language') === 'zh' } catch {}
const t = (en,cn) => zh ? cn : en
const resource = path => path
const artFile = name => resource('assets/'+name+'.webp')
const shot = name => artFile('shots/'+name+t('-en','-zh'))
function cover(c){
  switch(c.id){
    case 'wing':
      return c.shots.map(([name])=>`<img alt="" loading="lazy" src="${shot(name)}">`).join('')
    case 'blackwall':
      return `<img loading="lazy" src="${artFile('blackwall')}" alt=""><img class="mesh" loading="lazy" src="${artFile('mesh')}" alt="">`
    case 'aisle':
      return `<img loading="lazy" src="${artFile(t('cart','cart-zh'))}" alt="">`
    default:
      return projectArt(c.id)
  }
}
function renderProjects(){
  $('.projects').innerHTML=cases.map(c=>`
    <button class="project" aria-haspopup="dialog" data-id="${c.id}">
      <span class="cover ${c.id==='wing'?'phones':''}" aria-hidden="true">${cover(c)}</span>
      <span class="meta">${c.name}<small>${t(...c.field)}</small></span>
    </button>`).join('')
  $$('.project').forEach((btn,i)=>btn.onclick=()=>showCase(i))
}
const viewer = $('#viewer')
const previewImage = $('#viewer img')
function setFullSize(value){
  viewer.classList.toggle('full-size',value)
  $('#zoom').textContent=value?t('Fit to screen','适应屏幕'):t('Actual size','原始尺寸')
  $('.image-scroll').scrollTo(0,0)
}
function openShot(img){
  previewImage.src=img.src
  previewImage.alt=img.alt
  $('#photo-title').textContent=img.alt
  viewer.showModal()
  setFullSize(false)
}
$('#zoom').onclick=previewImage.onclick=()=>setFullSize(!viewer.classList.contains('full-size'))
$('#exit-viewer').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer || e.target===$('.image-scroll'))viewer.close()}
function showCase(i) {
  current = i
  const c=cases[i], next=(i+1)%cases.length
  function figure([name,en,cn]){
    const src=c.id==='blackwall' ? artFile(name) : shot(name)
    const caption=t(en,cn)
    return `<figure class="${name}">
      <button class="photo" aria-label="${t('Enlarge','放大')} · ${caption}" aria-haspopup="dialog">
        <img src="${src}" alt="${caption}">
        <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>
      </button>
      <figcaption>${caption}</figcaption></figure>`
  }
  const report=c.report ? `<p class="case-desc">${t(...c.more)}</p>${figure(c.report)}` : ''
  const note=c.note && t(...c.note)
  const live=c.liveUrl ? `
    <div class="case-live">
      <a href="${c.liveUrl}" target="_blank" rel="noopener noreferrer">
        <svg class="icon" aria-hidden="true"><use href="#globe"/></svg>
        ${t('View live site','访问网站')}
      </a>
      ${c.requiresLogin ? `<span>${t('Sign-in required','需要登录')}</span>` : ''}
    </div>` : ''
  $('article').innerHTML=`
    <p class="label">${t(...c.field)}</p>
    <h2 id="case-title">${c.name}</h2>
    <p class="case-desc">${t(...c.summary)}</p>
    ${live}
    <div class="screens ${c.id}">${c.shots.map(figure).join('')}</div>
    ${report}
    ${note ? `<p class="note">${note}</p>` : ''}
    <button class="next primary">${t('Next project','下一个作品')} · ${cases[next].name}</button>`
  $$('.photo').forEach(btn=>btn.onclick=()=>openShot(btn.querySelector('img')))
  $('.next').onclick=()=>showCase(next)
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop=0
  $('.close').focus({preventScroll:true})
}
$('.close').onclick = () => dialog.close()
dialog.onclick = e => {
  const r=dialog.getBoundingClientRect()
  if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close()
}
dialog.onclose = () => { current = -1 }
function setMenu(open) {
  header.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?t('Close menu','关闭菜单'):t('Menu','菜单'))
}
menu.onclick = () => setMenu(!header.classList.contains('open'))
document.addEventListener('click',e => { if (!menu.contains(e.target)) setMenu(false) })
document.addEventListener('keydown', e => {
  if (e.key==='Escape' && header.classList.contains('open')) { setMenu(false);menu.focus() }
})
function syncHeader(){
  header.classList.toggle('solid',scrollY>25)
  const active=$$('main section').filter(s=>s.getBoundingClientRect().top<=innerHeight*.35).pop()
  $$('nav a').forEach(a=>{
    if (a.hash==='#'+active?.id) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
addEventListener('scroll',syncHeader,{passive:true})
addEventListener('resize',syncHeader)
syncHeader()
function language() {
  document.documentElement.lang=t('en','zh')
  document.title=t('nomad403 — Independent Digital Studio','nomad403 — 独立数字设计与开发工作室')
  $$('[data-zh]').forEach(el => {
    el.dataset.en ??= el.innerHTML
    el.innerHTML=t(el.dataset.en,el.dataset.zh)
  })
  $('.lang').setAttribute('aria-label',t('切换至中文','Switch to English'))
  renderEnquiry()
  setMenu(false)
  renderProjects()
  if(current>=0)showCase(current)
  syncHeader()
}
$('.lang').onclick = () => {
  zh=!zh
  try { localStorage.setItem('nomad403-language',t('en','zh')) } catch {}
  language()
}
const clock = new Intl.DateTimeFormat('en-GB',{timeZone:'Australia/Brisbane',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function tick() { $('time').textContent = clock.format(new Date()) }
tick();setInterval(tick,1000)
const form = $('#enquiry-form')
const fields = $$('.field input, .field textarea')
const send = $('button[type=submit]')
const feedback = $('.feedback')
const offline = location.protocol === 'file:'
const recipient = form.action.split('/').pop()
let delivery = 'idle'

function validateField(field) {
  const value=field.value.trim()
  let error=''
  if (!value && field.required) {
    error={
      name:t('Enter your name.','请填写姓名。'),
      email:t('Enter your email address.','请填写邮箱。'),
      enquiry:t('Tell us about your project.','请填写咨询内容。')
    }[field.name]
  } else if (field.type==='email' && (field.validity.typeMismatch || !/@[^@\s]+\.[^@\s]+$/.test(value))) {
    error=t('Enter a valid email address.','请输入有效的邮箱地址。')
  } else if (field.type==='tel' && value && !/^(?=(?:\D*\d){6})\+?[\d ().-]+(?:\s*(?:ext\.?|x)\s*\d+)?$/i.test(value)) {
    error=t('Check the phone number or leave it blank.','请核对电话号码，或留空。')
  }
  if (error) field.setAttribute('aria-invalid','true')
  else field.removeAttribute('aria-invalid')
  $('#'+field.name+'-error').textContent=error
  return !error
}

function draftLink() {
  const body=fields.filter(f=>f.value.trim()).map(f=>
    f.labels[0].textContent.replace(/\s*[(（].*$/,'')+' — '+f.value.trim()
  ).join('\n\n')
  return 'mailto:'+recipient+'?subject='+encodeURIComponent(form.elements._subject.value)+'&body='+encodeURIComponent(body)
}

function renderEnquiry() {
  const pending=delivery==='sending'
  send.disabled=pending
  for (const field of fields) {
    field.readOnly=pending
    if(field.hasAttribute('aria-invalid')) validateField(field)
  }
  $('.form-notice').hidden=offline
  $('button[type=submit] span').textContent=pending ? t('Sending…','发送中…')
    : offline ? t('Open email app','打开邮件应用') : t('Send enquiry','发送咨询')
  feedback.dataset.state=delivery
  feedback.textContent={
    idle:offline ? t('Send the draft in your email app to complete your enquiry.','请在邮件应用中确认并发送草稿。') : '',
    sending:t('Submitting your enquiry…','正在提交咨询…'),
    sent:t('Thanks for getting in touch. We’ll reply by email.','感谢你的咨询，我们会通过邮件回复。'),
    pending:t('Our form is waiting for activation, so please email us directly at','表单尚待激活，请直接发邮件至'),
    error:t('We couldn’t confirm delivery. You can email us directly at','暂时无法确认是否发送成功，可直接发邮件至')
  }[delivery]
  if(delivery==='error' || delivery==='pending' || offline) {
    const link=document.createElement('a')
    link.href=draftLink()
    link.textContent=recipient
    feedback.append(' ',link)
  }
}

form.noValidate=true
form.addEventListener('input',({target})=>{
  if(target.hasAttribute('aria-invalid')) validateField(target)
  if(delivery!=='idle' || offline) {
    delivery='idle'
    renderEnquiry()
  }
})
form.addEventListener('submit',async event=>{
  event.preventDefault()
  if(delivery==='sending' || form.elements._honey.value) return
  const invalid=fields.filter(field=>!validateField(field))
  if(invalid.length) {
    invalid[0].focus()
    return
  }
  if(offline) {
    location.href=draftLink()
    return
  }
  const data=new FormData(form)
  for(const field of fields) data.set(field.name,field.value.trim())
  delivery='sending'
  renderEnquiry()
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),90000)
  try {
    const response=await fetch('https://formsubmit.co/ajax/'+recipient,{
      method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal
    })
    const result=await response.json()
    // An unactivated form answers success:"false" ("needs Activation" / "will be actived"), so check this first.
    if(response.ok && /needs activation|activate form|will be activ|confirm your email/i.test(result.message || '')) {
      delivery='pending'
    } else if(!response.ok || (result.success!==true && result.success!=='true')) {
      throw new Error('Submission not accepted')
    } else {
      delivery='sent'
      form.reset()
    }
  } catch {
    delivery='error'
  } finally {
    clearTimeout(timer)
    renderEnquiry()
  }
})

language()

// Perspective-projected drifting particles around the sculpture.
const canvas=$('canvas'), ctx=canvas.getContext('2d'), art=$('.art img')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const particles=Array.from({length:130},()=>({
  x:Math.random()*1.14-.07,y:Math.random(),z:Math.random()*.9+.18,
  phase:Math.random()*6.28,red:Math.random()>.43
}))
let w,h,x=0,y=0,tx=0,ty=0,frame=0,last=0,visible=true
function resize(){
  w=canvas.clientWidth;h=canvas.clientHeight
  const dpr=Math.min(2,devicePixelRatio)
  canvas.width=w*dpr;canvas.height=h*dpr
  ctx.setTransform(dpr,0,0,dpr,0,0)
}
new ResizeObserver(resize).observe($('#home'))
$('#home').onpointermove=e=>{
  if(e.pointerType!=='mouse')return
  tx=e.clientX/w-.5;ty=e.clientY/h-.5
}
$('#home').onpointerleave=()=>{tx=ty=0}
function render(now){
  frame=requestAnimationFrame(render)
  if(now-last<32)return
  last=now
  const s=now*.001
  x+=(tx-x)*.08;y+=(ty-y)*.08
  art.style.transform='translate3d('+(-x*20)+'px,'+(-y*14+Math.sin(s*1.3)*3)+'px,0)'
  ctx.clearRect(0,0,w,h)
  for(const p of particles){
    const f=(p.y+s*.014*p.z)%1
    const px=p.x*w+Math.sin(f*4+p.phase)*24-x*76*p.z
    const py=(1-f)*h-y*62*p.z
    const size=.45+1.25*p.z**3
    ctx.globalAlpha=Math.sin(Math.PI*f)*(.43+.28*Math.sin(s+p.phase))*(px<w*.49 ? .37 : 1)
    ctx.fillStyle=p.red?'#ff392e':'#ddddde'
    ctx.beginPath()
    ctx.ellipse(px,py,size*(p.red?1.5:1),size*.64,-.6,0,Math.PI*2)
    ctx.fill()
  }
}
function motion(){
  cancelAnimationFrame(frame)
  if(reduced.matches){art.style.transform='';return}
  if(visible && !document.hidden && !dialog.open)frame=requestAnimationFrame(render)
}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;motion()}).observe($('#home'))
new MutationObserver(motion).observe(dialog,{attributes:true,attributeFilter:['open']})
reduced.addEventListener('change',motion)
document.addEventListener('visibilitychange',motion)
resize();motion()
