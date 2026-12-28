import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs'
import vm from 'node:vm'
const keys=['guia','roteiros','catalogo','imagens','desafios']
const ctx=vm.createContext({})
const data=vm.runInContext(keys.map(k=>fs.readFileSync('data/'+k+'.js','utf8')).join('\n')+'\n;({artigos,fotos,locais,temas,missoes,desafios,fontes,galeriaArtigo})',ctx)
assert.equal(data.artigos.length,new Set(data.artigos.map(a=>a.title)).size)
for(const p of Object.keys(data.fotos))assert(fs.statSync('assets/fotos/'+p+'.webp').size>0)
for(const a of data.artigos){
 assert(data.fotos[a.pic]&&a.refs.length&&a.sections.length&&a.refs.every(i=>new URL(data.fontes[i][1]).protocol==='https:'))
 assert(data.temas.some(t=>t[0]===a.cat))
 for(const pic of data.galeriaArtigo[a.id]||[])if(typeof pic==='string')assert(data.fotos[pic])
}
for(const [,,,x,y,p,id] of data.locais)assert(x>0&&y>0&&x<100&&y<100&&data.fotos[p]&&data.artigos.some(a=>a.id===id))
assert.equal(Object.values(data.desafios).flat().length,90)
assert.equal(data.missoes.flat().length,108)
const strip=s=>s.normalize('NFD').replace(/[^a-zA-Z0-9]/g,'').toLowerCase()
fs.mkdirSync('tmp/pdfs',{recursive:true})
for(const name of ['guia','sem-spoilers','atlas','listas']){
 const pdf=await getDocument({data:new Uint8Array(fs.readFileSync('livros/'+name+'.pdf')),useSystemFonts:true,verbosity:0}).promise
 const text=[]
 let links=0
 for(let i=1;i<=pdf.numPages;i++){
 const page=await pdf.getPage(i)
 const content=(await page.getTextContent()).items.map(x=>x.str).join(' ')
 assert(content.length>60,'Página vazia '+name+i)
 text.push(strip(content))
 if(i===2)links=(await page.getAnnotations()).filter(x=>x.dest).length
 if(name==='guia'&&[1,2,3,8,46,47,48,49,50,51,53,55,62].includes(i)||name!=='guia'&&[2,3].includes(i)){
 const viewport=page.getViewport({scale:1.06})
 const canvas=createCanvas(Math.ceil(viewport.width),Math.ceil(viewport.height))
 await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise
 fs.writeFileSync('tmp/pdfs/'+name+i+'.png',canvas.toBuffer('image/png'))
 }
 }
 console.log(name,pdf.numPages,'páginas,',links,'ligações no índice')
 assert(links>=pdf.numPages-2)
 const all=text.join('')
 if(name.includes('guia')||name==='sem-spoilers'){
 for(const a of data.artigos){
 if(name==='sem-spoilers'&&[26,27,28,37].includes(a.id))continue
 const page=text.slice(2).find(s=>s.includes(strip(a.title))&&s.includes(strip(a.sections[0][0])))
 assert(page,'Artigo ausente '+a.id)
 for(const section of a.sections)assert(page.includes(strip(section[1])),'Diferença em '+a.id+' / '+section[0])
 }
 }
 if(name==='sem-spoilers')assert(!all.includes('americanvenom')&&!all.includes('estatuasestranhas'))
 await pdf.destroy()
}
console.log(data.artigos.length,'guias verificados',Object.keys(data.fotos).length,'imagens',data.locais.length,'locais')
