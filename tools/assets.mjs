import fs from 'node:fs'
import sharp from 'sharp'
import {icons} from '@iconify-json/game-icons'
fs.mkdirSync('assets/fontes',{recursive:true})
for(const [face,weights] of Object.entries({anton:[400],'barlow-condensed':[600,700],inter:[400,500,600,700]})){
 const src='node_modules/@fontsource/'+face+'/'
 fs.copyFileSync(src+'LICENSE','assets/fontes/'+face+'-LICENSE.txt')
 for(const w of weights)fs.copyFileSync(src+'files/'+face+'-latin-'+w+'-normal.woff2','assets/fontes/'+face+w+'.woff2')
}
const symbols={}
for(const name of 'western-hat crossed-pistols horse-head deer-head compass campfire two-coins poker-hand treasure-map horseshoe fishing-hook revolver'.split(' ')){
 symbols[name]='<svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">'+icons.icons[name].body+'</svg>'
}
for(const name of 'search bookmark bookmark-check settings sun moon map map-pin map-pinned menu user chevron-down chevron-up arrow-right arrow-left chevron-left chevron-right book-open book-marked download upload eye eye-off sliders-horizontal circle-check circle-help circle-play x check clock history expand shrink zoom-in zoom-out plus minus trash-2 file-text triangle-alert flame route binoculars crosshair target heart zap info list-checks list-filter repeat share-2 notebook-pen external-link refresh-cw shield compass navigation bookmark-plus telescope star play circle-arrow-right circle-arrow-left keyboard mouse gamepad-2 move-right house layers library-big trophy chart-no-axes-column-increasing scroll-text type backpack'.split(' ')){
 const svg=fs.readFileSync('node_modules/lucide-static/icons/'+name+'.svg','utf8')
 symbols[name==='compass'?'nav-compass':name]=svg.slice(svg.indexOf('<svg')).replace('<svg','<svg aria-hidden="true"').replace(/\s+/g,' ')
}
fs.writeFileSync('assets/icons.js','const icons = '+JSON.stringify(symbols))
fs.copyFileSync('node_modules/lucide-static/LICENSE','assets/lucide-LICENSE.txt')
const logo=fs.readFileSync('assets/estrela.svg','utf8')
for(const width of [192,512])await sharp(Buffer.from(logo)).resize(width).png().toFile('assets/icon-'+width+'.png')
let seed=7351
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const w=680,h=320
const pixels=Buffer.alloc(w*h*4)
for(let i=0;i<w*h;i++)pixels.set([255,255,255,rand()*255],i*4)
await sharp(pixels,{raw:{width:w,height:h,channels:4}}).png().toFile('assets/papel.png')
pixels.fill(255)
for(let i=0;i<4200;i++){
 const k=Math.floor(rand()*w*h),r=rand()**8*2.4+.25
 for(let a=-3;a<4;a++)for(let b=-3;b<4;b++)if(a*a+b*b<r*r*rand()*2)pixels[(k+a*w+b)*4+3]=rand()*145
}
await sharp(pixels,{raw:{width:w,height:h,channels:4}}).png().toFile('assets/tinta.png')
const pts=Array.from({length:1200},(_,i)=>i+','+Math.round(15+Math.sin(i*.03)*2+5*rand()+Math.sin(i*.12)*rand()*3-(rand()**8)*10)).join(' ')
fs.writeFileSync('assets/recorte.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 35" preserveAspectRatio="none"><polygon points="0,35 '+pts+' 1200,35" /></svg>')
fs.writeFileSync('assets/efeitos.css',':root{--tinta:url(data:image/png;base64,'+fs.readFileSync('assets/tinta.png').toString('base64')+');--recorte:url(data:image/svg+xml;base64,'+fs.readFileSync('assets/recorte.svg').toString('base64')+')}')
