import { readFile,readdir,mkdir,access } from 'node:fs/promises';
import matter from 'gray-matter';
import { loadEnv } from 'vite';
import { resolveConfig } from '../src/config/resolve';
import { productSchema } from '../src/lib/content/schemas';
import { canBuy } from '../src/lib/content/policy';
const config=resolveConfig({...loadEnv('production',process.cwd(),''),...process.env});
const checks:{area:string;ready:boolean;detail:string}[]=[];
const add=(area:string,ready:boolean,detail:string)=>checks.push({area,ready,detail});
try{await access('dist/index.html');add('Build',true,'dist/index.html existe; ejecutar verify para comprobar vigencia.');}catch{add('Build',false,'Ejecutar npm run build.');}
add('Indexación',config.indexable,'PUBLIC_INDEXABLE=true solo para lanzamiento revisado.');
add('Compras globales',config.payment.enabled,'PUBLIC_PURCHASES_ENABLED requiere condiciones comerciales aprobadas.');
add('Search Console',!!config.verification.google,'Token HTML configurado; propiedad y DNS no se verifican con este script. La verificación DNS puede existir sin este token.');
add('Analítica opcional',!!(config.analytics.ga||config.analytics.gtm),'No es requisito para servir la tienda; verificar consentimiento y cuenta si se activa.');
for(const file of await readdir('src/content/products')){if(!/\.mdx?$/.test(file))continue;const p=productSchema.parse(matter(await readFile(`src/content/products/${file}`,'utf8')).data);
 add(p.id,canBuy(p,config.payment.enabled),`estado=${p.status}; aprobación=${p.approved}; edición=${p.editionVerified}; precio=${p.priceVerified}; checkout=${p.checkoutVerified}; compra individual=${p.purchasesEnabled}`);
 add(`${p.id}: activos`,!!p.cover&&p.includedFiles.length>0&&!!p.version,'Requiere captura real, versión e inventario de archivos de la edición.');
}
add('Revisión externa',false,'Confirmar responsable legal, licencia, reembolsos, ZIP/manual, dominio/TLS y autorización de publicación. No se deducen de flags locales.');
await mkdir('artifacts',{recursive:true});
const {writeFile}=await import('node:fs/promises');await writeFile('artifacts/launch-readiness.json',JSON.stringify({checks,externalApprovalRequired:true},null,2));
console.table(checks.map(c=>({área:c.area,estado:c.ready?'Preparado localmente':'Pendiente',detalle:c.detail})));
console.log('Informe: artifacts/launch-readiness.json. No activa ventas ni modifica servicios.');
if(process.argv.includes('--strict')&&checks.some(c=>!c.ready))process.exitCode=1;
