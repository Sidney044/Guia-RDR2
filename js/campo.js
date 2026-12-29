// A raça e as pelagens têm contadores separados. As capturas de Gill conservam as chaves da edição anterior.
const secoes={fauna:'Animais',peixes:'Peixes',plantas:'Plantas',cavalos:'Cavalos',armas:'Armas',equipamento:'Equipamento',gangues:'Gangues',cartas:'Cartas de cigarros'}
const indice=new Map(fichasCampo.map(a=>[a.id,a]))
const coleccao=k=>fichasCampo.filter(a=>k==='lendarios'?a.lg!=null:a.g===k)
const campoTermos=new Map(fichasCampo.map(a=>[a.id,limpar([a.n,a.en,a.sub,secoes[a.g],a.w||''].join(' '))]))
const bate=(s,q)=>limpar(q).split(' ').every(t=>s.includes(t))
const fichaUrl=a=>'compendio/'+a.g+'/'+a.id
const campoCheck=a=>'reg-'+a.id
const guardado=a=>marked('fav-'+a.id)
const albumFoto=(a,cls='')=>`<button class="ampliavel ${cls}" data-act="foto:${a.p}" aria-label="Ampliar · ${esc(a.n)}">${imagem(a.p,a.n)}${ic('search')}</button>`
const statsBlock=a=>a.stats?`<div class="medidas">${a.stats.map((v,i)=>`<span>${catalogos[a.g].labels[i]}<b>${v??'—'}</b></span>${v!=null?progress(v,100):''}`).join('')}</div>`:''
const disponivel=(a,k)=>!['armas','gangues','equipamento'].includes(a.g)||a.sub==='Utensílio'||user.spoiler>=2||!['Obtenção','Obtenção e efeito','Território','Como reagir','Desbloqueio de referência'].includes(k)
const campoFiltros={}
const cmp={armas:[9,50],cavalos: ['White Arabian Horse','Black Arabian Horse'].map(n=>coleccao('cavalos').findIndex(a=>a.n===n))}
function comparar(k){
 const rows=coleccao(k)
 return `<details class="comparador" open><summary>Comparar ${k}</summary><p>Referência GTABase de 0 a 100, antes de melhorias. Um traço indica que a medida não se aplica ou não está confirmada.</p><div class="duo compare">${cmp[k].map((id,j)=>{
 const a=rows[id]
 return `<div class="paper"><select aria-label="${k} · opção ${j+1}" data-compare="${j}">${opt(rows.map(r=>esc(r.n)),id)}</select>${albumFoto(a)}${statsBlock(a)}<p>${esc(a.info[2][1])} · ${esc(a.info[3][1])}</p><p>${esc(a.info[4][1])}</p>${link(fichaUrl(a),'Consultar ficha')}</div>`
 }).join('')}</div></details>`
}
function resultadoCampo(a){
 return `<a href="#${fichaUrl(a)}" class="cartao ${a.g}">${imagem(a.p,a.n,'loading="lazy"')}<div><small>${marked(campoCheck(a))?'✓ ':''}${esc(a.sub)}${a.num?' · '+pad(a.num):''}</small><h3>${esc(a.n)}</h3>${a.n!==a.en?'<p>'+esc(a.en)+'</p>':''}</div></a>`
}
function menuCampo(){
 return `<div class="wrap zone">${atalhosOeste()}${heading('Colecções do Modo História',link('progresso/total','Requisitos dos 100%'))}<p>Assinala cada descoberta na sua ficha. Uma raça conta uma vez, mesmo que registes várias pelagens. O progresso é pessoal e independente do contador oficial do jogo.</p><div class="grelhaCampo principal">${Object.entries(secoes).map(([k,n],i)=>{
 const a=coleccao(k),total=k==='cavalos'?19:a.length,done=k==='cavalos'?new Set(a.filter(x=>marked(campoCheck(x))).map(x=>x.breed)).size:a.filter(x=>marked(campoCheck(x))).length
 return `<a href="#compendio/${k}" class="cartao ${k}">${imagem(['fa94','fp19','fb29',a.find(x=>x.en==='White Arabian Horse')?.p,'fw31','fe0','fg2','fc29'][i],n)}<div><small>${done} / ${total} ${k==='cavalos'?'raças · '+a.length+' pelagens':'registos'}</small><h3>${n}</h3>${progress(done,total)}</div></a>`
 }).join('')}</div>${heading('Ferramentas e listas')}${tabs(Object.fromEntries(Object.entries(toolsMenu).filter(([k])=>!secoes[k]&&k!=='indice')),'')}${favoritosCampo()}</div>`
}
function favoritosCampo(){
 const favs=fichasCampo.filter(guardado)
 const pins=user.checks.filter(x=>/^local-\d+$/.test(x)).map(x=>+x.slice(6)).filter(i=>locais[i]&&visivel(i))
 return favs.length||pins.length?heading('Fichas e locais guardados')+`<div class="actions">${pins.map(i=>link('mapa/'+i,esc(locais[i][0]),'map-pin')).join('')}</div><div class="grelhaCampo">${favs.map(resultadoCampo).join('')}</div>`:''
}
function detalheCampo(a){
 const locaisFicha=marcadoresFicha(a)
 const visiveis=locaisFicha.filter(visivel)
 const pista=a.g==='cartas'&&locaisFicha.length?locais[locaisFicha[0]]:null
 const info=a.info.map(([k,v])=>disponivel(a,k)||revelado?`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`:'').join('')
 const sensitive=!revelado&&a.info.some(([k])=>!disponivel(a,k))
 const rank=coleccao(a.g).indexOf(a)
 return `<div class="wrap zone"><div class="actions">${link('compendio/'+a.g,'Voltar a '+secoes[a.g].toLowerCase(),'arrow-left')}${link('compendio','Todas as colecções','book-open')}</div>
 <div class="ficha"><div><div class="paper retrato">${albumFoto(a)}<small>${esc(fotos[a.p])}</small>${statsBlock(a)}
 ${a.stats?'<p>Valores GTABase de 0 a 100, sem melhorias.</p>':''}
 ${check(campoCheck(a),'Registado no meu compêndio')}
 ${a.lg!=null?check('a'+a.lg,'Caçada concluída'):a.mail!=null?check('p'+a.mail,'Enviado a Jeremy Gill'):''}
 <div class="actions">${btn('colecionar:'+a.id,guardado(a)?'Retirar dos favoritos':'Guardar ficha',guardado(a)?'bookmark-check':'bookmark','btn')}</div></div></div>
 <article><small>${secoes[a.g]} · ${esc(a.sub)} · ${pad(rank+1)}</small><h1>${esc(a.n)}</h1>${a.n!==a.en?'<h3>'+esc(a.en)+'</h3>':''}
 <div class="actions">${visiveis.length?link('mapa/'+a.id,'Ver no mapa ('+visiveis.length+')','map-pin'):guarmaIds.includes(a.id)?link('mapa/ilha','Guia de Guarma','map-pin'):locaisFicha.length?btn('perfil','Locais ocultos · spoilers','settings','btn'):''}${link('artigo/'+a.guide,'Guia relacionado','book-open')}${a.stats?btn('duelo:'+a.id,'Comparar','', 'btn'):''}</div>
 ${sensitive?btn('revelar','Mostrar pistas e desbloqueios','eye','btn'):''}
 <dl>${pista?`<div><dt>Onde procurar · ${pista[1]} · ${grelhaMapa(pista[3],pista[4])}</dt><dd>${esc(pista[7])}</dd></div>`:''}${info}</dl>
 ${a.g==='fauna'||a.g==='equipamento'?link('compendio/bolsas','Materiais de Pearson'):''}
 <div class="actions">${[a.url,a.src].filter(Boolean).map(u=>`<a class="more" target="_blank" rel="noreferrer" href="${esc(u)}">${u.includes('gtabase')?'GTABase':'RaidDex'} ${ic('external-link')}</a>`).join('')}</div></article></div></div>`
}
function estante(k){
 const all=coleccao(k),filter=campoFiltros[k]??={q:'',s:'',mode:'',n:20}
 const subs=[...new Set(all.map(a=>a.sub))].sort((a,b)=>a.localeCompare(b,'pt'))
 return `<div class="wrap zone">${tabs(toolsMenu,k)}${heading(k==='lendarios'?'Os 16 animais lendários':secoes[k],link('compendio','Ver colecções'))}
 ${k==='fauna'?'<p>Filtra por nome em português ou inglês e pela arma recomendada. Abre a ficha para ver materiais, isco e valor de referência.</p>':k==='peixes'?'<p>Os treze peixes para Gill têm uma lista de envio própria. O lúcio-do-norte e o peixe-gato-do-canal lendários pertencem a outros momentos da história.</p>':k==='cavalos'?'<p>19 raças e 71 pelagens. O filtro por raça inclui as variantes de missão e os bónus de edição.</p>':''}
 <div class="filters"><label class="input">${ic('search')}<input id="campoQuery" type="search" value="${esc(filter.q)}" placeholder="Pesquisar na colecção…" aria-label="Pesquisar na colecção"></label>
 <select id="grupoCampo" aria-label="Filtrar por grupo"><option value="">Todos os grupos</option>${subs.map(s=>`<option ${filter.s===s?'selected':''}>${esc(s)}</option>`).join('')}</select>
 <select id="modoCampo" aria-label="Estado das fichas">${[['','Todas as fichas'],['falta','Por registar'],['feita','Registadas'],['fav','Favoritas']].map(([v,l])=>`<option value="${v}" ${filter.mode===v?'selected':''}>${l}</option>`).join('')}</select>${btn('limpaCampo','Limpar filtros','refresh-cw')}</div>
 <div id="prateleira"></div>${['armas','cavalos'].includes(k)?comparar(k):''}${k==='peixes'||k==='lendarios'?listaEspecial(k==='peixes'):''}</div>`
}
function preencherEstante(){
 if(!$('#prateleira'))return
 const f=campoFiltros[param],lista=coleccao(param).filter(a=>(!f.s||a.sub===f.s)&&bate(campoTermos.get(a.id),f.q)&&(!f.mode||(f.mode==='fav'?guardado(a):marked(campoCheck(a))===(f.mode==='feita'))))
 $('#prateleira').innerHTML=`<small aria-live="polite">${lista.length} resultados · ${lista.filter(a=>marked(campoCheck(a))).length} registados</small><div class="grelhaCampo">${lista.slice(0,f.n).map(resultadoCampo).join('')}</div>${lista.length>f.n?btn('maisCampo','Mostrar mais fichas','plus','btn'):''}${['armas','cavalos'].includes(param)?'<button class="more atalhoCmp" data-act="verCmp">Ir para o comparador ↓</button>':''}`
}
function ligarCampo(){
 if(!$('#campoQuery'))return
 const f=campoFiltros[param]
 for(let [id,k] of [['campoQuery','q'],['grupoCampo','s'],['modoCampo','mode']])$('#'+id).oninput=e=>{f[k]=e.target.value;f.n=20;preencherEstante()}
 preencherEstante()
}
function paginasCampo(k){
 const a=indice.get(location.hash.split('/')[2])
 if(a&&a.g===k)return detalheCampo(a)
 const topo=cover('Compêndio','Espécies, equipamento e colecções para consultar durante a viagem.','g2388')
 return topo+(k==='indice'?menuCampo():estante(k))
}
function accaoCampo(key,id){
 if(key==='colecionar'){toggle(user.checks,'fav-'+id);render();return true}
 if(key==='maisCampo'){campoFiltros[param].n+=24;preencherEstante();return true}
 if(key==='limpaCampo'){delete campoFiltros[param];render();return true}
 if(key==='verCmp'){$('.comparador').scrollIntoView();return true}
 if(key==='duelo'){
 const a=indice.get(id),i=coleccao(a.g).indexOf(a)
 cmp[a.g][0]=i
 if(cmp[a.g][1]===i)cmp[a.g][1]=i?0:1
 window.addEventListener('hashchange',()=>$('.comparador')?.scrollIntoView(),{once:true})
 location.hash='compendio/'+a.g;return true
 }
 return false
}
function sugestoesCampo(q){
 if(!limpar(q))return []
 let r=fichasCampo.filter(a=>bate(campoTermos.get(a.id),q)).slice(0,5).map(a=>link(fichaUrl(a),esc(a.n)+' · '+secoes[a.g],'book-open'))
 return r.concat(locaisIndex.filter(i=>visivel(i)&&bate(nomesMapa[i],q)).slice(0,3).map(i=>link('mapa/'+i,esc(locais[i][0])+' · '+locais[i][1],'map-pin')))
}
