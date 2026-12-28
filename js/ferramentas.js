const toolsMenu={indice:'Colecções',fauna:'Animais',armas:'Armas',cavalos:'Cavalos',peixes:'Peixes',plantas:'Plantas',equipamento:'Equipamento',gangues:'Gangues',cartas:'Cartas',caca:'Caça rápida',lendarios:'Lendários',bolsas:'Bolsas',cozinha:'Receitas',controlos:'Controlos',poquer:'Póquer'}
const goalsMenu={metas:'Metas',roteiros:'Roteiros',missoes:'Missões',desafios:'Desafios',total:'Conclusão a 100%',leituras:'Leituras'}
const toolName=t=>({mapa:'Abrir mapa',progresso:'Abrir metas','compendio/armas':'Comparar armas','compendio/cavalos':'Comparar cavalos','compendio/caca':'Escolher a arma por espécie','compendio/bolsas':'Calcular materiais','compendio/cozinha':'Calcular receitas','compendio/poquer':'Treinar combinações'}[t]||'Consultar '+(toolsMenu[t.split('/')[1]]||goalsMenu[t.split('/')[1]]).toLowerCase())
const tabs=(obj,active)=>`<nav class="tabs">${Object.entries(obj).map(([k,t])=>`<a href="#${page}/${k}" ${active===k?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`
const opcoes=(rows,val)=>opt(rows.map(r=>r[0]),val)
let especie=0,mao=0
const peixes=[['Bluegill','Sul de Clemens Point','Lago'],['Perch','Elysian Pool','Lago'],['Smallmouth Bass','Owanjila','Lago'],['Sockeye Salmon','Lake Isabella','Lago'],['Chain Pickerel','Dakota River, a noroeste de Flatneck','Rio'],['Lake Sturgeon','Ponte a sul de Saint Denis','Rio'],['Muskie','Farol de Van Horn','Rio'],['Steelhead Trout','Cascata a norte de Annesburg','Rio'],['Bullhead Catfish','Ilha de Sisika','Rio'],['Longnose Gar','Noroeste de Lakay','Pântano'],['Rock Bass','Aurora Basin','Lago'],['Redfin Pickerel','Stillwater Creek','Lago'],['Largemouth Bass','San Luis River','Rio']]
const lendarios=[['Veado macho','Black Bone Forest'],['Urso','O’Creagh’s Run'],['Bisonte branco','Lake Isabella'],['Carneiro','Cattail Pond'],['Lobo','Cotorra Springs'],['Uapiti','A leste de Bacchus Station'],['Alce','Brandywine Drop'],['Castor','Sul de Elysian Pool'],['Javali','Bluewater Marsh'],['Raposa','Mattock Pond'],['Coiote','A noroeste de Rhodes'],['Jacaré','Bayou Nwa, após a missão de caça no pântano e o avanço para o capítulo 6'],['Pantera Giaguaro','Sul de Bolger Glade, Mestre Caçador 10'],['Puma','Gaptooth Ridge'],['Antilocapra','Rio Del Lobo Rock'],['Bisonte Tatanka','A sudeste de MacFarlane’s Ranch']]
function peles(){
 const total={}
 for(const i of user.sacos)for(const id of [0,...bolsas[i].slice(2)])total[id]=(total[id]||0)+1
 const falta=Object.entries(total).reduce((acc,[id,n])=>acc+Math.max(0,n-(user.materiais[id]||0)),0)
 return heading('Bolsas de Pearson',link('artigo/15','Ver requisitos'))+`<div class="duo"><div><p>Escolhe as bolsas que pretendes fabricar. Cada uma exige três peles perfeitas. Para a Lenda do Este, inclui as seis anteriores se ainda não as tiveres.</p>${bolsas.map(([nome,req],i)=>`<label class="check"><input type="checkbox" data-bag="${i}" ${user.sacos.includes(i)?'checked':''}><span>${nome}<em>${req}</em></span></label>`).join('')}${btn('allbags','Seleccionar todas','check','btn')}</div><div class="paper">
 <small id="saldo">Faltam ${falta} de ${user.sacos.length*3} peles</small><p>Regista as peles já entregues no acampamento.</p>
 ${Object.entries(total).map(([id,n])=>`<div class="quantity"><div><strong>${animais[id][0]} × ${n}</strong><em>${animais[id][3]} · ${animais[id][2]}</em></div>${btn('menos:'+id,'Retirar '+animais[id][0],'minus')}<b>${user.materiais[id]||0}</b>${btn('mais:'+id,'Adicionar '+animais[id][0],'plus')}</div>`).join('')}</div></div>`
}
function cozinha(){
 const ing=[...new Set(receitas.flatMap(x=>x.slice(2)))]
 return heading('À volta da fogueira',link('artigo/16','Ver fabrico'))+`<div class="duo"><div><p>Assinala os ingredientes que tens para uma dose. Verifica se já aprendeste a receita e se tens grelha para temperar.</p>${ing.map((x,i)=>`<label class="check"><input type="checkbox" data-ing="${i}" ${user.ingredientes.includes(x)?'checked':''}>${x}</label>`).join('')}</div><div class="paper">${receitas.map(([t,d,...items])=>{
 const f=items.filter(i=>!user.ingredientes.includes(i))
 return `<div class="recipe"><strong>${t}</strong><em>${d}</em>${f.length?'Falta '+f.join(', '):'<b>✓ Podes fabricar</b>'}</div>`
 }).join('')}</div></div>`
}
function caca(){
 const rows=coleccao('fauna').filter(a=>a.lg==null)
 const a=rows[especie]
 return heading('Arma e munição por espécie',link('artigo/9','Aprender a caçar'))+`<div class="duo"><div class="paper"><select aria-label="Animal" id="animal">${opt(rows.map(a=>esc(a.n+' · '+a.en)),especie)}</select><h3>${esc(a.n)}</h3><p>${esc(a.info[0][1])}</p><h3>${a.w}</h3><p>${a.info[3][1]}</p><div class="actions">${link(fichaUrl(a),'Abrir ficha')}${link('compendio/bolsas','Calcular peles')}</div></div>${albumFoto(a)}</div>`
}
function control(){
 return heading('Controlos essenciais',link('artigo/3','Ver guia'))+`<label>Dispositivo <select data-pref="device">${opt(dispositivos,user.device)}</select></label>
 <p>Esquema normal. As indicações no ecrã têm prioridade se tiveres alterado as teclas.</p>
 <div class="duo">${controlos.map(r=>`<div class="quantity">${r[0]}<strong>${r[1+user.device]}</strong></div>`).join('')}</div>`
}
function listaEspecial(fish){
 const dados=fish?peixes:lendarios
 return heading(fish?'Os 13 peixes lendários':'Os 16 animais lendários',link('artigo/'+(fish?13:11),'Ler guia'))+`<p>${fish?'Inicia A Fisher of Fish e compra as três amostras especiais em Lagras. Marca a captura depois de a enviares a Gill.':'Depois da caçada com Hosea, procura o aviso de território e inspecciona as pistas douradas. As três últimas caçadas ficam em New Austin.'}</p><div class="duo">${dados.map(([n,l,isca],i)=>check((fish?'p':'a')+i,n+' · '+l+(fish?' · Amostra especial de '+isca.toLowerCase():''))).join('')}</div>`
}
const pokerHands=[
 ['Carta alta','A♠ 8♥ 3♦ 4♣ 6♠ 9♥ J♦','Sem par, sequência ou cinco cartas do mesmo naipe, ganha o ás como carta mais alta.'],
 ['Um par','K♣ K♦ 2♥ 6♠ 8♣ 9♥ Q♦','Os dois reis formam um par. A dama é a primeira carta de desempate.'],
 ['Dois pares','Q♥ 8♦ Q♣ 8♣ 2♠ 4♥ A♠','Damas e oitos. O ás completa as cinco cartas.'],
 ['Trio','7♠ 7♥ 7♦ A♣ K♥ 2♠ 9♥','Tens três setes. Não há outro par para formar um full house.'],
 ['Sequência','A♣ 2♦ 3♠ 4♥ 5♦ 9♣ K♥','O ás pode valer um. A sequência termina no cinco.'],
 ['Cor','3♠ 7♠ A♠ Q♠ 5♠ K♥ 4♣','Há cinco espadas sem sequência. A mais alta é o ás.'],
 ['Full house','9♣ 9♦ 9♥ K♣ K♦ 4♠ 2♦','Um trio de noves e um par de reis. O trio decide primeiro o desempate.'],
 ['Póquer','J♣ J♠ J♥ J♦ 2♠ A♥ 4♦','As quatro cartas de valete jogam com o ás.'],
 ['Sequência de cor','6♣ 7♣ 8♣ 9♣ 10♣ A♥ 2♠','Cinco cartas consecutivas do mesmo naipe, do seis ao dez.'],
 ['Sequência real','A♦ K♦ Q♦ J♦ 10♦ 8♥ 3♣','É a sequência de cor mais alta. Nenhuma combinação a supera.']
]
const ordem=[3,5,2,6,1,4,7,0,8,9,4,7,8,0,6,2,1,9,3,5]
function cartas(){
 const [nome,cartas]=pokerHands[ordem[mao]]
 const cards=cartas.split(' ')
 if(mao>=10)cards.push(...cards.splice(0,3))
 const faces=a=>a.map(c=>`<b class="card ${/[♦♥]/.test(c)?'rouge':''}">${c}</b>`).join('')
 return heading('Treino de póquer',link('artigo/17','Regras'))+`<section class="paper"><small>Exercício ${mao+1} / 20 · Texas Hold’em</small><h3>Qual é a melhor combinação de cinco cartas?</h3>
 <div class="table"><div><label>Na tua mão</label>${faces(cards.slice(0,2))}</div><div><label>Na mesa</label>${faces(cards.slice(2))}</div></div>
 <div class="actions">${pokerHands.map(([x],i)=>btn('resposta:'+i,x,'','btn')).join('')}</div><p id="feedback" aria-live="polite"></p>${btn('nova','Exercício seguinte','arrow-right','btn primary')}</section>`
}
function ferramentas(){
 const k=Object.hasOwn(toolsMenu,param)?param:'indice'
 if(k==='indice'||k==='lendarios'||Object.hasOwn(secoes,k))return paginasCampo(k)
 const pages={caca,lendarios:()=>listaEspecial(false),peixes:()=>listaEspecial(true),bolsas:peles,cozinha,controlos:control,poquer:cartas}
 return cover('Compêndio','Compara equipamentos, planeia a caçada e pratica à mesa.','g2388')+`<div class="wrap zone">${tabs(toolsMenu,k)}${pages[k]()}</div>`
}

function jornada(){
 const k=Object.hasOwn(goalsMenu,param)?param:'metas'
 const data={metas:{'Primeiros objectivos':metas},roteiros:Object.fromEntries(trajetos.map(([nome,...tarefas])=>[nome,tarefas])),missoes:Object.fromEntries(missoes.map((m,i)=>[cap(i+1),m])),desafios,total:objetivos}[k]
 let content=''
 if(k==='leituras')content=heading('Últimos guias consultados')+(user.hist.length?`<div class="duo">${listas(user.hist)}</div>`:vazio('Sem leituras','Abre um guia para consultares aqui o teu histórico.'))+heading('Notas pessoais')+Object.entries(user.notas).filter(([id,n])=>n&&artigo(id)).map(([id,n])=>`<div class="paper">${at(id)}<p>${esc(n)}</p></div>`).join('')
 else {
 content=heading(goalsMenu[k],btn('perfil',cap(user.cap),'settings','btn'))+`<p>${{metas:'Assinala as metas que cumpriste no jogo. O progresso é guardado neste dispositivo.',roteiros:'Percursos independentes. Os tempos são aproximados e dependem das missões que já desbloqueaste.',missoes:'Lista de consulta com missões opcionais e algumas partes agrupadas. Abre cada capítulo para ver os títulos.',desafios:'Cada etapa só conta depois da anterior. Consulta o registo no jogo antes de começares.',total:'Cada requisito tem o mesmo peso nesta lista. Consulta Pausa › Progresso › Conclusão total para a percentagem oficial.'}[k]}</p>
 <div id="resumo"></div>`+Object.entries(data).map(([nome,items],j)=>{
 const locked=k==='missoes'&&user.spoiler!==3&&!(user.spoiler===1&&j<user.cap)
 return `<details class="group" ${k==='metas'||j===0&&!locked?'open':''}><summary>${nome}<span></span></summary>
 ${locked?btn('show','Revelar informação','eye','btn'):''}<div ${locked?'hidden':''}>${items.map((x,i)=>check(k==='metas'?'m'+i:k+'-'+j+'-'+i,(k==='desafios'?pad(i+1)+' · ':'')+x)).join('')}
 ${k==='missoes'?`<h3>Antes de terminar este capítulo</h3><p>${['Completa o tutorial e familiariza-te com o arco.','Procura actividades brancas no acampamento e desbloqueia o estábulo e a pesca.','Verifica os pedidos dos companheiros e experimenta as actividades do acampamento.','Consulta as cartas, os favores e os desconhecidos em Saint Denis.','Estuda a fauna local enquanto tens oportunidade.','Conclui as tarefas opcionais que tenhas pendentes antes das últimas missões.','Revê as áreas disponíveis no mapa.','Confirma a conclusão total e as colecções.'][j]} Guarda a partida numa ranhura separada.</p>`:''}</div></details>`
 }).join('')
 }
 return cover('O teu progresso','Um diário da campanha, das primeiras metas até aos 100%.','g3714')+`<div class="wrap zone">${tabs(goalsMenu,k)}${content}<div class="actions">${btn('export','Exportar progresso','download','btn')}${btn('perfil','Perfil e importação','settings','btn')}</div></div>`
}
function contar(){
 const stats=el=>{const all=$$('input[data-task]',el);return [all.filter(x=>x.checked).length,all.length]}
 for(const el of $$('.group'))$('summary span',el).textContent=stats(el).join(' / ')
 if($('#resumo')){
 const [n,max]=stats($('main'));$('#resumo').innerHTML=`<b>${n} / ${max} · ${Math.round(n/max*100)}%</b> desta lista${progress(n,max)}`
 }
}
function ferramenta(action,v,b){
 if(action==='show'){b.nextElementSibling.hidden=false;b.remove();return}
 if(action==='offline'){guardarOffline();return}
 if(action==='actualizar'){window.aplicarEdicao=true;navigator.serviceWorker.getRegistration().then(r=>r?.waiting?.postMessage('update'));return}
 if(accaoCampo(action,v))return
 if(page==='mapa'){accaoMapa(action,v,b);return}
 if(action==='resposta'){
 const [n,,d]=pokerHands[ordem[mao]]
 $('#feedback').textContent=(ordem[mao]===+v?'Certo! ':'A melhor mão é '+n+'. ')+d;return
 }
 if(action==='nova')mao=(mao+1)%20
 if(action==='allbags'){user.sacos=bolsas.map((_,i)=>i);save()}
 if(action==='menos'||action==='mais'){
 user.materiais[v]=Math.min(99,Math.max(0,(user.materiais[v]||0)+(action==='menos'?-1:1)));save()
 }
 render()
}
function mudarFerramenta(el){
 if(el.dataset.compare!==undefined){cmp[param][+el.dataset.compare]=+el.value;$('.comparador').outerHTML=comparar(param);return}
 else if(el.id==='animal')especie=+el.value
 else if(el.dataset.bag!==undefined)toggle(user.sacos,+el.dataset.bag)
 else if(el.dataset.ing!==undefined)toggle(user.ingredientes,[...new Set(receitas.flatMap(x=>x.slice(2)))][+el.dataset.ing])
 else return
 render()
}
