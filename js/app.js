let page,param,slide=0,revelado=false
const painel=$('#painel'), lupa=$('#lupa')
function render(reset=false){
 ;[page,param]=location.hash.slice(1).split('/')
 page=page||'inicio'
 if(page!=='mapa')mapObs?.disconnect()
 if(reset){
   painel.close();lupa.close();revelado=false;document.body.classList.remove('reader')
   if(page==='artigo'&&artigo(param)){user.hist=[+param,...user.hist.filter(x=>x!==+param)].slice(0,40);save()}
 }
 document.body.classList.toggle('light',user.claro)
 document.body.classList.toggle('big',user.grande)
 document.body.classList.toggle('still',user.semMov)
 cabecalho()
 const pages={roupas:roupaPagina,dicas:dicasAvancadas,inicio:home,guias,artigo:()=>folha(artigo(param)),favoritos:()=>cover('Favoritos','Os guias que guardaste neste dispositivo.','pdc16')+`<div class="wrap zone">${user.fav.length?'<div class="duo">'+listas(user.fav)+'</div>':(favoritosCampo()?'':vazio('Ainda não tens favoritos','Usa o marcador junto ao título para guardar um guia.'))}${favoritosCampo()}</div>`,compendio:()=>ferramentas(),progresso:()=>jornada(),mapa:()=>atlas(),livros:()=>livros()}
 $('main').innerHTML=(pages[page]||home)()
 if(page==='roupas')ligarRoupa()
 if(page==='dicas'){
  $('#tipoDica').onchange=$('#faseDica').onchange=mostrarDicas
  mostrarDicas()
 }
 if($('#query'))filtrar()
 if(page==='mapa')ligaMapa()
 if(page==='compendio')ligarCampo()
 if(page==='progresso')contar()
 if(page==='livros')estadoOffline()
 document.title=($('main h1')?.innerText?.replaceAll('\n',' ')||'RDR2')+' · Guia do Oeste'
 if(reset){window.scrollTo(0,0);$('main').focus({preventScroll:true})}
}
function modal(title,body){
 painel.innerHTML=`<div class="modalTitle"><h2>${title}</h2>${btn('fechar','Fechar','x')}</div>${body}`
 if(!painel.open)painel.showModal()
}
function buscar(){
 modal('Pesquisar no guia',`<label class="input">${ic('search')}<input type="search" id="busca" autocomplete="off" placeholder="Ouro, cavalos, peles perfeitas…" aria-label="Pesquisar"></label><div class="actions">${link("roupas","Pesquisar roupa")}${link("dicas","Dicas avançadas")}</div><div id="sugestoes"></div>`)
 const input=$('#busca')
 input.oninput=()=>{
 const r=pesquisa(input.value),mais=sugestoesCampo(input.value)
 $('#sugestoes').innerHTML=`<small>${input.value?r.length+mais.length+' resultados':'Pesquisas populares'}</small>`+(input.value?r.length?r.slice(0,10).map(linha).join(''):mais.length?'':vazio('Não encontrei esse termo','Experimenta outra palavra.'):listas([32,9,33,37,15]))+'<div class="buscaCampo">'+mais.join('')+'</div>'
 }
 input.onkeydown=e=>{if(e.key==='Enter')$('#sugestoes a')?.click()}
 input.oninput();input.focus()
}
function preferencias(){
 modal('O teu perfil',`<div class="prefs"><label>Progresso na história<select data-pref="cap">${Array.from({length:8},(_,i)=>`<option value="${i+1}" ${user.cap===i+1?'selected':''}>${cap(i+1)}</option>`).join('')}</select></label>
 <label>Controlos<select data-pref="device">${opt(dispositivos,user.device)}</select></label>
 <label>Spoilers<select data-pref="spoiler">${opt(['Ocultar soluções e missões','Missões até ao capítulo actual','Revelar actividades secundárias','Mostrar tudo'],user.spoiler)}</select></label>
 ${[['calmo','Ocultar conteúdo perturbador'],['claro','Tema de papel claro'],['grande','Texto maior nos artigos'],['semMov','Reduzir movimento']].map(([k,v])=>`<label class="check"><input type="checkbox" data-pref="${k}" ${user[k]?'checked':''}>${v}</label>`).join('')}
 <small>${temporario?'Gravação bloqueada. Exporta os dados antes de sair.':'Preferências e notas guardadas neste navegador.'}</small>
 <div class="actions">${btn('export','Exportar','download','btn')}${btn('import','Importar','upload','btn')}<input type="file" id="importer" accept=".json" hidden></div>
 ${link('livros','Livro e acesso offline')}${btn('fechar','Concluído','check','btn primary')}</div>`)
}
function download(blob,name){
 const url=URL.createObjectURL(blob), a=document.createElement('a')
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function mostrarFoto(p){
 if(!fotos[p])return
 const from=(p.startsWith("variantes/")||p.startsWith("capturas/")||p.startsWith("roupas/"))?new URL(origemFoto[p]).hostname:p.startsWith('campo')?'PowerPyx':p.startsWith('atlas')?'GTABase':origemFoto[p]?'Ficha do compêndio':p.startsWith('g')?'GTABase':p.startsWith('steam')?'Steam':'PlayStation'
 lupa.innerHTML=btn('sairFoto','Fechar imagem','x')+imagem(p,fotos[p])+`<p>${esc(fotos[p])} <small>Rockstar Games · ${from}</small></p>`
 lupa.showModal()
}
function creditos(){
 modal('Fontes e créditos',`<div class="refs"><p>Guia independente de fãs, sem fins comerciais. Textos adaptados e ampliados a partir do guia de campo fornecido. As indicações de trajecto e equipamento são recomendações. Confirma os comandos e os preços na tua partida.</p>
 <h3>Fotografias do jogo</h3><p>Red Dead Redemption 2 © Rockstar Games e Take-Two Interactive. Capturas, cartas, desenhos e ícones do Modo História. As fotografias de ambiente ilustram os temas e não marcam coordenadas.</p>
 <a href="https://www.playstation.com/en-us/games/red-dead-redemption-2/">PlayStation</a><a href="https://store.steampowered.com/app/1174180/">Steam</a><a href="https://www.gtabase.com/red-dead-redemption-2/screenshots/story-mode/">Arquivo GTABase</a>
 <h3>Atlas e compêndio</h3><a href="https://raiddex.com/en/red-dead-redemption-2">RaidDex · imagens, materiais e fichas</a><a href="https://www.gtabase.com/red-dead-redemption-2/">GTABase · armas, animais e cavalos</a><a href="https://github.com/jeanropke/RDR2CollectorsMap">Jean Ropke · vias e habitats</a><a href="https://rdr2map.com/">RDR2 Map · locais</a><h3>Leitura e consulta</h3>${fontes.map((_,i)=>source(i)).join('')}<p>Ícones Lucide e Game-icons.net (Lor​c, Delapouite e colaboradores, CC BY 3.0). Fontes Anton, Barlow Condensed e Inter.</p><a href="https://game-icons.net/">Game-icons.net</a><a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></div>`)
}
document.addEventListener('click',e=>{
 const anchor=e.target.closest('a')
 if(anchor&&anchor.getAttribute('href')?.startsWith('#')&&anchor.hash!=='#conteudo'){
 painel.close();if(anchor.hash===location.hash){e.preventDefault();render(true)}return
 }
 const b=e.target.closest('[data-act]')
 if(!b)return
 const [action,v]=b.dataset.act.split(':')
 const fn={
 buscar,perfil:preferencias,creditos,fechar:()=>painel.close(),sairFoto:()=>lupa.close(),foto:()=>mostrarFoto(v),
 menu:()=>modal('Guia do Oeste',`<nav class="mobile">${$('header nav').innerHTML}${link('roupas','Guarda-roupa')}${link('dicas','Dicas avançadas')}${link('favoritos','Favoritos')}${link('livros','Livro e acesso offline')}</nav>`),
 fav:()=>{toggle(user.fav,+v);const inside=painel.open;const q=$('#busca')?.value
 if(page==='favoritos')render();else {cabecalho();$$('[data-act="fav:'+v+'"]').forEach(x=>x.outerHTML=fav(artigo(v)))}
 if(inside&&q!==undefined)$('#busca')?.focus()
 aviso(user.fav.includes(+v)?'Guia guardado nos favoritos':'Guia retirado dos favoritos')},
 seguinte:()=>mudar(1),anterior:()=>mudar(-1),topo:()=>scrollTo(0,0),sec:()=>$('#s'+v).scrollIntoView({behavior:user.semMov?'auto':'smooth'}),
 ler:()=>document.body.classList.toggle('reader'),fonte:()=>{user.grande=!user.grande;save();document.body.classList.toggle('big',user.grande)},
 revelar:()=>{revelado=true;render()},print:()=>window.print(),limpar:()=>{for(const id of ['tema','capitulos','level','query'])$('#'+id).value='';filtrar()},
 export:()=>download(new Blob([JSON.stringify({guia:'oeste-v2',user},null,2)],{type:'application/json'}),'guia-progresso.json'),import:()=>$('#importer').click()}
 if(fn[action])fn[action]();else ferramenta(action,v,b)
})
function mudar(d){
 slide=(slide+d+slides.length)%slides.length
 $('.scenery').innerHTML=imagem(slides[slide],fotos[slides[slide]])
 $('.slider strong').textContent=pad(slide+1);$('.slider i b').style.width=(slide+1)*20+'%'
 $('.heroZoom').dataset.act='foto:'+slides[slide]
}
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='query')filtrar()
 if(el.dataset.nota){user.notas[el.dataset.nota]=el.value;save()}
})
document.addEventListener('change',async e=>{
 const el=e.target,k=el.dataset.pref
 if(k){user[k]=el.type==='checkbox'?el.checked:+el.value;save();revelado=false;render()}
 else if(el.dataset.task){toggle(user.checks,el.dataset.task);if(page==='progresso')contar();if(page==='mapa')mostraPontos(false)}
 else if(['tema','capitulos','level'].includes(el.id))filtrar()
 else if(el.id==='importer'&&el.files[0]){
 try{
 if(el.files[0].size>3000000)throw Error()
 const data=JSON.parse(await el.files[0].text())
 if(data.guia!=='oeste-v2'||!data.user||!Array.isArray(data.user.checks))throw Error()
 const p=perfil(data.user)
 if(confirm('Substituir o progresso e as notas actuais pelos deste ficheiro?')){user=p;save();render(true);aviso('Progresso importado.')}
 }catch{alert('O ficheiro não contém uma exportação válida do guia.')}el.value=''
 }else mudarFerramenta(el)
})
document.addEventListener('keydown',e=>{
 if(!painel.open&&!lupa.open&&!e.target.matches('input,textarea,select')&&(e.key==='/'||e.key==='k'&&(e.ctrlKey||e.metaKey))){e.preventDefault();buscar()}
})
for(const dialog of [painel,lupa])dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
window.addEventListener('hashchange',()=>render(true))
render(true)
if(location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>aviso('Não foi possível iniciar o modo offline.'))
