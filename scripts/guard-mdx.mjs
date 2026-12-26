import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
export function guardMdx(dir='src/content') {
  for(const entry of readdirSync(dir,{withFileTypes:true})) {
    const path=join(dir,entry.name);
    if(entry.isDirectory())guardMdx(path);
    else if(path.endsWith('.mdx')&&matter(readFileSync(path,'utf8')).data.trustedMdx!==true)throw new Error(`${path}: MDX no confiable. Usar Markdown o revisión explícita antes de compilar.`);
  }
}
