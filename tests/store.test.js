import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash,randomBytes } from 'node:crypto'
import { makeHandler } from '../api/progress.js'
import { BlobPreconditionFailedError } from '@vercel/blob'

test('acceso privado, lectura consistente y control de concurrencia', async()=>{
 const proof=randomBytes(32).toString('hex')
 const digest=createHash('sha256').update(proof).digest('hex')
 let value,etag=0
 const handler=makeHandler({
  async put(path,body,o){
   assert.equal(o.access,'private')
   if(etag && o.ifMatch!==String(etag))throw new BlobPreconditionFailedError()
   value=body;return {etag:String(++etag)}
  },
  async get(path,o){
   assert.equal(o.useCache,false)
   if(!etag)return null
   if(o.ifNoneMatch===String(etag))return {statusCode:304}
   return {statusCode:200,blob:{etag:String(etag)},stream:new Response(value).body}
  }
 },digest)
 async function call(method,version,payload,secret=proof){
  const res={setHeader(){},status(n){this.code=n;return this},json(x){this.result=x},end(){}}
  await handler({method,body:{payload},headers:{authorization:'Bearer '+secret,'x-progress-version':version}},res)
  return [res.code,res.result]
 }
 const payload=randomBytes(120).toString('base64')
 assert.equal((await call('GET',null,null,''))[0],401)
 assert.equal((await call('PUT','new',payload,'0'.repeat(64)))[0],401)
 assert.deepEqual(await call('GET'),[200,{version:null,payload:null}])
 assert.equal((await call('PUT',undefined,payload))[0],400)
 assert.equal((await call('PUT','new','texto plano'))[0],400)
 assert.deepEqual(await call('PUT','new',payload),[200,{version:'1'}])
 assert.deepEqual(await call('GET'),[200,{version:'1',payload}])
 assert.equal((await call('GET','1'))[0],204)
 assert.equal((await call('PUT','new',payload))[0],409)
 assert.equal((await call('PUT','1',payload))[0],200)
 assert.equal((await call('PUT','1',payload))[0],409)
})
