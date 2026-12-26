import { publicEntries } from '../lib/content/catalog';
export async function GET() { return new Response(JSON.stringify(await publicEntries()), { headers:{'Content-Type':'application/json; charset=utf-8'} }); }
