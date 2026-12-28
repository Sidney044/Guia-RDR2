import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {zipSync} from 'fflate'
import {execFileSync} from 'node:child_process'
import path from 'node:path'
const read=f=>fs.readFileSync(f)
const files=['index.html','manifest.webmanifest',...['js','css','data','assets','livros'].flatMap(d=>fs.readdirSync(d,{recursive:true}).map(f=>(d+'/'+f).replaceAll('\\','/')).filter(f=>fs.statSync(f).isFile()))].sort()
const all={},hash=createHash('sha256')
let bytes=0
for(const f of files){const data=read(f);hash.update(f).update(data);all[f]=data;bytes+=data.length}
const id='guia-oeste-rdr2-'+hash.digest('hex').slice(0,16)
fs.writeFileSync('cache.json',JSON.stringify({id,bytes,files},null,2))
fs.writeFileSync('sw.js',read('tools/sw.template').toString().replace('__CACHE__',id))
for(const f of ['cache.json','sw.js'])all[f]=read(f)
for(const [f,data] of Object.entries(all)){
 fs.mkdirSync(path.dirname('dist/'+f),{recursive:true});fs.writeFileSync('dist/'+f,data)
}
const v=JSON.parse(read('package.json')).version
fs.mkdirSync('entrega',{recursive:true})
const save=(n,obj)=>fs.writeFileSync('entrega/'+n+'-v'+v+'.zip',zipSync(obj,{level:5}))
const extras={}
for(const file of ['README.md','CAPTURAS.md','PROGRESSO.md','CHANGELOG.md','CREDITOS.md','package.json','package-lock.json','.gitignore','.gitattributes','.github/workflows/versao.yml'])if(fs.existsSync(file))extras[file]=read(file)
for(const f of fs.readdirSync('tools'))extras['tools/'+f]=read('tools/'+f)
save('Guia-portatil',{...all,'INSTRUCOES.txt':Buffer.from('Extrai a pasta inteira. Abre index.html no Edge, Brave ou Chrome. Os livros ficam na pasta livros. Usa a roda dentada para exportar as notas e o progresso. Para instalar a app, consulta o README do projecto.'),...extras['CREDITOS.md']?{'CREDITOS.md':extras['CREDITOS.md']}:{} })
save('Guia-projecto',{...all,...extras})
console.log(v,id,files.length,'ficheiros',bytes,'bytes')
