const { chromium } = require('playwright-core');
(async () => {
 const browser = await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page = await browser.newPage({viewport:{width:1920,height:1080}});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.goto('file:///E:/Blog/index.html');
 await page.locator('.about-card').waitFor();
 await page.locator('.site-nav a[href="#about-section"]').click();
 await page.locator('.profile-card__photo').evaluate(img => img.decode());
 await page.evaluate(()=>window.scrollTo(0,document.querySelector('#about-section').offsetTop));
 await page.waitForTimeout(600);
 await page.screenshot({path:'E:/Blog/.test-tools/profile-white.png'});
 const info = await page.evaluate(()=>{ const card=document.querySelector('.about-card'); const r=card.getBoundingClientRect(); const s=getComputedStyle(card); return {w:r.width,h:r.height,backdrop:s.getPropertyValue('--pc-backdrop'),foilBlend:s.getPropertyValue('--pc-blend'),holoFilter:s.getPropertyValue('--pc-holo-filter'),holoDetail:s.getPropertyValue('--pc-holo-detail'),holoGain:s.getPropertyValue('--pc-holo-gain'),pattern:s.getPropertyValue('--pc-pattern'),parallax:s.getPropertyValue('--pc-parallax'),text:card.innerText}; });
 console.log(JSON.stringify({info,errors},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exitCode=1});