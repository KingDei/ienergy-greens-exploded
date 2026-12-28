const {chromium} = require('playwright');
(async () => {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page = await browser.newPage({viewport:{width:1180,height:760}});
    const base = 'http://127.0.0.1:8010';
    await page.route('**/*', r => new URL(r.request().url()).origin === base ? r.continue() : r.abort());
    page.on('pageerror', e => console.log(e.message));
    page.on('response', r => { if(r.status()>=400) console.log(r.status(),r.url()) });
    page.setDefaultTimeout(60000);
    await page.goto(base);
    await page.locator('canvas[data-engine*="three"]').first().waitFor({timeout:30000});
    await page.waitForTimeout(1700);
    await page.screenshot({path:'docs/catalogo.jpg',quality:88});
    await page.getByRole('button',{name:'Explorar por dentro'}).click();
    for (const name of ['Greens','V‑UP','Golden Shoot']) {
      await page.getByRole('button',{name,exact:true}).click();
      const panel = page.locator('#anatomia');
      const powder = {Greens:/Polvo iEnergy/i, 'V‑UP':/Polvo V.UP/i, 'Golden Shoot':/Polvo Golden Shoot/i};
      await panel.getByText(powder[name]).first().waitFor({timeout:30000});
      await panel.locator('button, [role="checkbox"], [role="radio"]').filter({hasText:/Tapa/i}).first().click({timeout:30000});

      await page.getByRole('heading',{name:/Tapa|Cierre/i}).first().waitFor({timeout:30000});
      await page.waitForTimeout(1200);
      console.log('OK',name);
      if(name==='Greens') await page.screenshot({path:'docs/anatomia.jpg',quality:88});
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e);process.exitCode=1; });
