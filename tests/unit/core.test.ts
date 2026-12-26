import { describe,it,expect } from 'vitest';
import { resolveConfig } from '../../src/config/resolve';
import { productSchema,articleSchema } from '../../src/lib/content/schemas';
import { productPublic,articlePublic,canBuy,productPath } from '../../src/lib/content/policy';
import { gumroadProvider,paymentFor } from '../../src/lib/payments/provider';
import { whatsappLink,utmLink,countText } from '../../src/lib/tools';
import { serializeJsonLd,productJson } from '../../src/lib/seo/schema';
import { safeEvent } from '../../src/lib/analytics/events';
const product=productSchema.parse({id:'real-product',slug:'real-product',name:'Producto verificado',shortDescription:'Descripción corta suficientemente clara.',description:'Descripción extensa sobre el producto y su finalidad.',category:'software',price:7.5,paymentSlug:'real-product',license:'Licencia aprobada',installationType:'Manual',status:'published',approved:true,editionVerified:true,priceVerified:true,checkoutVerified:true,purchasesEnabled:true,publishedAt:'2026-01-01'});
describe('configuración y publicación',()=>{
  it('compila con IDs opcionales vacíos',()=>expect(resolveConfig().analytics.ga).toBe(''));
  it('rechaza URLs inseguras, IDs y booleanos mal formados',()=>{for(const env of [{PUBLIC_SITE_URL:'http://bad.test'},{PUBLIC_GA_MEASUREMENT_ID:'fake'},{PUBLIC_INDEXABLE:'yes'}])expect(()=>resolveConfig(env)).toThrow();});
  it('bloquea preview en CI y desindexa ramas de Cloudflare',()=>{expect(()=>resolveConfig({CONTENT_PREVIEW:'true',CI:'true'})).toThrow();expect(resolveConfig({PUBLIC_INDEXABLE:'true',CF_PAGES_BRANCH:'review'}).indexable).toBe(false);});
  it('borradores y no aprobados nunca habilitan compra',()=>{expect(productPublic({...product,status:'draft'})).toBe(false);expect(canBuy({...product,approved:false},true)).toBe(false);expect(canBuy(product,false)).toBe(false);expect(canBuy(product,true)).toBe(true);expect(canBuy({...product,priceVerified:false},true)).toBe(false);});
  it('rechaza publicación sin edición verificada',()=>expect(productSchema.safeParse({...product,editionVerified:false}).success).toBe(false));
  it('no publica ni vende productos con fecha futura',()=>{const p={...product,publishedAt:new Date('2999-01-01')};expect(productPublic(p)).toBe(false);expect(canBuy(p,true)).toBe(false);});
  it('rechaza actualizaciones anteriores a la publicación',()=>expect(productSchema.safeParse({...product,updatedAt:new Date('2025-01-01')}).success).toBe(false));
  it('un artículo necesita revisión, fecha y estado publicado',()=>{const a=articleSchema.parse({title:'Un artículo educativo',slug:'articulo',description:'Descripción suficientemente larga del artículo.',excerpt:'Resumen práctico del artículo.',category:'crm-clientes'});expect(articlePublic(a)).toBe(false);expect(articlePublic({...a,draft:false,reviewed:true,editorialStatus:'published',publishedAt:new Date('2026-01-01')})).toBe(true);});
});
describe('pagos y metadatos',()=>{
  it('cambiar PUBLIC_GUMROAD_BASE_URL actualiza todos los enlaces sin cambiar URLs internas',()=>{for(const base of ['https://mavetio.gumroad.com','https://new-store.gumroad.com']){const config=resolveConfig({PUBLIC_GUMROAD_BASE_URL:base,PUBLIC_PURCHASES_ENABLED:'true'});expect(paymentFor(product,config).href).toBe(`${base}/l/real-product?wanted=true`);expect(productPath(product)).toBe('/productos/real-product/');}});
  it('distingue página pública y checkout, sin wanted duplicado',()=>{const provider=gumroadProvider('https://mavetio.gumroad.com');expect(provider.publicUrl(product)).not.toContain('wanted');expect(provider.checkoutUrl(product)).toContain('?wanted=true');});
  it('permite excepciones HTTPS y elimina parámetros sensibles',()=>{const p={...product,checkoutUrlOverride:'https://other.gumroad.com/l/version?wanted=true&email=a@b.com&phone=123456789&utm_source=private&tier=Pro#secret'};const url=new URL(gumroadProvider('https://mavetio.gumroad.com').checkoutUrl(p));expect(url.host).toBe('other.gumroad.com');expect([...url.searchParams.keys()].sort()).toEqual(['tier','wanted']);expect(url.hash).toBe('');});
  it('rechaza checkout javascript',()=>expect(()=>gumroadProvider('https://mavetio.gumroad.com').checkoutUrl({...product,checkoutUrlOverride:'javascript:alert(1)'})).toThrow());
  it('maneja productos gratuitos y no disponibles',()=>{expect(canBuy({...product,price:0,pricingType:'free'},true)).toBe(true);expect(canBuy({...product,status:'unavailable'},true)).toBe(false);});
  it('serializa JSON-LD sin cierre de script',()=>{const s=serializeJsonLd({name:'</script><script>alert(1)</script>'});expect(s).not.toContain('<');expect(JSON.parse(s).name).toContain('</script>');expect(productJson({...product,status:'draft'}).offers).toBeUndefined();});
});
describe('herramientas y privacidad',()=>{
  it('crea enlace WhatsApp codificado',()=>expect(new URL(whatsappLink('+51 999-111-222','Hola & gracias')).searchParams.get('text')).toBe('Hola & gracias'));
  it('rechaza números inválidos',()=>{for(const phone of ['123','0001234567','abc123456789','+1234567890123456'])expect(()=>whatsappLink(phone,'')).toThrow();});
  it('preserva query y fragmentos al generar UTM',()=>{const u=new URL(utmLink('https://example.com/?a=1&utm_source=old#part',{source:'boletín',medium:'email',campaign:'invierno'}));expect(u.searchParams.get('a')).toBe('1');expect(u.searchParams.get('utm_source')).toBe('boletín');expect(u.hash).toBe('#part');});
  it('rechaza esquemas ejecutables y campos requeridos vacíos',()=>{expect(()=>utmLink('javascript:alert(1)',{source:'a',medium:'b',campaign:'c'})).toThrow();expect(()=>utmLink('https://example.com',{source:'',medium:'b',campaign:'c'})).toThrow();});
  it('cuenta caracteres Unicode y palabras',()=>expect(countText('Hola 😊')).toEqual({characters:6,words:2,withoutSpaces:5}));
  it('minimiza analytics y no incluye entradas de usuario',()=>{expect(safeEvent({product_id:'known',placement:'a@b.com',tool_id:'123456789'})).toEqual({product_id:'known',items:[{item_id:'known',item_name:undefined,price:undefined,item_category:undefined}]});});
  it('sanea los items ecommerce de listas sin propagar datos personales',()=>{const data=safeEvent({items:[{item_id:'valid',item_name:'Producto',price:7.5},{item_id:'private@example.com'}]});expect(data.items).toEqual([{item_id:'valid',item_name:'Producto',price:7.5,item_category:undefined}]);});
});
