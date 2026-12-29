const vestuario=guardaRoupa.map((x,i)=>({...x,key:'roupa-'+i})).concat(
 fichasCampo.filter(a=>a.g==='equipamento'&&/Talisman|Trinket|Satchel|Bandolier|Gun Belt|Holster/.test(a.en)).map(a=>({
 n:a.en,p:a.p,d:a.info[1][1],key:campoCheck(a),url:fichaUrl(a),
 c:/Talisman/.test(a.en)?'Talismãs':/Trinket/.test(a.en)?'Amuletos':/Satchel/.test(a.en)?'Bolsas':/Bandolier/.test(a.en)?'Bandoleiras':'Cintos e coldres',
 o:/Talisman|Trinket/.test(a.en)?'Compêndio':/Satchel/.test(a.en)?'Acampamento':/Upgraded/.test(a.en)?'Armeiro':a.en==='Off-Hand Holster'?'História':'Armadilheiro'
 })))
function roupaPagina(){
 const filtro=(k,s)=>`<option value="">${s}</option>`+[...new Set(vestuario.map(x=>x[k]))].sort((a,b)=>a.localeCompare(b,'pt')).map(n=>`<option>${esc(n)}</option>`).join('')
 return cover('Guarda-roupa','Do alfaiate de Saint Denis aos conjuntos do armadilheiro. As cores ficam agrupadas por modelo, com variantes especiais assinaladas.','roupas/1','Modo História')+`<div class="wrap zone">
 <div class="actions">${link('dicas','Dicas avançadas')}${link('compendio/caca','Peles perfeitas')}${link('compendio/bolsas','Bolsas de Pearson')}</div>
 ${heading('A minha colecção','<small id="totalRoupa"></small>')}
 <div id="barraRoupa"></div>
 <p>Os nomes seguem o catálogo em inglês. Os preços são indicativos. As imagens de exploração podem mostrar a posição no mapa. Os amuletos passivos e os trajes de missão estão incluídos para consulta.</p>
 <div class="filters roupaFiltros"><label class="input">${ic('search')}<input id="nomeRoupa" type="search" aria-label="Pesquisar roupa" placeholder="Botas, chapéu, Valentine…"></label>
 <select aria-label="Categoria de roupa" id="catRoupa">${filtro('c','Todas as categorias')}</select>
 <select aria-label="Obtenção" id="origemRoupa">${filtro('o','Todas as origens')}</select>
 <select aria-label="Estado da roupa" id="estadoRoupa"><option>Todas as peças</option><option>Em falta</option><option>Obtidas</option></select>
 <button type="button" class="btn" id="limparRoupa">Limpar</button></div>
 <p id="contaRoupa" aria-live="polite"></p><div class="montra" id="pecas"></div></div>`
}
function ligarRoupa(){
 const q=$('#nomeRoupa'),c=$('#catRoupa'),o=$('#origemRoupa'),e=$('#estadoRoupa')
 function total(){
 const feitos=vestuario.filter(x=>marked(x.key)).length
 $('#totalRoupa').textContent=feitos+' / '+vestuario.length
 $('#barraRoupa').innerHTML=progress(feitos,vestuario.length)
 }
 function filtra(){
 let termos=limpar(q.value).split(' ').filter(Boolean)
 const items=vestuario.filter(x=>(!c.value||c.value===x.c)&&(!o.value||o.value===x.o)&&(!e.selectedIndex||marked(x.key)===(e.selectedIndex===2))&&termos.every(t=>limpar([x.c,x.n,x.d,x.set,x.o].join(' ')).includes(t)))
 $('#contaRoupa').textContent=items.length?items.length+' resultados':'Sem resultados. Limpa os filtros ou procura pelo nome original.'
 $('#pecas').innerHTML=items.map(x=>{
 const pic=x.p||vestuario.find(v=>x.set&&v.n===x.set)?.p
 const parts=x.c==='Conjuntos'&&x.o==='Armadilheiro'?vestuario.filter(v=>v.set===x.n):[]
 const detail=`<p>${esc(x.d)}</p>${x.set?escolheConjunto(x.set):''}${parts.length?escolheConjunto(x.n,parts.length+' peças e receitas'):''}${x.url?link(x.url,'Ficha completa'):''}`
 return `<article class="paper peca">
 ${pic?`<button class="vitrine" data-act="foto:${pic}" aria-label="Ampliar ${esc(fotos[pic])}">${imagem(pic,fotos[pic],'loading="lazy"')}${!x.p?'<span>Vista do conjunto</span>':''}</button>`:''}
 <small>${esc(x.c)} · ${esc(x.o)}</small><h3>${esc(x.n)}</h3>
 ${x.o==='A não perder'&&user.spoiler<2?'<details><summary>Revelar como obter</summary>'+detail+'</details>':detail}
 <label class="check"><input type="checkbox" data-task="${x.key}" ${marked(x.key)?'checked':''}> Já consegui</label></article>`
 }).join('')
 }
 function escolheConjunto(n,t=n){return `<button class="more" data-conjunto="${esc(n)}">${esc(t)} ${ic('arrow-right')}</button>`}
 function reset(v=''){q.value=v;c.selectedIndex=o.selectedIndex=e.selectedIndex=0;filtra()}
 $('#pecas').onclick=ev=>{let b=ev.target.closest('[data-conjunto]');if(b){reset(b.dataset.conjunto);q.scrollIntoView({block:'center'})}}
 $('#limparRoupa').onclick=()=>reset()
 $('#pecas').onchange=()=>setTimeout(()=>{if(page==='roupas'){total();if(e.selectedIndex)filtra()}},0)
 q.oninput=c.onchange=o.onchange=e.onchange=filtra
 total();filtra()
}
