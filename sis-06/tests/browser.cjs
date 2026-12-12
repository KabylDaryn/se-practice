const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
process.chdir(path.join(__dirname,'..'));
const yes = 'Available', no = 'Not enough seats', invalid = 'Enter 1 to 4';
const cases = [
  [['2'],[yes]], [['1'],[yes]], [['4'],[no]], [['0'],[invalid]],
  [['5'],[invalid]], [[''],[invalid]], [['2.5'],[invalid]],
  [['2','2'],[yes,yes]], [['3','4'],[yes,no]], [['two'],[invalid]]
];
async function run(browser, side) {
  const low = side === 'lowcode';
  const page = await browser.newPage({viewport:{width:960,height:660}});
  page.setDefaultTimeout(3500);
  page.on('pageerror', e => console.error(e.message));
  const url = pathToFileURL(path.resolve(low ? 'lowcode/demo.html' : 'code/index.html')).href;
  const field = page.locator(low ? 'input[type=text]' : '#size');
  await page.goto(url);
  for (const [index,[inputs,expected]] of cases.entries()) {
    const observed = [];
    for (const value of inputs) {
      if (low && !await field.isVisible()) await page.getByText('Check another group').click();
      await field.fill(value);
      if (index === 0 && low) {
        await field.blur();
        await page.screenshot({path:'evidence/lowcode-input.png', animations:'disabled'});
      }
      await page.getByRole('button',{name:'Check availability'}).click();
      const answer = page.getByText(/^(Available|Not enough seats|Enter 1 to 4)$/).first();
      await answer.waitFor();
      observed.push(await answer.innerText());
      if (index === 0) await page.screenshot({path:'evidence/'+side+'-demo.png'});
    }
    console.log(side,'T'+(index+1),observed.join(' then '));
    if (JSON.stringify(observed) !== JSON.stringify(expected)) process.exitCode = 1;
  }
  await page.close();
}
(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    for (const side of process.argv.length > 2 ? process.argv.slice(2) : ['code','lowcode'])
      await run(browser,side);
  } finally { await browser.close(); }
})();
