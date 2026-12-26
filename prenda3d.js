// Prendas de Borrerix con foto real: se tiñen al color elegido, llevan el diseño medido en centímetros y giran en 3D.
// La foto se despliega a centímetros planos (la tela que da la vuelta al cuerpo) y la malla la vuelve a curvar.
var Prenda3D=(()=>{
const T=window.Polera3D&&Polera3D.T(),BASE=new URL('prendas/',document.currentScript.src).href,{abs,min,max,sin,asin,hypot}=Math;
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=max(1,Math.round(w));c.height=max(1,Math.round(h));return c};
// y0 hombro, y1 ruedo, cx centro, an ancho del cuerpo (px de la foto de 1024); A y L: talla de referencia en cm; mg: centro de la manga
const F={polera:{A:50,L:72,D:.30,f:{y0:88,y1:932,cx:512,an:418,mg:[292,330]},b:{y0:82,y1:936,cx:514,an:414}},
 poleron:{A:55,L:68,D:.33,f:{y0:204,y1:926,cx:512,an:402,mg:[262,470]},b:{y0:200,y1:894,cx:512,an:402}},
 cuello:{A:55,L:68,D:.33,f:{y0:80,y1:926,cx:515,an:420,mg:[288,470]},b:{y0:102,y1:896,cx:512,an:404}},
 mono:{A:36,L:44,D:.27,f:{y0:112,y1:930,cx:512,an:560},b:{y0:108,y1:896,cx:512,an:500}},
 gorra:{A:20,L:12,D:.81,plano:1,f:{y0:204,y1:606,cx:512,an:672},b:{y0:214,y1:648,cx:512,an:722}},
 tote:{A:38,L:42,D:.07,plano:1,f:{y0:456,y1:936,cx:512,an:454},b:{y0:456,y1:936,cx:512,an:454,de:'f'}}};
const MOV=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const suelta=o=>{for(const[k,v]of datos)if(v===o)datos.delete(k);for(const l in o.geo)o.geo[l].dispose();for(const l in o.tela)o.tela[l].s.width=o.tela[l].h.width=1};
const ft={},fotos={},listas=new Set(),fallas=new Set(),datos=new Map();
const img=(s,n=0)=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>n<3?setTimeout(()=>img(s,n+1).then(ok,no),700*(n+1)):no();i.src=BASE+s+'?v=1'+(n?'&r='+n:'')});
function carga(id){return fotos[id]||(fotos[id]=(async()=>{const r={};try{await Promise.all(['f','b'].map(async l=>{const n=id+'-'+(F[id][l].de||l),[a,z]=await Promise.all([img(n+'.webp'),img(n+'-z.png')]);
  const N=1024,c=lienzo(N,N),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(a,0,0,N,N);const m=x.getImageData(0,0,N,N),d=m.data,al=new Uint8Array(128*128);let X0=N,X1=0,Y0=N,Y1=0;
  // brillo: solo se usa en telas oscuras, para que los pliegues se vean como en la foto
  const h=lienzo(N,N),y=h.getContext('2d'),q=y.createImageData(N,N),e=q.data;for(let p=0,i=0;p<N*N;p++,i+=4){const A=d[i+3];if(A>40){const u=p%N,v=p/N|0;if(u<X0)X0=u;if(u>X1)X1=u;if(v<Y0)Y0=v;if(v>Y1)Y1=v;const k=(v>>3)*128+(u>>3);al[k]=1}const s=max(0,(d[i]/255-.62)/.38);e[i]=e[i+1]=e[i+2]=255;e[i+3]=A*s*s*.17}y.putImageData(q,0,0);
  const zc=lienzo(256,256),w=zc.getContext('2d',{willReadFrequently:true});w.drawImage(z,0,0,256,256);const zd=w.getImageData(0,0,256,256).data,Z=new Float32Array(256*256);for(let i=0;i<Z.length;i++)Z[i]=zd[i*4]/255;
  r[l]={s:c,h,Z,al,caja:[X0,Y0,X1,Y1]}}));ft[id]=r;listas.add(id);
 if(MOV)for(const v of[...listas].slice(0,-2)){listas.delete(v);delete fotos[v];for(const l in ft[v])ft[v][l].s.width=ft[v][l].h.width=1;delete ft[v]}   // teléfonos: solo quedan las dos últimas prendas
 return r}catch(e){fallas.add(id);throw e}})())}
// de lo que se ve en la foto (cm de frente) a tela plana, y al revés
function curva(A,W){if(W>=A*.97)return{pl:x=>x*A/W,ve:x=>x*W/A};let a=.01,b=1.52;for(let i=0;i<40;i++){const t=(a+b)/2;sin(t)/t>W/A?a=t:b=t}const t=(a+b)/2,r=A/2/t,m=W/2;return{pl:x=>abs(x)<=m?r*asin(max(-1,min(1,x/r))):(x<0?-1:1)*(A/2+abs(x)-m),ve:x=>abs(x)<=A/2?r*sin(x/r):(x<0?-1:1)*(m+abs(x)-A/2)}}
function geo(p,uv,ix){const g=new T.Geo(),n=new Float32Array(p.length);for(let i=2;i<n.length;i+=3)n[i]=1;g.setAttribute('position',new T.Atr(new Float32Array(p),3));g.setAttribute('normal',new T.Atr(n,3));g.setAttribute('uv',new T.Atr(new Float32Array(uv),2));g.setIndex(new T.Atr(new Uint32Array(ix),1));return g}
// Prenda lista para una talla: rectángulo en cm planos, mallas y telas (sombra y brillo) ya desplegadas.
function arma(id,ft,A,L,px=1536){const clave=[id,A,L,px].join('|');if(datos.has(clave))return datos.get(clave);const f=F[id],q={},R={x:0,y0:1e9,y1:-1e9};
 for(const l of['f','b']){const s=f[l],sy=L/(s.y1-s.y0),W=f.plano?A:s.an*(f.L/(s.y1-s.y0))*(A/f.A),sx=W/s.an,c=curva(A,W),[a,b,d,e]=ft[l].caja;q[l]={s,sx,sy,W,...c};R.x=max(R.x,abs(c.pl((a-s.cx)*sx)),abs(c.pl((d-s.cx)*sx)));R.y0=min(R.y0,(b-s.y0)*sy);R.y1=max(R.y1,(e-s.y0)*sy)}
 const rect={x0:-R.x-1,y0:R.y0-1,w:2*R.x+2,h:R.y1-R.y0+2},k=px/max(rect.w,rect.h),w=Math.round(rect.w*k),h=Math.round(rect.h*k),o={rect,k,w,h,A,L,geo:{},tela:{},f:q};
 for(const l of['f','b']){const{s,sx,sy,W,pl,ve}=q[l],fo=ft[l],D=f.D*W*(l==='b'&&!f.plano?.88:1);
  const des=src=>{const c=lienzo(w,h),x=c.getContext('2d');x.imageSmoothingQuality='high';const y=(0-s.y0)*sy,dy=(y-rect.y0)*k,dh=1024*sy*k,pa=px<1200?2:1;for(let i=0;i<w;i+=pa){const u0=ve(rect.x0+i/k)/sx+s.cx,u1=ve(rect.x0+(i+pa)/k)/sx+s.cx,a=max(0,min(1023,u0));if(u1<=0||u0>=1024)continue;x.drawImage(src,a,0,max(.05,min(1024-a,u1-u0)),1024,i,dy,pa,dh)}return c};
  o.tela[l]={s:des(fo.s),h:des(fo.h)};
  const p=[],uv=[],ix=[],[a,b,d,e]=fo.caja,nx=150,ny=150,id2=new Int32Array((nx+1)*(ny+1)).fill(-1),xa=a-4,xb=d+4,ya=b-4,yb=e+4,g=l==='f'?1:-1;
  const zz=(u,v)=>{const X=max(0,min(254.99,u/4-.5)),Y=max(0,min(254.99,v/4-.5)),I=X|0,J=Y|0,m=X-I,n=Y-J,Q=fo.Z,z=J*256+I;return(Q[z]*(1-m)+Q[z+1]*m)*(1-n)+(Q[z+256]*(1-m)+Q[z+257]*m)*n};
  const nudo=(i,j)=>{const z=j*(nx+1)+i;if(id2[z]>=0)return id2[z];const u=xa+(xb-xa)*i/nx,v=ya+(yb-ya)*j/ny,X=(u-s.cx)*sx,Y=(v-s.y0)*sy;p.push(g*X,-Y,g*D*zz(u,v));uv.push((pl(X)-rect.x0)/rect.w,1-(Y-rect.y0)/rect.h);return id2[z]=p.length/3-1};
  const hay=(u,v)=>{const I=u>>3,J=v>>3;for(let y=J-1;y<=J+1;y++)for(let x=I-1;x<=I+1;x++)if(x>=0&&y>=0&&x<128&&y<128&&fo.al[y*128+x])return true;return false};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(!hay(xa+(xb-xa)*(i+.5)/nx,ya+(yb-ya)*(j+.5)/ny))continue;const A=nudo(i,j),B=nudo(i+1,j),C=nudo(i,j+1),E=nudo(i+1,j+1);ix.push(A,C,B,B,C,E)}
  o.geo[l]=geo(p,uv,ix)}
 // la manga del molde va a su lugar en la foto
 const m=f.f.mg;if(m){const v=q.f;o.manga=[v.pl(m[0]*v.sx),(m[1]-f.f.y0)*v.sy]}
 datos.set(clave,o);if(datos.size>10){const v=datos.keys().next().value,x=datos.get(v);datos.delete(v);x.geo.f.dispose();x.geo.b.dispose()}return o}
const perla=c=>/^#f{6}$/i.test(c)?'#f7fbff':c,clar=h=>{const n=parseInt(h.slice(1),16);return(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255};
// Pinta un lado: color de la tela, brillo si es oscura, diseño y encima las sombras reales de la foto.
// luz: solo Fiesta. En blanco deja menos de la mitad de la sombra, para que la polera no se vea sucia.
function viste(cv,d,l,color,pinta,luz){const x=cv.getContext('2d'),t=d.tela[l],osc=clar(color)<.45;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle=perla(color);x.fillRect(0,0,cv.width,cv.height);if(osc)x.drawImage(t.h,0,0);
 if(pinta){x.save();x.setTransform(d.k,0,0,d.k,-d.rect.x0*d.k,-d.rect.y0*d.k);pinta(x,l);x.restore();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1}
 x.globalCompositeOperation='multiply';if(luz&&/^#f{6}$/i.test(color))x.globalAlpha=.4;x.drawImage(t.s,0,0);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(t.s,0,0);x.globalCompositeOperation='source-over'}
const material=t=>new T.Basico({map:t,transparent:true,alphaTest:.04,toneMapped:false,side:0});
// de costado se ve también la tela por dentro, así no quedan rendijas entre frente y espalda
const gira=(ms,rot)=>{const s=abs(sin(rot))>.2?2:0;for(const m of ms)if(m.side!==s){m.side=s;m.needsUpdate=true}};
const textura=(d,R)=>{const c=lienzo(d.w,d.h),t=new T.Tex(c);t.colorSpace='srgb';t.anisotropy=R.capabilities.getMaxAnisotropy();return{cv:c,t}};

/* ---------- visor propio: lo usa Borrerix Fiesta (misma interfaz que Polera3D.crea) ---------- */
function crea(cv,o={}){let R;try{R=new T.R({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:!!o.foto})}catch(e){return null}
 R.outputColorSpace='srgb';const esc=new T.Escena(),cam=new T.Cam(24,1,50,600),g=new T.Grupo();cam.position.set(0,3,196);cam.lookAt(0,0,0);esc.add(g);
 {const c=lienzo(128,128),x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(24,24,24,.2)');q.addColorStop(1,'rgba(24,24,24,0)');x.fillStyle=q;x.fillRect(0,0,128,128);const s=new T.Malla(new T.Plano(52,16),new T.Basico({map:new T.Tex(c),transparent:true,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.y=-37.5;esc.add(s)}
 const LA={frente:'f',espalda:'b'},ult={},ry=new T.Rayo(),v2=new T.V2();let d=null,tx={},mallas=[],tam=0,cu=0;
 const B={cv,tam(S){o.foto=S;B.ya()},rot:0,meta:null,vel:0,on:false,lista:false,pinta(){cu||(cu=requestAnimationFrame(()=>{cu=0;B.ya()}))},
  ya(){const s=o.foto||Math.round(cv.clientWidth*min(2,devicePixelRatio||1))||900;if(s!==tam){tam=s;R.setSize(s,s,false)}g.rotation.y=B.rot;gira(mallas.map(m=>m.material),B.rot);R.render(esc,cam)},
  viste(c,p){for(const l in LA)B.lado(l,c,p);B.pinta()},
  lado(l,c,p){ult[l]=[c,p];if(!d)return;const k=LA[l];viste(tx[k].cv,d,k,c,p&&(x=>p(l,x)),true);tx[k].t.needsUpdate=true},
  toca(X,Y){if(!d)return null;const r=cv.getBoundingClientRect();v2.set((X-r.left)/r.width*2-1,1-(Y-r.top)/r.height*2);g.rotation.y=B.rot;g.updateMatrixWorld(true);ry.setFromCamera(v2,cam);const h=ry.intersectObjects(mallas)[0];return h?{lado:h.object.lado,x:d.rect.x0+h.uv.x*d.rect.w,y:d.rect.y0+(1-h.uv.y)*d.rect.h}:null},
  mira(u){B.vel=0;let x=(u-B.rot)%(2*Math.PI);if(x>Math.PI)x-=2*Math.PI;if(x<-Math.PI)x+=2*Math.PI;B.meta=B.rot+x;B.anda()},
  anda(u){if(u!=null){B.vel=u;B.meta=null}if(B.on)return;B.on=true;let x=performance.now();const P=t=>{if(!B.on)return;const k=min(.05,(t-x)/1e3);x=t;if(B.meta!=null){const q=B.meta-B.rot;B.rot+=q*(1-Math.exp(-k*7));if(abs(q)<.002){B.rot=B.meta;B.meta=null}}else if(B.vel)B.rot+=B.vel*k;else{B.on=false;B.ya();return}B.ya();requestAnimationFrame(P)};requestAnimationFrame(P)},para(){B.on=false}};
 B.espera=carga('polera').then(ft=>{d=arma('polera',ft,50,72,o.px||1536);for(const l in LA){const k=LA[l];tx[k]=textura(d,R);const m=new T.Malla(d.geo[k],material(tx[k].t));m.lado=l;m.position.y=36.5;g.add(m);mallas.push(m)}B.lista=true;for(const l in ult)B.lado(l,...ult[l]);B.ya()});
 return B}
// Imagen fija de la polera (tarjetas de Fiesta). Devuelve null si las fotos aún no llegan.
let fija=null;const foto=(l,c,p,S)=>{if(fija===false)return null;if(!fija){fija=crea(lienzo(8,8),{foto:S,px:1024})||false;if(!fija)return null}if(!fija.lista)return null;fija.rot=l==='espalda'?Math.PI:0;fija.lado(l,c,p);fija.tam(S);return fija.cv};
const prepara=()=>{foto('frente','#ffffff',null,64);return fija?fija.espera.catch(()=>{}):Promise.resolve()};
return{suelta,foto,prepara,hay:id=>!!T&&!!F[id]&&!fallas.has(id),lista:id=>listas.has(id),carga,arma:(id,A,L,px)=>arma(id,ft[id],A,L,px),viste,material,gira,textura,crea};
})();
