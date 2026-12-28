import assert from 'node:assert/strict'
import {serve} from './server.mjs'
import {browser} from './browser.mjs'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
const srv=await serve()
const b=await browser()
const origin='http://127.0.0.1:'+srv.address().port+'/'
const errors=[]
const context=await b.newContext({viewport:{width:1366,height:768}})
const p=await context.newPage()
fs.mkdirSync('tmp/qa',{recursive:true})
p.setDefaultTimeout(6500)
p.on('pageerror',e=>{errors.push(e.message);console.error(e)})
p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
const $=sel=>p.locator(sel).first()
async function go(route){
 await p.evaluate(v=>{location.hash=v},route)
 await p.waitForFunction(v=>page===v.split('/')[0]&&(param||'')===(v.split('/')[1]||''),route)
}
const click=sel=>$(sel).click()
const snap=async name=>{await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'tmp/qa/'+name+'.jpg',quality:88})}
try{
 await p.goto(origin)
 await p.evaluate(()=>navigator.serviceWorker.ready)
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller)
 await click('[data-act=seguinte]');assert.equal(await $('.slider strong').textContent(),'02')
 await click('[data-act=anterior]');await click('.hero .primary')
 await p.waitForSelector('.article')
 await click('figure button');assert(await $('#lupa').isVisible());await p.keyboard.press('Escape')
 await click('.crumb [data-act^=fav]')
 await $('textarea').fill('Atenção à caçada! <teste>')
 await click('[data-task=l31]')
 await p.reload()
 assert.equal(await $('textarea').inputValue(),'Atenção à caçada! <teste>')
 assert(await $('[data-task=l31]').isChecked())
 await go('favoritos');assert.equal(await p.locator('main .item').count(),1)
 await p.keyboard.press('/');await $('#busca').fill('como conseguir uma pele perfeita')
 assert.equal(await $('#sugestoes .item a').getAttribute('href'),'#artigo/9')
 await $('#busca').fill('Giaguaro');assert(await p.locator('#sugestoes .item').count())
 await p.keyboard.press('Escape')
 await go('guias')
 await $('#query').fill('poquer');assert(await p.locator('main .item').count()>=2)
 await $('#tema').selectOption('jogos');await $('#capitulos').selectOption('2');await $('#level').selectOption('0')
 assert(await p.locator('main .item').count()>0)
 await click('[data-act=limpar]');assert.equal(await p.locator('main .item').count(),38)
 await go('artigo/27');assert(!(await $('main').innerText()).includes('Caliban'))
 await click('[data-act=revelar]');assert((await $('main').innerText()).includes('Caliban'))
 await go('progresso')
 await click('[data-task=m0]');assert.match(await $('#resumo').innerText(),/1 \/ 18/)
 const [file]=await Promise.all([p.waitForEvent('download'),click('[data-act=export]')])
 const filePath=await file.path()
 await click('[data-task=m0]')
 await click('[data-act=perfil]')
 p.once('dialog',d=>d.accept())
 await $('#importer').setInputFiles({name:'progresso.json',mimeType:'application/json',buffer:fs.readFileSync(filePath)})
 await p.waitForFunction(()=>user.checks.includes('m0'))
 await go('progresso/missoes');assert(!(await $('main').innerText()).includes('American Venom'))
 await click('details summary');await click('[data-act=show]');assert((await $('main').innerText()).includes('Outlaws from the West'))
 await go('compendio/bolsas');await click('[data-act=allbags]');assert.match(await $('#saldo').textContent(),/21 de 21/)
 await click('[data-act="mais:0"]');assert.match(await $('#saldo').textContent(),/20 de 21/)
 await go('compendio/cozinha');await click('[data-ing="0"]');await click('[data-ing="1"]');assert.match(await $('main').innerText(),/Podes fabricar/)
 await go('compendio/cavalos');await $('[data-compare="0"]').selectOption('4');assert.match(await $('.compare').innerText(),/Big Valley/)
 await go('compendio/caca');await $('#animal').selectOption('10');assert.match(await $('main').innerText(),/Varmint/)
 await go('compendio/poquer');await click('[data-act="resposta:3"]');assert.match(await $('#feedback').textContent(),/Certo/)
 await go('mapa');await click('[data-act=zoom]');await $('#local').selectOption('4');await click('[data-act=rota]');await click('[data-task=v4]');await click('[data-act=centrar]');await snap('atlas')
 await go('livros')
 await click('[data-act=offline]');await p.waitForFunction(()=>document.querySelector('#downloadState').innerText.includes('concluída'))
 console.log('Pesquisa, leitura, perfil, filtros, importação, missões, calculadores e mapa OK')
 await context.setOffline(true);await p.reload();await p.waitForSelector('#estado .btn')
 await p.evaluate(async()=>{
  const files=(await (await fetch('cache.json')).json()).files
  for(const f of files){const r=await fetch(f);if(!r.ok||!(await r.arrayBuffer()).byteLength)throw Error(f)}
 })
 await go('inicio');await snap('offline')
 const routes=await p.evaluate(()=>['inicio','guias','mapa','favoritos','livros',...Object.keys(toolsMenu).map(k=>'compendio/'+k),...Object.keys(goalsMenu).map(k=>'progresso/'+k),...artigos.map(a=>'artigo/'+a.id)])
 for(const width of [320,390,768,1024,1280,1366,1920]){
 await p.setViewportSize({width,height:width<450?844:880})
 for(const route of routes){
 await go(route)
 const diff=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 if(diff>2)errors.push('Largura '+width+' '+route+' '+diff)
 }
 console.log('Offline',width,routes.length,'vistas')
 }
 await p.setViewportSize({width:390,height:844})
 await go('inicio');await click('[data-act=menu]');await click('.mobile a[href="#guias"]')
 await click('[data-act=perfil]');await click('[data-pref=claro]');await click('[data-act=fechar]')
 await snap('papel')
 await go('mapa');await snap('mapa-mobile')
 await p.goto(pathToFileURL('dist/index.html').href)
 await p.waitForSelector('.hero')
 assert(await p.evaluate(async()=>{await document.fonts.ready;return document.fonts.check('36px anton')&&document.querySelector('.hero img').naturalWidth>0}))
 await snap('portatil')
 assert.deepEqual(errors,[])
 console.log('OK · Aplicação, modo portátil e ficheiros offline')
}finally{await b.close();srv.close()}
