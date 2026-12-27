const {chromium} = require('playwright');
(async () => {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:900}});
    const base = 'http://127.0.0.1:8010';
    await page.route('**/*', r => new URL(r.request().url()).origin === base ? r.continue() : r.abort());
    page.on('pageerror', e => console.log(e.message));
    page.on('response', r => { if(r.status()>=400) console.log(r.status(),r.url()) });
    await page.goto(base);
    await page.locator('canvas[data-engine*="three"]').first().waitFor({timeout:30000});
    await page.waitForTimeout(1700);
    await page.screenshot({path:'docs/catalogo.jpg',quality:88});
    await page.getByRole('button',{name:'Explorar por dentro'}).click();
    for (const name of ['Greens','V‑UP','Golden Shoot']) {
      await page.getByRole('button',{name,exact:true}).click();
      await page.getByText('Tapa',{exact:true}).first().click({timeout:5000});
      await page.getByRole('heading',{name:/Tapa/i}).first().waitFor({timeout:5000});
      await page.getByRole('heading',{name:new RegExp(name==='Greens'?'Tu energía':name),level:1}).waitFor({state:'attached',timeout:5000});
      await page.waitForTimeout(1200);
      console.log('OK',name);
      if(name==='Greens') await page.screenshot({path:'docs/anatomia.jpg',quality:88});
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e);process.exitCode=1; });
