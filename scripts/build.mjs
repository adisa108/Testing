import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
await rm('site', {recursive:true,force:true}); await mkdir('site', {recursive:true});
for (const file of ['index.html','styles.css','script.js','pricing.js','api'])
  await cp(`app/${file}`, `site/${file}`, {recursive:true});
await writeFile('site/.nojekyll','');
console.log('Static practice shop built in site/. Server-side APIs are intentionally excluded.');
