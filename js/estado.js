'use strict'
const $=(q,el=document)=>el.querySelector(q)
const $$=(q,el=document)=>[...el.querySelectorAll(q)]
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const limpar=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const pad=n=>String(n).padStart(2,'0')
const ic=n=>icons[n]||''
const meta=(nome,icon)=>'<span class="meta">'+ic(icon)+nome+'</span>'
const btn=(id,label,icon,style='icon')=>`<button class="${style}" data-act="${id}" title="${label}" aria-label="${label}">${ic(icon)}${style==='icon'?'':label}</button>`
const opt=(a,n)=>a.map((t,i)=>`<option value="${i}" ${+n===i?'selected':''}>${t}</option>`).join('')
const imagem=(p,t='',prop='')=>`<img src="assets/fotos/${p}.webp" alt="${esc(t)}" ${prop}>`
const cap=n=>n<7?'Capítulo '+n:'Epílogo '+(n-6)
const levels=['Fácil','Intermédio','Avançado']
const category=k=>temas.find(t=>t[0]===k)
const artigo=k=>artigos.find(t=>t.id===+k)
const slides=['ps7','pdc14','steam2','g3714','g3708']
const chave='oeste.guia.v2'
const modelo={cap:1,device:0,spoiler:0,claro:false,grande:false,calmo:true,semMov:false,fav:[],hist:[],checks:[],rota:[],notas:{},materiais:{},sacos:[0],ingredientes:[]}
const perfil=(v={})=>{
 const p=structuredClone(modelo)
 if(!v||typeof v!=='object'||Array.isArray(v))throw Error()
 for(const key in p){
 if(!Object.hasOwn(v,key))continue
 const val=v[key]
 if(typeof val!==typeof p[key]||val===null||Array.isArray(val)!==Array.isArray(p[key]))throw Error()
 if(Array.isArray(val)){
 if(val.length>20000||val.some(x=>key==='checks'?typeof x!=='string'||!/^[a-z0-9-]{1,60}$/i.test(x):key==='ingredientes'?!receitas.some(r=>r.slice(2).includes(x)):!Number.isInteger(x)||x<0||x>=(key==='rota'?marcadores.length:key==='sacos'?bolsas.length:artigos.length+1)))throw Error()
 p[key]=[...new Set(val)]
 }else if(typeof val==='object'){
 for(const [k,x] of Object.entries(val)){
 if(!/^\d{1,3}$/.test(k)||(key==='notas'?typeof x!=='string'||x.length>10000:!Number.isInteger(x)||x<0||x>99))throw Error()
 p[key][k]=x
 }
 }else p[key]=val
 }
 if(![1,2,3,4,5,6,7,8].includes(p.cap)||![0,1,2].includes(p.device)||![0,1,2,3].includes(p.spoiler))throw Error()
 return p
}
let user,temporario=false
try{user=perfil(JSON.parse(localStorage.getItem(chave)||'{}'))}catch{user=perfil();temporario=true}
let timer
function aviso(s){$('#aviso').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#aviso').textContent='',3400)}
function save(){try{localStorage.setItem(chave,JSON.stringify(user))}catch{temporario=true;aviso('Gravação indisponível. Exporta o progresso antes de sair.')} }
function toggle(arr,id){const i=arr.indexOf(id);if(i<0)arr.push(id);else arr.splice(i,1);save()}
const check=(id,t)=>`<label class="check"><input type="checkbox" data-task="${id}" ${user.checks.includes(id)?'checked':''}><span>${esc(t)}</span></label>`
const marked=id=>user.checks.includes(id)
const protegido=a=>[27,28,37].includes(a.id)&&user.spoiler<2
const conteudo=a=>a.sections.filter((s,i)=>!user.calmo||!((a.id===26&&[2,3,4].includes(i))||(a.id===28&&[3,4].includes(i))))
const titulo=a=>a.id===37&&protegido(a)?'A primeira barra de ouro':a.title
const fav=a=>btn('fav:'+a.id,user.fav.includes(a.id)?'Retirar dos favoritos':'Guardar nos favoritos',user.fav.includes(a.id)?'bookmark-check':'bookmark')
const aliases={1:'zero principiante primeiros passos',2:'desbloquear missões',3:'comandos rato ps4 xbox',5:'doma escovar escova alimentar',9:'conseguir obter peles perfeitas estrelas',12:'desbloquear pesca peixes',15:'melhor bolsa lenda do este',17:'jogar poker',20:'joias vender relógios dinheiro',21:'remover recompensa',27:'tesouro encontrar ouro dinheiro',28:'armas gratuitas gratis',31:'tutorial iniciante começar zero',32:'ganhar dinheiro rico vantagem fazer capitulo 2',33:'conseguir cavalo arabe branco',35:'aumentar dead eye',37:'encontrar ouro ganhar dinheiro',38:'fps egpu desempenho gráficos'}
function pesquisa(q){
 const termos=limpar(q).split(' ').filter(w=>!['como','a','e','o','do','que','de','da','um','uma','no','onde','os','as','para','em','conseguir','uma','o'].includes(w)&&w)
 return artigos.map(a=>{
 const head=limpar(titulo(a)+' '+(aliases[a.id]||''))
 const content=limpar(category(a.cat)[1]+' '+(protegido(a)?'':conteudo(a).flat().join(' ')))
 return [a,termos.reduce((s,w)=>s+(head.includes(w)?8:content.includes(w)?2:-1000),0)]
 }).filter(o=>o[1]>=0).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
}
