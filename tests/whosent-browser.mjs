import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const base=process.env.WHOSENT_BASE || 'http://127.0.0.1:8765/';
const browser=await chromium.launch({headless:true});
try {
const context=await browser.newContext({viewport:{width:375,height:812},isMobile:true,hasTouch:true});
const page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(base+'whosent.html');
assert(await page.locator('#trial').isVisible());
assert.equal(await page.locator('#trial a').count(),4);
assert.equal(await page.locator('.cover h1').innerText(),'Send a little Christmas magic');
assert.equal(await page.locator('#trial a').first().innerText(),'Create a Christmas card');
await page.goto(base+'whosent.html?trial=1&unexpected=fictional-sentinel#fictional-fragment');
await page.evaluate(()=>{Object.defineProperty(navigator,'share',{value:undefined,configurable:true});Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});});
await page.locator('#invite').click();
assert(await page.locator('#inviteLink').isVisible());
assert.equal(await page.locator('#inviteLink').inputValue(),new URL('whosent.html',base).href);
assert.match(await page.locator('#inviteStatus').innerText(),/willing tester/);
await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw new Error('denied')}},configurable:true});});
await page.locator('#invite').click();
assert.equal(await page.locator('#inviteLink').inputValue(),new URL('whosent.html',base).href);
await page.goto(base+'whosent.html');
await page.locator('#trial a').first().click();
assert(await page.locator('#creator').isVisible());
for (const id of ['template','name','c1','c2','c3','msg','voucher']) {
  const control=page.locator("#"+id); const explicitLabel=page.locator('label[for="'+id+'"]'); const wrappingLabel=control.locator("xpath=ancestor::label"); assert.equal(await explicitLabel.count()+await wrappingLabel.count(),1,`creator control ${id} must have exactly one associated label`);
}
assert.equal(await page.getByLabel('Fictional sender nickname').count(),1);
assert.equal(await page.locator('.cover h1').innerText(),'Send a little Christmas magic');
await page.goto(base+'whosent.html?trial=1');
await page.locator('#trial a[href="?card=friend"]').click();
assert.equal(await page.locator('.cover h1').innerText(),'With love at Christmas');
await page.locator('#guess').fill('A');await page.locator('#guessForm button').click();
assert.match(await page.locator('#status').innerText(),/exactly 4 letters/);
assert.equal(await page.locator('.tile').count(),0);
assert.match(await page.locator('#clue').innerText(),/Clue 1/);
await page.locator('#guess').fill('AAAA');await page.locator('#guessForm button').click();
assert.equal(await page.locator('.tile.exact').count(),1);
assert.equal(await page.locator('.tile.near').count(),0);
assert.equal(await page.locator('.tiles').first().getAttribute('role'),'group');
assert.match(await page.locator('.tiles').first().getAttribute('aria-label'),/Letter feedback for guess 1/);
await page.locator('#guess').fill('ZZZZ');await page.locator('#guessForm button').click();
assert.match(await page.locator('#clue').innerText(),/Clue 2/);
await page.locator('#next').click();assert.match(await page.locator('#clue').innerText(),/Clue 3/);
await page.locator('#skip').click();assert.match(await page.locator('#sender').innerText(),/Alex/);assert(await page.locator('#gift').isVisible());
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await page.locator('#own').click();assert(await page.locator('#creator').isVisible());
assert(await page.locator('#journey').isVisible());assert(await page.locator('#intent').isVisible());
assert(await page.locator('#price').isVisible());
assert.equal(await page.locator('#journey').getAttribute('required'),'');
assert.equal(await page.locator('#intent').getAttribute('required'),'');
assert.equal(await page.locator('#price').getAttribute('required'),'');
assert.equal(await page.locator('#comment').getAttribute('maxlength'),'500');
assert.match(await page.locator('#feedback').innerText(),/nothing is sent until you choose to send/i);
assert.match(await page.locator('#feedback').innerText(),/email address will be visible/i);
const report=page.locator('footer a[href^="mailto:"][href*="demo%20report"]');
assert.equal(await report.count(),1);
assert.equal(await report.innerText(),'Report unwanted content');
assert.match(await report.getAttribute('href'),/^mailto:rpdautomations@gmail\.com\?subject=WhoSent%20demo%20report$/);
assert.equal(await report.isVisible(),true,'recipient must be able to find the abuse-report route');
assert.match(await page.locator("#report-note").innerText(),/nothing is sent until you choose to send/i);
assert.match(await page.locator("#report-note").innerText(),/does not provide automated moderation or takedown/i);
assert.match(await report.getAttribute("aria-describedby"),/report-note/);
for (const id of ['guessForm','next','skip','own']) {
  const control=page.locator('#'+id);
  if (id==='guessForm') assert.match(await control.locator('button').getAttribute('aria-label') || await control.locator('button').innerText(),/Guess the sender/i);
  else assert.ok((await control.innerText()).trim().length>0,`${id} must have a visible accessible label`);
}

await page.goto(base+'whosent.html?create=1');
await page.locator('#template').selectOption('family');
await page.locator('#name').fill('Fiction');
await page.locator('#msg').fill('<script>fictional test</script>');
await page.locator('#make button').click();
assert(await page.locator('#editEarly').isVisible());
assert.equal(await page.evaluate(()=>counts.creatorStarts),1,'one creator journey should be counted');
await page.locator('#editEarly').click();assert.equal(await page.locator('#name').inputValue(),'Fiction');
assert.equal(await page.evaluate(()=>counts.creatorStarts),1,'editing a preview must not count as another creator start');
await page.locator('#make button').click();
await page.locator('#guess').fill('FICTION');await page.locator('#guessForm button').click();
assert.match(await page.locator('#sender').innerText(),/Fiction/);
assert.equal(await page.locator('#message').innerText(),'<script>fictional test</script>');
assert.equal(await page.locator('#gift').isVisible(),false);
await page.evaluate(()=>{Object.defineProperty(navigator,'share',{value:undefined,configurable:true});Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});});
await page.locator('#shareGreeting').selectOption('2');
await page.locator('#shareGift').check();
await page.locator('#share').click();
const link=new URL(await page.locator('#shareLink').inputValue());
assert.equal(link.origin,new URL(base).origin);
assert.equal(link.pathname,new URL('whosent.html',base).pathname);
assert.deepEqual([...link.searchParams.entries()],[['card','family'],['g','2'],['gift','1']]);
assert.equal(link.hash,'');assert(!link.href.includes('Fiction'));assert(!link.href.includes('fictional%20test'));for(const privateText of ['We have shared many Christmas dinners.','I always ask for another mince pie.','My name begins with M.'])assert(!decodeURIComponent(link.href).includes(privateText),`private clue leaked into share URL: ${privateText}`);
await page.locator('#edit').click();assert.equal(await page.locator('#name').inputValue(),'Fiction');
// Regression: repeated sender letters must be allocated once, with exact positions taking priority.
await page.locator('#name').fill('Anna');
await page.locator('#make button').click();
await page.locator('#guess').fill('AAAA');await page.locator('#guessForm button').click();
assert.equal(await page.locator('.tile.exact').count(),2,'duplicate A letters should mark only the two actual positions');
assert.equal(await page.locator('.tile.near').count(),0);
await page.locator('#guess').fill('NANA');await page.locator('#guessForm button').click();
assert.equal(await page.locator('.tiles').last().locator('.tile.exact').count(),2,'exact N/A positions should be retained');
assert.equal(await page.locator('.tiles').last().locator('.tile.near').count(),2,'remaining duplicate letters should be marked elsewhere once each');
const recipientContext=await browser.newContext({viewport:{width:375,height:812},isMobile:true,hasTouch:true});
const recipient=await recipientContext.newPage();recipient.on('pageerror',e=>errors.push(e.message));
await recipient.goto(link.href);
assert.equal(await recipient.locator('#editEarly').isVisible(),false);
assert.equal(await recipient.locator('.cover h1').innerText(),'Thinking of you this Christmas');
await recipient.locator('#guess').fill('LLLLL');await recipient.locator('#guessForm button').click();
assert.equal(await recipient.locator('.tile.exact').count(),2);
assert.equal(await recipient.locator('.tile.near').count(),0);
await recipient.locator('#skip').click();
assert.match(await recipient.locator('#sender').innerText(),/Molly/);
assert(await recipient.locator('#gift').isVisible());
assert(!((await recipient.locator('#message').innerText()).includes('fictional test')));
await recipient.goto(base+'whosent.html?card=friend&g=99&gift=0');
assert.equal(await recipient.locator('.cover h1').innerText(),'With love at Christmas');
await recipient.locator('#skip').click();
assert.equal(await recipient.locator('#gift').isVisible(),false);
// Unrecognised URL fields must never become card content or override the safe preset.
await recipient.goto(base+'whosent.html?card=unknown&g=999&gift=1&name=PrivateSender&message=PrivateMessage&clue=PrivateClue');
assert.equal(await recipient.locator('.cover h1').innerText(),'With love at Christmas');
await recipient.locator('#skip').click();
assert.match(await recipient.locator('#sender').innerText(),/Alex/);
assert(!((await recipient.locator('#message').innerText()).includes('PrivateMessage')));
assert(!((await recipient.locator('#clue').innerText()).includes('PrivateClue')));
assert.equal(await recipient.locator('#gift').isVisible(),true,'unknown card falls back to the safe friend sample');
await recipientContext.close();
for(const width of [320,390]){
  await page.setViewportSize({width,height:812});
  for(const route of ['', '?create=1', '?card=family']){
    await page.goto(base+'whosent.html'+route);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Overflow at ${width}px ${route}`);
  }
}
await page.goto(base+'whosent-create.html#'+encodeURIComponent('legacy fictional payload'));await page.waitForURL('**/whosent.html?create=1');assert(await page.locator('#creator').isVisible());
assert.equal(errors.length,0,errors.join('; '));
console.log('Mobile browser smoke: PASS (fictional sample, duplicate letters, clues, reveal, creator, literal text, safe share options and recipient roundtrip, legacy redirect, layout)');
} finally {await browser.close()}
