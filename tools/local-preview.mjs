// Generate a double-clickable copy after astro build. No live services needed for navigation.
import {readFile,writeFile,readdir,cp,stat} from 'node:fs/promises';
import {relative,dirname,join,resolve} from 'node:path';
const root=resolve('preview');
await cp('dist', root, {recursive:true});
for(const name of await readdir(root,{recursive:true})){
 if(!/\.(html|css)$/.test(name)) continue;
 const path=join(root,name);
 const src=await readFile(path,'utf8');
 const replacements=new Map();
 for(const [,raw] of src.matchAll(/(?:\s(?:href|src|data-src|action)="|url\(["']?)(\/(?!\/)[^"')\s]*)/g)){
  const url=new URL(raw,'https://local.invalid');
  const file=join(root,decodeURIComponent(url.pathname));
  const target=(await stat(file)).isDirectory()?join(file,'index.html'):file;
  replacements.set(raw,relative(dirname(path),target).split("/").map(encodeURIComponent).join("/")+url.search+url.hash);
 }
 const output=src.replace(/(\s(?:href|src|data-src|action)="|url\(["']?)(\/(?!\/)[^"')\s]*)/g,(_,prefix,raw)=>prefix+replacements.get(raw));
 await writeFile(path,output);
}
