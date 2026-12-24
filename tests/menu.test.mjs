import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import menu from '../data/menu.json' with {type:'json'}
import layout from '../data/menu-layout.json' with {type:'json'}
import business from '../data/business.json' with {type:'json'}

const html = readFileSync('out/index.html','utf8')
const entries = menu.categories.flatMap(c=>c.items)
const order = layout.groups.flatMap(group=>group.blocks.flatMap(b=>b.items || b.rows.flatMap(r=>r.cells.filter(Boolean))))

test('every item appears once, in order, with the exact USD string',()=>{
  const rendered = Array.from(html.matchAll(/data-item="([^"]+)"[^>]*>(?:(?!data-item=)[\s\S])*?<span class="price">([^<]+)<\/span>/g))
  assert.equal(entries.length,menu.itemCount)
  assert.equal(rendered.length,menu.itemCount)
  assert.deepEqual(rendered.map(m=>m[1]),order)
  assert.equal(new Set(order).size,entries.length)
  for(const [,id,price] of rendered) {
    assert.equal(price,'$'+entries.find(entry=>entry.id===id).priceUSD,id)
  }
})
test('static content and proposal settings',()=>{
  assert.match(html,/name="robots" content="noindex/)
  assert.equal(html.includes('<form'),business.wholeCakeEnquiry.enabled)
  assert.ok(html.includes(business.phoneHref))
  assert.ok(html.includes('Every day, 8:00 am to 8:00 pm'))
  assert.equal(html.match(/<table>/g)?.length,2)
  assert.equal(html.match(/>not available</g)?.length,2)
  assert.equal(JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@type'],'CafeOrCoffeeShop')
})
test('Café artwork and two local type weights',()=>{
  const faces = html.match(/@font-face\s*\{[^}]+\}/g) || []
  assert.equal(faces.length,2)
  for (const weight of [400,700]) {
    assert.ok(faces.some(face=>face.includes('familjen-grotesk-latin-'+weight+'-normal.woff2')))
  }
  for(const file of ['logo','coffee-americano','coffee-espresso','coffee-flat-white','coffee-cappuccino','coffee-cortado','shopfront-cup']){
    assert.ok(html.includes('src="/img/'+file+'.webp"'))
    assert.ok(readFileSync('out/img/'+file+'.webp').length)
  }
  assert.equal(html.split('href="'+business.directionsUrl.replaceAll('&','&amp;')+'"').length-1,3)
})

test('coffee selections remain native, with user-triggered reduced-motion-aware animation',()=>{
  assert.equal((html.match(/type="radio"[^>]*name="drink"|name="drink"[^>]*type="radio"/g)||[]).length,5)
  assert.match(html,/prefers-reduced-motion:\s*no-preference/)
  assert.match(html,/translate:\s*32%/)
  assert.match(html,/440ms|\.44s/)
  assert.match(html,/visibility:\s*hidden/)
  const visitor = readFileSync('out/visitor.js','utf8')
  assert.match(visitor,/enhanceCoffeeBoard/)
  assert.match(visitor,/addEventListener\(['"]change['"]/)
  assert.match(visitor,/artwork\.inert\s*=/)
})
