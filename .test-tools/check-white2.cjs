const { chromium } = require('playwright-core');
(async () => {
 const browser = await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page = await browser.newPage({viewport:{width:1920,height:1080}});
 await page.goto('file:///E:/Blog/index.html');
 await page.locator('.about-card').waitFor();
 await page.locator('.site-nav a[href="#about-section"]').click();
 await page.evaluate(()=>window.scrollTo(0,document.querySelector('#about-section').offsetTop));
 await page.waitForTimeout(600);
 const box = await page.locator('.about-card').boundingBox();
 const scrim = await page.locator('.profile-card__scrim').evaluate(el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};});
 const info = await page.locator('.profile-card__info').evaluate(el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return {x:r.x,y:r.y,w:r.width,h:r.height,color:s.color};});
 const footer = await page.locator('.profile-card__footer').evaluate(el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);const h=getComputedStyle(el.querySelector('.profile-card__handle'));return {x:r.x,y:r.y,w:r.width,h:r.height,handleColor:h.color,bg:getComputedStyle(el.closest('.profile-card__body')).backgroundColor};});
 console.log(JSON.stringify({box,scrim,info,footer},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exitCode=1});