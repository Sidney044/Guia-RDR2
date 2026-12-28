import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
const run=script=>execFileSync(process.execPath,['tools/'+script+'.mjs'],{stdio:'inherit'})
const [increment,...words]=process.argv.slice(2)
const details=words.join(' ').trim()
if(!['major','minor','patch'].includes(increment)||!details)throw Error('Usa npm run release -- patch "Resumo da alteração"')
if(git('branch','--show-current')!=='main'||!git('diff','--cached','--name-only'))throw Error('Na branch main, selecciona primeiro as alterações com git add.')
if(git('diff','--name-only')||git('ls-files','--others','--exclude-standard'))throw Error('Revê os ficheiros fora da selecção antes de gerar o livro.')
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const pkg=read('package.json'),lock=read('package-lock.json')
const version=pkg.version.split('.').map(Number)
const i=['major','minor','patch'].indexOf(increment)
version[i]++
version.fill(0,i+1)
const next=version.join('.'),tag='v'+next
if(git('tag','--list',tag))throw Error('Versão já existente')
const js='js/paginas.js'
fs.writeFileSync(js,fs.readFileSync(js,'utf8').replace('v'+pkg.version+' · Guia de fãs',tag+' · Guia de fãs'))
pkg.version=lock.version=lock.packages[''].version=next
for(const [path,data] of Object.entries({'package.json':pkg,'package-lock.json':lock}))fs.writeFileSync(path,JSON.stringify(data,null,2)+'\n')
fs.appendFileSync('CHANGELOG.md','\n## '+tag+' · '+new Date().toISOString().slice(0,10)+'\n\n'+details+'\n')
for(const task of ['book','audit','build','tests'])run(task)
git('add','--','package.json','package-lock.json',js,'CHANGELOG.md','cache.json','sw.js','livros')
git('commit','-m',tag+' · '+details)
git('tag','-a',tag,'-m',details)
git('push','--atomic','origin','main','refs/tags/'+tag)
console.log('Publicada '+tag)
