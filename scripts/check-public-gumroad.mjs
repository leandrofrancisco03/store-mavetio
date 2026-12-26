import { chromium } from '@playwright/test';
import { mkdir,writeFile } from 'node:fs/promises';
const browser=await chromium.launch({headless:true});
const results=[];
try {
  for(const mobile of [false,true]) {
    const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000}});
    const page=await context.newPage();
    for(const suffix of ['', '?wanted=true']) {
      const url=`https://mavetio.gumroad.com/l/quick-crm-whatsapp${suffix}`;
      try {
        const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
        await page.locator('body').waitFor();
        await page.waitForFunction(()=>document.body.innerText.trim().length>30,{},{timeout:20000}).catch(()=>{});
        const text=await page.locator('body').innerText();
        results.push({url,viewport:mobile?'mobile':'desktop',status:response?.status(),finalUrl:page.url(),title:await page.title(),text:text.slice(0,5500)});
      }catch(e){results.push({url,viewport:mobile?'mobile':'desktop',error:e.message});}
    }
    await context.close();
  }
}finally{await browser.close();}
await mkdir('artifacts',{recursive:true});await writeFile('artifacts/gumroad-public-check.json',JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
