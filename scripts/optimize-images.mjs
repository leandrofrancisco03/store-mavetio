import { readFile,writeFile } from 'node:fs/promises';
import { resolve,dirname,basename,extname,relative,sep } from 'node:path';
import sharp from 'sharp';
import { load } from 'cheerio';
export async function optimizeImages(htmlFiles) {
  const root=resolve('dist');const cache=new Map();let count=0;
  for(const file of htmlFiles){const $=load(await readFile(file,'utf8'));let changed=false;
    for(const img of $('img[src]').toArray()){
      const src=$(img).attr('src');if(!/^\/images\/.*\.(png|jpe?g|webp|avif)$/i.test(src))continue;
      const source=resolve(root,`.${src}`);if(!source.startsWith(root+sep))throw new Error('Imagen fuera de dist');
      let variants=cache.get(src);
      if(!variants){const metadata=await sharp(source).metadata();const width=metadata.width;
        variants=[];for(const w of [...new Set([Math.min(480,width),Math.min(960,width),width])]){const target=resolve(dirname(source),`${basename(source,extname(source))}-${w}w.webp`);await sharp(source).resize({width:w,withoutEnlargement:true}).webp({quality:82}).toFile(target);variants.push({width:w,url:'/'+relative(root,target).split(sep).join('/')});}cache.set(src,variants);
      }
      $(img).attr('src',variants.at(-1).url).attr('srcset',variants.map(v=>`${v.url} ${v.width}w`).join(', ')).attr('sizes',$(img).attr('sizes')||'(max-width: 760px) 100vw, 760px').attr('decoding','async');changed=true;count++;
    }
    if(changed)await writeFile(file,$.html());
  }
  return count;
}
