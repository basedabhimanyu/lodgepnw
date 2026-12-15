import {build} from 'esbuild'
import assert from 'node:assert/strict'
import {readFileSync,unlinkSync} from 'node:fs'
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)
await build({entryPoints:['Hospitality.tsx'],outfile:'test-temp.cjs',format:'cjs',platform:'node',bundle:true,jsx:'automatic',external:['react','react/jsx-runtime'],define:{'import.meta.env.VITE_FORMSUBMIT_ID':"''"},plugins:[{name:'exportForTests',setup(build){build.onLoad({filter:/Hospitality.tsx$/},args=>({contents:readFileSync(args.path,'utf8')+'\nexport {Demo,Sample,Savings,tracks}',loader:'tsx'}))}}]})
const React=require('react')
const prev=React.useState
let states=[]
React.useState=v=>[v,s=>states.push(s)]
const {Demo,Sample,tracks,Savings}=require('./test-temp.cjs')
const descend=(thing)=>!thing||typeof thing!=='object'?[]:Array.isArray(thing)?thing.flatMap(descend):[thing,...descend(thing.props?.children)]
globalThis.location={origin:'https://www.lodgepnw.com',search:'?city=Bend',pathname:'/weddings'}
globalThis.FormData=class {constructor(form){this.form=form}get(k){return this.form[k]}}
let checks=0
for(const t of tracks){
 const sample=Sample({t,choose:()=>{}})
 const input=descend(sample).find(x=>x.type==='input')
 input.props.onChange({target:{value:'2'}})
 assert.equal(states.pop(),2)
 assert.ok(t.result(1)!==t.result(t.max))
 const form=descend(Demo({kind:t.name,choose:()=>{},plan:'Custom project',setPlan:()=>{}})).find(x=>x.type==='form')
 for(const mode of ['ok','fail','offline','bot']){
  let request
  globalThis.fetch=async(url,o)=>{request=JSON.parse(o.body);if(mode==='offline')throw new Error();return{ok:mode==='ok',json:async()=>({success:'true'})}}
  await form.props.onSubmit({preventDefault(){},currentTarget:{site:'sample.com',email:'guest@example.com',fax:mode==='bot'?'yes':''}})
  assert.equal(states.at(-1),['ok','bot'].includes(mode)?'success':'failed')
  if(mode==='bot'){assert.equal(request,undefined);continue}
  assert.equal(request.Business,t.name)
  assert.equal(request._replyto,'guest@example.com')
  assert.equal(request.Website,'sample.com')
  assert.equal(request.Market,'Bend')
  assert.equal(request.Interest,'Custom project')
  assert.ok(states.at(-3).startsWith('mailto:abhimanyu@lodgepnw.com'))
  checks++
 }
}
assert.equal(descend(Savings()).find(x=>x.type==='strong').props.children,'$2,250')
React.useState=prev
unlinkSync('test-temp.cjs')
console.log('Passed',checks,'mock requests, 5 spam traps, 5 interactive examples and default fee calculator result.')
