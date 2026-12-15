import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash,randomBytes } from 'node:crypto'
import { makeHandler } from '../api/progress.js'
import { BlobPreconditionFailedError, BlobNotFoundError } from '@vercel/blob'

// Behaves like Vercel Blob: the API returns strong ETags ("…") and the CDN returns them weak (W/"…").
function fakeStore(){
 let value,n=0
 const strong=()=>'"etag'+n+'"'
 return {
  async put(path,body,o){
   assert.equal(o.access,'private')
   if(n&&!o.allowOverwrite)throw new BlobPreconditionFailedError()
   if(n&&o.ifMatch!==strong())throw new BlobPreconditionFailedError()
   value=body;n++;return {etag:strong()}
  },
  async head(){ if(!n)throw new BlobNotFoundError();return {etag:strong()} },
  async get(path,o){
   assert.equal(o.useCache,false)
   if(!n)return null
   return {statusCode:200,blob:{etag:'W/'+strong()},stream:new Response(value).body}
  }
 }
}
function setup(){
 const proof=randomBytes(32).toString('hex')
 const digest=createHash('sha256').update(proof).digest('hex')
 const handler=makeHandler(fakeStore(),digest)
 return async function call(method,version,payload,secret=proof){
  const res={setHeader(){},status(n){this.code=n;return this},json(x){this.result=x},end(){}}
  const headers={authorization:'Bearer '+secret}
  if(version!==undefined)headers['x-progress-version']=version
  await handler({method,body:{payload},headers},res)
  return [res.code,res.result]
 }
}

test('acceso privado, lectura consistente y control de concurrencia', async()=>{
 const call=setup()
 const payload=randomBytes(120).toString('base64')
 assert.equal((await call('GET',undefined,null,''))[0],401)
 assert.equal((await call('PUT','new',payload,'0'.repeat(64)))[0],401)
 assert.deepEqual(await call('GET'),[200,{version:null,payload:null}])
 assert.equal((await call('PUT',undefined,payload))[0],400)
 assert.equal((await call('PUT','new','texto plano'))[0],400)
 const [, first]=await call('PUT','new',payload)
 assert.equal(first.version,'etag1')
 assert.deepEqual(await call('GET'),[200,{version:'etag1',payload}])
 assert.equal((await call('GET','etag1'))[0],204)
 assert.equal((await call('PUT','new',payload))[0],409)
 assert.equal((await call('PUT','etag1',payload))[0],200)
 assert.equal((await call('PUT','etag1',payload))[0],409)
})

test('la versión leída sirve para guardar después (sin conflictos falsos)', async()=>{
 const call=setup()
 const payload=randomBytes(120).toString('base64')
 await call('PUT','new',payload)
 for(let k=0;k<3;k++){
  const [code,read]=await call('GET')
  assert.equal(code,200)
  assert.equal((await call('GET',read.version))[0],204)
  const [saved,result]=await call('PUT',read.version,payload)
  assert.equal(saved,200,'guardar con la versión leída no debe dar conflicto')
  assert.equal((await call('GET',result.version))[0],204)
 }
})

test('acepta versiones guardadas con el formato anterior', async()=>{
 const call=setup()
 const payload=randomBytes(120).toString('base64')
 await call('PUT','new',payload)
 assert.equal((await call('GET','W/"etag1"'))[0],204)
 assert.equal((await call('PUT','"etag1"',payload))[0],200)
 assert.equal((await call('PUT','W/"etag2"',payload))[0],200)
})
