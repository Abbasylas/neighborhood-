import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = name => readFileSync('out/'+name,'utf8')
const embed = path => {
 const type = path.endsWith('.woff2') ? 'font/woff2' : path.endsWith('.png') ? 'image/png' : 'image/webp'
 return 'data:'+type+';base64,'+readFileSync('out'+path).toString('base64')
}
const html=read('index.html')
 .replace(/<link rel="preload"[^>]*>/g,'')
 .replace(/(src="|href="|url\()((?:\/img|\/fonts)\/[\w.-]+)/g,(_,start,path)=>start+embed(path))
 .replace(/<script [^>]*src="\/visitor.js"><\/script>/,()=>'<script>'+read('visitor.js')+'</script>')
 .replace('</body>',()=> '<!--\n'+read('fonts/Familjen-Grotesk-LICENSE.txt').replaceAll('--','—')+'\n--></body>')
assert(!/(src="|href="|url\()\//.test(html))
assert.equal(html.match(/data-item="/g).length,112)
assert.equal(html.match(/data:font\/woff2/g).length,2)
assert(html.includes('showHours')&&html.includes('id="visit"'))
writeFileSync('Neighbourhood.html',html)
