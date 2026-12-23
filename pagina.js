/* De perfil: portada que gira, estantería, índice, ficha e idiomas.
   Las obras y el CV se editan en datos.js; el motor de pinceladas está en trazo.js. */
const $=s=>document.querySelector(s), html=document.documentElement, VER='?v=21';
const L=()=>html.lang==='en'?'en':'es';
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}, mix=(a,b,t)=>a+(b-a)*t;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
{
const T={
 es:{disponible:'Disponible',consultar:'Consultar disponibilidad',coleccion:'Colección privada',solo:'Exposiciones individuales',group:'Exposiciones colectivas',edu:'Formación',obras:n=>`${n} obras`,tecnica:'Técnica',medidas:'Medidas',anio:'Año',estado:'Estado',titulo:'Título',serie:'Serie',sinMedidas:'medidas por confirmar',sinSoporte:'sin soporte físico',sinEscala:'Se muestra sin escala.',indice:'Índice de obras',ver:'Ver la obra',de:'de',persona:'1,70 m',escala:d=>`La obra, ${d}, en una pared junto a una persona de 1,70 m`,consulta:'Consulta: ',hola:(t,a)=>`Hola, me interesa la obra «${t}» (${a}).`},
 en:{disponible:'Available',consultar:'Ask about availability',coleccion:'Private collection',solo:'Solo exhibitions',group:'Group exhibitions',edu:'Education',obras:n=>`${n} works`,tecnica:'Medium',medidas:'Size',anio:'Year',estado:'Status',titulo:'Title',serie:'Series',sinMedidas:'size to be confirmed',sinSoporte:'no physical support',sinEscala:'Shown without scale.',indice:'Index of works',ver:'See the work',de:'of',persona:'1.70 m',escala:d=>`The work, ${d}, on a wall next to a person 1.70 m tall`,consulta:'Enquiry: ',hola:(t,a)=>`Hello, I am interested in the work “${t}” (${a}).`}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=c=>`rgb(${c.map(v=>Math.round(v*255)).join(' ')})`, azar=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const slug=w=>w.img.replace(/^obras\//,'').replace(/\.webp(\?.*)?$/,''), cual=id=>WORKS.findIndex(w=>slug(w)===id), serie=w=>SERIES.find(s=>s.id===w.serie);
const num=n=>(Math.round(n*10)/10).toLocaleString(L()==='en'?'en-US':'es-EC'), tec=w=>L()==='en'?w.tecnicaEn||w.tecnica:w.tecnica, mide=w=>w.alto&&w.ancho;
const cm=w=>w.digital?T[L()].sinSoporte:mide(w)?`${num(w.alto)}\u00a0×\u00a0${num(w.ancho)}\u00a0cm`:T[L()].sinMedidas;
const datos=w=>`${w.anio}. ${tec(w)}, ${cm(w)}`, mayus=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- portada: escenas ----------
   obra: nombre de su foto. lineas: título en pantalla ancha y en teléfono (letras disponibles: GLIFOS, en trazo.js).
   modo: cómo se escribe con las pinceladas de ese cuadro, recortadas en assets/pinceladas/. */
const ESCENAS=[
 {obra:'isabela',lineas:[['JUAN FRANCISCO','GONZÁLEZ'],['JUAN','FRANCISCO','GONZÁLEZ']],modo:'peldanos',largo:28,fino:.74,cy:.455,op:{esp:15.5,vy:1.12,gap:44},opm:{esp:15.5,vy:2.1,gap:52,tr:34,max:1},fondo:'#00528A',tinta:'#fff',contra:'#00324F'},
 {obra:'portada-del-proximo-disco-de-los-arctic',lineas:[['OJALÁ'],['OJALÁ']],modo:'renglones',op:{tr:42,vy:1.5,filas:17,grosor:12},opm:{tr:36,vy:4,filas:34,grosor:13},fondo:'#1A1D23',tinta:'#fff',contra:'#111'},
 {obra:'carnevale',lineas:[['CARNEVALE'],['CARNE','VALE']],modo:'toques',largo:25,op:{tr:44,vy:2.7,esp:11.5,hebras:[-4.5,4.5]},opm:{tr:38,vy:2.1,gap:48,esp:10.5,hebras:[-4,4]},fondo:'#4F8037',tinta:'#fff',contra:'#1F3812'},
 {obra:'las-almas',lineas:[['LAS ALMAS'],['LAS','ALMAS']],modo:'cuentas',largo:25,hondo:.13,op:{tr:38,vy:2.3,filas:11,dx:21},opm:{tr:34,vy:2.6,filas:13,dx:20,gap:56,max:1},fondo:'#FFFFFF',tinta:'#111',contra:'#fff'},
 {obra:'el-desierto',lineas:[['EL DESIERTO'],['EL','DESIERTO']],modo:'toques',largo:25,op:{tr:46,vy:3,esp:12,hebras:[-4.5,4.5]},opm:{tr:42,vy:3.5,gap:64,esp:11.5,hebras:[-4.5,4.5],max:1},fondo:'#D9AD00',tinta:'#111',contra:'#FFE27A'}
].filter(e=>cual(e.obra)>-1);
const N=ESCENAS.length, LARGO=2.5; ESCENAS.forEach(e=>{e.c=rgb(e.fondo);e.w=WORKS[cual(e.obra)]});

const GI=$('#giro'),FJ=$('#fijo'),lz=$('#lienzo'),RO=$('#rotulo'),LA=$('#lamina'),PO=$('#portada'),tema=$('meta[name=theme-color]');
let v=null; try{ v=TRAZO.crear(lz,{foto:!!window.__foto}) }catch(e){ console.warn(e) }
if(v){ GI.style.height=`${N*LARGO*100+60}svh`; GI.classList.add('gira') }
function cargar(i){ if(!v||i<0||i>=N) return Promise.resolve(); const e=ESCENAS[i]; return e.pide||(e.pide=v.atlas('assets/pinceladas/'+e.obra,VER).then(a=>{e.a=a;e.para='';pedir()}).catch(x=>{console.error(x);e.pide=null})) }

/* reparto: qué pincelada va a qué lugar de qué letra */
let W=0,H=0,dpr=1;
function caja(e){ const movil=W/H<.8, a=e.a, pa=a.w/a.h, aw=movil?.88*W:Math.min(.54*W,W-460), ah=movil?.54*H:.76*H, h=Math.min(ah,aw/pa), w=h*pa, cx=movil?W/2:Math.max(aw/2+.045*W,.31*W), cy=movil?.115*H+h/2:H*.52; return{x:cx-w/2,y:cy-h/2,w,h,movil} }
function repartir(e){ const k=`${W}x${H}`; if(e.para===k) return; e.para=k; const c=e.b=caja(e), a=e.a, movil=c.movil, P=a.p; const letra=TRAZO.componer(e.lineas[movil?1:0],W*(movil?.88:.90),H*(movil?.52:.60),e.modo,movil&&e.opm||e.op);
  const Q=letra.pts, n=Q.length, m=P.length, M=Math.max(n,m), oy=(movil?(e.cy?.45:.49):e.cy||.515)*H-H/2, D=e.D=Math.max(W,H*.9)*1.55; const il=Q.map((_,i)=>i).sort((p,q)=>Q[p].y-Q[q].y||Q[p].x-Q[q].x), ip=P.map((_,i)=>i).sort((p,q)=>P[p][1]-P[q][1]); const kx=c.w/a.w;
  e.filas=e.modo==='cuentas'?[...new Set(Q.map(p=>p.fila))].map(f=>{const g=Q.filter(p=>p.fila===f);return{y:g[0].y+oy,x0:Math.min(...g.map(p=>p.x))-34*g[0].e*.5,x1:Math.max(...g.map(p=>p.x))+34*g[0].e*.5}}):null;
  const lm=P.map(p=>p[7]).sort((x,y)=>x-y)[m>>1]; e.t=[]; for(let j=0;j<M;j++){ const l=Q[il[Math.min(n-1,j*n/M|0)]], q=P[ip[Math.min(m-1,j*m/M|0)]], [u,w0,ax,ay,w,h,ang,lon,cor]=q, r=azar(j);
    const X=l.x, Y=l.y+oy, U=c.x+u*c.w-W/2, V=c.y+w0*c.h-H/2, z=-U*(D-X*(1+U/D)/(1+X*U/(D*D)))/D; let wl,hl,g=0; const A=ang*Math.PI/180;
    if(e.modo==='renglones'){ wl=(l.largo+2*l.e)*w/lon; hl=l.alto*.90*h/Math.max(cor,h*.55) }
    else { const obj=e.largo*l.e*(e.modo==='toques'?.8+.45*r:1), f=obj/mix(lm,lon,e.modo==='cuentas'?.6:.85); wl=w*f; hl=h*f; if(e.fino){ /* las rayas se adelgazan a lo ancho para que se lea el peldaño */ const ca=Math.abs(Math.cos(A)),sa=Math.abs(Math.sin(A)); wl*=mix(1,e.fino,sa); hl*=mix(1,e.fino,ca) } if(e.modo!=='cuentas'){ g=l.a+(e.modo==='peldanos'?Math.PI/2:(azar(j+900)-.5)*.5)-A; g=((g+Math.PI/2)%Math.PI+Math.PI)%Math.PI-Math.PI/2 } }
    e.t.push({X,z,Y,V,wl,hl,wp:w*kx,hp:h*kx,g,a:[ax/a.aw,ay/a.ah,w/a.aw,h/a.ah],d:0}) } }

/* giro: q va de 0 a 1 dentro de la escena */
const raton={x:0,X:0}; let tiempo=0, tira=0, tiraV=0, toma=null;
function dibujar(e,q,primera){ repartir(e);
  const entra=primera?0:1-sm(0,.15,q), sale=sm(.91,1,q), s0=primera?sm(.10,.58,q):sm(.24,.62,q), s=Math.max(0,Math.min(1,s0+tira)), va=quieto?0:(1-sm(.0,.25,s))*(1-entra);
  const fi=(s*90-entra*62+sale*60+va*(raton.X*5+Math.sin(tiempo*.55)*2.6))*Math.PI/180, C=Math.cos(fi),S=Math.sin(fi),D=e.D, m=s*s*(3-2*s), w=Math.sin(Math.PI*Math.min(1,s+entra*.4+sale*.4)), plano=sm(.88,1,s)*(1-sale), op=(1-sm(.15,.95,entra))*(1-sm(.25,.95,sale)), zo=(1-.22*entra)*(1+.55*sale), Z=e.t, B=v.datos, hon=mix(e.hondo||.3,1,sm(0,.45,Math.max(s,entra))); let k=0;
  for(const p of Z){ p.zz=p.z*hon; p.x=p.X*(D-p.zz)/D; p.d=D-(p.x*S+p.zz*C) } Z.sort((a,b)=>b.d-a.d); const u=dpr;
  if(e.filas&&op>.01){ const o=(1-sm(.02,.35,s))*(1-sm(0,.8,entra))*.75; if(o>.01) for(const f of e.filas){ const y=f.y; B.set([(W/2+(f.x0+f.x1)/2*C*zo)*u,(H/2+y*zo)*u,(f.x1-f.x0)*C*zo*u,Math.max(1,1.6*u),0,0,0,0,0,0,o,2],k*12); k++ } }
  const falta=v.MAX-k-2*Z.length, min=Math.min(W,H);
  for(const p of Z){ const P=D/p.d, pf=1+(P-1)*w, x=(p.x*C-p.zz*S)*P*zo, y=mix(p.Y,p.V,m)*pf*zo, a=mix(p.wl,p.wp,m)*pf*zo, b=mix(p.hl,p.hp,m)*pf*zo, g=p.g*(1-m), X=(W/2+x)*u, Y=(H/2+y)*u, el=Math.max(0,.010+(P-1)*.05)*min*(1-plano)*(1+w*.8), ti=Math.max(0,Math.min(.5,(1-P)*(.45+w*1.1)))*(1-plano);
    if(falta>0&&el>.3){ B.set([X+el*.55*u,Y+el*u,a*u,b*u,p.a[0],p.a[1],p.a[2],p.a[3],g,0,op*.34*(1-ti),1],k*12); k++ }
    B.set([X,Y,a*u,b*u,p.a[0],p.a[1],p.a[2],p.a[3],g,ti,op,0],k*12); k++ }
  const f=e.cAct; v.dibujar(B,k,e.a.t,{fondo:f,sombra:f.map(z=>z*.28),cuerda:rgb('#222222')}); return{s,sale,entra} }

/* cuadro a cuadro */
let pend=false,visible=true,ult=0,actual=-1,ultS=null;
function talla(){ W=FJ.clientWidth;H=FJ.clientHeight; dpr=Math.min(devicePixelRatio||1,2); if(v) v.medir(Math.round(W*dpr),Math.round(H*dpr)) }
const progreso=()=>Math.max(0,Math.min(N-.0001,-GI.getBoundingClientRect().top/(H*LARGO)));
function rotular(i){ actual=i; const e=ESCENAS[i], w=e.w; RO.innerHTML=`<h2${w.titulo.length>24?' class="largo"':''}>${esc(w.titulo)}</h2><p>${esc(datos(w))}</p><button type="button" class="boton">${T[L()].ver}</button>`; RO.querySelector('button').onclick=()=>abrir(cual(e.obra)); LA.firstElementChild.src=w.img; html.style.setProperty('--contra',e.contra); if(cab.dataset.en==='giro') tema.content=e.fondo }
function pintar(ts){ pend=false; const dt=ts-ult; ult=ts; if(!quieto) tiempo+=Math.min(dt,60)/1000; raton.X+=(raton.x-raton.X)*.07; if(!toma&&tira){ tiraV+=(-tira*46-tiraV*11)*Math.min(dt,33)/1000; tira+=tiraV*Math.min(dt,33)/1000; if(Math.abs(tira)<.0015&&Math.abs(tiraV)<.01) tira=tiraV=0 }
  let x=progreso(), i=Math.floor(x), q=x-i; if(quieto) q=q<.4?(i?.2:0):.8; const e=ESCENAS[i], pr=ESCENAS[i-1], sg=ESCENAS[i+1]; if(i!==actual) rotular(i);
  const t=q<.07&&pr?.5+q/.14:q>.93&&sg?(q-.93)/.14:-1; e.cAct=t<0?e.c:q<.5?e.c.map((c,k)=>mix(pr.c[k],c,t)):e.c.map((c,k)=>mix(c,sg.c[k],t)); FJ.style.backgroundColor=css(e.cAct); html.style.setProperty('--letra',e.tinta);
  cargar(i).then(()=>{if(q>.2)cargar(i+1)});
  if(e.a){ const r=dibujar(e,q,!i); ultS=r.s; GI.classList.add('vivo'); const c=e.b, fin=sm(.965,.998,r.s)*(1-sm(0,.18,r.sale)); LA.style.cssText=`left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;opacity:${fin}`; lz.style.opacity=fin>.98?0:1;
    RO.style.opacity=fin;RO.inert=fin<.5; if(c.movil){RO.style.left=RO.style.right='var(--margen)';RO.style.top=c.y+c.h+18+'px'}else{RO.style.left=c.x+c.w+Math.max(30,W*.035)+'px';RO.style.right='var(--margen)';RO.style.top=c.y+c.h-RO.offsetHeight+'px'}
    PO.style.opacity=i?0:1-sm(.04,.22,r.s); PO.style.visibility=i||r.s>.25?'hidden':'visible' }
  if(visible&&!document.hidden&&!window.__foto&&(!quieto||tira)) pedir() }
function pedir(){ if(!pend&&v){pend=true;requestAnimationFrame(pintar)} }

/* cabecera: cada pantalla le da su color */
const cab=$('#cab');
{ const C={giro:['','',''],obra:['#111','#fff','#ffffff'],proxima:['#111','','#EE9F97'],sobre:['#fff','#B3191C','#B3191C'],contacto:['#111','#E2B400','#E2B400']};
  const io=new IntersectionObserver(l=>l.forEach(x=>{ if(!x.isIntersecting) return; const id=x.target.id, c=C[id]; cab.dataset.en=id; cab.style.color=c[0]; cab.style.backgroundColor=c[1]; tema.content=c[2]||ESCENAS[Math.max(0,actual)].fondo }),{rootMargin:'-5% 0px -94% 0px'}); Object.keys(C).forEach(i=>io.observe(document.getElementById(i))) }

if(v){ talla(); cargar(0); pedir(); addEventListener('resize',()=>{talla();pedir()}); addEventListener('scroll',()=>{if(visible)pedir()},{passive:true}); document.addEventListener('visibilitychange',pedir); new IntersectionObserver(l=>{visible=l[0].isIntersecting;if(visible)pedir()}).observe(GI);
  if(matchMedia('(hover:hover)').matches) addEventListener('pointermove',e=>{raton.x=e.clientX/innerWidth*2-1},{passive:true});
  /* arrastrar de lado gira las letras con la mano */
  FJ.addEventListener('pointerdown',e=>{ if(e.target.closest('button,a')) return; toma={x:e.clientX,t:tira}; FJ.setPointerCapture(e.pointerId); FJ.classList.add('toma') });
  FJ.addEventListener('pointermove',e=>{ if(!toma) return; const d=Math.abs(e.clientX-toma.x)/(W*.55); tira=Math.max(-1.1,Math.min(1.1,toma.t+((ultS??0)>.5&&toma.t<=0&&progreso()%1>.4?-d:d))); tiraV=0; pedir() });
  for(const n of ['pointerup','pointercancel']) FJ.addEventListener(n,()=>{ toma=null; FJ.classList.remove('toma'); pedir() });
  lz.addEventListener('webglcontextlost',e=>{e.preventDefault();GI.classList.remove('vivo')}) }
window.__vuelo={v,ESCENAS,cargar,repartir,dibujar,ponTira:x=>{tira=x;toma={}},ir:x=>scrollTo({top:GI.offsetTop+x*H*LARGO,behavior:'instant'}),pintar:()=>pintar(performance.now())};

/* ---------- estantería: cuadros de canto que se abren según el foco ---------- */
const hay=SERIES.filter(s=>WORKS.some(w=>w.serie===s.id));
$('#baldas').innerHTML=hay.map(s=>`<div class="balda" id="serie-${s.id}"><h3></h3><p></p><div class="pista"><div class="escena">${WORKS.map((w,i)=>w.serie!==s.id?'':`<button type="button" class="lienzo" data-i="${i}"><img src="${esc(w.img)}" alt="" width="${w.fw}" height="${w.fh}" loading="lazy" decoding="async" draggable="false"><span class="canto"></span></button>`).join('')}<div class="cartela" aria-hidden="true"></div></div><div class="tramo"></div></div></div>`).join('');
const PASO=74, baldas=[...document.querySelectorAll('.balda')].map((el,b)=>{ const it=[...el.querySelectorAll('.lienzo')].map(n=>({n,w:WORKS[+n.dataset.i],i:+n.dataset.i})), ini=Math.max(0,hay[b].id==='implicados'?it.findIndex(t=>slug(t.w)==='isabela'):Math.min(7,it.length>8?7:0)); return{el,pista:el.querySelector('.pista'),es:el.querySelector('.escena'),tr:el.querySelector('.tramo'),ca:el.querySelector('.cartela'),it,f:ini,F:ini,vis:false,cual:-1} });
function rotularBaldas(){ const t=T[L()]; baldas.forEach((B,b)=>{ const s=hay[b], a=B.it.map(x=>+x.w.anio).filter(Boolean), r=a.length?[...new Set([Math.min(...a),Math.max(...a)])].join('–')+', ':''; B.el.querySelector('h3').textContent=s[L()]; B.el.querySelector('p').textContent=`${r}${t.obras(B.it.length)}. ${L()==='en'?s.noteEn:s.noteEs}${B.it.every(x=>x.w.digital)?' '+t.sinEscala:''}`; for(const x of B.it) x.n.firstElementChild.alt=`${x.w.titulo}, ${x.w.anio}. ${tec(x.w)}. Juan Francisco González`; B.cual=-1 }) }
function medirBaldas(){ const dedo=matchMedia('(hover:none)').matches||innerWidth<=760, alto=Math.round(Math.min(innerHeight*.60,innerWidth*(dedo?.86:.36),560)); for(const B of baldas){ B.dedo=dedo; B.W=B.pista.clientWidth; if(!B.W) continue; const k=alto/182; let max=0; for(const t of B.it){ const h=(t.w.alto||(t.w.digital?150:100))*k; t.h=h; t.an=h*t.w.fw/t.w.fh; if(t.an>B.W*.84){ t.h*=B.W*.84/t.an; t.an=B.W*.84 } max=Math.max(max,t.h); t.n.style.setProperty('--w',t.an.toFixed(1)+'px'); t.n.style.setProperty('--h',t.h.toFixed(1)+'px') } B.g=Math.max(9,4*k); B.es.style.setProperty('--alto',(max+26).toFixed(0)+'px'); B.es.style.setProperty('--g',B.g.toFixed(1)+'px'); B.tr.style.width=dedo?B.W+(B.it.length-1)*PASO+'px':'1px'; if(dedo&&!B.puesto){ B.puesto=1; B.pista.scrollLeft=B.F*PASO } } colocar(true) }
function anchoEn(B,f){ const i=Math.max(0,Math.min(B.it.length-1,Math.floor(f))), j=Math.min(B.it.length-1,i+1); return mix(B.it[i].an,B.it[j].an,Math.max(0,Math.min(1,f-i))) }
let anda=false; function colocar(ya){ anda=false; let mas=false; for(const B of baldas){ if(!B.W||!B.vis&&!ya) continue; const d=B.F-B.f; if(ya||quieto) B.f=B.F; else if(Math.abs(d)>.002){ B.f+=d*.16; mas=true } else B.f=B.F; const n=B.it.length, f=B.f, wo=anchoEn(B,f), ma=B.dedo?18:26, mg=parseFloat(getComputedStyle(B.el.querySelector('h3')).paddingLeft); const hueco=B.W-2*mg; let paso,xf; if(B.dedo){ paso=30; xf=B.W/2 } else { const ex=B.W*.035; paso=n>1?Math.min(84,(hueco-ex-wo-2*ma)/(n-1)):0; B.x0=mg+ex; B.sp=paso*(n-1)+wo; xf=B.x0+wo/2+paso*f }
    B.it.forEach((t,i)=>{ const e=i-f, ab=1-sm(.0,1,Math.abs(e)), se=Math.max(-1,Math.min(1,e)), x=xf+e*paso+se*(wo/2+ma), ang=84*(1-ab); t.x=x; t.n.style.transform=`translateX(${x.toFixed(2)}px) translateZ(${(ab*34).toFixed(1)}px) rotateY(${ang.toFixed(2)}deg)`; t.n.style.zIndex=Math.round(100-Math.abs(e)*2) });
    const c=Math.max(0,Math.min(n-1,Math.round(f))), t=B.it[c]; if(c!==B.cual){ B.cual=c; B.ca.innerHTML=`<b>${esc(t.w.titulo)}</b>${esc(datos(t.w))}`; B.cw=B.ca.offsetWidth } B.ca.style.transform=`translateX(${Math.max(mg,Math.min(B.W-B.cw-mg,t.x-t.an/2)).toFixed(1)}px)`; B.ca.style.opacity=1-sm(.25,.5,Math.abs(f-c)) }
  if(mas) mover() }
function mover(){ if(!anda){anda=true;requestAnimationFrame(()=>colocar())} }
for(const B of baldas){ B.es.addEventListener('pointermove',e=>{ if(B.dedo||e.pointerType==='touch') return; const r=B.es.getBoundingClientRect(), n=B.it.length, p=(e.clientX-r.left-B.x0)/B.sp; B.F=Math.max(0,Math.min(n-1,p*n-.5)); B.F=mix(B.F,Math.round(B.F),.72); mover() }); B.pista.addEventListener('scroll',()=>{ if(!B.dedo) return; const g=B.pista.scrollLeft/PASO; B.F=Math.max(0,Math.min(B.it.length-1,mix(g,Math.round(g),.6))); mover() },{passive:true});
  B.it.forEach((t,i)=>{ t.n.addEventListener('focus',()=>{ if(!t.n.matches(':focus-visible')) return; B.el.scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'}); if(B.dedo) B.pista.scrollTo({left:i*PASO}); else {B.F=i;mover()} }); t.n.addEventListener('click',()=>{ if(Math.abs(i-B.f)<.55) abrir(t.i); else if(B.dedo) B.pista.scrollTo({left:i*PASO,behavior:quieto?'auto':'smooth'}); else {B.F=i;mover()} }) });
  new IntersectionObserver(l=>{B.vis=l[0].isIntersecting;if(B.vis)mover()},{rootMargin:'200px'}).observe(B.el);
  /* los cantos se cargan cuando la fila se acerca */
  const io=new IntersectionObserver(l=>{ if(!l[0].isIntersecting) return; io.disconnect(); for(const t of B.it) t.n.style.setProperty('--img',`url("${t.w.img}")`) },{rootMargin:'900px'}); io.observe(B.el) }
addEventListener('resize',medirBaldas);

/* ---------- índice ---------- */
const IN=$('#indice'), VI=$('#vistazo');
function pintarIndice(){ const t=T[L()], f=WORKS.map((w,i)=>({w,i})).sort((a,b)=>b.w.anio-a.w.anio||a.w.titulo.localeCompare(b.w.titulo,'es'));
  IN.innerHTML=`<table><caption class="oculto">${t.indice}</caption><thead><tr><th scope="col">${t.titulo}</th><th scope="col">${t.anio}</th><th scope="col" class="ancho">${t.serie}</th><th scope="col" class="ancho">${t.tecnica}</th><th scope="col" class="ancho">${t.medidas}</th></tr></thead><tbody>${f.map(({w,i})=>`<tr data-i="${i}"><td><button type="button">${esc(w.titulo)}</button></td><td class="anio">${esc(w.anio)}</td><td class="ancho">${esc(serie(w)?.[L()]||'')}</td><td class="ancho">${esc(tec(w))}</td><td class="ancho anio">${esc(mayus(cm(w)))}</td></tr>`).join('')}</tbody></table>` }
IN.addEventListener('click',e=>{ const f=e.target.closest('tr[data-i]'); if(f){ VI.classList.remove('si'); abrir(+f.dataset.i) } });
IN.addEventListener('pointermove',e=>{ const f=e.pointerType==='mouse'&&e.target.closest('tr[data-i]'); if(!f){ VI.classList.remove('si'); return } const w=WORKS[+f.dataset.i]; if(VI.dataset.i!==f.dataset.i){ VI.dataset.i=f.dataset.i; VI.src=w.img; VI.width=w.fw; VI.height=w.fh } const h=VI.offsetHeight||300, a=h*w.fw/w.fh, x=e.clientX+28+a>innerWidth-16?e.clientX-28-a:e.clientX+28; VI.style.transform=`translate(${x.toFixed()}px,${Math.max(76,Math.min(innerHeight-h-16,e.clientY-h/2)).toFixed()}px)`; VI.classList.add('si') });
IN.addEventListener('pointerleave',()=>VI.classList.remove('si')); addEventListener('scroll',()=>VI.classList.remove('si'),{passive:true});
$('.vista').addEventListener('click',e=>{ const b=e.target.closest('button[data-v]'); if(!b) return; const ind=b.dataset.v==='indice'; IN.hidden=!ind; $('#baldas').hidden=ind; document.querySelectorAll('.vista button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); if(!ind) medirBaldas() });

/* ---------- CV (en, es: texto propio con cursivas) ---------- */
function pintarCV(){ const t=T[L()]; $('#cv').innerHTML=[[t.solo,SOLO],[t.group,GROUP],[t.edu,EDU]].map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(x=>`<li><span class="anio">${esc(x.y)}</span><span>${x[L()]}</span></li>`).join('')}</ul></div>`).join('') }

/* ---------- ficha ---------- */
const F=$('#ficha'), ES=$('#escenario'), tO=$('#tab-obra'), tE=$('#tab-escala'); let k=-1, modo='obra', vuelve=null;
/* figura de perfil de 170 unidades de alto: 1 unidad = 1 cm */
const PERSONA='<path d="M31 1.5C24 .8 19.6 5 19.6 11.6c0 4.6 1.9 7.6 3.6 10.4 1 1.8.9 4-.2 5.7C20 30.5 15.5 32.5 14 38.5c-1.6 6.5-1.1 14.5.6 22 1 4.5 1.6 8.5 1.1 12.5-1.3 5.6-1.9 11-1.1 17.5 1.3 9.5 5.1 18.5 5.8 28.5.6 9-.6 17-.4 26 .1 6 .8 10.5.6 15.5-.1 3-.8 5.5-.5 9.5H42.5c1.6 0 2.1-2.3.7-3.5-3.2-2.7-7.7-3.9-10.2-6.7-.5-6 1.1-13.3 1.9-20.8.9-8.5.6-16 1.9-24.5 1.6-10.5 3.8-20 3.3-31-.3-6.5-1.3-10.5-.9-16 .5-6.5 2.5-12.5 2-19.5-.4-6.3-2.7-10.7-6.2-14.5-1.2-1.3-1.7-3.2-1.4-5 .1-.8.7-1.3 1.5-1.2 2.5.2 5 .2 5.8-1.7.5-1.2-.1-2.3.3-3.4.3-.8 1.1-1 1.1-1.9 0-.6-.5-1-.4-1.6.2-.9 2.3-.8 2.3-2.2 0-1.5-2.9-4.3-3.4-6.7C40.3 5.7 37.5 2.2 31 1.5Z"/><path d="M24.5 40.5c-3.2 8-3 18.5-1 28 1.7 8 4.8 15.5 8 22.5.8 2.8.4 5.7 2 7.7 1.3 1.5 3.3.8 3.2-1.2-.1-2.6-1.2-5.2-1.9-8-1.5-7.5-2.6-14.5-3.3-22-.6-7.5-.6-14.5-1.2-21.5" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>';
function escala(w){ const a=w.ancho,h=w.alto,cen=Math.max(150,h/2+40), pw=118+a, arriba=Math.max(cen+h/2,170)+26, y=arriba, cw=ES.clientWidth||600, ch=ES.clientHeight||400, m=16, z=Math.min((cw-2*m)/pw,(ch-m-14)/(arriba+4)), fs=15/z, vw=cw/z, vh=ch/z, x0=-(vw-pw)/2, y0=y+4+14/z-vh;
  return `<svg viewBox="${x0} ${y0} ${vw} ${vh}" role="img" aria-label="${esc(T[L()].escala(cm(w)))}"><rect x="${x0}" y="${y}" width="${vw}" height="4" fill="#111"/><g transform="translate(0 ${y-170})">${PERSONA}</g><text x="29" y="${y-170-7/z}" font-size="${fs}" text-anchor="middle">${T[L()].persona}</text><image href="${esc(w.img)}" x="${118}" y="${y-cen-h/2}" width="${a}" height="${h}" preserveAspectRatio="xMidYMid slice"/><text x="118" y="${y-cen-h/2-7/z}" font-size="${fs}">${esc(cm(w))}</text></svg>` }
function pintarFicha(){ const w=WORKS[k], t=T[L()]; if(!mide(w)) modo='obra'; F.style.setProperty('--ar',Math.min(modo==='escala'?1:9,w.fw/w.fh).toFixed(4));
  ES.innerHTML=modo==='escala'?escala(w):`<img src="${esc(w.img)}" alt="${esc(`${w.titulo}, ${w.anio}. ${tec(w)}`)}" width="${w.fw}" height="${w.fh}">`; ES.setAttribute('aria-labelledby',modo==='escala'?'tab-escala':'tab-obra'); for(const [b,m] of [[tO,'obra'],[tE,'escala']]){ b.setAttribute('aria-selected',String(modo===m)); b.tabIndex=modo===m?0:-1 } $('.tabs').hidden=!mide(w);
  const h=$('#f-t'); h.textContent=w.titulo; h.classList.toggle('largo',w.titulo.length>24);
  $('#f-d').innerHTML=[[t.anio,w.anio],[t.tecnica,tec(w)],[t.medidas,mayus(cm(w))+(mide(w)?` (${num(w.alto/2.54)}\u00a0×\u00a0${num(w.ancho/2.54)}\u00a0in)`:'')],[t.serie,serie(w)?.[L()]||''],[t.estado,t[w.estado]||t.consultar]].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
  $('#f-n').textContent=`${k+1} ${t.de} ${WORKS.length}`; $('#f-pedir').hidden=w.estado==='coleccion'; $('#f-c').href=`https://wa.me/593998105114?text=${encodeURIComponent(t.hola(w.titulo,w.anio))}`; $('#f-m').href=`mailto:juanfran3@gmail.com?subject=${encodeURIComponent(t.consulta+w.titulo)}` }
function marcar(){ try{ history.replaceState(null,'',k>-1?'#obra/'+slug(WORKS[k]):location.pathname+location.search) }catch(_){} }
function abrir(i){ if(i<0||!WORKS.length) return; k=(i+WORKS.length)%WORKS.length; modo='obra'; if(!F.open){ vuelve=document.activeElement; F.showModal(); pintarFicha(); $('#f-t').focus({preventScroll:true}); F.scrollTop=0 } else pintarFicha(); marcar() }
function verModo(m,foco){ modo=m; pintarFicha(); if(foco) (m==='obra'?tO:tE).focus() }
tO.onclick=()=>verModo('obra'); tE.onclick=()=>verModo('escala'); $('#f-x').onclick=()=>F.close(); $('#f-a').onclick=()=>abrir(k-1+(k?0:WORKS.length)); $('#f-b').onclick=()=>abrir(k+1);
$('.tabs').addEventListener('keydown',e=>{ if(e.key==='ArrowLeft'||e.key==='ArrowRight'){ e.preventDefault(); e.stopPropagation(); verModo(modo==='obra'?'escala':'obra',true) } });
F.addEventListener('keydown',e=>{ if(e.key==='ArrowLeft') $('#f-a').click(); if(e.key==='ArrowRight') abrir(k+1) });
F.addEventListener('close',()=>{ k=-1; marcar(); vuelve?.focus?.({preventScroll:true}) });
{ let x0=null,y0=0; ES.addEventListener('touchstart',e=>{ x0=e.touches.length===1?e.touches[0].clientX:null; y0=e.touches[0].clientY },{passive:true}); ES.addEventListener('touchend',e=>{ if(x0===null) return; const t=e.changedTouches[0], d=t.clientX-x0; if(Math.abs(d)>50&&Math.abs(d)>1.5*Math.abs(t.clientY-y0)) $(d<0?'#f-b':'#f-a').click(); x0=null }) }
addEventListener('resize',()=>{ if(F.open&&modo==='escala') pintarFicha() });

/* ---------- idioma ---------- */
function pintarTodo(){ $('#idioma').setAttribute('aria-label',L()==='en'?'ES, español':'EN, English'); rotularBaldas(); pintarIndice(); pintarCV(); if(v&&actual>-1) rotular(actual); if(k>-1) pintarFicha(); if(baldas[0]?.W) colocar(true); dispatchEvent(new Event('idioma')) }
$('#idioma').onclick=()=>{ html.lang=L()==='en'?'es':'en'; try{localStorage.setItem('jfg-lang',html.lang)}catch(_){} pintarTodo(); pedir() };
pintarTodo(); medirBaldas(); document.fonts?.ready.then(()=>{ baldas.forEach(B=>{B.cual=-1}); colocar(true) });

/* ---------- enlaces ---------- */
/* saltos largos sin animar: no obliga a cargar los cinco cuadros de la portada */
document.addEventListener('click',e=>{ const a=e.target.closest('a[href^="#"]'), d=a&&document.getElementById(a.hash.slice(1)); if(!d||e.metaKey||e.ctrlKey) return; e.preventDefault(); try{ history.pushState(null,'',a.hash==='#inicio'?location.pathname+location.search:a.hash) }catch(_){} const y=a.hash==='#inicio'?-scrollY:d.getBoundingClientRect().top; scrollTo({top:scrollY+y,behavior:quieto||Math.abs(y)>innerHeight*3?'instant':'smooth'}); d.tabIndex=-1; d.focus({preventScroll:true}) });
window.irAlEnlace=()=>{ let h=''; try{h=decodeURIComponent(location.hash)}catch(_){} const m=h.match(/^#obra\/(.+)$/); if(m){ const i=cual(m[1]); if(i>-1&&i!==k) abrir(i) } else if(/^#[\w-]+$/.test(h)) document.querySelector(h)?.scrollIntoView({behavior:'instant'}) };
addEventListener('hashchange',()=>{ if(/^#obra\//.test(location.hash)) irAlEnlace() });

/* ---------- SEO: ficha de cada obra para Google (schema.org VisualArtwork), generada desde WORKS ----------
   Se actualiza sola al añadir obras; no hay que tocar nada aquí. */
{ const BASE='https://juanfranciscogonzalez.com/', lista=WORKS.map(w=>{ const o={'@type':'VisualArtwork',name:w.titulo,url:BASE+'#obra/'+encodeURIComponent(slug(w)),image:BASE+w.img,dateCreated:w.anio,artform:'Pintura',artMedium:w.tecnica,creator:{'@id':BASE+'#artista'}}; if(mide(w)){ o.height={'@type':'Distance',name:w.alto+' cm'}; o.width={'@type':'Distance',name:w.ancho+' cm'} } const s=serie(w); if(s) o.isPartOf={'@type':'CreativeWorkSeries',name:s.es}; return o });
  const ld=document.createElement('script'); ld.type='application/ld+json'; ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'ItemList',name:'Obra de Juan Francisco González',numberOfItems:lista.length,itemListElement:lista.map((item,i)=>({'@type':'ListItem',position:i+1,item}))}); document.head.appendChild(ld) }
}
