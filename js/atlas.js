const locais=marcadores
const locaisIndex=locais.map((_,i)=>i)
const nomesMapa=locais.map(([n,r,t,,,,,,id])=>limpar([n,r,t,indice.get(id)?.en||''].join(' ')))
const tipos=[...new Set(locais.map(a=>a[2]))].sort((a,b)=>a.localeCompare(b,'pt'))
const principais=['Cidades','Vilas','Povoações','Acampamentos','Lagos','Estações','Cavalos selvagens']
const regioes={
 'Ambarino':['ft16','Grizzlies West e East','Leva um conjunto de Inverno de Colter até Lake Isabella. Na neve, segue os rastos e conserva a resistência do cavalo. O caminho para Wapiti passa perto de Cotorra Springs.','Procura bisontes, uapitis e ginseng. Antes de subir, compra provisões em Valentine. Depois da caçada de Hosea, regressa a O’Creagh’s Run e segue para o leste.'],
 'New Hanover':['ft12','The Heartlands, Cumberland Forest e Roanoke Ridge','As pradarias de Valentine ligam as quintas de Emerald Ranch às minas de Annesburg. Leva roupa temperada e guarda uma opção quente para norte.','No capítulo 2 percorre Horseshoe Overlook, Valentine, Flatneck e Emerald Ranch. Colhe mil-folhas e estuda os veados. No nordeste, segue os trilhos com atenção às emboscadas dos Murfree.'],
 'West Elizabeth':['ft1','Big Valley, Great Plains e Tall Trees','Os pinhais e as montanhas em redor de Strawberry dão lugar a planícies perto de Blackwater. Combina roupa temperada com um conjunto para o frio.','Segue de Strawberry a Owanjila para observar castores. Procura a norte amoras e pumas. Reserva Blackwater e Tall Trees para o epílogo e vigia as emboscadas dos Skinner.'],
 'Lemoyne':['ft7','Scarlett Meadows, Bayou Nwa e Bluewater Marsh','Dos campos em redor de Rhodes às docas industriais de Saint Denis, usa roupa leve. Nas plantações, evita as patrulhas dos Lemoyne Raiders.','Parte de Rhodes para o mercado de Saint Denis e compra amostras em Lagras. Procura orquídeas nas árvores e garças na água. Mantém a montada longe dos jacarés.'],
 'New Austin':['ft0','Hennigan’s Stead, Cholla Springs, Rio Bravo e Gaptooth Ridge','Planeia esta travessia no epílogo. Leva roupa para o calor e provisões de Blackwater até MacFarlane’s Ranch. Os Del Lobo ocupam vários fortes e minas.','Segue por Armadillo e Tumbleweed. Aproveita para estudar o tatu e colher sálvia-vermelha. Desce a Rio Bravo para as caçadas lendárias.'],
 'Guarma':['ft2','Aguasdulces e arroio de la Víbora','Área separada do continente, com acesso limitado à passagem pelo capítulo 5. O clima é tropical. Não contes com os estábulos ou o comércio habituais.','Quando recuperares o controlo, estuda as araras e o atobá no céu. Percorre a margem perto do acampamento à procura das jibóias. As missões podem encerrar a exploração. Guarda antes de prosseguir.']
}
const visivel=i=>{
 const a=locais[i]
 if(!a||a[10]===3&&(user.calmo||user.spoiler<3))return false
 if(a[10]===2&&user.spoiler<2)return false
 if(a[10]===1&&user.spoiler<3&&!(user.spoiler===1&&a[9]<=user.cap))return false
 return true
}
const locaisPorFicha=new Map()
for(const i of locaisIndex){
 const id=locais[i][8]
 if(!id)continue
 if(!locaisPorFicha.has(id))locaisPorFicha.set(id,[])
 locaisPorFicha.get(id).push(i)
}
function marcadoresFicha(a){
 const exactos=locaisPorFicha.get(a.id)||[]
 if(a.g==='cavalos'){
 const capitulo=a.info[0][1]
 const est=locaisIndex.filter(i=>locais[i][2]==='Estábulos'&&capitulo.includes(locais[i][0].split(' · ')[1]))
 if(est.length||exactos.length)return [...new Set([...exactos,...est])]
 if(a.en.includes('Buell'))return [12]
 if(a.en.includes('Raven Black'))return [3]
 return locaisPorFicha.get('breed-'+a.breed)||[]
 }
 if(exactos.length)return exactos
 if(a.g==='armas'&&a.info[2][1].startsWith('$')){
 const cerca=['w11','w15','w17','w20','w22','w35','w55','w56'].includes(a.id)
 return locaisIndex.filter(i=>cerca?locais[i][2]==='Receptadores'&&locais[i][11]!==60777:locais[i][2]==='Armeiros'&&(!['w34','w32'].includes(a.id)||locais[i][11]===7))
 }
 if(a.g==='equipamento'){
 if(a.sub==='Bolsa')return [4]
 if(a.sub==='Porte de armas')return locaisIndex.filter(i=>locais[i][2]===(a.n.startsWith('Upgraded')?'Armeiros':'Armadilheiros'))
 if(['Amuleto','Talismã'].includes(a.sub)&&!['e15','e16','e38'].includes(a.id))return locaisIndex.filter(i=>locais[i][2]==='Receptadores'&&locais[i][11]!==60777)
 }
 return []
}
const guarmaIds=['a36','a78','a147','a132','a128','a129','a160']
function chegada(i){
 const [,,tipo,x,y]=locais[i]
 const referencias=locaisIndex.filter(j=>j!==i&&['Estações','Vilas','Cidades','Povoações'].includes(locais[j][2])&&visivel(j))
 const distancia=j=>Math.hypot((x-locais[j][3])*4/3,y-locais[j][4])
 const j=referencias.reduce((a,b)=>distancia(a)<distancia(b)?a:b)
 const [n,,,u,v]=locais[j]
 const direccao=['este','sudeste','sul','sudoeste','oeste','noroeste','norte','nordeste'][(Math.round(Math.atan2(y-v,(x-u)*4/3)*4/Math.PI)+8)%8]
 const frase=distancia(j)<.8?'Nas imediações de '+n+'.':'A '+direccao+' de '+n+'.'
 return `<p class="orientacao">${esc(frase)} ${link('mapa/'+j,'Ver referência','map-pin')}</p>`
}


let local=3,zoom=1,dx=0,dy=0,listaMapa=[],filtroMapa='',tipoMapa='principal',regiaoMapa='',estadoMapa='',alvo='',rotaVisivel=true
let ocultas=new Set(),mapObs
const pontoXY=i=>locais[i].slice(3,5)
const nomesReg=Object.keys(regioes)
const escalaMapa=()=>Math.max(1,Math.min(80,zoom))
function mapaDetalhe(){
 const d=locais[local]
 if(!d||!listaMapa.includes(local))return `<h3>Sem resultados</h3><p>Altera os filtros ou verifica as preferências de spoilers e conteúdo perturbador.</p>`+btn('limpaMapa','Repor filtros','refresh-cw','btn')
 const [nome,reg,t,x,y,pic,id,desc,fid,capitulo,,source,tipoFoto]=d
 const legendaFoto=({Recolha:"Captura do ponto de recolha",Pormenor:"Pormenor do local · recolha de uma carta",Local:"Vista do local ou do acesso",Zona:"Vista de referência da zona",Tema:"Exemplo do tema · a vista pode ser de outro local",Pessoa:"Pessoa procurada",Missão:"Imagem da missão",Percurso:"Etapa do percurso"})[tipoFoto] || (fid?'Imagem do compêndio · referência do alvo':'Imagem de referência')
 const a=indice.get(fid),r=regioes[reg],texto=desc||dicasMapa[t]||''
 const sobre=a&&(t==='Fauna'?a.w:t==='Plantas'?a.info[0][1]:t==='Cartas de cigarros'?a.info[0][1]:'')
 const pos=user.rota.indexOf(local)
 return `<div class="tagMapa"><small>${reg} · ${t}</small>${btn('marcaMapa',marked('local-'+local)?'Retirar dos favoritos':'Guardar local',marked('local-'+local)?'bookmark-check':'bookmark')}</div>
 <h3>${esc(nome)}</h3>${pic?`<button class="localfoto" data-act="foto:${pic}">${imagem(pic,fotos[pic])}</button><small class="legenda">${legendaFoto?'<strong>'+legendaFoto+'</strong><br>':''}${esc(fotos[pic])}</small>`:''}
 <p>${esc(texto)} ${sobre?esc(sobre):''}</p>
 ${chegada(local)}<p class="indicacao">${cap(capitulo)} · ${grelhaMapa(x,y)} · ${t==='Fauna'||t==='Plantas'||t.includes('lendários')||t==='Cavalos selvagens'?'Zona de procura':'Referência aproximada'}</p>
 <div class="actions">${a?link(fichaUrl(a),'Abrir ficha','book-open'):fid.startsWith('breed-')?btn('verRaca', 'Ver pelagens','book-open','btn'):''}${link('artigo/'+id,'Ler guia')}</div>
 ${check('v'+local,'Já visitei')}<div class="actions">${btn('rota',pos>=0?'Retirar da rota':'Adicionar à rota','route','btn')}${btn('focar','Centrar no local','map-pin')}</div>
 ${r?`<details class="zonaInfo"><summary>Guia de ${reg}</summary><h3>${r[1]}</h3><p>${r[2]}</p><p>${r[3]}</p></details>`:''}
 <a class="more fonteMapa" href="${source?'https://rdr2map.com/?locationIds='+source:'https://github.com/jeanropke/RDOMap/tree/master/data'}" target="_blank" rel="noreferrer">Referência cartográfica ${ic('external-link')}</a>`
}
function grelhaMapa(x,y){return String.fromCharCode(65+Math.floor(x*.12))+(Math.floor(y*.09)+1)}
const opMapa=(v,t,k)=>`<option value="${esc(v)}" ${v===k?'selected':''}>${esc(t)}</option>`
function atlas(){
 const target=indice.get(param)
 if(target){alvo=target.id;tipoMapa=regiaoMapa=estadoMapa=filtroMapa='';ocultas.clear();local=marcadoresFicha(target).find(visivel)??-1;zoom=4}
 else if(param&&/^\d+$/.test(param)&&visivel(+param)){local=+param;alvo=tipoMapa=filtroMapa=regiaoMapa=estadoMapa='';ocultas.clear();zoom=6}
 else if(!param&&alvo){alvo='';tipoMapa='principal';zoom=1}
 return `<div class="wrap zone mapaZona">${heading('Atlas do Oeste',link('livros','Atlas em PDF'))}
 <p>Arrasta para explorar. Usa a roda do rato para ampliar. As estradas são traçadas a partir de dados geográficos do jogo. Os rios e margens são esquemáticos. Os círculos numerados agrupam locais próximos.</p>
 <div class="filters"><label class="input">${ic('search')}<input id="buscarMapa" value="${esc(filtroMapa)}" type="search" placeholder="Local, carta ou espécie…" aria-label="Pesquisar no mapa"></label>
 <select id="tipoMapa" aria-label="Tipo de local">${opMapa('principal','Destinos principais',tipoMapa)+opMapa('','Todas as categorias',tipoMapa)+tipos.map(t=>opMapa(t,t,tipoMapa)).join('')}</select>
 <select id="regiaoMapa" aria-label="Região">${opMapa('','Todas as regiões',regiaoMapa)+nomesReg.slice(0,5).map(t=>opMapa(t,t,regiaoMapa)).join('')}</select>
 <select id="estadoMapa" aria-label="Estado dos locais">${['Todos os locais','Por visitar','Já visitados','Favoritos','Na rota'].map((t,i)=>opMapa(i?String(i):'',t,estadoMapa)).join('')}</select>${btn('limpaMapa','Repor filtros','refresh-cw')}</div>
 <details class="camadas"><summary>Mostrar ou esconder categorias</summary><div>${tipos.map((t,i)=>`<label><input type="checkbox" data-camada="${i}" ${ocultas.has(t)?'':'checked'}> ${t}</label>`).join('')}</div></details>
 <div class="buscaDestino"><small id="qtdMapa" aria-live="polite"></small><select id="local" aria-label="Ir para local"></select>${btn('perfil','Spoilers','settings','btn')}</div>
 <div class="atlas"><div class="mapFrame" tabindex="0" aria-label="Atlas. Usa as setas para deslocar e mais ou menos para ampliar."><div id="mapa"></div><svg id="linhaRota" aria-hidden="true"></svg><div id="pins"></div>
 <div class="mapButtons">${btn('zoom','Ampliar mapa','plus')}${btn('out','Reduzir mapa','minus')}${btn('centrar','Ver o mapa inteiro','refresh-cw')}<b id="escala"></b></div></div><div class="paper" id="detalhe"></div></div>
 <div id="minhaRota"></div>
 ${heading('Guia das regiões')}<div class="regioes">${nomesReg.map(t=>{
 let [p,n,d,e]=regioes[t]
 return `<details class="zonaInfo paper" ${t==='Guarma'&&param==='ilha'?'open id="ilha"':''}><summary>${t}</summary>${p?`<button class="localfoto" data-act="foto:${p}">${imagem(p,fotos[p],'loading="lazy"')}</button>`:''}<h3>${n}</h3><p>${d}</p><p>${e}</p>${t==='Guarma'?guarmaIds.map(id=>link(fichaUrl(indice.get(id)),indice.get(id).n)).join('<br>'):btn('regiao:'+nomesReg.indexOf(t),'Explorar região','map-pin','btn')}</details>`
 }).join('')}</div></div>`
}
function actualizarRota(){
 const lista=user.rota.filter(visivel)
 $('#minhaRota').innerHTML=heading('A minha rota',btn('linha',rotaVisivel?'Ocultar linha':'Mostrar linha','route','btn'))+`<p>${lista.length?'A linha une as paragens pela ordem escolhida. Segue as estradas do jogo para contornar obstáculos.':'Adiciona um local para começar a planear a viagem.'}</p><div class="paragens">${lista.map((id,i)=>`<div>${btn('pin:'+id,(i+1)+' · '+esc(locais[id][0]),'map-pin','btn')}${i?btn('subir:'+id,'Antecipar paragem','arrow-left'):''}${i<lista.length-1?btn('descer:'+id,'Adiar paragem','arrow-right'):''}${btn('excluir:'+id,'Retirar da rota','x')}</div>`).join('')}</div>`
}
function dimensoes(){
 const frame=$('.mapFrame'),w=frame.clientWidth,h=frame.clientHeight,b=Math.min(w,h*4/3)
 return {w,h,b,W:b*zoom,H:b*zoom*.75}
}
function posicionar(){
 if(!$('.mapFrame'))return
 const {w,h,b,W,H}=dimensoes()
 dx=W<w?(w-W)/2:Math.min(0,Math.max(dx,w-W))
 dy=H<h?(h-H)/2:Math.min(0,Math.max(dy,h-H))
 const el=$('#mapa')
 el.style.width=b+'px';el.style.height=b*.75+'px'
 el.style.transform=`translate(${dx}px,${dy}px) scale(${zoom})`
 $('#escala').textContent=+zoom.toFixed(1)+'×'
 const xy=i=>[dx+W*locais[i][3]/100,dy+H*locais[i][4]/100]
 const grupos=new Map(),cel=zoom>=24?21:zoom>7?31:44
 for(const i of listaMapa){
 const [x,y]=xy(i)
 if(x<-20||y<-20||x>w+20||y>h+20)continue
 const key=Math.floor((x-dx)/cel)+'-'+Math.floor((y-dy)/cel)
 if(!grupos.has(key))grupos.set(key,[])
 grupos.get(key).push(i)
 }
 $('#linhaRota').innerHTML=rotaVisivel?`<polyline fill="none" stroke="#a62919" stroke-width="3" stroke-dasharray="6 4" points="${user.rota.filter(visivel).map(i=>xy(i).join(',')).join(' ')}"/>`:''
 let pins=''
 for(let ids of grupos.values()){
 const selected=ids.includes(local),i=selected?local:ids[0],[x,y]=xy(i),name=locais[i][0],multi=ids.length>1
 const a=selected?'escolhido':marked('v'+i)?'feito':''
 pins+=`<button style="left:${x}px;top:${y}px" class="ponto ${a} ${multi?'conjunto':''}" title="${esc(name)}${multi?' · '+ids.length+' locais':''}" data-act="${multi?'grupo':'pin'}:${i}" data-grupo="${ids.join(',')}" aria-label="${esc(name)}${multi?' · ampliar grupo de '+ids.length:''}">${multi?ids.length:marked('local-'+i)?'★':marked('v'+i)?'✓':'•'}</button>`
 }
 $('#pins').innerHTML=pins
}
function centro(){
 const {w,h,W,H}=dimensoes(),[x,y]=locais[local]?pontoXY(local):[50,50]
 dx=w/2-W*x/100;dy=h/2-H*y/100;posicionar()
}
function aproximar(factor,x,y){
 const {w,h}=dimensoes(),antes=zoom
 x??=w/2;y??=h/2;zoom=Math.min(80,Math.max(1,zoom*factor))
 dx=x-(x-dx)*zoom/antes;dy=y-(y-dy)*zoom/antes
 posicionar()
}
function mostraPontos(foco=true){
 const escolhido=indice.get(alvo),scope=escolhido?marcadoresFicha(escolhido):locaisIndex
 listaMapa=scope.filter(i=>{
 const [,r,t]=locais[i]
 return visivel(i)&&!ocultas.has(t)&&(!tipoMapa||(tipoMapa==='principal'?principais.includes(t):tipoMapa===t))&&(!regiaoMapa||r===regiaoMapa)&&(!filtroMapa||bate(nomesMapa[i],filtroMapa))&&(!estadoMapa||[true,!marked('v'+i),marked('v'+i),marked('local-'+i),user.rota.includes(i)][+estadoMapa])
 })
 if(!listaMapa.includes(local))local=listaMapa[0]??-1
 $('#qtdMapa').textContent=(escolhido?escolhido.n+' · ':'')+listaMapa.length+(listaMapa.length===1?' local':' locais')
 $('#local').innerHTML=listaMapa.map(i=>opMapa(String(i),locais[i][0]+' · '+grelhaMapa(...pontoXY(i))+' · '+(i+1),String(local))).join('')||'<option>Sem resultados</option>'
 $('#detalhe').innerHTML=mapaDetalhe()
 actualizarRota()
 foco?centro():posicionar()
}
function livre(){
 alvo='';tipoMapa='';$('#tipoMapa').value=''
}
function selecionarLocal(i,focus=true){
 local=i
 if(!listaMapa.includes(i)){livre();filtroMapa=regiaoMapa=estadoMapa='';ocultas.clear();zoom=Math.max(zoom,4);if(param)history.replaceState(null,'','#mapa');render();return}
 if(focus){zoom=Math.max(zoom,5);centro()}else posicionar()
 $('#local').value=String(i);$('#detalhe').innerHTML=mapaDetalhe()
}
function ligaMapa(){
 mapObs?.disconnect()
 if(param==='ilha')requestAnimationFrame(()=>$('#ilha')?.scrollIntoView())
 mapObs=new ResizeObserver(centro);mapObs.observe($('.mapFrame'))
 mostraPontos()
 $('#buscarMapa').oninput=e=>{filtroMapa=e.target.value;if(tipoMapa==='principal'||alvo)livre();zoom=filtroMapa?4:1;mostraPontos()}
 $('#local').onchange=e=>selecionarLocal(+e.target.value)
 $('#tipoMapa').onchange=e=>{alvo='';tipoMapa=e.target.value;zoom=1;ocultas.delete(tipoMapa);const c=$('[data-camada="'+tipos.indexOf(tipoMapa)+'"]');if(c)c.checked=true;mostraPontos()}
 $('#regiaoMapa').onchange=e=>{regiaoMapa=e.target.value;zoom=regiaoMapa?2.5:1;mostraPontos()}
 $('#estadoMapa').onchange=e=>{estadoMapa=e.target.value;if(estadoMapa)livre();mostraPontos()}
 for(const c of $$('[data-camada]'))c.onchange=()=>{const t=tipos[c.dataset.camada];c.checked?ocultas.delete(t):ocultas.add(t);livre();mostraPontos(false)}
 const el=$('.mapFrame')
 let drag,raf
 el.onpointerdown=e=>{if(e.target.closest('button'))return;el.setPointerCapture(e.pointerId);drag=[e.clientX-dx,e.clientY-dy]}
 el.onpointermove=e=>{if(drag){dx=e.clientX-drag[0];dy=e.clientY-drag[1];cancelAnimationFrame(raf);raf=requestAnimationFrame(posicionar)}}
 el.onlostpointercapture=()=>drag=null
 el.onwheel=e=>{e.preventDefault();const r=el.getBoundingClientRect();aproximar(e.deltaY<0?1.35:1/1.35,e.clientX-r.left,e.clientY-r.top)}
 el.onkeydown=e=>{if(e.target!==el)return;const v={ArrowLeft:[70,0],ArrowRight:[-70,0],ArrowUp:[0,70],ArrowDown:[0,-70]}[e.key];if(v){e.preventDefault();dx+=v[0];dy+=v[1];posicionar()}else if(['+','-','='].includes(e.key))aproximar(e.key==='-'?.5:2)}
}
function accaoMapa(key,v,b){
 if(key==='zoom'||key==='out'){aproximar(key==='zoom'?1.7:1/1.7);return}
 if(key==='centrar'){zoom=1;centro();return}
 if(key==='focar'){zoom=Math.max(6,zoom);centro();return}
 if(key==='grupo'){
 if(zoom<80){local=+v;zoom=Math.min(80,zoom*2.5);selecionarLocal(local);return}
 modal('Neste ponto',b.dataset.grupo.split(',').map(i=>btn('pin:'+i,esc(locais[i][0]),'map-pin','btn')).join(' '));return
 }
 if(key==='pin'){painel.close();selecionarLocal(+v,!b.classList.contains('ponto'));return}
 if(key==='verRaca'){const x=locais[local][8].slice(6);campoFiltros.cavalos={q:'',s:fichasCampo.find(a=>a.breed===+x).sub,mode:'',n:20};location.hash='compendio/cavalos';return}
 if(key==='limpaMapa'||key==='regiao'){
 tipoMapa=key==='regiao'?'':'principal';regiaoMapa=key==='regiao'?nomesReg[v]:'';alvo=estadoMapa=filtroMapa='';ocultas.clear();zoom=regiaoMapa?2.5:1;local=3
 if(param)location.hash='mapa';else render(true)
 return
 }
 if(key==='marcaMapa')toggle(user.checks,'local-'+local)
 if(key==='rota'||key==='excluir')toggle(user.rota,key==='rota'?local:+v)
 if(key==='linha')rotaVisivel=!rotaVisivel
 if(key==='subir'||key==='descer'){
 const ordem=user.rota.filter(visivel),other=ordem[ordem.indexOf(+v)+(key==='subir'?-1:1)]
 const i=user.rota.indexOf(+v),j=user.rota.indexOf(other)
 if(i>=0&&j>=0){user.rota[i]=other;user.rota[j]=+v;save()}
 }
 mostraPontos(false)
}
