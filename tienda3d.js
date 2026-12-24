// Productos en 3D de la tienda. Usa el motor, las luces y la polera de Borrerix Fiesta (fiesta/polera3d.js).
// Todo se modela en centímetros: x hacia la derecha, y hacia abajo desde el borde superior, z hacia quien mira.
var Tienda3D=(()=>{
const T=Polera3D.T(),PI=Math.PI,{sin,cos,sqrt,abs,min,max,exp,hypot,pow}=Math;
const lim=(v,a,b)=>max(a,min(b,v)),paso=(a,b,v)=>{v=lim((v-a)/(b-a),0,1);return v*v*(3-2*v)},mez=(a,b,t)=>a+(b-a)*t;
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const perla=c=>/^#f{6}$/i.test(c)?'#f7fbff':c;
const MOV=matchMedia('(pointer:coarse)').matches||innerWidth<700;   // teléfonos: menos memoria
let R=null,esc,cam,sol,env,suelo,grupo,V3,M4,roto=false;
function inicia(){if(R||roto)return !roto;try{R=new T.R({canvas:lienzo(8,8),alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){roto=true;return false}
 R.outputColorSpace='srgb';R.toneMapping=1;R.toneMappingExposure=1.06;R.shadowMap.enabled=true;R.shadowMap.type=2;R.setPixelRatio(1);
 R.domElement.addEventListener('webglcontextlost',()=>{roto=true;api.alPerder&&api.alPerder()});
 esc=new T.Escena();cam=new T.Cam(20,1,10,1500);V3=cam.position.constructor;M4=cam.projectionMatrix.constructor;
 esc.environment=new T.Pmrem(R).fromScene(new T.Sala(),.04).texture;
 env=new T.Hemi('#ffffff','#d6d6d6',.8);esc.add(env);
 sol=new T.Dir('#ffffff',1.9);sol.castShadow=true;sol.shadow.mapSize.set(MOV?1024:2048,MOV?1024:2048);sol.shadow.radius=6;sol.shadow.normalBias=.35;sol.shadow.bias=-.001;esc.add(sol,sol.target);
 const con=new T.Dir('#dcdcdc',.7);con.position.set(90,40,-110);esc.add(con);
 const c=lienzo(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(24,24,24,.28)');g.addColorStop(.5,'rgba(24,24,24,.1)');g.addColorStop(1,'rgba(24,24,24,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
 suelo=new T.Malla(new T.Plano(1,1),new T.Basico({map:new T.Tex(c),transparent:true,depthWrite:false}));suelo.rotation.x=-PI/2;esc.add(suelo);
 grupo=new T.Grupo();esc.add(grupo);return true}

/* ---------- geometría ---------- */
function geo(p,n,uv,i,col){const g=new T.Geo();g.setAttribute('position',new T.Atr(new Float32Array(p),3));g.setAttribute('normal',new T.Atr(new Float32Array(n),3));g.setAttribute('uv',new T.Atr(new Float32Array(uv),2));if(col)g.setAttribute('color',new T.Atr(new Float32Array(col),3));g.setIndex(new T.Atr(new Uint32Array(i),1));return g}
// Superficie paramétrica f(u,v)->[x,y,z] con u,v en 0..1; las normales salen de la propia fórmula.
function sup(nu,nv,f,o={}){const p=[],n=[],uv=[],col=[],ix=[],e=1e-3,s=o.inv?-1:1;
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,a=f(u,v),
   u1=f(min(1,u+e),v),u0=f(max(0,u-e),v),v1=f(u,min(1,v+e)),v0=f(u,max(0,v-e)),
   A=[u1[0]-u0[0],-(u1[1]-u0[1]),u1[2]-u0[2]],B=[v1[0]-v0[0],-(v1[1]-v0[1]),v1[2]-v0[2]];
   let N=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],l=hypot(...N);if(l<1e-12){N=o.polo||[0,1,0];l=s}
   p.push(a[0],-a[1],a[2]);n.push(s*N[0]/l,s*N[1]/l,s*N[2]/l);const q=o.uv?o.uv(u,v,a):[0,0];uv.push(q[0],q[1]);const k=o.luz?o.luz(u,v,a):1;col.push(k,k,k)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){if(o.salta&&o.salta((i+.5)/nu,(j+.5)/nv))continue;const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;s>0?ix.push(a,b,c,b,d,c):ix.push(a,c,b,b,c,d)}
 return geo(p,n,uv,ix,col)}
// Tubo a lo largo de una curva; sección elíptica a×b con b en la dirección "lado".
function tubo(cur,a,b,ns=60,nr=14,lado=[0,0,1]){return sup(nr,ns,(u,v)=>{const e=1e-3,P=cur(v),Q=cur(min(1,v+e)),O=cur(max(0,v-e)),t=[Q[0]-O[0],Q[1]-O[1],Q[2]-O[2]],l=hypot(...t)||1;t.forEach((_,i)=>t[i]/=l);
  const n=[t[1]*lado[2]-t[2]*lado[1],t[2]*lado[0]-t[0]*lado[2],t[0]*lado[1]-t[1]*lado[0]],k=hypot(...n)||1,w=[(n[1]*t[2]-n[2]*t[1])/k,(n[2]*t[0]-n[0]*t[2])/k,(n[0]*t[1]-n[1]*t[0])/k],A=typeof a==='function'?a(v):a,B=typeof b==='function'?b(v):b,c=cos(u*2*PI)*A/k,s=sin(u*2*PI)*B;
  return[P[0]+n[0]*c+w[0]*s,P[1]+n[1]*c+w[1]*s,P[2]+n[2]*c+w[2]*s]},{inv:true})}
const bez=(a,b,c,d)=>t=>{const s=1-t;return[0,1,2].map(i=>s*s*s*a[i]+3*s*s*t*b[i]+3*s*t*t*c[i]+t*t*t*d[i])};
// Torno: perfil v->[radio, y]
const torno=(nu,nv,pf,o={})=>sup(nu,nv,(u,v)=>{const[r,y]=pf(v),t=(u-.5)*2*PI;return[r*sin(t),y,r*cos(t)]},o);
const polilinea=pts=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const t=L[L.length-1];return v=>{const d=v*t;let i=1;while(i<L.length-1&&L[i]<d)i++;const k=(d-L[i-1])/((L[i]-L[i-1])||1);return[mez(pts[i-1][0],pts[i][0],k),mez(pts[i-1][1],pts[i][1],k)]}};
const redondea=(x,y,r,a0,a1,n=8)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*PI/180;return[x+r*cos(a),y+r*sin(a)]});

// Infla la silueta de una prenda: resuelve el grosor como una tela tensada, con el borde exacto del molde.
function infla(pa,bb,o){const h=o.paso||.6,x0=bb.x0-2*h,y0=bb.y0-2*h,nx=Math.ceil((bb.x1-bb.x0)/h)+5,ny=Math.ceil((bb.y1-bb.y0)/h)+5,S=4,c=lienzo(nx*S,ny*S),x=c.getContext('2d',{willReadFrequently:true});
 x.setTransform(S/h,0,0,S/h,-x0*S/h,-y0*S/h);x.fill(pa);const d=x.getImageData(0,0,c.width,c.height).data,W=c.width,H=c.height;let f=new Float32Array(W*H),t=new Float32Array(W*H);for(let i=0;i<f.length;i++)f[i]=d[i*4+3]/255;
 for(let k=0;k<2;k++){const r=2;for(let j=0;j<H;j++)for(let i=0;i<W;i++){let s=0;for(let q=-r;q<=r;q++)s+=f[j*W+lim(i+q,0,W-1)];t[j*W+i]=s/(2*r+1)}for(let j=0;j<H;j++)for(let i=0;i<W;i++){let s=0;for(let q=-r;q<=r;q++)s+=t[lim(j+q,0,H-1)*W+i];f[j*W+i]=s/(2*r+1)}}
 const N=nx*ny,a=new Float32Array(N),u=new Float32Array(N),vec=[1,-1,nx,-nx];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const I=min(W-1,i*S),J=min(H-1,j*S);a[j*nx+i]=(f[J*W+I]+f[max(0,J-1)*W+I]+f[J*W+max(0,I-1)]+f[max(0,J-1)*W+max(0,I-1)])/4-.5}
 const kk=h*h/(o.lam*o.lam),den=new Float32Array(N),dentro=[];for(let k=0;k<N;k++)if(a[k]>0){let D=kk;for(const q of vec)D+=a[k+q]>0?1:1/max(.12,a[k]/(a[k]-a[k+q]));den[k]=D;dentro.push(k)}
 for(let it=0;it<(o.it||170);it++){const w=1.88;for(const k of dentro){const g=(h*h+(a[k+1]>0?u[k+1]:0)+(a[k-1]>0?u[k-1]:0)+(a[k+nx]>0?u[k+nx]:0)+(a[k-nx]>0?u[k-nx]:0))/den[k];u[k]+=w*(g-u[k])}}
 const val=(k,q)=>a[k+q]>0?u[k+q]:-u[k]*min(3,(1-max(.12,a[k]/(a[k]-a[k+q])))/max(.12,a[k]/(a[k]-a[k+q])));
 const pl=o.pliegue||(()=>0),capa=(lado,gr)=>{const p=[],n=[],uv=[],col=[],ix=[],id=new Int32Array(N).fill(-1),cr=new Map(),s=lado==='f'?1:-1;
  const pon=(X,Y,Z,nX,nY,nZ,l)=>{const q=o.deforma?o.deforma(X,Y,Z,s):[X,Y,Z],m=hypot(nX,nY,nZ)||1;p.push(q[0],-q[1],q[2]);n.push(nX/m,-nY/m,nZ/m);uv.push(...o.uv(s*X,Y));col.push(l,l,l);return p.length/3-1};
  const nodo=k=>{if(id[k]>=0)return id[k];const i=k%nx,j=(k-i)/nx,X=x0+i*h,Y=y0+j*h,ux=(val(k,1)-val(k,-1))/(2*h),uy=(val(k,nx)-val(k,-nx))/(2*h),r=sqrt(max(u[k],1e-6)),e=.25,am=min(1,r/1.2),F=(A,B)=>pl(s*A,B,lado),h0=F(X,Y),hx=(F(X+e,Y)-F(X-e,Y))/(2*e),hy=(F(X,Y+e)-F(X,Y-e))/(2*e),b=o.base?o.base(X,Y,lado):0,w=2*r/gr;
   return id[k]=pon(X,Y,b+s*(gr*r+h0*am),-ux-hx*w*am,-uy-hy*w*am,s*w,lim(1+h0*.16,.72,1.06))};
  const corte=(k,q)=>{const m=a[k]>0?k:k+q,r=a[k]>0?q:-q,c=m+'_'+r;if(cr.has(c))return cr.get(c);const i=m%nx,j=(m-i)/nx,t=a[m]/(a[m]-a[m+r]),dx=abs(r)===1?r:0,dy=abs(r)===1?0:r/nx,X=x0+(i+dx*t)*h,Y=y0+(j+dy*t)*h,gx=mez(a[m+1]-a[m-1],a[m+r+1]-a[m+r-1],t),gy=mez(a[m+nx]-a[m-nx],a[m+r+nx]-a[m+r-nx],t),b=o.base?o.base(X,Y,lado):0;
   const z=pon(X,Y,b,-gx,-gy,s*.02,o.orilla||.92);cr.set(c,z);return z};
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const k=j*nx+i,q=[k,k+1,k+nx+1,k+nx];if(!q.some(z=>a[z]>0))continue;if(o.salta&&o.salta(x0+(i+.5)*h,y0+(j+.5)*h,lado))continue;const pol=[];for(let e=0;e<4;e++){const A=q[e],B=q[(e+1)%4];if(a[A]>0)pol.push(nodo(A));if(a[A]>0!==a[B]>0)pol.push(corte(A,B-A))}
   for(let e=1;e<pol.length-1;e++)s>0?ix.push(pol[0],pol[e+1],pol[e]):ix.push(pol[0],pol[e],pol[e+1])}
  return geo(p,n,uv,ix,col)};
 const gf=o.gf,gb=o.gb??o.gf,z=(X,Y)=>{const i=(X-x0)/h,j=(Y-y0)/h,I=Math.floor(i),J=Math.floor(j);if(I<0||J<0||I>nx-2||J>ny-2)return 0;const k=J*nx+I,A=i-I,B=j-J;return sqrt(max(0,mez(mez(u[k],u[k+1],A),mez(u[k+nx],u[k+nx+1],A),B)))};
 return{f:capa('f',gf),b:o.soloB?null:capa('b',gb),z,capa}}
const pliega=(L)=>(x,y)=>{let s=0;for(const[ax,ay,bx,by,w,a]of L){const dx=bx-ax,dy=by-ay,l=hypot(dx,dy),t=((x-ax)*dx+(y-ay)*dy)/(l*l);if(t<-.15||t>1.15)continue;const d=((x-ax)*dy-(y-ay)*dx)/l+sin(t*5+ax)*w*.25,tt=lim(t,0,1);s+=a*exp(-d*d/(w*w))*pow(sin(PI*lim(.04+tt*.92,0,1)),.8)-a*.45*exp(-pow((d-w*1.5)/(w*1.1),2))*sin(PI*tt)}return s};
const onda=(x,y)=>.16*sin(x*.21+sin(y*.09)*1.7)*sin(y*.045+.8)+.1*sin(x*.13-y*.11+2);

/* ---------- piezas ---------- */
const rect=(x0,x1,y0,y1)=>({x0,y0,w:x1-x0,h:y1-y0,uv:(x,y)=>[(x-x0)/(x1-x0),1-(y-y0)/(y1-y0)]});
function tela(o={}){return new T.Mat({roughness:.92,metalness:0,sheen:.35,sheenRoughness:.8,vertexColors:true,side:2,shadowSide:2,envMapIntensity:.5,...o})}
const loza=(o={})=>new T.Mat({roughness:.2,metalness:0,clearcoat:.7,clearcoatRoughness:.08,side:2,envMapIntensity:.85,...o});
const relieve=(r,px,f)=>{const k=px/max(r.w,r.h),c=lienzo(Math.round(r.w*k),Math.round(r.h*k)),x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,c.width,c.height);x.setTransform(k,0,0,k,-r.x0*k,-r.y0*k);f(x);const t=new T.Tex(c);t.anisotropy=8;return t};
const linea=(x,w,c,f,dash)=>{x.save();x.lineWidth=w;x.strokeStyle=c;x.setLineDash(dash||[]);x.beginPath();f(x);x.stroke();x.restore()};
const costura=(x,f)=>{linea(x,.5,'rgba(0,0,0,.35)',f);linea(x,.16,'rgba(0,0,0,.8)',f)};
const puntada=(x,f)=>linea(x,.14,'rgba(255,255,255,.75)',f,[.45,.3]);

const PIEZAS={
 polera(sh,d){const k=sh.k,b=Polera3D.base(),sx=k.A/50,sy=k.L/72,r=rect(-40*sx,40*sx,-2*sy,78*sy),P=b.attributes.position,U=b.attributes.uv,q=new Float32Array(P.count*3),w=new Float32Array(P.count*2);
  for(let i=0;i<P.count;i++){q[i*3]=P.getX(i)*sx;q[i*3+1]=(P.getY(i)-37.7)*sy;q[i*3+2]=P.getZ(i)*(.6+.4*sx);const v=r.uv(U.getX(i)*sx,-U.getY(i)*sy);w[i*2]=v[0];w[i*2+1]=v[1]}
  const g=new T.Geo();g.setAttribute('position',new T.Atr(q,3));g.setAttribute('normal',b.attributes.normal);g.setAttribute('uv',new T.Atr(w,2));g.setAttribute('color',b.attributes.color);g.setIndex(b.index);for(const z of b.groups)g.addGroup(z.start,z.count,z.materialIndex);
  const mz=sh.z.mizq,dx=29.6*sx-mz.cx,dy=19.2*sy-mz.cy;                      // la manga está desplegada en la textura
  return{rect:r,partes:[{geo:g,mats:['f','b','liso','liso']}],lleva:z=>/^m(izq|der)$/.test(z)?[z==='mizq'?dx:-dx,dy]:[0,0],trae:(x,y,l)=>l==='f'&&abs(x)>mez(20.6,25,lim((y/sy-3.6)/30,0,1))*sx?[x-(x>0?dx:-dx),y-dy]:[x,y],
   deco:(x,l,col)=>{x.save();x.scale(sx,sy);Polera3D.costuras(x,l,col);x.restore()},suelo:[74*sx,30]}},

 poleron(sh){const{A,L,nw,S,Tt,Q,U,hood,cs,sn}=sh.k,bb={...sh.bb,y0:-1,y1:sh.bb.y1+1},r=rect(-max(-bb.x0,bb.x1)-3,max(-bb.x0,bb.x1)+3,-2,bb.y1+3),nd=hood?9.4:5.4,E=6.2;
  const eje=[(S[0]+Q[0])/2-1,(S[1]+Q[1])/2],pu=[(Tt[0]+U[0])/2,(Tt[1]+U[1])/2],lar=hypot(pu[0]-eje[0],pu[1]-eje[1]),e=[(pu[0]-eje[0])/lar,(pu[1]-eje[1])/lar];
  const enM=(x,y)=>{const X=abs(x)-eje[0],Y=y-eje[1];return[X*e[0]+Y*e[1],X*e[1]-Y*e[0]]};                  // a lo largo y a lo ancho de la manga
  const esM=(x,y)=>{const[s,t]=enM(x,y);return abs(x)>Q[0]-1&&s>5&&abs(t)<8.5};
  const pt=(s,t)=>[eje[0]+e[0]*s+e[1]*t,eje[1]+e[1]*s-e[0]*t],pl=[],par=(a,b,w,h)=>{pl.push([a[0],a[1],b[0],b[1],w,h],[-a[0],a[1]+.7,-b[0],b[1]-.5,w*1.05,h*.9])};
  for(const[s,i,w,h]of[[lar*.17,3.4,1.7,.34],[lar*.33,2.2,1.5,.3],[lar*.44,1.2,1.3,.4],[lar*.53,.2,1.2,.42],[lar*.62,-1.2,1.4,.3],[lar*.74,1.4,1.4,.3],[lar*.81,.4,1.1,.42],[lar*.87,-.6,1,.45]])par(pt(s-i,-7),pt(s+i,7),w,h);
  par([A/2-2,Q[1]-3],[A*.2,Q[1]-9],1.8,.55);par([A/2-1.5,Q[1]+1],[A*.24,Q[1]+7],1.9,.5);par([A/2-3,Q[1]+8],[A*.3,L-E-6],2,.4);par([A*.42,L-E-1],[A*.38,L-E-13],1.3,.45);par([A*.16,L-E],[A*.2,L-E-9],1.4,.28);par([S[0]-3,S[1]+4],[A*.24,16],2.2,.35);
  const F=pliega(pl),b0=L-E-.8,b1=L-E-18.5,wt=A*.165,wb=A*.285,med=b1+7;
  const bols=(x,y)=>{const X=abs(x),w=y<med?wt+(y-b1)*.06:mez(wt+.5,wb,pow(lim((y-med)/(b0-med-1.5),0,1),.85));return min(w-X,y-b1,b0-y)};
  const g=infla(sh.paB,bb,{lam:9,gf:1.12,gb:.98,uv:r.uv,pliegue:(x,y,l)=>{const q=enM(x,y);let h=F(x,y)+onda(x,y);if(!esM(x,y)){h*=1-.8*paso(L-E-1.5,L-E,y);if(l==='f'&&hood)h=h*(1-.55*paso(-1,1.5,bols(x,y)))+.62*paso(-.25,.25,bols(x,y))}else h*=1-.85*paso(lar-E-1,lar-E,q[0]);return h},
   deforma:(x,y,z,s)=>{if(esM(x,y)){const[a,t]=enM(x,y),k=1+.07*exp(-pow((a-(lar-E-2.6))/2.6,2))-.2*paso(lar-E-1.2,lar-E+.6,a),X=eje[0]+e[0]*a+e[1]*t*k,Y=eje[1]+e[1]*a-e[0]*t*k,ade=paso(6,lar,a);return[(x<0?-1:1)*X,Y,z*k*1.12+ade*4.5]}const k=1+.022*exp(-pow((y-(L-E-3))/3,2))-.05*paso(L-E-1,L-E+.8,y);return[x*k,y,z*k]},
   salta:(x,y,l)=>l==='f'&&pow(abs(x)/(nw/2),2)+pow(max(0,y)/(nd-.6),2)<1&&y<nd});
  const zf=(x,y)=>1.12*g.z(x,y),partes=[{geo:g.f,mats:'f'},{geo:g.b,mats:'b'}],an=nw/2+(hood?1.4:.5),ex=hood?2.5:1.7,aro=(u)=>{const t=u*2*PI,c=cos(t),s=sin(t);return s>0?{c,s,y:.6+nd*pow(s,ex),z:max(zf(an*c*.96,.6+nd*pow(s,ex)),1.5*s)+.1}:{c,s,y:.6+1.5*-s,z:4.2*s}};
  if(hood){
   partes.push({geo:sup(140,34,(u,v)=>{const a=aro(u),f=(a.s+1)/2,H=mez(12.4,2.7,pow(f,.72)),w=mez(3.2,2.1,f),q=v*1.12*PI-.06*PI,o=w*cos(q),s=pow(max(0,sin(q)),.75),ab=1+.17*s*(1-f)-.1*pow(s,3)*(1-f)*(1-f),pli=.32*sin(a.c*9+a.s*3)*sin(q)*(1-f*.5);return[(an+o*.62)*a.c*ab,a.y-H*s+(q>PI/2?1.6:0)*(-cos(q))-.02,a.z+(a.s>0?1:-1)*(o*.8+.4)*abs(a.s)**.7+(a.s<0?-3.4*s*-a.s:.9*s*a.s)+pli]},{luz:(u,v)=>mez(1,.5,paso(.5,1,v))}),mats:'liso'});
   const hp=new Path2D();hp.moveTo(0,-9.6);hp.bezierCurveTo(-an*.9,-9.6,-an-1,-6,-an-1.6,0);hp.bezierCurveTo(-an-4.4,10,-an-2.4,25,0,27.5);hp.bezierCurveTo(an+2.4,25,an+4.4,10,an+1.6,0);hp.bezierCurveTo(an+1,-6,an*.9,-9.6,0,-9.6);hp.closePath();
   const gg=infla(hp,{x0:-an-6,x1:an+6,y0:-11,y1:29},{lam:7,gf:.7,uv:r.uv,base:(x,y)=>mez(-7.4*sqrt(max(0,1-pow(x/(an+3.4),2))),-.95*g.z(x,y)-.1,paso(-3,9,y)),pliegue:(x,y)=>pliega([[-8,3,-3,23,1.6,.5],[8,3,3.4,22,1.6,.5],[-5,-1,-1,14,1.2,.35],[6,-4,8.5,8,1.2,.3]])(x,y)-.35*exp(-x*x/.12)});partes.push({geo:gg.capa('b',.72),mats:'b'});
   for(const s of[-1,1]){const y0=nd-.4,la=s<0?15:13.6;partes.push({geo:tubo(v=>{const y=y0+la*v,x=s*(3.1+.5*sin(v*3)+.35*v);return[x,y,zf(x,y)+.75+.9*(1-v)*(1-v)]},.27,.27,40,10),color:'cordon'},{geo:tubo(v=>{const y=y0+la+1.7*v,x=s*(3.1+.5*sin(3)+.35);return[x,y,zf(x,y)+.75]},.34,.34,4,10),color:'metal'})}
  }else partes.push({geo:sup(140,18,(u,v)=>{const a=aro(u),q=v*PI,o=.75*cos(q),H=2.3;return[(an+o*.5)*a.c*(1-.05*sin(q)),a.y-H*pow(max(0,sin(q)),.7),a.z+(a.s>0?1:-1)*(o*.7+.35)*abs(a.s)**.7]},{uv:(u,v)=>[u,v],luz:(u,v)=>(.9+.1*abs(sin(u*PI*130)))*mez(1,.6,paso(.5,1,v))}),mats:'liso'});
  const rel=relieve(r,2048,x=>{x.save();x.beginPath();x.rect(-A,L-E,2*A,E+4);x.clip();for(let i=-A/2-2;i<A/2+2;i+=.62)linea(x,.26,'rgba(0,0,0,.75)',q=>{q.moveTo(i,L-E);q.lineTo(i,L+2)});x.restore();costura(x,q=>{q.moveTo(-A,L-E);q.lineTo(A,L-E)});puntada(x,q=>{q.moveTo(-A/2-1,L-E-.5);q.lineTo(A/2+1,L-E-.5)});
   for(const s of[-1,1]){x.save();x.transform(s*e[0],e[1],s*e[1],-e[0],s*eje[0],eje[1]);for(let t=-9;t<9;t+=.6)linea(x,.25,'rgba(0,0,0,.75)',q=>{q.moveTo(lar-E,t);q.lineTo(lar+3,t)});costura(x,q=>{q.moveTo(lar-E,-10);q.lineTo(lar-E,10)});puntada(x,q=>{q.moveTo(lar-E-.5,-10);q.lineTo(lar-E-.5,10)});x.restore();
    const si=q=>{q.moveTo(s*(S[0]-2.4),S[1]-3);q.bezierCurveTo(s*(S[0]-5.4),S[1]+6,s*(Q[0]-3.4),Q[1]-8,s*(Q[0]+.2),Q[1]+1)};costura(x,si);x.save();x.translate(-s*.55,0);puntada(x,si);x.restore()}});
  const deco=(x,l)=>{if(!hood||l!=='f')return;const w=y=>y<med?wt+(y-b1)*.06:mez(wt+.5,wb,pow(lim((y-med)/(b0-med-1.5),0,1),.85)),C='rgba(0,0,0,.34)',B='rgba(0,0,0,.2)',bo=o=>q=>{q.moveTo(-w(b0)+o,b0);for(let y=b0;y>=b1+o;y-=.5)q.lineTo(-w(y)+o,y);q.lineTo(w(b1)-o,b1+o);for(let y=b1+o;y<=b0;y+=.5)q.lineTo(w(y)-o,y)};linea(x,.5,'rgba(0,0,0,.1)',bo(0));linea(x,.15,C,bo(0));linea(x,.1,B,bo(.7),[.4,.28])};
  return{rect:r,partes,relieve:rel,deco,suelo:[A*1.35,30]}},

 mono(sh){const{A,L}=sh.k,h=A/2,bb={x0:sh.bb.x0-.5,x1:sh.bb.x1+.5,y0:-1,y1:L+1},r=rect(bb.x0-3,bb.x1+3,-3,L+3),cr=L*.66,pl=[];
  const par=(a,b,w,k)=>pl.push([a[0],a[1],b[0],b[1],w,k],[-a[0],a[1]+.6,-b[0],b[1],w,k*.9]);
  par([.6,cr-3],[h*.75,cr-13],1.3,.6);par([1,cr],[h*.85,cr-5],1.5,.6);par([1.5,cr+3],[h*.8,cr+4],1.5,.45);par([h*.5,L-1],[h*.55,cr+1],1.7,.5);par([h*.95,L-2],[h*.98,cr-6],1.8,.45);par([h*.25,6],[h*.32,17],1.2,.35);par([h*.62,5.5],[h*.7,15],1.3,.38);par([h*.9,6],[h*.98,16],1.1,.3);
  const F=pliega(pl),g=infla(sh.pa,bb,{lam:9,gf:1.05,gb:1.12,uv:r.uv,pliegue:(x,y)=>(F(x,y)+onda(x,y))*paso(4.4,6.5,y)-.35*exp(-x*x/.18)*paso(5,7,y)*(1-paso(cr-2,cr,y)),deforma:(x,y,z)=>{const k=1-.05*(1-paso(3.6,6,y))+.015*exp(-pow((y-7)/2.4,2));return[x*k,y,z*k*(1-.12*(1-paso(3.6,6,y)))]}});
  const zf=(x,y)=>1.05*g.z(x,y),partes=[{geo:g.f,mats:'f'},{geo:g.b,mats:'b'}];
  for(const s of[-1,1])partes.push({geo:tubo(v=>{const y=2.4+(s<0?9:7.8)*v,x=s*(1+1.3*sin(v*1.7));return[x,y,zf(x,max(3,y))*.9+.75]},.26,.26,30,10),color:'cordon'});
  return{rect:r,partes,suelo:[A*1.3,24],relieve:relieve(r,1536,x=>{for(let i=-h-1;i<h+1;i+=.7)linea(x,.3,'rgba(0,0,0,.6)',q=>{q.moveTo(i,.2);q.lineTo(i+.05,3.8)});for(const y of[4,1.3,2.7])puntada(x,q=>{q.moveTo(-h-2,y);q.lineTo(h+2,y)});costura(x,q=>{q.moveTo(-h-2,4.2);q.lineTo(h+2,4.2)});costura(x,q=>{q.moveTo(0,4.2);q.lineTo(0,cr)});
   for(const y of[L-2.2,L-2.6])puntada(x,q=>{q.moveTo(-h-6,y);q.lineTo(-1,y-1.6);q.moveTo(h+6,y);q.lineTo(1,y-1.6)});for(const s of[-1,1])costura(x,q=>{q.moveTo(s*(h-5.4),4.4);q.quadraticCurveTo(s*(h-3.4),12,s*(h+1.2),17)})})}},

 cojin(sh){const{A,L}=sh.k,bb={x0:-A/2-.5,x1:A/2+.5,y0:-.5,y1:L+.5},r=rect(-A/2-2,A/2+2,-2,L+2),pl=[];
  for(const[sx,sy]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const X=sx*A/2,Y=L/2+sy*L/2,p=(a,b)=>[X-sx*a,Y-sy*b];for(const[a,b,c,d,w,k]of[[1.5,1.5,9,8,1,.55],[1,3.4,6.6,12,.8,.45],[3.4,1,12,6.4,.8,.45]])pl.push([...p(a,b),...p(c,d),w,k])}
  for(let i=-3;i<4;i++){pl.push([i*A*.115,.6,i*A*.105,5,.8,.3],[i*A*.115+1,L-.6,i*A*.105,L-5,.8,.3],[-A/2+.6,L/2+i*L*.115,-A/2+5,L/2+i*L*.1,.8,.28],[A/2-.6,L/2+i*L*.115,A/2-5,L/2+i*L*.1,.8,.28])}
  const F=pliega(pl),g=infla(sh.pa,bb,{lam:60,gf:.52,uv:r.uv,it:220,pliegue:(x,y)=>F(x,y)+onda(x*.8,y)*.9});
  const pts=[];const c=min(A,L)*.05,q=(a,b,m)=>{for(let i=0;i<30;i++){const t=i/30,s=1-t;pts.push([s*s*a[0]+2*s*t*m[0]+t*t*b[0],s*s*a[1]+2*s*t*m[1]+t*t*b[1]])}};q([-A/2,0],[A/2,0],[0,c]);q([A/2,0],[A/2,L],[A/2-c,L/2]);q([A/2,L],[-A/2,L],[0,L-c]);q([-A/2,L],[-A/2,0],[-A/2+c,L/2]);pts.push(pts[0]);const pf=polilinea(pts);
  return{rect:r,partes:[{geo:g.f,mats:'f'},{geo:g.b,mats:'b'},{geo:tubo(v=>[...pf(v),0],.28,.28,240,8),mats:'liso'}],suelo:[A*1.05,18]}},

 tote(sh){const{A,L,hx,hy,sw}=sh.k,h=A/2,bb={x0:-h-1,x1:h+1,y0:-1,y1:L+1},r=rect(-h-3,h+3,-3,L+3);
  const F=pliega([[-h+2,L-1,-h*.35,L-15,2,.5],[h-2,L-1,h*.4,L-17,2,.5],[-hx,3,-hx*1.3,L*.55,2,.4],[hx,3,hx*1.2,L*.6,2,.4],[-h*.2,L-2,h*.1,L-12,1.8,.3],[-h+1.4,5,-h+3,L*.6,1.2,.3],[h-1.4,5,h-3,L*.55,1.2,.3]]),g=infla(sh.pa,bb,{lam:5,gf:.42,uv:r.uv,pliegue:(x,y)=>(F(x,y)+onda(x,y)*1.5)*paso(-.5,4,y)});
  const partes=[{geo:g.f,mats:'f'},{geo:g.b,mats:'b'}];for(const s of[1,-1]){const c1=bez([-hx,5,0],[-hx-1.4,hy*.72,0],[-hx*.62,hy,0],[0,hy,0]),pf=t=>t<.5?c1(t*2):(q=>[-q[0],q[1],0])(c1(2-t*2));partes.push({geo:tubo(v=>{const p=pf(v),ar=paso(2,-6,p[1]);return[p[0]+(s<0?1.6*ar:0),p[1]+(s<0?1.4*ar:0),s*(mez(.42*g.z(p[0],max(1,p[1]))+.2,1.9,ar*.8))]},sw/2,.13,110,16),mats:'liso'})}
  return{rect:r,partes,suelo:[A*1.1,16],relieve:relieve(r,1536,x=>{for(const y of[2.6,3])puntada(x,q=>{q.moveTo(-h-1,y);q.lineTo(h+1,y)});costura(x,q=>{q.moveTo(-h-1,3.2);q.lineTo(h+1,3.2)});for(const s of[-1,1])puntada(x,q=>{q.moveTo(s*(h-.8),0);q.lineTo(s*(h-.8),L)})})}},

 gorra(sh){const{A,L}=sh.k,R0=A/2,r=rect(-R0-3,R0+3,-2,L+10),cos_=[-108,-36,36,108,180].map(a=>a*PI/180);
  const ra=v=>R0*pow(1-pow(1-v,2.35),1/2.15),sup1=(t,v,e=0)=>{const f=(cos(t)+1)/2,yy=L*(1-cos(v*PI/2)),rr=ra(yy/L)*(1+.035*f*sin(v*PI));let g=0;for(const c of cos_){const d=abs(((t-c+PI)%(2*PI)+2*PI)%(2*PI)-PI)*rr;g+=exp(-d*d/.035)}const q=rr-.13*g*paso(.05,.2,v)-e;return[q*sin(t),yy+e*.6,q*1.08*cos(t)]};
  const cal=(ini,fin)=>sup(150,54,(u,v)=>sup1(mez(ini,fin,u),v),{polo:[0,1,0],uv:(u,v,a)=>r.uv(fin>PI?-a[0]:a[0],a[1])});
  const vis=(a,rr,e)=>{const t=a*1.06,x0=sup1(t,1)[0],z0=sup1(t,1)[2],k=cos(a*PI/2),la=7.6*pow(max(0,k),.82)*rr,x=x0*(1-.02*rr)+sin(t)*la*.1,z=z0+la;return[x,L-.15+e+.017*x*x*rr+rr*rr*.5,z]};
  const vg=(e,inv)=>sup(90,30,(u,v)=>{const p=vis(u*2-1,v,e);let s=0;for(let i=1;i<7;i++)s+=exp(-pow((v-i/7)/.014,2));p[1]+=(inv?-1:1)*.045*s;return p},{inv:!inv});
  const borde=tubo(v=>vis(v*2-1,1,.14),.2,.2,100,10,[0,1,0]),corr=tubo(v=>{const x=mez(-3.9,3.9,v);return[x,L-.9,-sqrt(max(0,R0*R0-x*x))*1.08-.12]},.12,.85,30,12,[0,1,0]);
  return{rect:r,partes:[{geo:cal(-PI/2,PI/2),mats:'f'},{geo:cal(PI/2,PI*1.5),mats:'b'},{geo:vg(0,false),mats:'liso'},{geo:vg(.28,true),mats:'liso'},{geo:borde,mats:'liso'},{geo:corr,mats:'liso'},{geo:torno(24,10,v=>[.75*sin(v*PI/2),-.32+.4*(1-cos(v*PI/2))]),mats:'liso'}],eleva:.3,suelo:[23,17],corta:1,deco:(x,l)=>{if(l!=='b')return;const el=(a,b)=>{x.beginPath();x.ellipse(0,L,a,b,0,0,2*PI)};x.lineWidth=.12;x.strokeStyle='rgba(0,0,0,.28)';el(4.2,4.6);x.stroke();x.globalCompositeOperation='destination-out';x.fillStyle='#000';el(3.6,4);x.fill()}}},

 taza(sh,c){const{A,L,R:Ra,fm}=c,en=fm==='enlozada',r=rect(-A/2,A/2,0,L),e=en?.14:.36,q=en?.5:.7,partes=[];
  const pf=polilinea([[Ra-e*.1,.1],[Ra,.35],...Array.from({length:24},(_,i)=>[Ra,.4+(L-q-.4)*i/23]),...redondea(Ra-q,L-q,q,0,90),[Ra-q-.5,L-.02],[0,L-.02]]);
  partes.push({geo:torno(120,90,pf,{uv:(u,v,p)=>[u,1-p[1]/L]}),mats:'f',luz:['taza',0,L]},{geo:torno(120,8,v=>[Ra-e/2+e/2*cos(v*PI),.1-e*.55*sin(v*PI)]),color:en?'#27304d':'liso',loza:1,luz:en?null:['taza',0,1,.97]},{geo:torno(120,50,polilinea([[Ra-e,.1],[Ra-e,L-1.3],...redondea(Ra-e-.9,L-1.3,.9,0,90),[0,L-.4]]),{inv:true}),mats:'liso',loza:1,luz:['taza',-L*.2,L*1.6,.86]});
  const w=Ra*(en?.78:.86),h1=L*.17,h2=L*.8,cu=t=>{const a=mez(-PI*.5,PI*.5,t),co=pow(abs(cos(a)),.74),si=sin(a);return[Ra-.25+w*co*1.02,(h1+h2)/2+(h2-h1)/2*(si<0?-1:1)*pow(abs(si),.9),0]};
  partes.push({geo:tubo(cu,en?.26:.42,en?.62:v=>.62+.18*pow(abs(v-.5)*2,3),80,20),color:'liso',loza:1,luz:['taza',0,1,.72]});if(en)partes.push({geo:torno(120,6,v=>[Ra-.05+.12*cos(v*PI-PI/2),L-.35-.15*cos(v*PI)]),color:'#27304d',loza:1});
  return{rect:r,vuelta:1,partes,loza:1,luces:['taza'],eleva:.2,suelo:[Ra*3,Ra*2.6],piso:1}},

 vaso(sh,c){const{A,L,R:Ra,fm}=c,r=rect(-A/2,A/2,0,L),q=.5,st=fm==='sintapa',k0=st?1.06:1.1,rr=y=>Ra*mez(k0,2-k0,lim(y/L,0,1)),Rt=rr(0),Rb=rr(L),partes=[{geo:torno(120,90,polilinea([[Rt-.12,0],[Rt,.12],...Array.from({length:24},(_,i)=>{const y=.15+(L-q-.15)*i/23;return[rr(y),y]}),...redondea(Rb-q,L-q,q,0,90),[0,L]]),{uv:(u,v,p)=>[u,1-p[1]/L]}),mats:'f',luz:['vaso',0,L]}];
  if(st)partes.push({geo:torno(120,8,v=>[Rt-.2+.12*cos(v*PI),-.12*sin(v*PI)]),color:'acero'},{geo:torno(120,40,polilinea([[Rt-.32,0],[Rb-.32,L-1],[Rb-1,L-.5],[0,L-.5]]),{inv:true}),color:'acero'});
  else partes.push({geo:torno(90,20,polilinea([[Rt-.1,.05],[Rt-.35,.02],[Rt-.45,.5],[0,.55]])),color:'fondo'},{geo:torno(120,50,polilinea([[Rt-.05,.5],[Rt+.2,.42],[Rt+.24,.3],[Rt+.24,-.3],...redondea(Rt+.06,-.32,.18,0,-90,6),[Rt-.25,-.5],[Rt-.42,-.1],[Rt-.6,.1],[.8,.1],[.55,-.12],[0,-.14]])),color:'vidrio'},{geo:tubo(v=>[Rt+.1+.5*v,.02,.0],.24,v=>.75-.45*v*v,16,14),color:'vidrio',giro:PI*.92},{geo:tubo(v=>[Rt*.36+v*.95,.45-5.6*v,-Rt*.12-.2*v],.3,.3,6,24),color:'vidrio',orden:2});
  return{rect:r,vuelta:1,partes,loza:1,mate:.5,luces:['vaso'],eleva:.16,suelo:[Ra*2.8,Ra*2.6],piso:1}},

 termo(sh,c){const{A,L,R:Ra,fm}=c,r=rect(-A/2,A/2,0,L),q=.6,rc=Ra*.67,ho=Ra*.72,hom=Array.from({length:18},(_,i)=>{const a=i/17*PI/2;return[rc+(Ra-rc)*pow(sin(a),.95),-ho*cos(a)]});
  const partes=[{geo:torno(120,120,polilinea([[rc-.3,-ho-.32],[rc,-ho-.3],...hom,...Array.from({length:30},(_,i)=>[Ra,.02+(L-q-.02)*i/29]),...redondea(Ra-q,L-q,q,0,90),[0,L]]),{uv:(u,v,p)=>[u,1-lim(p[1],.001,L-.001)/L]}),mats:'f',luz:['termo',-ho-.3,L]}],y0=-ho-.42;
  if(fm==='deportiva'){const b=rc+.12;partes.push({geo:torno(90,40,polilinea([[b,y0],[b,y0-2.1],...redondea(b-.7,y0-2.1,.7,0,-90,8),[b*.45,y0-2.85],[b*.42,y0-3.6],...redondea(b*.42-.3,y0-3.6,.3,0,-90,5),[0,y0-3.9]])),color:'tapa'},{geo:tubo(t=>{const a=mez(PI*1.02,PI*2-.02,t);return[b*1.02*cos(a),y0-1.7+4.2*pow(abs(sin(a)),.75)*-1,0]},.3,.62,70,16),color:'tapa'})}
  else{const h=Ra*.78,b=rc+.02;partes.push({geo:torno(90,6,v=>[rc-.12,y0+.2-.3*v]),color:'#3a3c40'},{geo:torno(120,40,polilinea([[b-.12,y0],[b,y0-.1],[b,y0-h+.4],...redondea(b-.4,y0-h+.4,.4,0,-90,10),[0,y0-h]])),color:'#ffffff',luz:['tapa',y0-h,y0]})}
  return{rect:r,vuelta:1,partes,loza:1,mate:.42,luces:['termo','tapa'],eleva:.08,suelo:[Ra*2.8,Ra*2.6],piso:1}},

 mouse(sh){const{A,L}=sh.k,r=rect(-A/2,A/2,0,L),q=1.6,pt=(u,k=0)=>{const s=[];for(const[x,y,a]of[[A/2-q,q,-90],[A/2-q,L-q,0],[-A/2+q,L-q,90],[-A/2+q,q,180]])s.push(...redondea(x,y,q-k,a,a+90,12));s.push(s[0]);return s};
  const tapa=(z,k,inv)=>{const b=polilinea(pt(0,k));return sup(160,24,(u,v)=>{const p=b(u);return[p[0]*v,L/2+(p[1]-L/2)*v,z+(v>.995?0:.05)]},{inv,polo:[0,0,1],uv:(u,v,p)=>r.uv(p[0],p[1])})},b=polilinea(pt(0));
  return{rect:r,partes:[{geo:tapa(.42,.05,false),mats:'f'},{geo:tapa(-.05,0,true),color:'#17181c'},{geo:sup(200,8,(u,v)=>{const p=b(u);return[p[0]*(1+.002*sin(v*PI)),p[1],-.05+.45*v]},{inv:true}),color:'#17181c'}],tumba:-.78,mesa:1,suelo:[A*1.2,L*.8],piso:1,plana:1}},

 lamina(sh){const{A,L,c}=sh.k,r=rect(-A/2,A/2,0,L),ra=c*.36,f=(u,v,dz=0)=>{let x=-A/2+A*u,y=L*v,z=1.1*sin(u*PI*1.1+.5)*sin(v*PI);const d=((x-A/2)+(y-L)+c*1.25)/Math.SQRT2;if(d>0){const a=min(d/ra,PI*.92),re=d-a*ra,n=ra*sin(a)-re*cos(PI-a)*1,k=n-d;x+=k/Math.SQRT2;y+=k/Math.SQRT2;z+=ra*(1-cos(a))+re*sin(a)}return[x,y,z+dz]};
  return{rect:r,partes:[{geo:sup(90,130,(u,v)=>f(u,v),{inv:false,uv:(u,v)=>[u,1-v]}),mats:'f',film:1}],suelo:[A*.9,14],film:1}}};

/* ---------- luz de foto para tazas, vasos y termos ---------- */
// La sombra y los reflejos salen de la foto del producto y quedan quietos mientras la pieza gira, como en un estudio.
const LUZ={},BASE=new URL('prendas/',document.currentScript.src).href;
function luces(ns){const f=ns.filter(n=>!LUZ[n]);for(const n of f){LUZ[n]={};const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{const c=lienzo(i.width,i.height);c.getContext('2d').drawImage(i,0,0);const t=new T.Tex(c);t.colorSpace='srgb';LUZ[n].t=t;api.alCargar&&api.alCargar()};let k=0;i.onerror=()=>{if(k++<3)setTimeout(()=>i.src=BASE+n+'-luz.webp?v=1&r='+k,700*k);else{LUZ[n].mal=1;api.alCargar&&api.alCargar()}};i.src=BASE+n+'-luz.webp?v=1'}return ns.some(n=>LUZ[n].mal)?'mal':ns.every(n=>LUZ[n].t)}
function deLuz(map,n,y0,y1,fijo){const m=new T.Basico({map:map||null,toneMapped:false,side:2});m.onBeforeCompile=q=>{q.uniforms.luz={value:LUZ[n].t};q.uniforms.alt={value:new V3(y0,y1,fijo??-1)};
  q.vertexShader='varying vec3 vNl;varying float vYl;\n'+q.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvNl=normalMatrix*normal;vYl=-position.y;');
  q.fragmentShader='varying vec3 vNl;varying float vYl;uniform sampler2D luz;uniform vec3 alt;\n'+q.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  vec3 nl=normalize(vNl);if(nl.z<0.)nl=-nl;float sl=nl.x/max(length(nl.xz),.02),hl=alt.z>=0.?alt.z:clamp((vYl-alt.x)/(alt.y-alt.x),.004,.996);vec4 lz=texture2D(luz,vec2(clamp(sl,-.985,.985)*.5+.5,1.-hl));
  float arr=smoothstep(.72,.98,abs(nl.y));lz.rg=mix(lz.rg,vec2(.82,0.),arr);diffuseColor.rgb=diffuseColor.rgb*lz.r+lz.g*(1.-diffuseColor.rgb);`)};m.customProgramCacheKey=()=>'luz';return m}

/* ---------- texturas y dibujo ---------- */
const CACHE=new Map(),clar=h=>{const n=parseInt(h.slice(1),16);return(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255};
// Prendas con foto real (prenda3d.js). Mientras llegan las fotos no se dibuja nada; si fallan, queda el modelo.
const fotoId=(id,sh)=>id==='poleron'&&!sh.k.hood?'cuello':id;
function deFoto(id,sh){const o=Prenda3D.arma(id,sh.k.A,sh.k.L,MOV?1024:1536),mz=sh.z.mizq,mv=o.manga&&mz?[o.manga[0]-mz.cx,o.manga[1]-mz.cy]:null;
 const d={foto:o,rect:o.rect,k:o.k,lados:['f','b'],partes:[{geo:o.geo.f,mats:'f'},{geo:o.geo.b,mats:'b'}],suelo:[(o.rect.w)*(id==='tote'?.9:.62),14],tex:{},m:[]};
 if(mv){d.lleva=z=>/^m(izq|der)$/.test(z)?[z==='mizq'?mv[0]:-mv[0],mv[1]]:[0,0];d.trae=(x,y,l)=>l==='f'&&abs(x)>sh.k.A/2-.5?[x-(x>0?mv[0]:-mv[0]),y-mv[1]]:[x,y]}
 for(const l of d.lados){d.tex[l]=Prenda3D.textura(o,R)}return d}
function pieza(id,clave,sh,c){const fo=window.Prenda3D&&sh.k&&Prenda3D.hay(fotoId(id,sh))?fotoId(id,sh):null;if(fo){if(!Prenda3D.lista(fo)){const av=()=>api.alCargar&&api.alCargar();Prenda3D.carga(fo).then(av,av);return null}clave='foto|'+clave}
 const nl={taza:['taza'],vaso:['vaso'],termo:['termo','tapa']}[id];let luz=false;if(nl){inicia();luz=luces(nl);if(!luz)return null;luz=luz===true}
 let p=CACHE.get(clave);if(p){CACHE.delete(clave);CACHE.set(clave,p);return p}
 const d=fo?deFoto(fo,sh):PIEZAS[id](sh,c);if(!fo){const px=MOV?1024:2048,k=px/max(d.rect.w,d.rect.h);d.k=k;d.tex={};d.lados=d.vuelta||id==='mouse'||id==='lamina'?['f']:['f','b'];
 for(const l of d.lados){const cv=lienzo(Math.round(d.rect.w*k),Math.round(d.rect.h*k)),t=new T.Tex(cv);t.colorSpace='srgb';t.anisotropy=R.capabilities.getMaxAnisotropy();if(d.vuelta)t.wrapS=1000;d.tex[l]={cv,t}}}
 d.g=new T.Grupo();d.m=[];const mat=(q,l)=>{if(fo){const m=Prenda3D.material(d.tex[l].t);m.quien='tex';d.m.push(m);return m}if(q.luz&&luz){const m=deLuz(l==='f'?d.tex.f.t:null,...q.luz);m.quien=q.color||(l==='f'?'tex':'liso');d.m.push(m);return m}if(d.plana&&l==='f'){const m=new T.Basico({map:d.tex.f.t,toneMapped:false});m.quien='tex';d.m.push(m);return m}const lz=d.loza||q.loza,o={};if(l==='f'||l==='b'){o.map=d.tex[l].t;if(d.relieve){o.bumpMap=d.relieve;o.bumpScale=2.2}}if(d.corta&&l==='b')o.alphaTest=.5;if(d.film){o.roughness=.35;o.clearcoat=.3;o.vertexColors=false}
  const m=lz?loza({vertexColors:false,...(d.mate?{roughness:d.mate,clearcoat:.15}:{}),...o}):tela(o);m.quien=q.color||(l==='f'||l==='b'?'tex':'liso');if(['tapa','cordon','bombilla'].includes(m.quien)){m.roughness=m.quien==='cordon'?.9:.45;m.clearcoat=0}if(m.quien==='acero'||m.quien==='metal'){m.metalness=1;m.roughness=.3;m.envMapIntensity=1.2}if(m.quien==='vidrio'){m.transparent=true;m.opacity=.34;m.roughness=.08;m.clearcoat=1;m.depthWrite=false;m.envMapIntensity=1.5}if(id==='mouse'){m.vertexColors=false;m.roughness=m.quien==='tex'?.8:.95}m.needsUpdate=true;d.m.push(m);return m};
 for(const q of d.partes){const ms=Array.isArray(q.mats)?q.mats.map(l=>mat(q,l)):mat(q,q.mats||''),o=new T.Malla(q.geo,ms);o.castShadow=o.receiveShadow=!fo;if(luz)o.castShadow=o.receiveShadow=false;if(q.en)o.position.set(...q.en);if(q.giro)o.rotation.y=q.giro;if(q.color==='vidrio')o.renderOrder=q.orden||1;o.lados=Array.isArray(q.mats)?q.mats:[q.mats];d.g.add(o)}
 // caja para encuadrar y centrar
 const M=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const q of d.partes){const a=q.geo.attributes.position,e=q.en||[0,0,0];for(let i=0;i<a.count;i++)for(let z=0;z<3;z++){const v=a.array[i*3+z]+e[z];M[z]=min(M[z],v);M[z+3]=max(M[z+3],v)}}d.caja=M;d.cy=(M[1]+M[4])/2;d.g.position.y=-d.cy;
 d.nube=[];for(const q of d.partes){const a=q.geo.attributes.position,e=q.en||[0,0,0],s=max(1,Math.floor(a.count/700));for(let i=0;i<a.count;i+=s)d.nube.push(a.array[i*3]+e[0],a.array[i*3+1]+e[1]-d.cy,a.array[i*3+2]+e[2])}
 CACHE.set(clave,d);if(CACHE.size>(MOV?3:16)){const v=CACHE.keys().next().value,x=CACHE.get(v);CACHE.delete(v);x.m.forEach(m=>m.dispose());x.partes.forEach(q=>q.geo.dispose());for(const l in x.tex){x.tex[l].t.dispose();x.tex[l].cv.width=x.tex[l].cv.height=1}x.relieve&&x.relieve.dispose();x.foto&&Prenda3D.suelta(x.foto)}
 return d}
const api={
 lista:inicia,ok:()=>!roto,
 // o: {id,clave,sh,cil,color,rot,rots,W,H,px,pad,pie,pinta(x,lado,pieza)}
 dibuja(o){if(!inicia())return null;const d=pieza(o.id,o.clave,o.sh,o.cil);if(!d)return{cv:lienzo(8,8),espera:1,toca:()=>null};
  if(o.pinta)for(const l of d.lados){const{cv,t}=d.tex[l];if(d.foto){Prenda3D.viste(cv,d.foto,l,o.color,(x,l)=>o.pinta(x,l,d));t.needsUpdate=true;continue}const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle=perla(o.color);x.fillRect(0,0,cv.width,cv.height);x.setTransform(d.k,0,0,d.k,-d.rect.x0*d.k,-d.rect.y0*d.k);o.pinta(x,l,d);d.deco&&d.deco(x,l,o.color);t.needsUpdate=true}
  const cl=clar(o.color),tap=cl>.72?'#2b2e35':'#d5d8de';for(const m of d.m){const q=m.quien;if(q==='tex')continue;m.color.set(q==='liso'?perla(o.color):q==='tapa'?tap:q==='bombilla'?'#eceef2':q==='cordon'?(cl>.72?'#e9e9ec':'#f2f2f4'):q==='metal'||q==='acero'?'#c9ccd2':q==='vidrio'?'#e6ebf3':q==='fondo'?'#a9adb4':q)}
  // las prendas claras se iluminan más de lado para que no se pierdan sobre fondo claro
  const s=max(d.caja[3]-d.caja[0],d.caja[4]-d.caja[1]);sol.position.set(-s*(.75+.35*cl),s*(d.corta?.5:1.05),s*(1.25-.25*cl));sol.intensity=d.loza?.95:mez(1.45,1.7,cl);env.intensity=d.loza?.2:mez(.45,.34,cl);esc.environmentIntensity=d.loza?.62:mez(.5,.36,cl);
  const k=s*.95;Object.assign(sol.shadow.camera,{left:-k,right:k,top:k,bottom:-k,near:s*.3,far:s*4});sol.shadow.camera.updateProjectionMatrix();sol.shadow.normalBias=s*.012;
  grupo.clear();const g=d.g;g.rotation.set(0,0,0);const piv=new T.Grupo();piv.add(g);const gira=a=>{d.mesa?piv.rotation.set(d.tumba,0,-a):piv.rotation.set(d.tumba||0,a,0)};gira(o.rot);grupo.add(piv);
  suelo.visible=!d.film;suelo.scale.set(d.suelo[0],d.suelo[1],1);const by=d.tumba?-(d.caja[4]-d.caja[1])/2*cos(d.tumba)-1:d.caja[1]-d.cy-(d.piso?.05:s*.045);suelo.position.set(0,by,d.tumba?2:0);suelo.material.opacity=d.piso?1:.5;
  const D=s*4.2,el=d.eleva||.02;cam.position.set(0,D*sin(el),D*cos(el));cam.lookAt(0,0,0);cam.near=s;cam.far=s*8;cam.fov=20;cam.aspect=1;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  // encuadre exacto dentro de W×H
  const v=new V3(),B=[9,9,-9,-9],e=[];for(const a of d.mesa&&o.rots?[0,o.rot]:o.rots||[o.rot]){gira(a);piv.updateMatrixWorld(true);for(let i=0;i<d.nube.length;i+=3){v.set(d.nube[i],d.nube[i+1],d.nube[i+2]).applyMatrix4(piv.matrixWorld).project(cam);B[0]=min(B[0],v.x);B[1]=min(B[1],v.y);B[2]=max(B[2],v.x);B[3]=max(B[3],v.y)}}gira(o.rot);piv.updateMatrixWorld(true);
  const{W,H,pad=20,pie=0}=o,f=min((W-2*pad)/(B[2]-B[0]),(H-pie-2*pad)/(B[3]-B[1])),sx=2*f/W,sy=2*f/H,tx=-(B[0]+B[2])/2*sx,ty=-(B[1]+B[3])/2*sy+pie/H;
  cam.projectionMatrix.premultiply(new M4().set(sx,0,0,tx,0,sy,0,ty,0,0,1,0,0,0,0,1));cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const pw=Math.round(W*o.px),ph=Math.round(H*o.px);if(R.domElement.width!==pw||R.domElement.height!==ph)R.setSize(pw,ph,false);if(d.foto)Prenda3D.gira(d.m,o.rot);R.render(esc,cam);
  const im=cam.matrixWorld.clone(),pi=cam.projectionMatrixInverse.clone(),rot=o.rot;
  return{cv:R.domElement,pieza:d,toca(X,Y){gira(rot);if(!g.parent||g.parent!==piv)piv.add(g);piv.updateMatrixWorld(true);cam.matrixWorld.copy(im);cam.projectionMatrixInverse.copy(pi);const ry=new T.Rayo();ry.setFromCamera(new T.V2(X/W*2-1,1-Y/H*2),cam);const h=ry.intersectObjects(g.children)[0];if(!h)return null;const l=h.object.lados[h.face.materialIndex||0]||h.object.lados[0];if(l!=='f'&&l!=='b')return{};let x=d.rect.x0+h.uv.x*d.rect.w,y=d.rect.y0+(1-h.uv.y)*d.rect.h;if(d.trae)[x,y]=d.trae(x,y,l);return{x,y,lado:l}}}},
 alPerder:null,alCargar:null};
return api})();
