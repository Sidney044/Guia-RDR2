import sharp from 'sharp'
import fs from 'node:fs'
import {browser} from './browser.mjs'
import {pathToFileURL} from 'node:url'
const ver=JSON.parse(fs.readFileSync('package.json')).version
const b=await browser()
try{
const p=await b.newPage()
await p.goto(pathToFileURL('index.html').href)
await p.addStyleTag({url:new URL('print.css',import.meta.url).href})
fs.mkdirSync('livros',{recursive:true})
fs.mkdirSync('tmp/pdfs',{recursive:true})
await sharp('assets/oeste.svg',{density:1000}).jpeg({quality:90}).toFile('tmp/pdfs/mapa.jpg')
const imagens=await p.evaluate(()=>fichasCampo.map(a=>a.p))
for(let i=0;i<imagens.length;i+=6)await Promise.all(imagens.slice(i,i+6).map(id=>sharp('assets/fotos/'+id+'.webp').resize(320,235,{fit:'inside',withoutEnlargement:true}).flatten({background:'#29231e'}).jpeg({quality:80}).toFile('tmp/pdfs/'+id+'.jpg')))
for(const type of ['guia','sem-spoilers','atlas','listas']){
 const result=await p.evaluate(async({type,ver})=>{
 const safe=type==='sem-spoilers',all=type==='guia'||safe
 const title=edicoes.find(x=>x[0]===type)[1]
 const folhas=[]
 const add=(sec,t,body,id='')=>folhas.push({sec,t,body,id})
 const table=(heads,rows)=>`<table><thead><tr>${heads.map(n=>'<th>'+n+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table>`
 const blocos=(data)=>data.map(([t,p])=>`<section><h3>${t}</h3><p>${p}</p></section>`).join('')
 const checklist=(obj)=>Object.entries(obj).map(([nome,itens])=>`<section><h3>${nome}</h3>${itens.map((s,i)=>`<div class="task"><i></i>${pad(i+1)} &nbsp; ${s}</div>`).join('')}</section>`).join('')
 const artigosLivro=temas.flatMap(([k])=>artigos.filter(a=>a.cat===k&&(!safe||![26,27,28,37].includes(a.id)))).sort((a,b)=>a.id===31?-1:b.id===31?1:0)
 if(all){
 for(const a of artigosLivro){
 add(category(a.cat)[1],a.title,`<div class="label">${cap(a.chapter)} &nbsp; / &nbsp; ${levels[a.level]}</div>${blocos(a.sections)}<div class="ref">Consulta · ${a.refs.map(i=>`<a href="${fontes[i][1]}">${fontes[i][0]}</a>`).join(' &nbsp; • &nbsp; ')}</div>`,a.id)
 }
 add('Compêndio','Controlos',table(['Acção',...dispositivos],controlos))
 for(const [k,c] of Object.entries(catalogos)){
 add('Compêndio','Comparar '+k,`<p>Escala GTABase de 0 a 100, antes de melhorias. Os valores servem para comparar opções do mesmo tipo.</p>`+table(['Nome',...c.labels],c.rows.map(r=>[r[0],...r[1]]))+blocos(c.rows.map(([t,,d,x])=>[t+' · '+d,x])))
 }
 add('Compêndio','A caça perfeita',table(['Espécie','Nome original','Onde procurar','Arma'],animais.map(r=>r.slice(0,4)))+blocos(Object.entries(municao)))
 add('Compêndio','Animais lendários',table(['Animal','Território'],lendarios)+blocos(artigo(11).sections.slice(0,2)))
 add('Compêndio','Pesca lendária',table(['Peixe','Local','Amostra especial'],peixes)+blocos([artigo(13).sections[0],artigo(13).sections.at(-1)]))
 add('Compêndio','Materiais e receitas',`<p>Acrescenta uma pele perfeita de veado a cada linha. Para as sete bolsas, conta com 21 peles. Se já entregaste três de veado, só faltam quatro dessa espécie.</p>`+table(['Bolsa','Condição','Outras peles'],bolsas.map(([n,d,x,y])=>[n,d,animais[x][0]+' e '+animais[y][0]]))+'<h3>Uma dose de cada receita</h3>'+table(['Produto','Ingredientes','Utilização'],receitas.map(([t,d,...it])=>[t,it.join(' + '),d])))
 add('Compêndio','Póquer resolvido','<p>As duas primeiras cartas são as tuas. As restantes pertencem à mesa. Em cada exemplo, tenta identificar a melhor mão de cinco antes de leres a resposta.</p>'+blocos(pokerHands.map(([t,c,r])=>[c.replaceAll('♠','♤').replaceAll('♣','♧'),t+' · '+r])))
 }
 const lotes=(rows,n)=>Array.from({length:Math.ceil(rows.length/n)},(_,i)=>rows.slice(i*n,(i+1)*n))
 const sheetMap=rows=>{
 const prev=[]
 const pins=rows.map(([, , ,x,y],i)=>{
 let u=x,v=y
 for(let j=0;j<180&&prev.some(([a,b])=>Math.hypot((a-u)*6.6,(b-v)*4.95)<18);j++){
 const radius=1.4+.12*j
 u=Math.min(98,Math.max(2,x+radius*Math.cos(2.4*j)))
 v=Math.min(97,Math.max(3,y+radius*1.33*Math.sin(2.4*j)))
 }
 prev.push([u,v])
 return `<line x1="${x}%" y1="${y}%" x2="${u}%" y2="${v}%" stroke="#972d21"/><circle cx="${x}%" cy="${y}%" r="2" fill="#972d21"/>`
 })
 return `<div class="map campoMap"><img src="tmp/pdfs/mapa.jpg"><svg>${pins.join('')}</svg>${prev.map(([u,v],i)=>`<b style="left:${u}%;top:${v}%">${i+1}</b>`).join('')}</div>`
 }
 if(type!=='listas'){
 const sedes=locais.filter(r=>['Cidades','Vilas','Estações'].includes(r[2]))
 add('Atlas','Mapa do Oeste',sheetMap(sedes)+`<p>Os números identificam destinos na legenda. As estradas e o caminho-de-ferro orientam a viagem. As margens são esquemáticas. Consulta a aplicação para ampliar cada zona.</p><div class="cols">${sedes.map((r,i)=>`<div class="task">${i+1} · ${esc(r[0])} · ${r[1]}</div>`).join('')}</div>`)
 for(const group of lotes(Object.entries(regioes).filter(([name])=>!safe||name!=='Guarma'),2)){
 add('Atlas',group.map(x=>x[0]).join(' e '),group.map(([n,[p,z,d,e]])=>`<section class="territorio"><h3>${n} · ${z}</h3>${p?imagem(p,n):''}<p>${d} ${e}</p></section>`).join(''))
 }
 const maps=['Animais lendários','Peixes lendários','Cavalos selvagens','Estábulos','Receptadores','Armadilheiros','Ossos de dinossauro','Gravuras rupestres','Apanhadores de sonhos','Cartas de cigarros','Armas gratuitas','Armas raras','Barras de ouro','Tesouros','Pontos de interesse','Esconderijos','Missões secundárias','Sepulturas']
 for(let k of maps){
 if(safe&&maps.indexOf(k)>=9)continue
 const data=locais.filter(a=>a[2]===k)
 if(k==='Cartas de cigarros')data.sort((x,y)=>Number(x[8].slice(1))-Number(y[8].slice(1)))
 const blocks=lotes(data,k==='Cartas de cigarros'?12:16)
 for(const [j,items] of blocks.entries()){
 const card=k==='Cartas de cigarros'
 const title=card?'Cartas · '+indice.get(items[0][8]).sub:k+(blocks.length>1?' · '+(j+1):'')
 add('Atlas',title,sheetMap(items)+`<p>${dicasMapa[k]||'Os símbolos marcam áreas de procura. Usa Eagle Eye para procurar pistas.'}</p><div class="cols legendas">${items.map(([n,r,,,,,,d,f],i)=>`<div class="task"><strong>${i+1}</strong> ${esc(card?indice.get(f).en+' · '+d:n+' · '+r)}</div>`).join('')}</div>`)
 }
 }
 add('Atlas','Como ler a quadrícula',`<div class="map campoMap grelhaLivro"><img src="tmp/pdfs/mapa.jpg"><div>${Array.from({length:108},(_,i)=>'<b>'+String.fromCharCode(65+i%12)+(Math.floor(i/12)+1)+'</b>').join('')}</div></div><p>As letras de A a L marcam colunas de oeste para leste. Os números de 1 a 9 marcam linhas de norte para sul. J4 fica na décima coluna da quarta linha.</p><h3>Fontes e precisão</h3><p>Vias e habitats de Jean Ropke e colaboradores. Locais de RDR2 Map. Os habitats são indicativos. Imagens e desenhos da Rockstar Games via GTABase e RaidDex. Consulta o guia portátil para as referências por ficha.</p>`)
 for(const k of ['fauna','plantas']){
 const info=coleccao(k).filter(a=>!safe||!a.info[0][1].includes('Guarma')).map(a=>[a.n,[...new Set(marcadoresFicha(a).map(i=>grelhaMapa(...pontoXY(i))))].sort().join(' · ')||'Guarma · consultar o guia regional'])
 for(let [q,rows] of lotes(info,17).entries())add('Quadrícula',secoes[k]+' · zonas '+(q+1),table(['Entrada','Quadrículas do atlas'],rows))
 }
 }
 if(type==='guia'){
 for(let [k,n] of Object.entries(secoes)){
 const rows=coleccao(k)
 for(const [j,items] of lotes(rows,6).entries()){
 const content=items.map(a=>{
 const pin=locais.find(x=>x[8]===a.id)
 let text=k==='fauna'?[a.w,a.lg!=null?a.info[3][1]:a.info[0][1],a.info.find(x=>x[0]==='Materiais')?.[1]]:k==='cartas'?[a.sub+' · '+a.num,pin[1]+' · '+pin[7]]:k==='armas'||k==='cavalos'?[a.info[0][1],a.info[2][1],catalogos[k].labels.map((l,i)=>l+' '+(a.stats[i]??'—')).join(' · ')]:a.info.slice(0,2).map(x=>x[1])
 return `<section class="printRow"><img src="tmp/pdfs/${a.p}.jpg"><div><h3>${esc(a.n)}</h3><p>${esc([a.en!==a.n?a.en:'',...text].filter(Boolean).join(' · '))}</p></div></section>`
 }).join('')
 add('Fichas ilustradas',n+' · '+pad(1+j*6)+' a '+pad(j*6+items.length),content)
 }
 }
 }
 if(type==='listas')for(let [k,n] of Object.entries(secoes)){
 for(const [i,items] of lotes(coleccao(k),52).entries())add('Compêndio',n+' · '+(i+1),`<div class="cols">${items.map(a=>`<div class="task"><i></i>${esc(a.n)}</div>`).join('')}</div>`)
 }

 if(type!=='atlas'){
 add('Listas','Aprendizagem',checklist({'Metas pessoais':metas}))
 add('Listas','Roteiros',`<div class="cols">${checklist(Object.fromEntries(trajetos.map(([n,...it])=>[n,it])))}</div>`)
 add('Listas','Conclusão a 100%',`<div class="cols">${checklist(objetivos)}</div><p>Confere o resultado em Pausa › Progresso › Conclusão total.</p>`)
 const ch=Object.entries(desafios)
 for(let i=0;i<ch.length;i+=3)add('Listas','Desafios · '+(i/3+1),checklist(Object.fromEntries(ch.slice(i,i+3))))
 if(!safe)for(let i=0;i<8;i+=2)add('Listas','Missões · '+cap(i+1)+' e '+cap(i+2),`<p>Inclui missões opcionais e agrupa algumas partes. A ordem pode variar com os marcadores disponíveis.</p><div class="cols">${checklist({[cap(i+1)]:missoes[i],[cap(i+2)]:missoes[i+1]})}</div>`)
 add('Listas','Caça e pesca',`<div class="cols">${checklist({'Animais lendários':lendarios.map(r=>r[0]),'Peixes para Gill':peixes.map(r=>r[0])})}</div>`)
 }
 if(all)add('Apêndice','Glossário e fontes',blocos([['Núcleo e anel','O centro representa a reserva. O contorno mostra a energia imediatamente disponível.'],['Fence, Trapper e Pearson','O receptador compra ouro e valores. O armadilheiro usa peles para vestuário. Pearson fabrica bolsas.'],['Gravação manual','Cópia da partida guardada numa ranhura escolhida por ti. Mantém mais de uma.']])+fontes.map(([n,url],i)=>`<div class="task"><a href="${url}">${pad(i+1)} &nbsp; ${n}</a></div>`).join(''))
 const gruposIndice=lotes(folhas,48),primeira=2+gruposIndice.length
 const total=folhas.length+primeira-1
 const toc=gruposIndice.map((chunk,j)=>`<div class="sheet" id="indice${j}"><div class="kicker">Guia do Oeste · ${title}</div><h1>Índice · ${j+1} / ${gruposIndice.length}</h1>
 <p>Escolhe um título para abrir a página. O cabeçalho permite regressar a este índice. ${safe?'Sem soluções de tesouros ou lista de missões.':'Inclui pistas, locais e nomes de missões.'}</p>
 <div class="toc">${chunk.map(({t},i)=>`<a href="#f${j*48+i}"><b>${pad(j*48+i+primeira)}</b> ${esc(t)}</a>`).join('')}</div>
 <div class="num">${pad(j+2)} / ${total}</div></div>`).join('')

 document.body.className='book'
 document.title='Guia do Oeste · '+title
 document.body.innerHTML=`<div class="sheet front"><div class="kicker">1899 &nbsp; / &nbsp; Modo História</div><div class="frontTitle">Red Dead<br>Redemption <b>2</b></div><div class="art"></div><h1>${title}</h1><p>Guia do Oeste &nbsp; • &nbsp; Português de Portugal</p><div class="num">Edição ${ver} &nbsp; / &nbsp; ${new Date().toLocaleDateString('pt-PT')}</div></div>
`+toc+folhas.map(({sec,t,body,id},i)=>`<div id="f${i}" class="sheet" data-id="${id}"><div class="kicker"><a href="#indice${Math.floor(i/48)}">Guia do Oeste &nbsp; / &nbsp; ${sec}</a></div><h1>${t}</h1><div class="body">${body}</div><div class="num"><span>RDR2 &nbsp; / &nbsp; v${ver}</span>${pad(i+primeira)} / ${total}</div></div>`).join('')
 await document.fonts.ready
 await Promise.all([...document.images].map(im=>im.decode()))
 for(const s of $$('.sheet:not(.front)')){
 const last=s.children[s.children.length-2]
 let z=1
 while(last.getBoundingClientRect().bottom>$('.num',s).getBoundingClientRect().top-14&&z>.76){
 z-=.02;last.style.zoom=z
 }
 if(z<=.76)throw Error('Página demasiado cheia '+s.id+' '+$('h1',s).innerText)
 }
 return {total,ids:folhas.map(f=>f.id).filter(Boolean),expected:all?artigosLivro.map(a=>a.id):[]}
 },{type,ver})
 const file='livros/'+type+'.pdf'
 await p.pdf({path:file,preferCSSPageSize:true,printBackground:true,tagged:true,outline:true})
 fs.writeFileSync('tmp/pdfs/'+type+'.json',JSON.stringify(result))
 console.log(file,result.total,'páginas')
}
}finally{await b.close()}
