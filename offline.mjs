import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read = file => readFileSync('dist/'+file,'utf8')
const embedded = {}
for(const file of readdirSync('dist/assets',{recursive:true})){
  if(!/\.(svg|webp)$/.test(file)) continue
  const key='assets/'+file.replaceAll('\\','/')
  const mime=key.endsWith('webp')?'image/webp':'image/svg+xml'
  embedded[key]='data:'+mime+';base64,'+readFileSync('dist/'+key).toString('base64')
}
const scripts=[]
let html=read('index.html').replace(/\s*<link rel="preload"[^>]*>/,'')
  .replace(/(?:src|href)="(assets\/[^"]+)"/g,(tag,key)=>{
    if(!embedded[key]) throw new Error('Missing '+key)
    return tag.replace(key,embedded[key])
  })
  .replace(/<link rel="stylesheet" href="studio\.css(?:\?v=[\w.-]+)?">/,()=>'<style>'+read('studio.css')+'</style>')
  .replace(/<script defer src="([\w.-]+\.js)(?:\?v=[\w.-]+)?"><\/script>/g,(_,name)=>{
    scripts.push(read(name))
    return ''
  })
const code=scripts.join('\n;\n').replace('const resource = path => path','const resource = path => files[path]')
delete embedded['assets/flight.webp']
delete embedded['assets/mark.svg']
if(!code.includes('path => files[path]') || /<script[^>]+src=|rel="stylesheet"/.test(html)) throw Error('Offline build requires all scripts and styles')
new Function(code)
html=html.replace('</body>',()=>'<script>const files='+JSON.stringify(embedded)+';\n'+code+'</script></body>')
writeFileSync('../nomad403.html',html)
