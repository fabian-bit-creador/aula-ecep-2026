// Combines the progress of two devices. `base` is the last copy both shared (null when unknown).
function mergeProgress(local,remote,base){
 const clone=v=>JSON.parse(JSON.stringify(v))
 const a=clone(local),b=clone(remote),o=base?clone(base):{log:{},marks:[],runs:[],s:null}

 // Saved questions: keep what either device added, drop what either removed since the shared copy.
 const had=new Set(o.marks),inA=new Set(a.marks),inB=new Set(b.marks)
 const marks=[...new Set([...a.marks,...b.marks])].filter(i=>had.has(i)?inA.has(i)&&inB.has(i):true)

 // Answer history: add the attempts each device made after the shared copy.
 const log={}
 for(const i of new Set([...Object.keys(a.log),...Object.keys(b.log)])){
  const x=a.log[i],y=b.log[i],z=o.log[i]||{count:0,ok:0}
  const changedA=x&&(x.count!==z.count||x.ok!==z.ok),changedB=y&&(y.count!==z.count||y.ok!==z.ok)
  const count=Math.max(0,z.count+((x?.count??0)-z.count)+((y?.count??0)-z.count))
  if(!count)continue
  const ok=Math.min(count,Math.max(0,z.ok+((x?.ok??0)-z.ok)+((y?.ok??0)-z.ok)))
  // El calendario de repaso viene del intento más reciente.
  const recent=x?.at||y?.at?((x?.at||0)>=(y?.at||0)?x:y):null
  const last=recent?recent.last:changedA?x.last:changedB?y.last:(x||y).last
  log[i]=recent?{count,ok,last,box:recent.box,at:recent.at}:{count,ok,last}
 }

 // Finished sessions: keep every one, once, newest first.
 const key=r=>r.date+'|'+r.title+'|'+r.ids.join(',')
 const old=new Set(o.runs.map(key)),keysA=new Set(a.runs.map(key)),keysB=new Set(b.runs.map(key))
 const runs=[],seen=new Set()
 for(const r of [...a.runs,...b.runs]){
  const k=key(r)
  if(seen.has(k)||old.has(k)&&!(keysA.has(k)&&keysB.has(k)))continue
  seen.add(k);runs.push(r)
 }

 // Session in progress: the same session continues with the answers of both devices;
 // two different sessions keep the newest open and file the other one as finished.
 let s=null
 const sa=a.s,sb=b.s,started=x=>x?.started||0
 const sameSession=(x,y)=>x&&y&&started(x)===started(y)&&x.title===y.title&&x.ids.join()===y.ids.join()
 const endedElsewhere=(mine,theirs)=>mine&&!theirs&&o.s&&sameSession(mine,o.s)
 if(sameSession(sa,sb)){
  s={...sb,...sa}
  for(const f of ['a','cut','hint','done'])s[f]={...sb[f],...sa[f]}
 }else if(endedElsewhere(sa,sb)||endedElsewhere(sb,sa))s=null
 else if(sa&&sb){
  const [keep,other]=started(sa)>=started(sb)?[sa,sb]:[sb,sa]
  s=keep
  if(Object.keys(other.a).length){
   const r={ids:other.ids,a:other.a,title:other.title,date:started(other)||Date.now(),expired:false,hints:Object.keys(other.hint).filter(i=>other.hint[i]).length}
   if(!seen.has(key(r))){seen.add(key(r));runs.push(r)}
  }
 }else s=sa||sb

 runs.sort((x,y)=>y.date-x.date)
 const merged={...b,...a,marks,log,runs,s}
 if(a.sheets||b.sheets){
  merged.sheets={}
  for(const id of new Set([...Object.keys(a.sheets||{}),...Object.keys(b.sheets||{})])){
   const x=a.sheets?.[id],y=b.sheets?.[id],z=o.sheets?.[id]
   if(!x||!y){
    if(!z||JSON.stringify(x||y)!==JSON.stringify(z))merged.sheets[id]=x||y
    continue
   }
   // Una entrega congela la hoja. La revisión y el puntaje deben corresponder al mismo intento.
   const k=v=>JSON.stringify(v)
   const history=[...new Map([...x.history,...y.history].map(r=>[k(r),r])).values()].sort((m,n)=>m[0]-n[0])
   const winner=x.started!==y.started?(x.started>y.started?x:y):(x.closed>y.closed?x:y)
   const cells={...winner.cells}
   if(x.started===y.started&&!winner.closed){
    for(const [j,value] of Object.entries(x.cells)){
     if(!cells[j]||value[1]>cells[j][1]||value[1]===cells[j][1]&&value[0]>cells[j][0])cells[j]=value
    }
   }
   merged.sheets[id]={...winner,cells,history}
  }
 }
 // Plan: vale el último que se guardó, salvo que el otro dispositivo haya borrado el mismo.
 const plan=a.plan&&b.plan?(a.plan.set>=b.plan.set?a.plan:b.plan):a.plan||b.plan
 if(plan&&(a.plan&&b.plan||plan.set!==o.plan?.set))merged.plan=plan
 else delete merged.plan

 // Mapa: cada indicador conserva la marca más reciente.
 if(a.map||b.map){
  merged.map={}
  for(const id of [...new Set([...Object.keys(a.map||{}),...Object.keys(b.map||{})])].sort()){
   const x=a.map?.[id],y=b.map?.[id],z=o.map?.[id]
   if(!x||!y){
    if(!z||JSON.stringify(x||y)!==JSON.stringify(z))merged.map[id]=x||y
    continue
   }
   const cells={}
   for(const k of [...new Set([...Object.keys(x),...Object.keys(y)])].sort()){
    const m=x[k],n=y[k]
    cells[k]=!n||m&&(m[1]>n[1]||m[1]===n[1]&&m[0]>n[0])?m:n
   }
   merged.map[id]=cells
  }
 }
 return merged
}
if(typeof module!=='undefined')module.exports=mergeProgress
