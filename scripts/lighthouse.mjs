import lighthouse from 'lighthouse';
import { chromium } from '@playwright/test';
import { mkdir,writeFile } from 'node:fs/promises';
await mkdir('artifacts',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--remote-debugging-port=9222']});
const summary=[];
try{
  for(const [name,path] of [['home','/'],['tool','/herramientas/generador-utm/']]){
    const result=await lighthouse(`http://127.0.0.1:4321${path}`,{port:9222,output:['json','html'],logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']});
    await writeFile(`artifacts/lighthouse-${name}.json`,result.report[0]);await writeFile(`artifacts/lighthouse-${name}.html`,result.report[1]);
    const row={page:path,scores:Object.fromEntries(Object.entries(result.lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics:{LCP:result.lhr.audits['largest-contentful-paint'].numericValue,CLS:result.lhr.audits['cumulative-layout-shift'].numericValue,TBT:result.lhr.audits['total-blocking-time'].numericValue},warnings:result.lhr.runWarnings};summary.push(row);console.log(JSON.stringify(row));
  }
}finally{await browser.close();}
await writeFile('artifacts/lighthouse-summary.json',JSON.stringify(summary,null,2));
