/* De perfil: motor. Pinceladas recortadas de los cuadros, sueltas en el espacio.
   De frente forman letras; giradas 90 grados forman la pintura. */
const TRAZO = (() => {
/* ---------- letras de una sola linea, alto 100 ----------
   ['L', x,y, x,y...] = linea quebrada; ['E', cx,cy, rx,ry, a0,a1] = arco en grados (0 = derecha, 90 = abajo) */
const GLIFOS={
 A:[74,['L',0,100,37,0,74,100],['L',16,64,58,64]], 'Á':[74,['L',0,100,37,0,74,100],['L',16,64,58,64],['L',33,-15,52,-36]],
 N:[68,['L',0,100,0,0,68,100,68,0]], J:[48,['L',48,0,48,70],['E',22,70,26,30,0,165]], U:[66,['L',0,0,0,62],['E',33,62,33,38,180,0],['L',66,62,66,0]],
 F:[54,['L',54,0,0,0,0,100],['L',0,48,46,48]], R:[62,['L',0,100,0,0,34,0],['E',34,27,27,27,-90,90],['L',34,54,0,54],['L',32,54,62,100]],
 C:[80,['E',46,50,46,50,-42,-318]], I:[0,['L',0,0,0,100]], S:[64,['E',32,26,30,26,-22,-270],['E',32,75,32,25,-90,158]],
 O:[96,['E',48,50,48,50,-90,270]], G:[88,['E',46,50,46,50,-42,-352],['L',88,54,54,54]], Z:[64,['L',0,0,64,0,0,100,64,100]],
 L:[50,['L',0,0,0,100,50,100]], E:[54,['L',54,0,0,0,0,100,54,100],['L',0,48,46,48]], V:[74,['L',0,0,37,100,74,0]],
 M:[88,['L',0,100,6,0,44,74,82,0,88,100]], D:[74,['L',26,0,0,0,0,100,26,100],['E',26,50,48,50,90,-90]], T:[68,['L',0,0,68,0],['L',34,0,34,100]], ' ':[34]
};
const densa=p=>{ const o=[]; if(p[0]==='L'){ for(let i=1;i<p.length-3;i+=2){ const [x0,y0,x1,y1]=p.slice(i,i+4), n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0))); for(let k=o.length?1:0;k<=n;k++) o.push([x0+(x1-x0)*k/n,y0+(y1-y0)*k/n]) } } else { const [,cx,cy,rx,ry,a,b]=p, n=Math.ceil(Math.abs(b-a)*Math.PI/180*(rx+ry)/2); for(let k=0;k<=n;k++){ const t=(a+(b-a)*k/n)*Math.PI/180; o.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)]) } } return o };
/* puntos a distancia pareja sobre un trazo, con su direccion */
function andar(p,esp){ const d=densa(p), L=[0]; for(let i=1;i<d.length;i++) L.push(L[i-1]+Math.hypot(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1])); const T=L[L.length-1], cerrado=p[0]==='E'&&Math.abs(p[6]-p[5])>=359, ins=cerrado?0:Math.min(3,T*.08), n=Math.max(1,Math.round((T-2*ins)/esp)), o=[]; let j=0;
  for(let k=0;k<(cerrado?n:n+1);k++){ const s=ins+(T-2*ins)*k/n; while(j<L.length-2&&L[j+1]<s) j++; const f=(s-L[j])/(L[j+1]-L[j]||1), a=d[j],b=d[j+1], q=d[Math.max(0,j-3)],r=d[Math.min(d.length-1,j+4)]; o.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(r[1]-q[1],r[0]-q[0])]) } return o }
/* coloca un texto en lineas del mismo ancho. modo: peldanos, toques, cuentas, renglones */
const estirar=(p,k)=>k===1?p:p[0]==='L'?p.map((v,i)=>i&&i%2===0&&v>0?v*k:v):[p[0],p[1],p[2]*k,p[3],p[4]*k,p[5],p[6]];
function componer(lineas,ancho,altoMax,modo,op={}){ const tr=op.tr??28, vy=op.vy||1, pts=[]; const M=lineas.map(l=>{ let x=0; const g=[...l].map(c=>{ const q=GLIFOS[c]; const r=[c,x]; x+=q[0]+tr; return r }); return{g,w:x-tr,al:/Á/.test(l)?38:0} });
  let E=M.map(m=>ancho/m.w); if(op.max){ const c=Math.min(...E)*op.max; E=E.map(e=>Math.min(e,c)) } const gap=op.gap??34; const total=()=>M.reduce((a,m,i)=>a+E[i]*(100*vy+m.al)+(i?gap*Math.min(E[i],E[i-1]):0),0); let T=total(); if(T>altoMax){ const k=altoMax/T; E=E.map(e=>e*k); T=total() } let y=-T/2;
  M.forEach((m,i)=>{ const e=E[i]; if(i) y+=gap*Math.min(e,E[i-1]); y+=m.al*e; const x0=op.max?-Math.max(...M.map((n,j)=>n.w*E[j]))/2:-m.w*e/2; for(const [c,x] of m.g){ const [w,...t0]=GLIFOS[c]; if(!t0.length) continue; const tz=t0.map(p=>estirar(p,vy)); const pon=(px,py,a,ex)=>pts.push({x:x0+(x+px)*e,y:y+py*e,a,e,...ex});
      if(modo==='peldanos') for(const t of tz) for(const q of andar(t,op.esp||13)) pon(q[0],q[1],q[2]);
      else if(modo==='toques') for(const t of tz) for(const q of andar(t,op.esp||11)) for(const s of op.hebras||[-5.5,5.5]) pon(q[0]-Math.sin(q[2])*s,q[1]+Math.cos(q[2])*s,q[2]);
      else { const d=tz.flatMap(densa), y0=Math.min(...d.map(p=>p[1]))<-5?-36:0; if(modo==='cuentas'){ const R=op.filas||7, dy=100*vy/(R-1), dx=op.dx||17; for(let r=Math.round(y0/dy);r<R;r++){ const py=r*dy, xs=d.filter(p=>Math.abs(p[1]-py)<=dy*(op.toca||.3)).map(p=>p[0]).sort((p,q)=>p-q); let ini=null,fin=0; const cierra=()=>{ if(ini===null) return; const an=fin-ini, n=an<dx*.75?1:Math.round(an/dx)+1; for(let k=0;k<n;k++) pon(n===1?(ini+fin)/2:ini+an*k/(n-1),py,0,{fila:i*100+r}) }; for(const px of xs){ if(ini===null||px-fin>dx*.6){ cierra(); ini=px } fin=px } cierra() } }
        else { const R=op.filas||13, dy=100*vy/R, g=op.grosor||13; for(let r=Math.floor(y0/dy);r<R;r++){ const py=(r+.5)*dy; let ini=null; for(let px=-g;px<=w+g+1;px++){ const d2=d.some(p=>(p[0]-px)**2+(p[1]-py)**2<g*g); if(d2&&ini===null) ini=px; if(!d2&&ini!==null){ pon((ini+px)/2,py,0,{largo:(px-ini)*e,alto:dy*e}); ini=null } } } } } }
    y+=100*vy*e }); return{pts,alto:T,E} }

const VS=`#version 300 es
precision highp float; layout(location=0) in vec4 iA; layout(location=1) in vec4 iB; layout(location=2) in vec4 iC; uniform vec2 res; out vec2 uv; out vec3 k; out vec2 l;
void main(){ vec2 a=vec2(gl_VertexID&1,gl_VertexID>>1)-.5; l=a; float c=cos(iC.x),s=sin(iC.x); vec2 p=a*iA.zw; p=iA.xy+vec2(p.x*c-p.y*s,p.x*s+p.y*c); uv=iB.xy+(a+.5)*iB.zw; k=iC.yzw; gl_Position=vec4(p/res*2.*vec2(1,-1)+vec2(-1,1),0,1); }`;
const FS=`#version 300 es
precision highp float; in vec2 uv; in vec3 k; out vec4 o; uniform sampler2D T; uniform vec3 fondo,sombra,cuerda;
void main(){ if(k.z>1.5){ o=vec4(cuerda,1.)*k.y; return; } if(k.z>.5){ float a=texture(T,uv,2.6).a; a=smoothstep(.04,.95,a)*k.y; o=vec4(sombra*a,a); return; } vec4 t=texture(T,uv,-.4); vec3 c=mix(t.rgb,fondo,k.x); o=vec4(c*t.a,t.a)*k.y; }`;
function crear(canvas,op={}){ const gl=canvas.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true,depth:false,preserveDrawingBuffer:!!op.foto}); if(!gl) return null;
  const p=gl.createProgram(); for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){ const h=gl.createShader(t); gl.shaderSource(h,s); gl.compileShader(h); if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p,h) } gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); gl.useProgram(p);
  const U=n=>gl.getUniformLocation(p,n), u={res:U('res'),fondo:U('fondo'),sombra:U('sombra'),cuerda:U('cuerda')}; const MAX=7000, D=new Float32Array(MAX*12), bf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bf); gl.bufferData(gl.ARRAY_BUFFER,D.byteLength,gl.DYNAMIC_DRAW); for(let i=0;i<3;i++){ gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16); gl.vertexAttribDivisor(i,1) }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); const an=gl.getExtension('EXT_texture_filter_anisotropic'); let W=1,H=1;
  return{gl,medir(w,h){ if(w===W&&h===H) return; W=w;H=h;canvas.width=w;canvas.height=h },
    async atlas(url,ver=''){ const [im,j]=await Promise.all([(async()=>{const im=new Image();im.decoding='async';im.src=url+'.webp'+ver;await im.decode();return im})(),fetch(url+'.json'+ver).then(r=>r.json())]); const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE); return{...j,t} },
    /* L: lista de [x,y,ancho,alto, u,v,du,dv, giro,tinte,opacidad,tipo] en pixeles de lienzo */
    dibujar(L,n,t,c){ gl.viewport(0,0,W,H); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); if(!n) return; gl.bindTexture(gl.TEXTURE_2D,t); gl.uniform2f(u.res,W,H); gl.uniform3fv(u.fondo,c.fondo); gl.uniform3fv(u.sombra,c.sombra); gl.uniform3fv(u.cuerda,c.cuerda||[0,0,0]); gl.bindBuffer(gl.ARRAY_BUFFER,bf); gl.bufferSubData(gl.ARRAY_BUFFER,0,L,0,n*12); gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,Math.min(n,MAX)) },
    datos:D,MAX} }
return{crear,componer,GLIFOS}
})();
