import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const manifest = JSON.parse(readFileSync('photos/index.json','utf8'));
mkdirSync('media',{recursive:true});
let last, bytes;
for (const [id,[pack,offset,length]] of Object.entries(manifest)) {
  if (!/^[0-9a-f]{16}$/.test(id)) throw Error('Unexpected image ID');
  if (last!==pack) {
    bytes = readFileSync('photos/'+String(pack).padStart(3,'0')+'.bin');
    last=pack;
  }
  const image=bytes.subarray(offset,offset+length);
  if (image.length!==length || image.toString('ascii',8,12)!=='WEBP') throw Error(id);
  writeFileSync('media/'+id+'.webp',image);
}
console.log('Expanded '+Object.keys(manifest).length+' photographs');
