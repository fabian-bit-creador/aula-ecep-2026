'use strict'
// Escritura matemática y figuras para preguntas y guías.
// mate('{3|4} de 10^{2}') muestra una fracción y un exponente. El texto se esc antes.
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// Un espacio fijo mantiene juntos «x = 5» y «· 10²» al cambiar de línea.
const junto=x=>x.replace(/(^|[ (])([a-zA-Z]) ([=<>≤≥]) (?=[−\d])/g,'$1$2\u00a0$3\u00a0').replace(/(\d) · (?=10\^)/g,'$1\u00a0·\u00a0').replace(/(\d) %/g,'$1\u00a0%').replace(/([(\[]−?[\d.,]+), (?=−?[\d.,]+[)\]])/g,'$1,\u00a0')
const mate=x=>esc(junto(String(x))).replace(/\^\{([^{}]*)\}/g,'<sup>$1</sup>').replace(/\{([^{}|]*)\|([^{}|]*)\}/g,'<span class="frac"><span>$1</span><span class="barra">/</span><span>$2</span></span>')
// Versión de una línea para el listado, el buscador y las descripciones.
const llano=x=>String(x).replace(/\^\{([^{}]*)\}/g,'^$1').replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,a,b)=>[a,b].map(t=>/[ +−·]/.test(t)?'('+t+')':t).join('/'))

const Dibujo=(()=>{
 const tinta='#162340',gris='#63718a',azul='#3157e7',naranja='#c2570c',verde='#08765e'
 const n1=v=>+v.toFixed(2),coma=v=>String(+v.toFixed(2)).replace('.',',').replace('-','−')
 const texto=(x,y,s,o={})=>`<text x="${n1(x)}" y="${n1(y)}" font-size="${o.size||15}" text-anchor="${o.anchor||'middle'}" font-weight="${o.w||550}" fill="${o.fill||tinta}">${esc(s)}</text>`
 const linea=(a,b,o={})=>`<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="${o.color||tinta}" stroke-width="${o.ancho||2}" ${o.trazo?`stroke-dasharray="${o.trazo}"`:''} stroke-linecap="round"/>`
 const poligono=(p,o={})=>`<polygon points="${p.map(q=>q.map(n1).join(',')).join(' ')}" fill="${o.relleno||'none'}" stroke="${o.color||tinta}" stroke-width="${o.ancho||2}" stroke-linejoin="round" ${o.trazo?`stroke-dasharray="${o.trazo}"`:''}/>`
 const punto=(p,o={})=>`<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${o.r||4.5}" fill="${o.relleno||o.color||azul}" stroke="${o.color||azul}" stroke-width="2"/>`
 const circulo=(c,r,o={})=>`<circle cx="${n1(c[0])}" cy="${n1(c[1])}" r="${n1(r)}" fill="${o.relleno||'none'}" stroke="${o.color||tinta}" stroke-width="${o.ancho||2}"/>`
 // Arco de un ángulo entre dos direcciones, en grados y sentido antihorario.
 function arco(c,r,a,b,o={}){
  const q=t=>[c[0]+r*Math.cos(t*Math.PI/180),c[1]-r*Math.sin(t*Math.PI/180)].map(n1).join(' ')
  return `<path d="M${q(a)}A${r} ${r} 0 ${b-a>180?1:0} 0 ${q(b)}" fill="none" stroke="${o.color||naranja}" stroke-width="${o.ancho||2.5}"/>`
 }
 // Piezas para esquemas de Ciencias: cajas, trazos, flechas, ampolletas y pilas.
 const rect=(x,y,w,h,o={})=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.r??8}" fill="${o.relleno||'#fff'}" stroke="${o.color||tinta}" stroke-width="${o.ancho||2}"/>`
 const trazo=(d,o={})=>`<path d="${d}" fill="${o.relleno||'none'}" stroke="${o.color||tinta}" stroke-width="${o.ancho||2}" stroke-linejoin="round" stroke-linecap="round" ${o.trazo?`stroke-dasharray="${o.trazo}"`:''}/>`
 const flecha=(a,b,o={})=>{
  const g=Math.atan2(b[1]-a[1],b[0]-a[0]),c=o.color||tinta,l=12,q=d=>[b[0]-l*Math.cos(g+d),b[1]-l*Math.sin(g+d)]
  return linea(a,[b[0]-8*Math.cos(g),b[1]-8*Math.sin(g)],{color:c,ancho:o.ancho||3})+poligono([b,q(.45),q(-.45)],{relleno:c,color:c,ancho:1})
 }
 const foco=(x,y,on=true)=>circulo([x,y],15,{relleno:on?'#ffe9a8':'#fff'})+linea([x-10,y-10],[x+10,y+10])+linea([x-10,y+10],[x+10,y-10])
 // Pila sobre un cable horizontal: la línea larga es el polo positivo.
 const pila=(x,y)=>rect(x-6,y-3,12,6,{color:'#fff',r:0})+linea([x-6,y-15],[x-6,y+15],{ancho:3})+linea([x+6,y-8],[x+6,y+8],{ancho:5})
 // Envuelve el contenido. El texto alternativo describe la figura completa.
 const lienzo=(w,h,alt,contenido,max=w)=>({svg:`<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${max}px" role="img" aria-label="${esc(alt)}">${contenido}</svg>`,alt})

 // Recta numérica: marcas con rótulo, puntos con nombre y tramos (intervalos).
 function recta({min,max,paso=1,rotulo=v=>Number.isInteger(v)?coma(v):'',puntos=[],tramo,alt,w=400,h=78}){
  const x=v=>26+(v-min)/(max-min)*(w-52),y=h-34,marcas=[]
  for(let i=0;min+i*paso<=max+1e-9;i++){
   const v=+(min+i*paso).toFixed(6),t=rotulo(v)
   marcas.push(linea([x(v),y-(t?8:5)],[x(v),y+(t?8:5)],{ancho:t?2:1.5,color:t?tinta:gris})+(t?texto(x(v),y+27,t,{size:14,fill:gris}):''))
  }
  const tr=tramo?linea([tramo.desde==null?8:x(tramo.desde),y],[tramo.hasta==null?w-8:x(tramo.hasta),y],{color:azul,ancho:5})+
   [tramo.desde,tramo.hasta].filter(v=>v!=null).map(v=>punto([x(v),y],{r:6.5,relleno:tramo.abierto?'#fff':azul})).join(''):''
  return lienzo(w,h,alt,linea([6,y],[w-6,y],{ancho:1.8})+marcas.join('')+tr+puntos.map(([v,n])=>punto([x(v),y])+texto(x(v),y-14,n,{w:700,fill:azul})).join(''))
 }
 // Plano cartesiano con cuadrícula. rectas:[m,n], curvas:función, tramos:lista de puntos.
 // abajo:true deja los números del eje horizontal bajo la cuadrícula cuando hay valores negativos.
 function plano({x=[-5,5],y=[-5,5],u=30,rectas=[],curvas=[],tramos=[],puntos=[],poligonos=[],alt,ejes=['x','y'],rot=1,rotX,rotY,cuadros=true,abajo=false,max}){
  const m=ejes[1].length>2?46:24,w=(x[1]-x[0])*u+m+34,h=(y[1]-y[0])*u+(rot&&ejes[0].length>2?68:54),X=v=>m+(v-x[0])*u,Y=v=>26+(y[1]-v)*u,pie=Y(abajo?y[0]:0),s=[]
  if(cuadros){
   for(let i=Math.ceil(x[0]);i<=x[1];i++)s.push(linea([X(i),Y(y[0])],[X(i),Y(y[1])],{color:'#dfe5f0',ancho:1}))
   for(let i=Math.ceil(y[0]);i<=y[1];i++)s.push(linea([X(x[0]),Y(i)],[X(x[1]),Y(i)],{color:'#dfe5f0',ancho:1}))
  }
  s.push(linea([X(x[0]),Y(0)],[X(x[1])+8,Y(0)],{ancho:1.8}),linea([X(0),Y(y[0])],[X(0),Y(y[1])-8],{ancho:1.8}))
  if(rot){
   for(let i=Math.ceil(x[0]);i<=x[1];i++)if(i&&i%rot===0)s.push(texto(X(i),pie+17,rotX?rotX(i):coma(i),{size:12,fill:gris,w:450}))
   for(let i=Math.ceil(y[0]);i<=y[1];i++)if(i&&i%rot===0)s.push(texto(X(0)-7,Y(i)+4,rotY?rotY(i):coma(i),{size:12,fill:gris,w:450,anchor:'end'}))
  }
  s.push(texto(X(x[1])+14,pie+(ejes[0].length>2?rot?34:20:5),ejes[0],{anchor:ejes[0].length>2?'end':'start',size:14}),texto(ejes[1].length>2?4:X(0),12,ejes[1],{anchor:ejes[1].length>2?'start':'middle',size:14}))
  for(const p of poligonos)s.push(poligono(p.p.map(([a,b])=>[X(a),Y(b)]),{relleno:p.relleno||'#3157e722',color:p.color||azul}),...(p.v||[]).map(([a,b,t])=>texto(X(a),Y(b),t,{size:14,fill:p.color||azul,w:700})))
  for(const [a,b] of rectas){
   const ps=[[x[0],a*x[0]+b],[x[1],a*x[1]+b],...(a?[[(y[0]-b)/a,y[0]],[(y[1]-b)/a,y[1]]]:[])].filter(([p,q])=>p>=x[0]-1e-9&&p<=x[1]+1e-9&&q>=y[0]-1e-9&&q<=y[1]+1e-9).sort((p,q)=>p[0]-q[0])
   s.push(linea([X(ps[0][0]),Y(ps[0][1])],[X(ps.at(-1)[0]),Y(ps.at(-1)[1])],{color:azul,ancho:3}))
  }
  for(const f of curvas){
   const ps=[];for(let i=0;i<=80;i++){const v=x[0]+(x[1]-x[0])*i/80,t=f(v);if(isFinite(t)&&t>=y[0]&&t<=y[1])ps.push([X(v),Y(t)].map(n1).join(','))}
   s.push(`<polyline points="${ps.join(' ')}" fill="none" stroke="${azul}" stroke-width="3" stroke-linecap="round"/>`)
  }
  for(const t of tramos)s.push(`<polyline points="${t.map(([a,b])=>[X(a),Y(b)].map(n1).join(',')).join(' ')}" fill="none" stroke="${azul}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,punto([X(t[0][0]),Y(t[0][1])]),punto([X(t.at(-1)[0]),Y(t.at(-1)[1])]))
  for(const [a,b,t,dx=12,dy=-9] of puntos)s.push(punto([X(a),Y(b)]),t?texto(X(a)+dx,Y(b)+dy,t,{size:14,w:700}):'')
  return lienzo(n1(w),n1(h),alt,s.join(''),max||Math.max(w,300))
 }
 // Barras verticales. series:[[nombre,valores]]. La escala puede partir en un valor distinto de cero.
 function barras({cat,series,desde=0,hasta,paso,alt,w=420,h=280,unidad='',valores=true}){
  const col=[azul,naranja],x0=54,y0=h-34,alto=y0-46,Y=v=>y0-(v-desde)/(hasta-desde)*alto,g=(w-x0-12)/cat.length,b=Math.min(54,g*.72/series.length),s=[]
  for(let v=desde;v<=hasta;v+=paso)s.push(linea([x0,Y(v)],[w-8,Y(v)],{color:v===desde?gris:'#e3e8f2',ancho:v===desde?1.5:1}),texto(x0-8,Y(v)+4,v.toLocaleString('es-CL'),{anchor:'end',size:12.5,fill:gris,w:450}))
  cat.forEach((c,i)=>{
   const cx=x0+g*(i+.5),ini=cx-b*series.length/2
   series.forEach(([,vals],j)=>{
    const x=ini+j*b+1,y=Y(vals[i]),an=b-2,al=y0-y,r=Math.min(4,al)
    s.push(`<path d="M${n1(x)} ${y0}V${n1(y+r)}q0 ${-r} ${r} ${-r}H${n1(x+an-r)}q${r} 0 ${r} ${r}V${y0}z" fill="${col[j]}"/>`)
    if(valores)s.push(texto(x+an/2,y-6,vals[i].toLocaleString('es-CL'),{size:14,w:650}))
   })
   s.push(texto(cx,y0+21,c,{size:14,fill:gris}))
  })
  if(series.length>1)series.forEach(([nm],j)=>s.push(`<rect x="${x0+j*110}" y="8" width="12" height="12" rx="3" fill="${col[j]}"/>`,texto(x0+18+j*110,19,nm,{anchor:'start',size:13})))
  else if(unidad)s.push(texto(x0-46,18,unidad,{anchor:'start',size:12.5,fill:gris,w:450}))
  return lienzo(w,h,alt,s.join(''))
 }
 // Cómic de viñetas propias. Cada viñeta mide 240 × 200 y se apila en el teléfono.
 // viñeta: {fondo, personas:[{x,y,cara,color,brazo}], globos:[{t:[líneas],x,y,a:[x,y],size}], extra, cartel}
 function persona({x,y=196,cara='calma',color=azul,alto=74,mira=0}){
  const cy=y-alto,ojos=[-6,6].map(d=>`<circle cx="${n1(x+d+mira*3)}" cy="${n1(cy-3)}" r="2.2" fill="${tinta}"/>`).join('')
  const boca={calma:`M${x-5+mira*3} ${cy+7}h10`,feliz:`M${x-7+mira*3} ${cy+4}q7 8 14 0`,triste:`M${x-6+mira*3} ${cy+9}q6 -6 12 0`,habla:`M${x-4+mira*3} ${cy+7}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`}[cara]
  return `<path d="M${n1(x-24)} ${y}q0 ${n1(-alto*.62)} 24 ${n1(-alto*.62)}t24 ${n1(alto*.62)}z" fill="${color}" stroke="${tinta}" stroke-width="2" stroke-linejoin="round"/>`+
   `<circle cx="${x}" cy="${n1(cy)}" r="19" fill="#fff" stroke="${tinta}" stroke-width="2"/>${ojos}<path d="${boca}" fill="${cara==='habla'?tinta:'none'}" stroke="${tinta}" stroke-width="2" stroke-linecap="round"/>`
 }
 // El globo se ajusta a sus líneas. `a` es el punto al que apunta la cola.
 function globo({t,x,y,a,size=14}){
  const an=Math.max(...t.map(s=>s.length))*size*.56+22,al=t.length*(size+4)+14,x0=Math.min(Math.max(x-an/2,4),236-an),cx=Math.min(Math.max(a?a[0]:x,x0+18),x0+an-18)
  return `<rect x="${n1(x0)}" y="${y}" width="${n1(an)}" height="${n1(al)}" rx="13" fill="#fff" stroke="${tinta}" stroke-width="2"/>`+
   (a?`<path d="M${n1(cx-7)} ${n1(y+al-1)}L${n1(a[0])} ${n1(a[1])}L${n1(cx+7)} ${n1(y+al-1)}z" fill="#fff" stroke="${tinta}" stroke-width="2" stroke-linejoin="round"/><path d="M${n1(cx-6)} ${n1(y+al-1.5)}h12" stroke="#fff" stroke-width="3"/>`:'')+
   t.map((s,i)=>texto(x0+an/2,y+size+8+i*(size+4),s,{size,w:600})).join('')
 }
 const comic=(vinetas,alt)=>({alt,svg:`<div class="tira" role="img" aria-label="${esc(alt)}">${vinetas.map(v=>`<svg class="fig" viewBox="0 0 240 200" aria-hidden="true"><rect x="1" y="1" width="238" height="198" rx="6" fill="${v.fondo||'#fff'}"/>${v.atras||''}${(v.personas||[]).map(persona).join('')}${v.extra||''}${(v.globos||[]).map(globo).join('')}<rect x="1" y="1" width="238" height="198" rx="6" fill="none" stroke="${tinta}" stroke-width="2"/></svg>`).join('')}</div>`})
 // Imagen guardada en public/img. Se usa igual que un dibujo. Cada archivo se registra en public/img/creditos.json.
 const imagen=(archivo,alt,w,h,max=w)=>({alt,svg:`<img class="fig" src="/img/${esc(archivo)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async" style="max-width:min(100%,${max}px)">`})
 return {tinta,gris,azul,naranja,verde,texto,linea,poligono,punto,circulo,arco,rect,trazo,flecha,foco,pila,lienzo,recta,plano,barras,comic,imagen,coma}
})()
if(typeof module!=='undefined')module.exports={mate,llano,Dibujo}
