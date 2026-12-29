const logo=`<a class="logo" href="#inicio" aria-label="Guia do Oeste, início"><span>RDR<b>2</b></span><i></i>GUIA DO OESTE</a>`
const nav=[['inicio','Início'],['guias','Guias'],['mapa','Mapa'],['compendio','Compêndio'],['progresso','Progresso']]
function cabecalho(){
 const links=nav.map(([id,t])=>`<a href="#${id}" ${(page===id||id==='guias'&&page==='artigo')?'aria-current="page"':''}>${t}</a>`).join('')
 $('header').innerHTML=`<div class="wrap bar">${btn('menu','Abrir navegação','menu')}${logo}<nav>${links}</nav><div class="utilities">
 <button class="search" data-act="buscar" aria-label="Pesquisar no guia">${ic('search')}<span>Pesquisar no guia</span><kbd>/</kbd></button>
 <a class="icon favlink" href="#favoritos" aria-label="Favoritos" title="Favoritos">${ic('bookmark')}${user.fav.length?'<b></b>':''}</a>
 ${btn('perfil','Preferências','settings')}</div></div>`
 $('footer').innerHTML=`<div class="wrap bar">${logo}<a href="#livros">Livros e acesso offline</a><button data-act="creditos">Fontes e créditos</button><small>v0.7.0 · Guia de fãs</small>${btn('topo','Regressar ao topo','chevron-up')}</div>`
}
const progress=(done,total)=>`<div class="progress"><span style="width:${total?done/total*100:0}%"></span></div>`
const heading=(title,extra='')=>`<div class="heading"><h2>${title}</h2><i></i>${extra}</div>`
const link=(path,label,icon='arrow-right')=>`<a class="more" href="#${path}">${label} ${ic(icon)}</a>`
const at=(id,label='')=>`<a href="#artigo/${id}">${label||titulo(artigo(id))}</a>`
const thumb=(p)=>imagem(p,'','loading="lazy"')
function linha(a){
 return `<div class="item"><a href="#artigo/${a.id}">${thumb(a.pic)}<span><small>${category(a.cat)[1]} · ${cap(a.chapter)}</small><strong>${titulo(a)}</strong><em>${protegido(a)?'Solução protegida':levels[a.level]} · ${leitura(a)} min</em></span></a>${fav(a)}</div>`
}
const leitura=a=>Math.max(1,Math.ceil(a.sections.flat().join(' ').split(' ').length/180))
const listas=ids=>ids.map(id=>artigo(id)).filter(Boolean).map(linha).join('')
const cover=(t,d,p,tag='Guia do Oeste')=>`<section class="cover">${imagem(p)}<div class="wrap"><small class="eyebrow">${tag}</small><h1>${t}</h1><p>${d}</p></div></section>`
const atalhosOeste=()=>`<div class="novas"><a class="paper" href="#roupas">${thumb('roupas/20')}<div><small>Roupa e acessórios</small><strong>Guarda-roupa</strong></div></a><a class="paper" href="#dicas">${thumb('g3714')}<div><small>Capítulo a capítulo</small><strong>Dicas avançadas</strong></div></a></div>`
function home(){
 const vistos=user.hist.filter(artigo).slice(0,3),dia=Math.floor(Date.now()/86400000)
 const recomendados=user.cap===1?[31,3,4]:user.cap===2?[32,1,2]:user.cap<=4?[14,13,15]:[23,24,30]
 const daily=[5,9,14,4,20,6,7][dia%7], a=artigo(daily)
 return `<section class="hero" aria-label="Destaque">
 <div class="scenery">${imagem(slides[slide],fotos[slides[slide]],'fetchpriority="high"')}</div>
 <div class="wrap intro"><div class="heroCopy">
 <div class="eyebrow">Guia do modo história</div>
 <h1>Red Dead<br>Redemption <b>2</b></h1>
 <p>Dos primeiros passos aos 100%. Descobre as armas, os cavalos e os segredos do Velho Oeste.</p>
 <div class="actions"><a class="btn primary" href="#artigo/${vistos[0]||31}">${ic(vistos.length?'book-open':'nav-compass')}${vistos.length?'Continuar a ler':'Começar do zero'}</a><a class="btn ghost" href="#mapa">${ic('map')}Explorar mapa</a></div></div>
 <div class="slider">${btn('anterior','Fotografia anterior','chevron-left')}<div aria-live="polite"><strong>${pad(slide+1)}</strong><i><b style="width:${(slide+1)*20}%"></b></i>05</div>${btn('seguinte','Fotografia seguinte','chevron-right')}</div>
 <button class="heroZoom" data-act="foto:${slides[slide]}" aria-label="Ampliar fotografia">${ic('expand')}</button>
 </div></section>
 <div class="wrap home">${atalhosOeste()}
 ${heading('Explora por tema',link('guias','Ver todos os guias'))}
 <div class="topics">${temas.slice(0,5).map(([key,title,icon,pic])=>`<a href="#guias/${key}" class="topic">${imagem(pic)}<span class="topicIcon">${ic(icon)}</span><div><h3>${title}</h3><span>${artigos.filter(a=>a.cat===key).length} guias ${ic('arrow-right')}</span></div></a>`).join('')}</div>
 <div class="columns"><section>${heading(vistos.length?'Últimas leituras':'Por onde começar',link('artigo/32','Ganhar vantagem'))}${listas(vistos.length?vistos:recomendados)}</section>
 <section>${heading('A tua jornada',link('progresso','Ver progresso'))}<div class="journey">${imagem('g3714')}<div><small>O teu capítulo</small><h3>${cap(user.cap)}</h3>${btn('perfil','Editar perfil','settings')}<p>${metas.filter((_,i)=>marked('m'+i)).length} de ${metas.length} metas de aprendizagem</p>${progress(metas.filter((_,i)=>marked('m'+i)).length,metas.length)}<a href="#progresso" class="more">Retomar metas ${ic('arrow-right')}</a></div></div></section></div>
 ${heading('Diário de viagem',link('livros','Descarregar o livro','download'))}
 <div class="three">${[['Dica do dia',a.sections.at(-1)[0],a.sections.at(-1)[1],a.id],['Pista do dia',artigo(26).sections[dia%2][0],artigo(26).sections[dia%2][1],26],['Actividade recomendada',artigo(recomendados[dia%3]).title,artigo(recomendados[dia%3]).sections[0][1],recomendados[dia%3]]].map(([k,t,d,id])=>`<article class="paper"><small>${k}</small><h3>${t}</h3><p>${d}</p>${link('artigo/'+id,'Ler guia')}</article>`).join('')}</div></div>`
}
function guias(){
 const t=category(param)
 return cover(t?.[1]||'Todos os guias',t?.[4]||'Escolhe um tema, procura uma dúvida ou filtra pelo teu capítulo.',t?.[3]||'pdc14','Biblioteca')+
 `<div class="wrap zone">${atalhosOeste()}<div class="filters">
 <label class="input">${ic('search')}<input type="search" placeholder="Procurar um guia…" aria-label="Procurar um guia" id="query"></label>
 <select aria-label="Tema" id="tema"><option value="">Todos os temas</option>${temas.map(([k,v])=>`<option value="${k}" ${k===param?'selected':''}>${v}</option>`).join('')}</select>
 <select aria-label="Capítulo" id="capitulos"><option value="">Todos os capítulos</option>${[1,2,3,4,5,6,7,8].map(x=>`<option value="${x}">Até ao ${cap(x)}</option>`).join('')}</select>
 <select aria-label="Dificuldade" id="level"><option value="">Dificuldade</option>${opt(levels,-1)}</select>
 ${btn('limpar','Limpar filtros','refresh-cw')}</div><div id="resultados"></div></div>`
}
const vazio=(t,d)=>`<div class="empty">${ic('book-open')}<h3>${t}</h3><p>${d}</p>${link('guias','Explorar guias')}</div>`
function filtrar(){
 const found=pesquisa($('#query').value).filter(a=>(!$('#tema').value||a.cat===$('#tema').value)&&(!$('#capitulos').value||a.chapter<=+$('#capitulos').value)&&(!$('#level').value||a.level===+$('#level').value))
 $('#resultados').innerHTML=heading(found.length+(found.length===1?' guia':' guias'))+(found.length?`<div class="duo">${found.map(linha).join('')}</div>`:vazio('Sem resultados','Tenta uma palavra mais curta ou limpa os filtros.'))
}
const photo=p=>`<figure><button data-act="foto:${p}" aria-label="Ampliar fotografia">${imagem(p,fotos[p],'loading="lazy"')}${ic('expand')}</button><figcaption>${fotos[p]}</figcaption></figure>`
const guiaTool={1:'progresso',2:'progresso/missoes',3:'compendio/controlos',5:'compendio/cavalos',6:'mapa',7:'compendio/armas',8:'compendio/armas',9:'compendio/caca',10:'compendio/caca',11:'compendio/lendarios',12:'compendio/peixes',13:'compendio/peixes',14:'compendio/bolsas',15:'compendio/bolsas',16:'compendio/cozinha',17:'compendio/poquer',18:'compendio/poquer',24:'progresso/desafios',29:'progresso/roteiros',30:'progresso/total',31:'compendio/controlos',32:'progresso/roteiros',33:'compendio/cavalos',34:'compendio/cavalos',35:'compendio/controlos',36:'compendio/bolsas',37:'mapa'}
const source=i=>`<a href="${fontes[i][1]}" target="_blank" rel="noreferrer">${fontes[i][0]} ${ic('external-link')}</a>`
function folha(a){
 if(!a)return guias()
 const fechado=protegido(a)&&!revelado
 const sections=fechado?(a.id===37?a.sections.slice(0,1):[]):conteudo(a)
 const imagens=galeriaArtigo[a.id]||[]
 const proximo={31:1,1:32,32:2,9:36,5:33,17:18,35:7}[a.id]
 const outros=[...new Set([proximo,...artigos.filter(x=>x.cat===a.cat&&x.id!==a.id).map(x=>x.id)])].filter(Boolean).slice(0,3)
 const tool=guiaTool[a.id]
 return `<div class="wrap zone article">
 <div class="crumb">${link('guias/'+a.cat,category(a.cat)[1],'arrow-left')}<div>${fav(a)}${btn('ler','Alternar modo de leitura','book-open')}${btn('fonte','Alterar tamanho da letra','type')}${btn('print','Imprimir ou guardar artigo em PDF','download')}</div></div>
 <div class="reading"><article><h1>${titulo(a)}</h1><div class="facts">${meta(cap(a.chapter),'book-marked')}${meta(levels[a.level],'chart-no-axes-column-increasing')}${meta(leitura(a)+' min','clock')}</div>
 ${photo(a.pic)}
 ${tool?`<a href="#${tool}" class="banner">${ic('nav-compass')}${toolName(tool)}${ic('arrow-right')}</a>`:''}
 ${sections.map(([h,p],i)=>`<section id="s${i}"><h2><span>${pad(i+1)}</span>${h}</h2><p>${p}</p>${imagens.includes(i)&&imagens[imagens.indexOf(i)+1]!==a.pic?photo(imagens[imagens.indexOf(i)+1]):''}</section>`).join('')}
 ${fechado?`<div class="paper">${ic('eye-off')}<h3>Queres ver a solução?</h3><p>Os passos seguintes revelam locais e recompensas desta actividade.</p>${btn('revelar','Revelar informação','eye','btn primary')}</div>`:check('l'+a.id,'Concluí este guia')}
 <div class="refs"><small>Para consultar</small>${a.refs.map(source).join('')}</div></article>
 <aside><div class="paper"><small>Neste guia</small>${sections.map(([s],i)=>`<button data-act="sec:${i}">${pad(i+1)} · ${s}</button>`).join('')}
 <label>Notas pessoais<textarea data-nota="${a.id}" maxlength="10000" placeholder="Escreve aqui as tuas notas…">${esc(user.notas[a.id])}</textarea></label></div>
 ${proximo?`<a class="btn primary" href="#artigo/${proximo}">Próximo guia ${ic('arrow-right')}</a>`:''}</aside></div>
 ${heading('Continua a explorar')}<div class="duo">${listas(outros)}</div></div>`
}
