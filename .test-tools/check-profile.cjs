const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page = await browser.newPage({viewport:{width:1920,height:1080}});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 try {
  await page.goto('file:///E:/Blog/index.html');
  await page.locator('.about-card').waitFor();
  await page.locator('.site-nav a[href="#about-section"]').click();
  await page.locator('.profile-card__photo').evaluate(img => img.decode());
  const measure=()=>page.evaluate(()=>{ const card=document.querySelector('.about-card'); const r=card.getBoundingClientRect(); const parent=card.parentElement.getBoundingClientRect(); const body=card.firstElementChild.getBoundingClientRect(); return {width:r.width,height:r.height,bodyWidth:body.width,bodyHeight:body.height,centerDelta:r.x+r.width/2-(parent.x+parent.width/2),overflow:document.documentElement.scrollWidth>innerWidth,disabled:document.querySelector('.profile-card__contact').disabled,bodyRadius:getComputedStyle(card.firstElementChild).borderRadius,text:card.innerText}; });
  const desktop=await measure(); assert.equal(desktop.width,320);assert.equal(desktop.height,380);assert.equal(desktop.bodyHeight,380);assert.equal(await page.locator('.profile-card__avatar').count(),0);assert.ok(await page.locator('.about-card').evaluate(el=>el.style.getPropertyValue('--pc-pattern').includes('profile-iconpattern.png')));assert.equal(desktop.centerDelta,0);assert.equal(desktop.disabled,true);assert.equal(desktop.bodyRadius,'28px');assert.equal(desktop.overflow,false);assert.match(desktop.text,/杜龙飞/);assert.match(desktop.text,/@Du_Longfei/);
  await page.evaluate(()=>window.scrollTo(0,document.querySelector('#about-section').offsetTop));
  await page.getByRole('button',{name:'展开导航栏'}).click();
  await page.waitForFunction(()=>document.querySelector('.site-nav').getBoundingClientRect().width>360);
  await page.screenshot({path:'E:/Blog/.test-tools/profile-desktop.png'});
  const box=await page.locator('.about-card').boundingBox();await page.mouse.move(box.x+box.width*.8,box.y+box.height*.3);
  await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.about-card').style.getPropertyValue('--pc-rotate-y')))>5);
  const tilt=await page.locator('.about-card').evaluate(el=>({rotate:el.style.getPropertyValue('--pc-rotate-y'),parallax:el.style.getPropertyValue('--pc-shift-x'),holo:el.style.getPropertyValue('--pc-holo')}));
  await page.mouse.move(1800,100);
  await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.about-card').style.getPropertyValue('--pc-rotate-y')))<.1);
  const layouts=[];for (const width of [1440,1280,768,390,320]) { await page.setViewportSize({width,height:900});await page.locator('.about-card').scrollIntoViewIfNeeded();const m=await measure();assert.equal(m.overflow,false);assert.ok(Math.abs(m.centerDelta)<1);assert.ok(m.width<=width);assert.ok(Math.abs(m.height/m.width-19/16)<.01);layouts.push({viewport:width,...m});if(width===390) await page.screenshot({path:'E:/Blog/.test-tools/profile-mobile.png'}); }
  await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await page.locator('.about-card').scrollIntoViewIfNeeded();const b=await page.locator('.about-card').boundingBox();await page.mouse.move(b.x+b.width*.8,b.y+b.height*.3);assert.equal(await page.locator('.about-card').evaluate(el=>el.style.getPropertyValue('--pc-rotate-y')),'0.000deg');
  assert.deepEqual(errors,[]);console.log(JSON.stringify({desktop,tilt,layouts,errors},null,2));
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
