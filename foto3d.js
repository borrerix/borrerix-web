/* Fotos de producto con volumen: cada foto se curva según su relieve y gira con el mouse, el dedo o sola.
   Un solo WebGL dibuja todas; el resultado se copia a cada <canvas data-f3="polera">. Sin WebGL queda la foto fija. */
(()=>{
const N=72,PROF={mouse:.05,lamina:.05,taza:.22,vaso:.24,termo:.24,cojin:.3,gorra:.34},QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lz=document.createElement('canvas');lz.width=lz.height=600;let gl=lz.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:true});
const fotos={},lista=new Set();let U,anda=false;
const carga=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
if(gl){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,`attribute vec2 a;uniform sampler2D z;uniform vec2 r;uniform float d;varying vec2 u;
void main(){u=a;vec3 p=vec3(a.x*2.-1.,1.-a.y*2.,(texture2D(z,a).r-.35)*d*2.);float c=cos(r.x),s=sin(r.x);p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);c=cos(r.y);s=sin(r.y);p=vec3(p.x,p.y*c-p.z*s,p.z*c+p.y*s);float w=1.-p.z*.2;gl_Position=vec4(p.xy*.94,-p.z*.3*w,w);}`));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform sampler2D t,z;uniform vec2 r;uniform float d;varying vec2 u;
void main(){vec4 c=texture2D(t,u);if(c.a<.01)discard;float e=.014;vec2 g=vec2(texture2D(z,u+vec2(e,0.)).r-texture2D(z,u-vec2(e,0.)).r,texture2D(z,u+vec2(0.,e)).r-texture2D(z,u-vec2(0.,e)).r);
float l=clamp(1.-dot(g,vec2(r.x,r.y))*4.2*min(1.,d*4.),.72,1.3);gl_FragColor=vec4(min(c.rgb*l,vec3(c.a)),c.a);}`));
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))gl=null;else{gl.useProgram(p);
 const v=[],ix=[];for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){v.push(i/N,j/N);if(i<N&&j<N){const k=j*(N+1)+i;ix.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 U={};for(const k of 'tzrd')U[k]=gl.getUniformLocation(p,k);gl.uniform1i(U.t,0);gl.uniform1i(U.z,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);}
}
const tex=i=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
const pide=id=>fotos[id]||(fotos[id]=Promise.all([carga(`fotos/${id}.webp`),gl?carga(`fotos/${id}-z.png`):0]).then(([i,z])=>({i,t:gl&&tex(i),z:gl&&tex(z)})));
function pinta(o){const c=o.c,q=Math.round(Math.min(c.clientWidth,c.clientHeight)*Math.min(2,Math.max(1.5,devicePixelRatio||1)));if(!q||!o.f)return;
 if(c.width!==q||c.height!==q)c.width=c.height=q;const x=c.getContext('2d');x.clearRect(0,0,q,q);
 if(!gl||gl.isContextLost()){x.drawImage(o.f.i,0,0,q,q);return}
 const Q=Math.min(1200,q);if(lz.width<Q)lz.width=lz.height=Q;gl.viewport(0,lz.height-Q,Q,Q);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.f.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,o.f.z);gl.uniform2f(U.r,o.x,o.y);gl.uniform1f(U.d,PROF[o.id]??.2);gl.drawElements(gl.TRIANGLES,N*N*6,gl.UNSIGNED_SHORT,0);
 x.drawImage(lz,0,0,Q,Q,0,0,q,q)}
function paso(t){let vivo=false;for(const o of lista){if(!o.c.isConnected){lista.delete(o);ojo.unobserve(o.c);continue}if(!o.ve||!o.f)continue;
  const solo=o.auto&&!QUIETO&&!o.toca,dx=solo?Math.sin(t/1700+o.n*1.3)*.3:o.tx,dy=solo?Math.sin(t/2300+o.n)*.05:o.ty;
  o.x+=(dx-o.x)*.09;o.y+=(dy-o.y)*.09;const m=Math.abs(dx-o.x)+Math.abs(dy-o.y);if(solo||m>.001){vivo=true;pinta(o)}}
 anda=vivo;if(vivo)requestAnimationFrame(paso)}
const va=()=>{if(!anda){anda=true;requestAnimationFrame(paso)}};
const ojo=new IntersectionObserver(l=>{for(const e of l){const o=e.target._f3;o.ve=e.isIntersecting;if(o.ve){if(!o.f&&!o.p)o.p=pide(o.id).then(f=>{o.f=f;pinta(o);va()}).catch(()=>{});else pinta(o);va()}}},{rootMargin:'80px'});
let n=0;
window.foto3d=(c,auto)=>{if(c._f3)return;const o=c._f3={c,id:c.dataset.f3,auto,n:n++,x:0,y:0,tx:0,ty:0};lista.add(o);ojo.observe(c);
 const z=c.closest('.pr')||c;let ini=null;
 const mira=e=>{const b=z.getBoundingClientRect();o.toca=true;if(ini){o.tx=Math.max(-.42,Math.min(.42,ini.x+(e.clientX-ini.cx)/b.width*1.5));o.ty=Math.max(-.3,Math.min(.3,ini.y+(e.clientY-ini.cy)/b.height*.6))}
   else{o.tx=((e.clientX-b.left)/b.width-.5)*.8;o.ty=((e.clientY-b.top)/b.height-.5)*.4}va()};
 z.addEventListener('pointerdown',e=>{ini={cx:e.clientX,cy:e.clientY,x:o.x,y:o.y};o.toca=true});
 z.addEventListener('pointermove',mira);
 const fin=()=>{ini=null;o.toca=false;o.tx=o.ty=0;va()};z.addEventListener('pointerleave',fin);z.addEventListener('pointercancel',fin);z.addEventListener('pointerup',e=>{ini=null;if(e.pointerType!=='mouse')fin()})};
document.querySelectorAll('[data-f3]').forEach(c=>foto3d(c,!!c.closest('.hero4')));
addEventListener('resize',()=>{for(const o of lista)if(o.ve)pinta(o)});
})();
