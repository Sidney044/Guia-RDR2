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
 if(type!=='listas'){
 const places=locais.filter(r=>!safe||r[2]!=='Tesouro')
 add('Atlas','Mapa do Oeste',`<div class="map"><img src="assets/atlas.svg">${places.map((r,i)=>`<b style="left:${r[3]}%;top:${r[4]}%">${i+1}</b>`).join('')}</div><p>Esquema de orientação sem escala. Segue as estradas no mapa do jogo. Os números remetem para a página seguinte.</p><div class="cols">${places.map((r,i)=>`<div class="task">${i+1} &nbsp; ${r[0]} · ${r[1]}</div>`).join('')}</div>`)
 add('Atlas','Destinos',table(['N.º','Local','Ponto de referência'],places.map((r,i)=>[i+1,r[0],r[6]])))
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
 const total=folhas.length+2
 const toc=folhas.map(({t},i)=>`<a href="#f${i}"><b>${pad(i+3)}</b> ${t}</a>`).join('')
 document.body.className='book'
 document.title='Guia do Oeste · '+title
 document.body.innerHTML=`<div class="sheet front"><div class="kicker">1899 &nbsp; / &nbsp; Modo História</div><div class="frontTitle">Red Dead<br>Redemption <b>2</b></div><div class="art"></div><h1>${title}</h1><p>Guia do Oeste &nbsp; • &nbsp; Português de Portugal</p><div class="num">Edição ${ver} &nbsp; / &nbsp; ${new Date().toLocaleDateString('pt-PT')}</div></div>
 <div class="sheet" id="indice"><div class="kicker">Guia do Oeste · ${title}</div><h1>Índice</h1><p>Escolhe um título para ir à página. Usa o cabeçalho para regressar ao índice. ${all?'Começa pelo tutorial e avança ao teu ritmo.':''} ${safe?'Esta edição omite os segredos e o índice das missões.':'Atenção a pistas, localizações e nomes de missões.'}</p><div class="toc">${toc}</div><div class="num">02 / ${total}</div></div>`+folhas.map(({sec,t,body,id},i)=>`<div id="f${i}" class="sheet" data-id="${id}"><div class="kicker"><a href="#indice">Guia do Oeste &nbsp; / &nbsp; ${sec}</a></div><h1>${t}</h1><div class="body">${body}</div><div class="num"><span>RDR2 &nbsp; / &nbsp; v${ver}</span>${pad(i+3)} / ${total}</div></div>`).join('')
 await document.fonts.ready
 await Promise.all([...document.images].map(im=>im.decode()))
 for(const s of $$('.sheet:not(.front)')){
 const last=s.children[s.children.length-2]
 let z=1
 while(last.getBoundingClientRect().bottom>$('.num',s).getBoundingClientRect().top-14&&z>.76){
 z-=.02;last.style.zoom=z
 }
 if(z<=.76)throw Error('Página demasiado cheia '+s.id)
 }
 return {total,ids:folhas.map(f=>f.id).filter(Boolean),expected:all?artigosLivro.map(a=>a.id):[]}
 },{type,ver})
 const file='livros/'+type+'.pdf'
 await p.pdf({path:file,preferCSSPageSize:true,printBackground:true,tagged:true,outline:true})
 fs.writeFileSync('tmp/pdfs/'+type+'.json',JSON.stringify(result))
 console.log(file,result.total,'páginas')
}
}finally{await b.close()}
