const {chromium} = require('playwright-core');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
(async () => {
  const b = await chromium.launch({channel:'chrome'});
  try {
    const url = pathToFileURL(path.resolve(__dirname,'../code/index.html')).href;
    const page = await b.newPage();
    await page.goto(url);
    const input = page.locator('input');
    const check = page.locator('button');
    const result = page.locator('output');
    await input.fill('2');
    await check.click();
    await input.fill('4');
    console.log('After edit:', JSON.stringify(await result.innerText()));
    if (await result.innerText()) process.exitCode = 1;
    for (const value of ['<script>alert(1)</script>', 'x'.repeat(10000), '-1']) {
      await input.fill(value);
      await check.click();
      console.log('Length',value.length,await result.innerText());
      if (await result.innerText() !== 'Enter 1 to 4') process.exitCode = 1;
    }
    await page.route('**/app.js', route => route.abort());
    await page.reload();
    console.log('Script blocked, disabled:',await check.isDisabled(),'message:',JSON.stringify(await result.innerText()));
    if (!await check.isDisabled() || !await result.innerText()) process.exitCode = 1;
  } finally {await b.close()}
})();
