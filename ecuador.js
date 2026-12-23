/* Anuncio de 2027: el Ecuador hecho con pinceladas de El desierto y Carnevale.
   Visto desde arriba es el mapa; girado 90 grados es la cordillera, de norte a sur.
   assets/pinceladas/ecuador.json: un punto cada 8 a 13 km [x, y en medios kilómetros, altura en decenas de metros;
   negativa si los de delante tapan su base]. Alturas: NASA SRTM; contorno: Natural Earth (dominio público). */
{
const PISOS=[0,900,2300,3500,4700,9000], CLASE=['costa','falda','valle','paramo','nieve'], CUMBRES=[['Cayambe',40.5,202.2,5.74],['Cotopaxi',-9.8,123.4,5.81],['Chimborazo',-52,36.6,6.25],['Sangay',1,-22.7,5.26]];
const azar=i=>{const x=Math.sin(i*91.7+4.1)*43758.5453;return x-Math.floor(x)};
const sec=$('#proxima'), fijo=$('#fijo-ec'), lz=$('#mapa'), TI=$('#h-proxima'), FR=$('#frase'), CU=$('#cumbres'), SU=$('#suelo'), fondo=rgb('#EE9F97');
CU.innerHTML=CUMBRES.map(c=>`<span>${c[0]}</span>`).join(''); const linea=document.createElement('i'); linea.id='linea'; fijo.insertBefore(linea,TI);
let v=null,at=null,P=null,W=0,H=0,dpr=1,cerca=false,pend=false,tira=0,tiraV=0,toma=null,ult=0,X=0,xm=0,E=null;

/* cada punto es una pila de pinceladas, una por piso de altura: costa, falda, valle, páramo y nieve */
function preparar(j){ const o=[], mete=(a,isla)=>{ for(let i=0;i<a.length;i+=3){ const x=a[i]/2,y=a[i+1]/2,h=Math.abs(a[i+2])/100,r=azar(i+isla*7e4); let n=0; while(n<4&&h*1000>PISOS[n+1]) n++; let z0=0; for(let k=0;k<=n;k++){ const z1=k===n?h:PISOS[k+1]/1000+(azar(i*7+k)-.5)*.62, g=j.g[k?CLASE[k]:x>30&&!isla?'selva':'costa'], q=j.p[g[azar(i*3+k*17+1)*g.length|0]]; if(a[i+2]>0||k>=n-1) o.push({x,y,z0,z1:Math.max(z1,z0+.05),h,isla,punta:k===n,k,r,s:azar(i*5+k)-.5,fino:!isla&&h>2?.74:1,a:[q[0]/j.aw,q[1]/j.ah,q[2]/j.aw,q[3]/j.ah],d:0,X:0,F:0}); z0=z1 } } }; mete(j.c,0); mete(j.i,1); return o }

/* encuadre en píxeles: mapa (0) y perfil (1). ex: cuánto se estira la altura, igual para todo el país */
function encuadrar(){ const movil=W/H<.8, e1=W*(movil?.95:.93)/717, e0=movil?Math.min(W*.865/655,H*.52/717):Math.min(H*.80/717,W*.47/655), cx1=W*.5, cy1=Math.round(Math.min(H*(movil?.872:.875),H-SU.offsetHeight-32)), t0=movil?H*.115:H*.40, t1=Math.max(movil?74:78,H*(movil?.105:.125)), f=parseFloat(getComputedStyle(TI).fontSize), k=(movil?19:Math.max(20,W*.0185))/f, fy=t1+f*k*1.05+(movil?10:H*.018);
  linea.style.top=cy1+'px'; SU.style.top=cy1+20+'px'; FR.style.top=fy+'px';
  /* la cordillera baja lo necesario para que los nombres no toquen la frase ni el botón */
  const [fr,bo]=FR.children, m=FR.offsetLeft, base=H*(movil?.325:.41), libre=n=>Math.min(base,...CUMBRES.map((c,i)=>{ const x=cx1-c[2]*e1, piso=fy+(x<m+bo.offsetLeft+bo.offsetWidth+12&&bo.offsetTop>=0?FR.offsetHeight:fr.offsetHeight); return(cy1-piso-(n?CU.children[i].offsetHeight+18:12))*6.25/c[3] }));
  CU.hidden=false; let alto=libre(true); CU.hidden=alto<H*.25; if(CU.hidden) alto=Math.max(H*.2,libre(false));
  E={cx:movil?W*.5:W*.735,cy:movil?H*.60:H*.535,e:e0,cx1,cy1,e1,ex:alto/6.25/e1,an:13.2*e0*1.12,an1:Math.max(5.5,13.2*e1*.62),ti:[t0,t1,k]} }

function dibujar(s){ const e=s*s*(3-2*s), g=v.datos, u=dpr, th=(sm(0,.92,s)*90+(1-s)*X*5)*Math.PI/180, ph=mix(90,0,sm(.03,1,s))*Math.PI/180, ct=Math.cos(th),st=Math.sin(th),cp=Math.cos(ph),sp=Math.sin(ph), q=mix(E.e,E.e1,e), cx=mix(E.cx,E.cx1,e), cy=mix(E.cy,E.cy1,e), D=2200, an=mix(E.an,E.an1,e), isla=1-sm(.08,.30,s), sombra=(1-sm(0,.4,s))*.32; let n=0;
  const pon=(x,y,w,h,a,giro,tinte,op,tipo)=>{ if(n>=v.MAX) return; const i=n++*12; g[i]=x*u;g[i+1]=y*u;g[i+2]=w*u;g[i+3]=h*u;g[i+4]=a[0];g[i+5]=a[1];g[i+6]=a[2];g[i+7]=a[3];g[i+8]=giro;g[i+9]=tinte;g[i+10]=op;g[i+11]=tipo };
  for(const p of P){ p.F=p.x*st+p.y*ct; p.d=p.F*cp-p.z0*E.ex*sp } P.sort((a,b)=>b.d-a.d||a.k-b.k);
  for(const p of P){ if(!p.punta&&sp>.985||p.isla&&isla<.02) continue; const per=D/(D+p.d), z=q*per, x=cx+(p.x*ct-p.y*st)*z, y0=cy-(p.F*sp+p.z0*E.ex*cp)*z, y1=cy-(p.F*sp+p.z1*E.ex*cp)*z, w=an*per*(.82+.44*p.r)*mix(p.fino,1,e)*(p.isla?.72:1), h=Math.max(w*mix(1.9,1.3,e),(y0-y1)*1.12+w*.7), y=(y0+y1)/2, op=p.isla?isla:1;
    if(sombra>.02&&p.punta){ const c=(1+p.h*1.2)*E.e; pon(x+c*.7,y+c,w,h,p.a,p.s*.5,0,sombra*op,1) }
    pon(x,y,w,h,p.a,p.s*mix(.14,.55,sp),Math.max(0,Math.min(.5,(1-per)*3.4*cp)),op,0) }
  v.dibujar(g,n,at.t,{fondo,sombra:fondo.map(c=>c*.3)});
  return(x,y,z)=>{ const r=x*ct-y*st,f=x*st+y*ct,k=q*D/(D+f*cp-z*E.ex*sp); return[cx+r*k,cy-(f*sp+z*E.ex*cp)*k] } }

/* el título sube y se encoge; la frase, el suelo y los nombres llegan con el perfil */
function textos(s){ const t=sm(.06,.58,s), f=sm(.60,.94,s), l=sm(.90,1,s); TI.style.transform=`translateY(${mix(E.ti[0],E.ti[1],t).toFixed(1)}px) scale(${mix(1,E.ti[2],t).toFixed(4)})`; FR.style.opacity=f; FR.style.transform=`translateY(${((1-f)*18).toFixed(1)}px)`; FR.inert=f<.5; linea.style.transform=`scaleX(${sm(.55,.98,s)})`; SU.style.opacity=l; CU.style.opacity=l }

const avance=()=>{ const r=sec.getBoundingClientRect(); return Math.max(0,Math.min(1,-r.top/(r.height-H))) };
function pintar(ts){ pend=false; if(!cerca) return; const dt=Math.min(ts-ult,33)/1000; ult=ts; if(!toma&&tira){ tiraV+=(-tira*46-tiraV*11)*dt; tira+=tiraV*dt; if(Math.abs(tira)<.0015&&Math.abs(tiraV)<.01) tira=tiraV=0 } X+=(xm-X)*.08;
  const q=avance(), s=quieto?(q<.35?0:1):Math.max(0,Math.min(1,sm(.08,.66,q)+tira)); textos(s); if(!P) return;
  const pr=dibujar(s); CUMBRES.forEach((c,i)=>{ const [x,y]=pr(c[1],c[2],c[3]); CU.children[i].style.transform=`translate(${x.toFixed(1)}px,${(y-9).toFixed(1)}px) translate(-50%,-100%) rotate(180deg)` });
  if(tira||!quieto&&s<.99&&Math.abs(X-xm)>.004) pedir() }
function pedir(){ if(!pend){ pend=true; requestAnimationFrame(pintar) } }
function talla(){ W=fijo.clientWidth;H=fijo.clientHeight; dpr=Math.min(devicePixelRatio||1,2); encuadrar(); if(v) v.medir(Math.round(W*dpr),Math.round(H*dpr)) }
async function empezar(){ try{ v=TRAZO.crear(lz,{foto:!!window.__foto}); if(!v) return; at=await v.atlas('assets/pinceladas/ecuador',VER); P=preparar(at); talla(); pedir() }catch(e){ console.warn(e) } }

/* sin WebGL queda el cartel fijo con el texto encima */
if(window.__vuelo.v){ sec.style.height='330svh'; sec.classList.add('gira'); let ya=false;
  new IntersectionObserver(l=>{ cerca=l[0].isIntersecting; if(cerca&&!ya){ ya=true; empezar() } if(cerca) pedir() },{rootMargin:'120%'}).observe(sec);
  addEventListener('scroll',()=>{ if(cerca) pedir() },{passive:true}); for(const n of ['resize','idioma']) addEventListener(n,()=>{ talla(); pedir() });
  if(matchMedia('(hover:hover)').matches) fijo.addEventListener('pointermove',e=>{ xm=e.clientX/innerWidth*2-1; if(!toma) pedir() },{passive:true});
  fijo.addEventListener('pointerdown',e=>{ if(e.target.closest('a')) return; toma={x:e.clientX,t:tira,d:avance()>.4?-1:1}; fijo.setPointerCapture(e.pointerId); fijo.classList.add('toma') });
  fijo.addEventListener('pointermove',e=>{ if(!toma) return; tira=Math.max(-1.1,Math.min(1.1,toma.t+toma.d*Math.abs(e.clientX-toma.x)/(W*.55))); tiraV=0; pedir() });
  for(const n of ['pointerup','pointercancel']) fijo.addEventListener(n,()=>{ toma=null; fijo.classList.remove('toma'); pedir() });
  lz.addEventListener('webglcontextlost',e=>{ e.preventDefault(); P=null });
  document.fonts?.ready.then(()=>{ talla(); textos(0); pedir() }) }
talla(); textos(0); if(!window.__vuelo.v){ textos(1); CU.hidden=true; fijo.querySelector('.cartel').hidden=false }
window.__ec={ir:q=>scrollTo({top:sec.offsetTop+q*(sec.offsetHeight-H),behavior:'instant'}),pinta:()=>{cerca=true;pend=false;pintar(performance.now())},listo:()=>!!P,ponTira:x=>{tira=x;toma={}},get E(){return E}};
}
irAlEnlace(); addEventListener('load',()=>{ if(!/^#obra\//.test(location.hash)&&location.hash) irAlEnlace() });
