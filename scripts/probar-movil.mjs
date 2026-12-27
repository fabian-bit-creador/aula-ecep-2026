// En CI se usa Chrome del runner. Esta prueba solo accede al servidor local.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
try {
 for(const width of [375,1280]){
  const page=await browser.newPage({viewport:{width,height:840},isMobile:width<600,hasTouch:width<600})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(6000)
  await page.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:8080/')?route.continue():route.abort())
  await page.goto('http://127.0.0.1:8080/')
  async function fits(title){
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
   assert.ok(overflow<=1,title+' sobresale '+overflow+' px en '+width)
  }
  await page.locator('.courses').waitFor()
  await fits('Inicio')
  await page.locator('.courses button').filter({hasText:'Matemática'}).click()
  await page.locator('.intro h1').filter({hasText:'Matemática'}).waitFor()
  await page.getByRole('button',{name:'Práctica rápida'}).click()
  await page.locator('dialog .primary.wide').click()
  await page.locator('.option').first().click()
  await page.locator('.validate').click()
  await page.locator('#feedback').waitFor()
  await fits('Práctica')
  await page.evaluate(()=>{data.s=null;useCourse(89)})
  for(const i of [23,27,117,278,281,306,341,354,359]){
   await page.evaluate(n=>start([n],'Prueba'),i)
   await fits('Pregunta '+i)
   await page.locator('.option').nth(1).click()
   await page.locator('.validate').click()
   await fits('Retroalimentación '+i)
  }
  await page.evaluate(()=>{data.s=null;home()})
  await page.locator('.catalogLink').click()
  await page.locator('#catQ').fill('logistica')
  await page.locator('.areaTile').first().click()
  await page.locator('#programText').waitFor({state:'attached'})
  await fits('Temario')
  await page.locator('.paperRow button').first().click()
  await page.locator('.paperLine button').first().click()
  await fits('Hoja de respuestas')
  await page.locator('.answerSheet .primary').click()
  await page.locator('dialog .primary').click()
  await page.locator('.graded').waitFor()
  await page.reload()
  await page.evaluate(()=>progress())
  await page.locator('button[onclick^="openSheet"]').first().click()
  await page.locator('.graded').waitFor()
  assert.deepEqual(errors,[])
  console.log('Flujos locales completos en '+width+' px')
  await page.close()
 }
}finally{await browser.close()}
