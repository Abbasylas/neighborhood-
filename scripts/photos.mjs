import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
import photos from '../images/photos/photos.json' with {type: 'json'}

await mkdir('public/img', {recursive:true})
const logo = sharp('images/brand/instagram-profile-logo.jpg')
await logo.clone().webp({lossless:true}).toFile('public/img/logo.webp')
await logo.clone().resize(64).png().toFile('public/img/icon.png')
for (const photo of photos.filter(p=> /^(menu:|visit$|hero$)/.test(p.use))) {
  const source = sharp('images/photos/' + photo.file)
  const {width, height} = await source.metadata()
  if (width < photo.width || height < photo.height) throw Error(photo.file + ' is too small')
  // The manifest fixes the frame, even when replacing a screenshot with an original.
  await source.resize({width:2*photo.width, height:2*photo.height, fit:'cover', withoutEnlargement:true})
    .webp({quality:89}).toFile('public/img/' + photo.file.replace('.png','.webp'))
}

import {readFile, writeFile} from 'node:fs/promises'
import ts from 'typescript'
const visitor = await readFile('app/visitor.ts', 'utf8')
const compiled = ts.transpileModule(visitor, {
  compilerOptions: {target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.None, removeComments:true}
})
await writeFile('public/visitor.js', '(() => {\n'+compiled.outputText+'})();')
