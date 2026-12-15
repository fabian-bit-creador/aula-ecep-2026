import { createHash, timingSafeEqual } from 'node:crypto'
import { put, get, head, BlobPreconditionFailedError, BlobNotFoundError } from '@vercel/blob'

// This value verifies a random 192-bit proof; the access code and decryption key never leave the browser.
const savedDigest = 'ba751e4533b827dbc6ae73a99bbda0f718bd1bcfa7fb070560ef2242d954237e'
const path = 'ecep/v1/progress.enc'
const access = 'private'
const validEnvelope = body => typeof body==='string' && body.length>=48 && body.length<=2000000 && /^[a-zA-Z0-9+/]+=*$/.test(body)
// The CDN can return the same ETag as weak (W/"…") while the API returns it strong ("…"): compare only the hash.
export const tag = v => String(v||'').replace(/^W\//,'').replace(/"/g,'')

export function makeHandler(store, digest) {
  // Versions always come from the Blob API (head/put), never from the CDN response headers.
  const current = async () => {
    try{ return await store.head(path) }
    catch(err){ if(err instanceof BlobNotFoundError||/not found|does not exist/i.test(err.message))return null; throw err }
  }
  return async (req,res) => {
    res.setHeader('Cache-Control','private, no-store')
    const auth=req.headers.authorization||''
    const authorized=/^Bearer [a-f0-9]{64}$/.test(auth) && /^[a-f0-9]{64}$/.test(digest) &&
      timingSafeEqual(createHash('sha256').update(auth.slice(7)).digest(),Buffer.from(digest,'hex'))
    if(!authorized)return res.status(401).json({error:'unauthorized'})
    if(req.method!=='GET' && req.method!=='PUT')return res.status(405).end()
    const version=req.headers['x-progress-version']
    try{
      if(req.method==='GET'){
        const info=await current()
        if(!info)return res.status(200).json({version:null,payload:null})
        if(version&&tag(version)===tag(info.etag))return res.status(204).end()
        const result=await store.get(path,{access,useCache:false})
        if(!result)return res.status(200).json({version:null,payload:null})
        return res.status(200).json({version:tag(info.etag),payload:await new Response(result.stream).text()})
      }
      const body=req.body
      if(typeof version!=='string'||!version||version.length>180||!validEnvelope(body?.payload))
        return res.status(400).json({error:'invalid'})
      const options={access,addRandomSuffix:false,contentType:'application/octet-stream',cacheControlMaxAge:60}
      if(version!=='new'){
        const info=await current()
        if(!info||tag(info.etag)!==tag(version))return res.status(409).json({error:'conflict'})
        Object.assign(options,{allowOverwrite:true,ifMatch:info.etag})
      }
      const result=await store.put(path,body.payload,options)
      return res.status(200).json({version:tag(result.etag)})
    }catch(err){
      if(err instanceof BlobPreconditionFailedError||/already exists|precondition failed/i.test(err.message))
        return res.status(409).json({error:'conflict'})
      return res.status(503).json({error:'unavailable'})
    }
  }
}
export default makeHandler({put,get,head},process.env.ECEP_ACCESS_HASH||savedDigest)
