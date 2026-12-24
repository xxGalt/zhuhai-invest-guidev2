// Chromium smoke test with a WeChat-like UA. Also test both native clients before campaigns.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch()
try {
  for (const width of [360,375,390,430]) {
    const page = await browser.newPage({
      viewport:{width,height:width<380?680:844},isMobile:true,hasTouch:true,
      reducedMotion:'reduce', userAgent:'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Mobile MicroMessenger/8.0'
    })
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto('http://127.0.0.1:8099/?sector=air&from=test#home',{waitUntil:'networkidle'})
    for(const lang of ['zh-CN','en']){
      if(lang==='en')await page.locator('#lang').tap()
      assert.equal(await page.locator('html').getAttribute('lang'),lang)
      assert.equal(await page.locator('.quick-paths a').count(),4)
      assert(await page.evaluate(()=>Array.from(document.querySelectorAll('.quick-paths a,.mobilebar>*')).every(el=>{
        const r=el.getBoundingClientRect()
        return r.height>=44&&r.left>=-1&&r.right<=innerWidth+1
      })))
      assert(await page.evaluate(()=>!new URL(shareBase()).searchParams.has('from')&&shareBase().includes('sector=air')))
    }
    await page.locator('.quick-paths a[href="#space"]').tap()
    await page.waitForSelector('#space.active')
    await page.locator('.mobilebar [href="#support"]').tap()
    await page.waitForSelector('#support.active')
    await page.locator('.mobilebar [data-contact]').tap()
    assert(await page.locator('#sheet a[href^="tel:"]').isVisible())
    await page.locator('#sheet [data-close]').tap()
    await page.locator('.mobilebar [href="#home"]').tap()
    await page.locator('#home button[data-visit]').tap()
    assert(await page.locator('#track').isVisible())
    assert.deepEqual(errors,[])
    console.log('Mobile navigation and enquiry OK',width)
    await page.close()
  }
}finally{await browser.close()}
