import {test,expect} from '@playwright/test';
const names=['Together','After Hours'];
async function start(page,name){
 await page.goto('/');
 await expect(page.locator('#start-experience')).toBeVisible();
 await expect(page.locator('.scene-pagination button')).toHaveCount(2);
 await page.locator('.scene-pagination').getByRole('button',{name,exact:true}).click();
 await page.locator('#start-experience').click();
 await expect(page.locator('#game-page')).toBeVisible();
 await expect(page.locator('#setup-form,#husband-name,#wife-name,#start-timer,.timer-ring,[data-session-deadline]')).toHaveCount(0);
 await expect(page.locator('#prompt-text')).toHaveCount(0);
 await page.locator('#reveal-card').click();
 await expect(page.locator('#prompt-text')).not.toBeEmpty();
}
for(const name of names)test('two-game local flow: '+name,async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await start(page,name);
 if(await page.locator('.option').first().isVisible()){
   await page.locator('.option').first().click();
   await expect(page.locator('#prompt-text,.answer-result')).toHaveCount(0);
   await page.locator('#reveal-card').click();
   await page.locator('.option').first().click();
   await expect(page.locator('#next-round')).toBeVisible();
   await page.locator('#next-round').click();
 }else{
   const agree=page.getByRole('button',{name:'Comfortable, I agree',exact:true});
   if(await agree.isVisible()){
     await agree.click();await page.locator('#reveal-card').click();await agree.click();
   }
   await expect(page.locator('#start-timer,.timer-ring')).toHaveCount(0);
   await page.locator('#done-card').click();
 }
 await expect(page.locator('.round-label')).toContainText('2 /');
 await expect(page.locator('#start-timer,.timer-ring,[data-session-deadline]')).toHaveCount(0);
 expect(errors).toEqual([]);
});
test('optional names and no duration or round selectors',async({page})=>{
 await page.goto('/');await page.locator('#nav-settings').click();
 await expect(page.locator('#husband-name,#wife-name')).toHaveCount(2);
 await expect(page.locator('#session-duration,#round-count,#setup-room')).toHaveCount(0);
 await page.locator('#nav-discover').click();
 await page.locator('#start-experience').click();
 await expect(page.locator('#game-page')).toBeVisible();
});
test('hidden guess survives returning to the menu and reloading',async({page})=>{
 await start(page,'Together');
 await page.locator('#done-card').click();await page.locator('#reveal-card').click();
 await page.locator('.option').first().click();
 await expect(page.locator('#prompt-text,.answer-result')).toHaveCount(0);
 await page.locator('#nav-discover').click();
 await page.reload();
 await expect(page.locator('#resume-last')).toBeVisible();
 await page.locator('#resume-last').click();
 await expect(page.locator('#reveal-card')).toBeVisible();
 await expect(page.locator('#prompt-text,.answer-result')).toHaveCount(0);
});

for(const theme of ['light','dark'])test('Arabic mobile achievement text remains readable in '+theme,async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
 await page.goto('/');
 await expect(page.locator('#start-experience')).toBeVisible();
 if(await page.locator('html').getAttribute('lang')!=='ar')await page.locator('#language').click();
 await page.locator('#nav-achievements').click();
 await expect(page.locator('.achievement')).toHaveCount(6);
 await expect(page.locator('.achievement.locked')).toHaveCount(6);
 await expect(page.locator('.achievement-status').first()).toHaveText('لم يُفتح بعد');
 await expect(page.locator('.achievement-progress')).toHaveAttribute('aria-valuenow','0');
 const readings=await page.locator('.achievement').evaluateAll(cards=>{
   const lum=rgb=>{const n=rgb.match(/[\d.]+/g).slice(0,3).map(x=>{const v=Number(x)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*n[0]+.7152*n[1]+.0722*n[2]};
   return cards.map(card=>{const cs=getComputedStyle(card),bg=lum(cs.backgroundColor);return {opacity:Number(cs.opacity),ratios:[...card.querySelectorAll('h2,.small,.achievement-status')].map(el=>{const fg=lum(getComputedStyle(el).color);return (Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)}),icon:card.querySelector('.achievement-orb').textContent,overflow:card.scrollWidth>card.clientWidth+1}});
 });
 for(const row of readings){expect(row.opacity).toBe(1);expect(row.icon.trim().length).toBeGreaterThan(0);expect(row.overflow).toBe(false);for(const ratio of row.ratios)expect(ratio).toBeGreaterThanOrEqual(4.5);}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
