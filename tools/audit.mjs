import sharp from 'sharp'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs'
import vm from 'node:vm'
const keys=['guia','roteiros','catalogo','imagens','desafios','fichas','atlas','roupas','variantes']
const ctx=vm.createContext({})
const data=vm.runInContext(keys.map(k=>fs.readFileSync('data/'+k+'.js','utf8')).join('\n')+'\n;({artigos,variantesRoupa,origemFoto,guardaRoupa,fotos,locais:marcadores,fichasCampo,temas,missoes,desafios,fontes,galeriaArtigo})',ctx)
assert.equal(new Set(data.variantesRoupa.map(a=>a.key)).size,data.variantesRoupa.length)
for(const v of data.variantesRoupa){
 assert(data.guardaRoupa[v.base]?.n===v.n&&v.cor&&v.d&&data.fotos[v.p]&&data.origemFoto[v.p]?.startsWith('https://'),v.n)
 await sharp('assets/fotos/'+v.p+'.webp').resize(8).raw().toBuffer()
}
for(const x of data.guardaRoupa){
 assert(x.n&&x.c&&x.o&&x.d&&(!x.p||data.fotos[x.p]),x.n)
 if(x.set)assert(data.guardaRoupa.some(v=>v.n===x.set),x.set)
}
const ids=new Set(data.fichasCampo.map(a=>a.id))
assert.equal(ids.size,data.fichasCampo.length)
for(const [k,n] of Object.entries({fauna:178,peixes:30,armas:64,cavalos:71,plantas:43,equipamento:79,gangues:6,cartas:144})){
 const rows=data.fichasCampo.filter(a=>a.g===k)
 assert.equal(rows.length,n,k)
 if(k==='cavalos')assert.equal(new Set(rows.map(a=>a.breed)).size,19)
 if(k==='cartas')assert.equal(new Set(rows.map(a=>a.sub+'-'+a.num)).size,144)
 for(const a of rows){
 assert(a.info.length>=2&&a.n&&data.fotos[a.p]&&a.url.startsWith('https://'),a.id)
 if(a.stats)assert(a.stats.length===5&&a.stats.every(v=>v===null||Number.isFinite(v)&&v<=100&&v>=0))
 if(['cartas','plantas'].includes(k)||a.lg!=null||a.mail!=null)assert(data.locais.some(r=>r[8]===a.id),a.id+' sem destino')
 }
}
for(const r of data.locais)if(r[8])assert(ids.has(r[8])||/^breed-[0-9]+$/.test(r[8]),r[0])
for(const [k,n] of Object.entries({'Cartas de cigarros':144,'Ossos de dinossauro':30,'Gravuras rupestres':10,'Apanhadores de sonhos':20,'Animais lendários':16,'Peixes lendários':14,'Sepulturas':9}))assert.equal(data.locais.filter(r=>r[2]===k).length,n)
assert.equal(data.artigos.length,new Set(data.artigos.map(a=>a.title)).size)
for(const p of Object.keys(data.fotos))assert(fs.statSync('assets/fotos/'+p+'.webp').size>0)
for(const a of data.artigos){
 assert(data.fotos[a.pic]&&a.refs.length&&a.sections.length&&a.refs.every(i=>new URL(data.fontes[i][1]).protocol==='https:'))
 assert(data.temas.some(t=>t[0]===a.cat))
 for(const pic of data.galeriaArtigo[a.id]||[])if(typeof pic==='string')assert(data.fotos[pic])
}
for(const [,,,x,y,p,id] of data.locais)assert(x>0&&y>0&&x<100&&y<100&&(p&&data.fotos[p])&&data.artigos.some(a=>a.id===id))
for(const id of new Set(data.locais.map(row=>row[5]))) {
 const image=await sharp('assets/fotos/'+id+'.webp').resize(8).raw().toBuffer()
 assert(image.length>0,id)
}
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
 if(i>=2&&i<2+Math.ceil((pdf.numPages-1)/49))links+=(await page.getAnnotations()).filter(x=>x.dest).length
 if(name==='guia'&&[1,2,3,8,46,47,48,49,50,51,53,55,62,111,125,159,180,203].includes(i)||name!=='guia'&&[2,3,4,8,21].includes(i)){
 const viewport=page.getViewport({scale:1.06})
 const canvas=createCanvas(Math.ceil(viewport.width),Math.ceil(viewport.height))
 await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise
 fs.writeFileSync('tmp/pdfs/'+name+i+'.png',canvas.toBuffer('image/png'))
 }
 }
 console.log(name,pdf.numPages,'páginas,',links,'ligações no índice')
 assert.equal(links+1+Math.ceil(links/48),pdf.numPages)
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
