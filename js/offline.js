const edicoes=[['guia','Guia integral','Os artigos desta edição, o atlas, as tabelas e as listas. Inclui soluções e nomes de missões.'],['sem-spoilers','Leitura sem spoilers','Sem a lista de missões, os segredos ou as soluções de tesouros.'],['atlas','Atlas de bolso','Mapa esquemático com legenda e descrições dos destinos. Inclui tesouros.'],['listas','Listas de verificação','Roteiros, actividades, desafios e missões para assinalar no papel. Inclui títulos da história.']]
function livros(){
 return cover('Livros e acesso offline','Leva o guia contigo. Os ficheiros PDF podem ser lidos e impressos sem ligação à Internet.','g3708')+`<div class="wrap zone">${heading('Biblioteca em PDF')}<div class="duo">${edicoes.map(([file,t,desc])=>`<div class="quantity"><div><h3>${t}</h3><p>${desc}</p></div><a href="livros/${file}.pdf" aria-label="Descarregar ${t}" download class="btn">${ic('download')} PDF</a></div>`).join('')}</div>
 ${heading('Consultar sem Internet')}<div class="paper" id="estado" aria-live="polite"></div><p>Para guardar um artigo, usa o ícone de transferência no topo da leitura e escolhe «Guardar como PDF». Nas preferências podes exportar as tuas notas e listas em JSON.</p></div>`
}
const mb=n=>(n/1048576).toLocaleString('pt-PT',{maximumFractionDigits:1})+' MB'
let offlineInfo
async function estadoOffline(){
 const estado=$('#estado')
 if(location.protocol==='file:'){estado.innerHTML=`<h3>Estás a usar a versão portátil</h3><p>Os ${artigos.length} guias, as ${Object.keys(fotos).length} imagens e os quatro PDF estão no teu dispositivo. Mantém os ficheiros na mesma pasta. Para instalar como aplicação, abre o guia por HTTPS ou no servidor local.</p>`;return}
 if(!('serviceWorker' in navigator)){estado.textContent='Este navegador não disponibiliza o modo instalável. Usa a edição portátil.';return}
 try{
 offlineInfo=await (await fetch('./cache.json')).json()
 const space=await navigator.storage?.estimate?.()
 const reg=await navigator.serviceWorker.ready
 const hit=await caches.has(offlineInfo.id)
 estado.innerHTML=`<h3>${hit?'Guia disponível offline':'Guardar o guia'}</h3>
 <p>${artigos.length} guias · ${Object.keys(fotos).length} imagens · 4 PDF · ${mb(offlineInfo.bytes)}. Espaço disponível no navegador: ${space?.quota?mb(space.quota-space.usage):'desconhecido'}.</p>
 <p>No Android ou no Windows, abre o menu do navegador e escolhe «Instalar aplicação» ou «Adicionar ao ecrã principal» quando estiver disponível.</p>
 ${reg.waiting?btn('actualizar','Aplicar nova edição','refresh-cw','btn primary'):btn('offline','Guardar todo o guia offline','download','btn primary')}<div id="downloadState"></div>`
 }catch{estado.textContent='Não foi possível verificar a memória offline. Volta a abrir esta página quando tiveres ligação.'}
}
async function guardarOffline(){
 const display=$('#downloadState'),b=$('[data-act=offline]')
 b.disabled=true
 const info=offlineInfo
 try{
 const cache=await caches.open(info.id)
 let i=0
 for(const path of info.files){
 if(!(await cache.match(path)))await cache.add(path)
 i++;display.innerHTML=`<progress value="${i}" max="${info.files.length}"></progress> ${i} / ${info.files.length}`
 }
 display.textContent='Verificação concluída. Todo o guia está disponível offline.'
 }catch{display.textContent='Transferência incompleta. Confirma a ligação e o espaço livre e volta a tentar.'}
 finally{b.disabled=false}
}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(window.aplicarEdicao)location.reload()})
