// This route has no client components or router links. Ship the rendered
// document with its own behaviours and omit the unused hydration payload.
import {readFileSync, writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const file = 'out/index.html'
const original = readFileSync(file, 'utf8')
const document = original
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, tag => {
    if (tag.includes('type="application/ld+json"') || tag.startsWith('<script>(() => {')) return tag
    if (/^<script [^>]*src="\/visitor\.js"/.test(tag)) return tag
    if (/^<script [^>]*src="\/_next\/|^<script>\(?self\.__next_f/.test(tag)) return ''
    throw new Error('Check new script before exporting: ' + tag.slice(0,65))
  })
  .replace(/<link [^>]*as="script"[^>]*>/g, '')
  .replace(/<link rel="preload" as="font" href=[^>]*>/g,'')
  .replace(/<link rel="stylesheet" href="(\/_next\/static\/css\/[^"]+)"[^>]*>/g,
    (_, path) => '<style>' + readFileSync('out' + path, 'utf8') + '</style>')

assert.equal((document.match(/<script\b/g)||[]).length,3)
for (const token of ['id="status"', 'sessionStorage', '/visitor.js', 'CafeOrCoffeeShop', '<style>', 'noindex']) {
  assert.ok(document.includes(token), 'Missing ' + token)
}
assert.ok(!document.includes('__next_f'))
writeFileSync(file,document)
