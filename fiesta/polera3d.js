var Polera3D=(()=>{var zo=Object.defineProperty;var Bl=Object.getOwnPropertyDescriptor;var vl=Object.getOwnPropertyNames;var Cl=Object.prototype.hasOwnProperty;var Ml=(i,e)=>{for(var t in e)zo(i,t,{get:e[t],enumerable:!0})},Rl=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of vl(e))!Cl.call(i,s)&&s!==t&&zo(i,s,{get:()=>e[s],enumerable:!(n=Bl(e,s))||n.enumerable});return i};var yl=i=>Rl(zo({},"__esModule",{value:!0}),i);var op={};Ml(op,{crea:()=>sp,base:()=>ip,costuras:()=>rp,T:()=>()=>({R:Ho,Escena:si,Cam:Dt,Pmrem:ki,Sala:Oo,Hemi:ms,Dir:Ui,Tex:ri,Mat:zn,Malla:at,Grupo:In,Plano:oi,Basico:Gi,Rayo:vs,V2:Ge,Geo:pn,Atr:xt})});var Zc=0,va=1,jc=2;var Cs=1,Yr=2,Oi=3,Jn=0,Bt=1,Ot=2,ci=0,Li=1,Ca=2,Ma=3,Ra=4,qc=5;var hi=100,$c=101,eh=102,th=103,nh=104,ih=200,sh=201,rh=202,oh=203,ya=204,Da=205,ah=206,ch=207,hh=208,lh=209,uh=210,fh=211,dh=212,Ah=213,gh=214,pr=0,mr=1,Er=2,Ii=3,wr=4,xr=5,Br=6,vr=7,Vr=0,ph=1,mh=2,En=0,Ia=1,Fa=2,Sa=3,Qa=4,Pa=5,ba=6,Ms=7;var Ta=300,Pn=301,Xn=302,Rs=303,ys=304,Fi=1e3,ln=1001,Cr=1002,ot=1003,Jr=1004;var Ga=1005;var Qt=1006,Eh=1007;var li=1008;var bt=1009,Ha=1010,Ua=1011,Ni=1012,Xr=1013,sn=1014,Lt=1015,rn=1016,Wr=1017,Kr=1018,ui=1020,_a=35902,Oa=35899,La=1021,Na=1022,on=1023,un=1026,wn=1027,Zr=1028,jr=1029,Wn=1030,qr=1031;var $r=1033,Ds=33776,Is=33777,Fs=33778,Ss=33779,eo=35840,to=35841,no=35842,io=35843,so=36196,ro=37492,oo=37496,ao=37488,co=37489,Qs=37490,ho=37491,lo=37808,uo=37809,fo=37810,Ao=37811,go=37812,po=37813,mo=37814,Eo=37815,wo=37816,xo=37817,Bo=37818,vo=37819,Co=37820,Mo=37821,Ro=36492,yo=36494,Do=36495,Io=36283,Fo=36284,Ps=36285,So=36286;var es=2300,Mr=2301,Ar=2302,da=2303,Aa=2400,ga=2401,pa=2402;var wh=3200;var bs=0,xh=1,bn="",yt="srgb",ts="srgb-linear",ns="linear",We="srgb";var gr=7680;var Bh=519,vh=512,Ch=513,Mh=514,za=515,Rh=516,yh=517,ka=518,Ya=519,Dh=35044;var Va="300 es",Jt=2e3,Si=2001;function Dl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Il={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Il.Float16Array=Float16Array);function Fl(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=is("canvas");return i.style.display="block",i}var xc={},Qi=null;function Ja(...i){let e="THREE."+i.shift();Qi?Qi("log",e,...i):console.log(e,...i)}function Fh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Fh(i);let e="THREE."+i.shift();if(Qi)Qi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ye(...i){i=Fh(i);let e="THREE."+i.shift();if(Qi)Qi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xt(...i){let e=i.join(" ");e in xc||(xc[e]=!0,Qe(...i))}function Sh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qh={[pr]:pr,[Er]:Br,[wr]:wr,[Ii]:xr,[mr]:mr,[Br]:Er,[vr]:vr,[xr]:Ii},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ko=Math.PI/180,Rr=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mt[i&255]+Mt[i>>8&255]+Mt[i>>16&255]+Mt[i>>24&255]+"-"+Mt[e&255]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[t&63|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[n&255]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]).toLowerCase()}function ze(i,e,t){return Math.max(e,Math.min(t,i))}function Sl(i,e){return(i%e+e)%e}function Yo(i,e,t){return(1-t)*i+t*e}function Qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ql(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Pl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],l=n[s+2],p=n[s+3],f=r[o+0],g=r[o+1],m=r[o+2],C=r[o+3];if(p!==C||c!==f||h!==g||l!==m){let d=c*f+h*g+l*m+p*C;d<0&&(f=-f,g=-g,m=-m,C=-C,d=-d);let A=1-a;if(d<.9995){let M=Math.acos(d),F=Math.sin(M);A=Math.sin(A*M)/F,a=Math.sin(a*M)/F,c=c*A+f*a,h=h*A+g*a,l=l*A+m*a,p=p*A+C*a}else{c=c*A+f*a,h=h*A+g*a,l=l*A+m*a,p=p*A+C*a;let M=1/Math.sqrt(c*c+h*h+l*l+p*p);c*=M,h*=M,l*=M,p*=M}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],l=n[s+3],p=r[o],f=r[o+1],g=r[o+2],m=r[o+3];return e[t]=a*m+l*p+c*g-h*f,e[t+1]=c*m+l*f+h*p-a*g,e[t+2]=h*m+l*g+a*f-c*p,e[t+3]=l*m-a*p-c*f-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(s/2),p=a(r/2),f=c(n/2),g=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*l*p+h*g*m,this._y=h*g*p-f*l*m,this._z=h*l*m+f*g*p,this._w=h*l*p-f*g*m;break;case"YXZ":this._x=f*l*p+h*g*m,this._y=h*g*p-f*l*m,this._z=h*l*m-f*g*p,this._w=h*l*p+f*g*m;break;case"ZXY":this._x=f*l*p-h*g*m,this._y=h*g*p+f*l*m,this._z=h*l*m+f*g*p,this._w=h*l*p-f*g*m;break;case"ZYX":this._x=f*l*p-h*g*m,this._y=h*g*p+f*l*m,this._z=h*l*m-f*g*p,this._w=h*l*p+f*g*m;break;case"YZX":this._x=f*l*p+h*g*m,this._y=h*g*p+f*l*m,this._z=h*l*m-f*g*p,this._w=h*l*p-f*g*m;break;case"XZY":this._x=f*l*p-h*g*m,this._y=h*g*p-f*l*m,this._z=h*l*m+f*g*p,this._w=h*l*p+f*g*m;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],p=t[10],f=n+a+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(l-c)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(l-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+l)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(c+l)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-s*a,this._w=o*l-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let h=Math.acos(a),l=Math.sin(h);c=Math.sin(c*h)/l,t=Math.sin(t*h)/l,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),l=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+c*h+o*p-a*l,this.y=n+c*l+a*h-r*p,this.z=s+c*p+r*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vo.copy(this).projectOnVector(e),this.sub(Vo)}reflect(e){return this.sub(Vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vo=new N,Bc=new dn,Pe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],p=n[7],f=n[2],g=n[5],m=n[8],C=s[0],d=s[3],A=s[6],M=s[1],F=s[4],R=s[7],I=s[2],B=s[5],u=s[8];return r[0]=o*C+a*M+c*I,r[3]=o*d+a*F+c*B,r[6]=o*A+a*R+c*u,r[1]=h*C+l*M+p*I,r[4]=h*d+l*F+p*B,r[7]=h*A+l*R+p*u,r[2]=f*C+g*M+m*I,r[5]=f*d+g*F+m*B,r[8]=f*A+g*R+m*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-n*r*l+n*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],p=l*o-a*h,f=a*c-l*r,g=h*r-o*c,m=t*p+n*f+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/m;return e[0]=p*C,e[1]=(s*h-l*n)*C,e[2]=(a*n-s*o)*C,e[3]=f*C,e[4]=(l*t-s*c)*C,e[5]=(s*r-a*t)*C,e[6]=g*C,e[7]=(n*c-h*t)*C,e[8]=(o*t-n*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return Xt("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jo.makeScale(e,t)),this}rotate(e){return Xt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jo.makeRotation(-e)),this}translate(e,t){return Xt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jo=new Pe,vc=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bl(){let i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bn?ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:e,whitePoint:n,transfer:ns,toXYZ:vc,fromXYZ:Cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:We,toXYZ:vc,fromXYZ:Cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var Ve=bl();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Di(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var di,yr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{di===void 0&&(di=is("canvas")),di.width=e.width,di.height=e.height;let s=di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=is("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tl=0,Pi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xo(s[o].image)):r.push(Xo(s[o]))}else r=Xo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var Gl=0,Wo=new N,Pt=class i extends fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ln,s=ln,r=Qt,o=li,a=on,c=bt,h=i.DEFAULT_ANISOTROPY,l=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=Ts(),this.name="",this.source=new Pi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ta)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Ta;Pt.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],l=c[4],p=c[8],f=c[1],g=c[5],m=c[9],C=c[2],d=c[6],A=c[10];if(Math.abs(l-f)<.01&&Math.abs(p-C)<.01&&Math.abs(m-d)<.01){if(Math.abs(l+f)<.1&&Math.abs(p+C)<.1&&Math.abs(m+d)<.1&&Math.abs(h+g+A-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(h+1)/2,R=(g+1)/2,I=(A+1)/2,B=(l+f)/4,u=(p+C)/4,x=(m+d)/4;return F>R&&F>I?F<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(F),s=B/n,r=u/n):R>I?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=B/s,r=x/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=u/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((d-m)*(d-m)+(p-C)*(p-C)+(f-l)*(f-l));return Math.abs(M)<.001&&(M=1),this.x=(d-m)/M,this.y=(p-C)/M,this.z=(f-l)/M,this.w=Math.acos((h+g+A-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dr=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Dr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ss=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ot,this.minFilter=ot,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ir=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ot,this.minFilter=ot,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,h,l,p,f,g,m,C,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,l,p,f,g,m,C,d)}set(e,t,n,s,r,o,a,c,h,l,p,f,g,m,C,d){let A=this.elements;return A[0]=e,A[4]=t,A[8]=n,A[12]=s,A[1]=r,A[5]=o,A[9]=a,A[13]=c,A[2]=h,A[6]=l,A[10]=p,A[14]=f,A[3]=g,A[7]=m,A[11]=C,A[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ai.setFromMatrixColumn(e,0).length(),r=1/Ai.setFromMatrixColumn(e,1).length(),o=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=o*l,g=o*p,m=a*l,C=a*p;t[0]=c*l,t[4]=-c*p,t[8]=h,t[1]=g+m*h,t[5]=f-C*h,t[9]=-a*c,t[2]=C-f*h,t[6]=m+g*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*l,g=c*p,m=h*l,C=h*p;t[0]=f+C*a,t[4]=m*a-g,t[8]=o*h,t[1]=o*p,t[5]=o*l,t[9]=-a,t[2]=g*a-m,t[6]=C+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*l,g=c*p,m=h*l,C=h*p;t[0]=f-C*a,t[4]=-o*p,t[8]=m+g*a,t[1]=g+m*a,t[5]=o*l,t[9]=C-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*l,g=o*p,m=a*l,C=a*p;t[0]=c*l,t[4]=m*h-g,t[8]=f*h+C,t[1]=c*p,t[5]=C*h+f,t[9]=g*h-m,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,g=o*h,m=a*c,C=a*h;t[0]=c*l,t[4]=C-f*p,t[8]=m*p+g,t[1]=p,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=g*p+m,t[10]=f-C*p}else if(e.order==="XZY"){let f=o*c,g=o*h,m=a*c,C=a*h;t[0]=c*l,t[4]=-p,t[8]=h*l,t[1]=f*p+C,t[5]=o*l,t[9]=g*p-m,t[2]=m*p-g,t[6]=a*l,t[10]=C*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hl,e,Ul)}lookAt(e,t,n){let s=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Gn.crossVectors(n,Gt),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Gn.crossVectors(n,Gt)),Gn.normalize(),zs.crossVectors(Gt,Gn),s[0]=Gn.x,s[4]=zs.x,s[8]=Gt.x,s[1]=Gn.y,s[5]=zs.y,s[9]=Gt.y,s[2]=Gn.z,s[6]=zs.z,s[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],p=n[5],f=n[9],g=n[13],m=n[2],C=n[6],d=n[10],A=n[14],M=n[3],F=n[7],R=n[11],I=n[15],B=s[0],u=s[4],x=s[8],P=s[12],D=s[1],T=s[5],_=s[9],b=s[13],O=s[2],k=s[6],Z=s[10],z=s[14],j=s[3],Y=s[7],q=s[11],pe=s[15];return r[0]=o*B+a*D+c*O+h*j,r[4]=o*u+a*T+c*k+h*Y,r[8]=o*x+a*_+c*Z+h*q,r[12]=o*P+a*b+c*z+h*pe,r[1]=l*B+p*D+f*O+g*j,r[5]=l*u+p*T+f*k+g*Y,r[9]=l*x+p*_+f*Z+g*q,r[13]=l*P+p*b+f*z+g*pe,r[2]=m*B+C*D+d*O+A*j,r[6]=m*u+C*T+d*k+A*Y,r[10]=m*x+C*_+d*Z+A*q,r[14]=m*P+C*b+d*z+A*pe,r[3]=M*B+F*D+R*O+I*j,r[7]=M*u+F*T+R*k+I*Y,r[11]=M*x+F*_+R*Z+I*q,r[15]=M*P+F*b+R*z+I*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],p=e[6],f=e[10],g=e[14],m=e[3],C=e[7],d=e[11],A=e[15],M=c*g-h*f,F=a*g-h*p,R=a*f-c*p,I=o*g-h*l,B=o*f-c*l,u=o*p-a*l;return t*(C*M-d*F+A*R)-n*(m*M-d*I+A*B)+s*(m*F-C*I+A*u)-r*(m*R-C*B+d*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],h=e[6],l=e[10];return t*(o*l-a*h)-n*(r*l-a*c)+s*(r*h-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],p=e[9],f=e[10],g=e[11],m=e[12],C=e[13],d=e[14],A=e[15],M=t*a-n*o,F=t*c-s*o,R=t*h-r*o,I=n*c-s*a,B=n*h-r*a,u=s*h-r*c,x=l*C-p*m,P=l*d-f*m,D=l*A-g*m,T=p*d-f*C,_=p*A-g*C,b=f*A-g*d,O=M*b-F*_+R*T+I*D-B*P+u*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(a*b-c*_+h*T)*k,e[1]=(s*_-n*b-r*T)*k,e[2]=(C*u-d*B+A*I)*k,e[3]=(f*B-p*u-g*I)*k,e[4]=(c*D-o*b-h*P)*k,e[5]=(t*b-s*D+r*P)*k,e[6]=(d*R-m*u-A*F)*k,e[7]=(l*u-f*R+g*F)*k,e[8]=(o*_-a*D+h*x)*k,e[9]=(n*D-t*_-r*x)*k,e[10]=(m*B-C*R+A*M)*k,e[11]=(p*R-l*B-g*M)*k,e[12]=(a*P-o*T-c*x)*k,e[13]=(t*T-n*P+s*x)*k,e[14]=(C*F-m*I-d*M)*k,e[15]=(l*I-p*F+f*M)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+n,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,l=o+o,p=a+a,f=r*h,g=r*l,m=r*p,C=o*l,d=o*p,A=a*p,M=c*h,F=c*l,R=c*p,I=n.x,B=n.y,u=n.z;return s[0]=(1-(C+A))*I,s[1]=(g+R)*I,s[2]=(m-F)*I,s[3]=0,s[4]=(g-R)*B,s[5]=(1-(f+A))*B,s[6]=(d+M)*B,s[7]=0,s[8]=(m+F)*u,s[9]=(d-M)*u,s[10]=(1-(f+C))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ai.set(s[0],s[1],s[2]).length(),a=Ai.set(s[4],s[5],s[6]).length(),c=Ai.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qt.copy(this);let h=1/o,l=1/a,p=1/c;return qt.elements[0]*=h,qt.elements[1]*=h,qt.elements[2]*=h,qt.elements[4]*=l,qt.elements[5]*=l,qt.elements[6]*=l,qt.elements[8]*=p,qt.elements[9]*=p,qt.elements[10]*=p,t.setFromRotationMatrix(qt),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Jt,c=!1){let h=this.elements,l=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),g=(n+s)/(n-s),m,C;if(c)m=r/(o-r),C=o*r/(o-r);else if(a===Jt)m=-(o+r)/(o-r),C=-2*o*r/(o-r);else if(a===Si)m=-o/(o-r),C=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=p,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jt,c=!1){let h=this.elements,l=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),g=-(n+s)/(n-s),m,C;if(c)m=1/(o-r),C=o/(o-r);else if(a===Jt)m=-2/(o-r),C=-(o+r)/(o-r);else if(a===Si)m=-1/(o-r),C=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=p,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=m,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ai=new N,qt=new Ze,Hl=new N(0,0,0),Ul=new N(1,1,1),Gn=new N,zs=new N,Gt=new N,Mc=new Ze,Rc=new dn,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],p=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,g),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var bi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_l=0,yc=new N,gi=new dn,Cn=new Ze,ks=new N,Wi=new N,Ol=new N,Ll=new dn,Dc=new N(1,0,0),Ic=new N(0,1,0),Fc=new N(0,0,1),Sc={type:"added"},Nl={type:"removed"},pi={type:"childadded",child:null},Ko={type:"childremoved",child:null},Zo=!0,jo=!0,It=class i extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_l++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new An,n=new dn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Pe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Zo,this.matrixWorldAutoUpdate=jo,this.matrixWorldNeedsUpdate=!1,this.layers=new bi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.multiply(gi),this}rotateOnWorldAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.premultiply(gi),this}rotateX(e){return this.rotateOnAxis(Dc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Fc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ks.copy(e):ks.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Wi,ks,this.up):Cn.lookAt(ks,Wi,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(Cn),this.quaternion.premultiply(gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),pi.child=e,this.dispatchEvent(pi),pi.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nl),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,e,Ol),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,Ll,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let p=c[h];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),p=o(e.shapes),f=o(e.skeletons),g=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo=e}};It.DEFAULT_UP=new N(0,1,0);var In=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},zl={type:"move"},Ti=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let C of e.hand.values()){let d=t.getJointPose(C,n),A=this._getHandJoint(h,C);d!==null&&(A.matrix.fromArray(d.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=d.radius),A.visible=d!==null}let l=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],f=l.position.distanceTo(p.position),g=.02,m=.005;h.inputState.pinching&&f>g+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=g-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zl)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$t={h:0,s:0,l:0},$n={h:0,s:0,l:0};function qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ve.workingColorSpace){if(e=Sl(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qo(o,r,e+1/3),this.g=qo(o,r,e),this.b=qo(o,r,e-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ve.workingToColorSpace(Rt.copy(this),e),Math.round(ze(Rt.r*255,0,255))*65536+Math.round(ze(Rt.g*255,0,255))*256+Math.round(ze(Rt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Rt.copy(this),t);let n=Rt.r,s=Rt.g,r=Rt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let p=o-a;switch(h=l<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=yt){Ve.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,s=Rt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($t),this.setHSL($t.h+e,$t.s+t,$t.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($t),e.getHSL($n),$t.s===0&&($t.h=$n.h),$n.s===0&&($n.h=$t.h);let n=Yo($t.h,$n.h,t),s=Yo($t.s,$n.s,t),r=Yo($t.l,$n.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new He;He.NAMES=Ph;var si=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},en=new N,Mn=new N,$o=new N,Rn=new N,mi=new N,Ei=new N,Qc=new N,ea=new N,ta=new N,na=new N,ia=new $e,sa=new $e,ra=new $e,rs=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),en.subVectors(e,t),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){en.subVectors(s,t),Mn.subVectors(n,t),$o.subVectors(e,t);let o=en.dot(en),a=en.dot(Mn),c=en.dot($o),h=Mn.dot(Mn),l=Mn.dot($o),p=o*h-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,g=(h*c-a*l)*f,m=(o*l-a*c)*f;return r.set(1-g-m,m,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(o,Rn.y),c.addScaledVector(a,Rn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ia.setScalar(0),sa.setScalar(0),ra.setScalar(0),ia.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ia,r.x),o.addScaledVector(sa,r.y),o.addScaledVector(ra,r.z),o}static isFrontFacing(e,t,n,s){return en.subVectors(n,t),Mn.subVectors(e,t),en.cross(Mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),en.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;mi.subVectors(s,n),Ei.subVectors(r,n),ea.subVectors(e,n);let c=mi.dot(ea),h=Ei.dot(ea);if(c<=0&&h<=0)return t.copy(n);ta.subVectors(e,s);let l=mi.dot(ta),p=Ei.dot(ta);if(l>=0&&p<=l)return t.copy(s);let f=c*p-l*h;if(f<=0&&c>=0&&l<=0&&c-l>0)return o=c/(c-l),t.copy(n).addScaledVector(mi,o);na.subVectors(e,r);let g=mi.dot(na),m=Ei.dot(na);if(m>=0&&g<=m)return t.copy(r);let C=g*h-c*m;if(C<=0&&h>=0&&m<=0)return a=h/(h-m),t.copy(n).addScaledVector(Ei,a);let d=l*m-g*p;if(d<=0&&p-l>=0&&g-m>=0)return Qc.subVectors(r,s),a=(p-l)/(p-l+(g-m)),t.copy(s).addScaledVector(Qc,a);let A=1/(d+C+f);return o=C*A,a=f*A,t.copy(n).addScaledVector(mi,o).addScaledVector(Ei,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ki),Vs.subVectors(this.max,Ki),wi.subVectors(e.a,Ki),xi.subVectors(e.b,Ki),Bi.subVectors(e.c,Ki),!oa(kl,wi,xi,Bi,Vs)))return!1;Hn.subVectors(xi,wi),Un.subVectors(Bi,xi),ei.subVectors(wi,Bi);let t=[0,-Hn.z,Hn.y,0,-Un.z,Un.y,0,-ei.z,ei.y,Hn.z,0,-Hn.x,Un.z,0,-Un.x,ei.z,0,-ei.x,-Hn.y,Hn.x,0,-Un.y,Un.x,0,-ei.y,ei.x,0];return oa(t,wi,xi,Bi,Vs)?(Js.crossVectors(Hn,Un),t=[Js.x,Js.y,Js.z],oa(t,wi,xi,Bi,Vs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yn=[new N,new N,new N,new N,new N,new N,new N,new N],tn=new N,Ys=new gn,wi=new N,xi=new N,Bi=new N,Hn=new N,Un=new N,ei=new N,Ki=new N,Vs=new N,Js=new N,ti=new N,kl=[1,0,0,0,1,0,0,0,1];function oa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ti.fromArray(i,r);let a=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),c=e.dot(ti),h=t.dot(ti),l=n.dot(ti);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var ft=new N,Xs=new Ge,Yl=0,xt=class extends fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=Lt,this.version=0,this._normalizationScale=e!==void 0?Xa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ql(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pl(e,this.array)}};var os=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var as=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vl=new gn,Zi=new N,aa=new N,On=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vl.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zi.subVectors(e,this.center);let t=Zi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zi.copy(e.center).add(aa)),this.expandByPoint(Zi.copy(e.center).sub(aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jl=0,Vt=new Ze,ca=new It,vi=new N,Ht=new gn,ji=new gn,cn=new N,Ws=new N,Ks=new N,pn=class i extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jl++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dl(e)?as:os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,n){return Vt.makeTranslation(e,t,n),this.applyMatrix4(Vt),this}scale(e,t,n){return Vt.makeScale(e,t,n),this.applyMatrix4(Vt),this}lookAt(e){return ca.lookAt(e),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(Ws.addVectors(this.boundingBox.min,Ht.min),Ks.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(Ws),this.boundingBox.expandByPoint(Ks)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(Ws.addVectors(Ht.min,ji.min),Ks.addVectors(Ht.max,ji.max),Ht.expandByPoint(Ws),Ht.expandByPoint(Ks)):(Ht.expandByPoint(ji.min),Ht.expandByPoint(ji.max))}Ht.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)cn.fromBufferAttribute(a,h),c&&(vi.fromBufferAttribute(e,h),cn.add(vi)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],h=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new N,c[P]=new N;let l=new N,p=new N,f=new N,g=new Ge,m=new Ge,C=new Ge,d=new N,A=new N;function M(P,D,T){h[P]=h[D]=h[T]=1,l.fromBufferAttribute(n,P),p.fromBufferAttribute(n,D),f.fromBufferAttribute(n,T),g.fromBufferAttribute(r,P),m.fromBufferAttribute(r,D),C.fromBufferAttribute(r,T),p.sub(l),f.sub(l),m.sub(g),C.sub(g);let _=1/(m.x*C.y-C.x*m.y);isFinite(_)&&(d.copy(p).multiplyScalar(C.y).addScaledVector(f,-m.y).multiplyScalar(_),A.copy(f).multiplyScalar(m.x).addScaledVector(p,-C.x).multiplyScalar(_),a[P].add(d),a[D].add(d),a[T].add(d),c[P].add(A),c[D].add(A),c[T].add(A))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let P=0,D=F.length;P<D;++P){let T=F[P],_=T.start,b=T.count;for(let O=_,k=Math.min(e.count,_+b);O<k;O+=3)M(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let R=new N,I=new N,B=new N,u=new N;function x(P){B.fromBufferAttribute(s,P),u.copy(B);let D=a[P];R.copy(D),R.sub(B.multiplyScalar(B.dot(D))).normalize(),R.lengthSq()===0&&(Math.abs(u.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(u,R).normalize()),I.crossVectors(u,D);let _=I.dot(c[P])<0?-1:1;o.setXYZW(P,R.x,R.y,R.z,_)}for(let P=0,D=n.count;P<D;++P)h[P]&&x(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,h=new N,l=new N,p=new N;if(e)for(let f=0,g=e.count;f<g;f+=3){let m=e.getX(f+0),C=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,C),o.fromBufferAttribute(t,d),l.subVectors(o,r),p.subVectors(s,r),l.cross(p),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,d),a.add(l),c.add(l),h.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,r),p.subVectors(s,r),l.cross(p),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,c){let h=a.array,l=a.itemSize,p=a.normalized,f=new h.constructor(c.length*l),g=0,m=0;for(let C=0,d=c.length;C<d;C++){a.isInterleavedBufferAttribute?g=c[C]*a.data.stride+a.offset:g=c[C]*l;for(let A=0;A<l;A++)f[m++]=h[g++]}return new xt(f,l,p)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,p=h.length;l<p;l++){let f=h[l],g=e(f,n);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let p=0,f=h.length;p<f;p++){let g=h[p];l.push(g.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(t))}let r=e.morphAttributes;for(let h in r){let l=[],p=r[h];for(let f=0,g=p.length;f<g;f++)l.push(p[f].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,l=o.length;h<l;h++){let p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ha=new N,Xl=new N,Wl=new Pe,nn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ha.subVectors(n,t).cross(Xl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ha),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wl.getNormalMatrix(e),s=this.coplanarPoint(ha).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kl=0,Sn=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kl++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Li,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Da,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Dn=new N,la=new N,Zs=new N,js=new N,cs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){la.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),js.copy(this.origin).sub(la);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zs),a=js.dot(this.direction),c=-js.dot(Zs),h=js.lengthSq(),l=Math.abs(1-o*o),p,f,g,m;if(l>0)if(p=o*c-a,f=o*a-c,m=r*l,p>=0)if(f>=-m)if(f<=m){let C=1/l;p*=C,f*=C,g=p*(p+o*f+2*a)+f*(o*p+f+2*c)+h}else f=r,p=Math.max(0,-(o*f+a)),g=-p*p+f*(f+2*c)+h;else f=-r,p=Math.max(0,-(o*f+a)),g=-p*p+f*(f+2*c)+h;else f<=-m?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-c),r),g=-p*p+f*(f+2*c)+h):f<=m?(p=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+h):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-c),r),g=-p*p+f*(f+2*c)+h);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),g=-p*p+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(la).addScaledVector(Zs,f),g}intersectSphere(e,t){if(e.radius<0)return null;Dn.subVectors(e.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,p=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),l>=0?(r=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-f.z)*p,c=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,c=(e.min.z-f.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,h=a.y,l=a.z,p=e.x-o.x,f=e.y-o.y,g=e.z-o.z,m=t.x-o.x,C=t.y-o.y,d=t.z-o.z,A=n.x-o.x,M=n.y-o.y,F=n.z-o.z,R=Math.abs(c),I=Math.abs(h),B=Math.abs(l),u,x,P,D,T,_,b,O,k,Z,z,j;if(R>=I&&R>=B?(P=c,_=p,k=m,j=A,c>=0?(u=h,x=l,D=f,T=g,b=C,O=d,Z=M,z=F):(u=l,x=h,D=g,T=f,b=d,O=C,Z=F,z=M)):I>=B?(P=h,_=f,k=C,j=M,h>=0?(u=l,x=c,D=g,T=p,b=d,O=m,Z=F,z=A):(u=c,x=l,D=p,T=g,b=m,O=d,Z=A,z=F)):(P=l,_=g,k=d,j=F,l>=0?(u=c,x=h,D=p,T=f,b=m,O=C,Z=A,z=M):(u=h,x=c,D=f,T=p,b=C,O=m,Z=M,z=A)),P===0)return null;let Y=u/P,q=x/P,pe=1/P,me=D-Y*_,Ne=T-q*_,W=b-Y*k,de=O-q*k,we=Z-Y*j,Re=z-q*j,Ae=we*de-Re*W,Te=me*Re-Ne*we,lt=W*Ne-de*me;if(s){if(Ae<0||Te<0||lt<0)return null}else if((Ae<0||Te<0||lt<0)&&(Ae>0||Te>0||lt>0))return null;let De=Ae+Te+lt;if(De===0)return null;let Ke=pe*(Ae*_+Te*k+lt*j);return(De>0?Ke<0:Ke>0)?null:this.at(Ke/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gi=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pc=new Ze,ni=new cs,qs=new On,bc=new N,$s=new N,er=new N,tr=new N,Tc=new N,Gc=new N,Hc=new N,nr=new Ge,ir=new Ge,sr=new Ge,ua=new $e,rr=new $e,Uc=new N,or=new N,at=class extends It{constructor(e=new pn,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){rr.setScalar(0);for(let h=0,l=o.length;h<l;h++){let p=c[h];p!==0&&(ua.fromBufferAttribute(o[h],t),a?rr.addScaledVector(ua,p):rr.addScaledVector(ua.sub(n),p))}n.add(rr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),ni.copy(e.ray).recast(e.near),!(qs.containsPoint(ni.origin)===!1&&(ni.intersectSphere(qs,bc)===null||ni.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),ni.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,p=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,C=f.length;m<C;m++){let d=f[m],A=o[d.materialIndex],M=Math.max(d.start,g.start),F=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let R=M,I=F;R<I;R+=3){let B=a.getX(R),u=a.getX(R+1),x=a.getX(R+2);s=ar(this,A,e,n,h,l,p,B,u,x),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),C=Math.min(a.count,g.start+g.count);for(let d=m,A=C;d<A;d+=3){let M=a.getX(d),F=a.getX(d+1),R=a.getX(d+2);s=ar(this,o,e,n,h,l,p,M,F,R),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,C=f.length;m<C;m++){let d=f[m],A=o[d.materialIndex],M=Math.max(d.start,g.start),F=Math.min(c.count,Math.min(d.start+d.count,g.start+g.count));for(let R=M,I=F;R<I;R+=3){let B=R,u=R+1,x=R+2;s=ar(this,A,e,n,h,l,p,B,u,x),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let d=m,A=C;d<A;d+=3){let M=d,F=d+1,R=d+2;s=ar(this,o,e,n,h,l,p,M,F,R),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Zl(i,e,t,n,s,r,o,a){let c;if(e.side===Bt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Jn,a),c===null)return null;or.copy(a),or.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(or);return h<t.near||h>t.far?null:{distance:h,point:or.clone(),object:i}}function ar(i,e,t,n,s,r,o,a,c,h){i.getVertexAttribute("position",a,$s),i.getVertexAttribute("position",c,er),i.getVertexAttribute("position",h,tr);let l=Zl(i,e,t,n,$s,er,tr,Uc);if(l){let p=new N;rs.getBarycoord(Uc,$s,er,tr,p),s&&(i.getVertexAttribute("uv",a,nr),i.getVertexAttribute("uv",c,ir),i.getVertexAttribute("uv",h,sr),l.uv=new Ge().addScaledVector(nr,p.x).addScaledVector(ir,p.y).addScaledVector(sr,p.z)),r&&(i.getVertexAttribute("uv1",a,nr),i.getVertexAttribute("uv1",c,ir),i.getVertexAttribute("uv1",h,sr),l.uv1=new Ge().addScaledVector(nr,p.x).addScaledVector(ir,p.y).addScaledVector(sr,p.z)),o&&(i.getVertexAttribute("normal",a,Tc),i.getVertexAttribute("normal",c,Gc),i.getVertexAttribute("normal",h,Hc),l.normal=new N().addScaledVector(Tc,p.x).addScaledVector(Gc,p.y).addScaledVector(Hc,p.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new N,materialIndex:0};rs.getNormal($s,er,tr,f.normal),l.face=f,l.barycoord=p}return l}var hs=class extends Pt{constructor(e=null,t=1,n=1,s,r,o,a,c,h=ot,l=ot,p,f){super(null,o,a,c,h,l,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=class extends xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new Ze,_c=new Ze,cr=[],Oc=new gn,jl=new Ze,qi=new at,$i=new On,us=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Oc.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Oc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),$i.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union($i)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qi.geometry=this.geometry,qi.material=this.material,qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(n),e.ray.intersectsSphere($i)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ci),_c.multiplyMatrices(n,Ci),qi.matrixWorld=_c,qi.raycast(e,cr);for(let o=0,a=cr.length;o<a;o++){let c=cr[o];c.instanceId=r,c.object=this,t.push(c)}cr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,Zr,Lt));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ii=new On,ql=new Ge(.5,.5),hr=new N,Ln=class{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,o=new nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jt,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],h=r[3],l=r[4],p=r[5],f=r[6],g=r[7],m=r[8],C=r[9],d=r[10],A=r[11],M=r[12],F=r[13],R=r[14],I=r[15];if(s[0].setComponents(h-o,g-l,A-m,I-M).normalize(),s[1].setComponents(h+o,g+l,A+m,I+M).normalize(),s[2].setComponents(h+a,g+p,A+C,I+F).normalize(),s[3].setComponents(h-a,g-p,A-C,I-F).normalize(),n)s[4].setComponents(c,f,d,R).normalize(),s[5].setComponents(h-c,g-f,A-d,I-R).normalize();else if(s[4].setComponents(h-c,g-f,A-d,I-R).normalize(),t===Jt)s[5].setComponents(h+c,g+f,A+d,I+R).normalize();else if(t===Si)s[5].setComponents(c,f,d,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){ii.center.set(0,0,0);let t=ql.distanceTo(e.center);return ii.radius=.7071067811865476+t,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hr.x=s.normal.x>0?e.max.x:e.min.x,hr.y=s.normal.y>0?e.max.y:e.min.y,hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lc=new Ze,Fr=class i{constructor(){this.coordinateSystem=Jt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ln),n[s].setFromProjectionMatrix(Lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ln),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fs=class extends Pt{constructor(e=[],t=Pn,n,s,r,o,a,c,h,l){super(e,t,n,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ri=class extends Pt{constructor(e,t,n,s,r,o,a,c,h){super(e,t,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Pt{constructor(e,t,n=sn,s,r,o,a=ot,c=ot,h,l=un,p=1){if(l!==un&&l!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ds=class extends Qn{constructor(e,t=sn,n=Pn,s,r,o=ot,a=ot,c,h=un){let l={width:e,height:e,depth:1},p=[l,l,l,l,l,l];super(e,e,t,n,s,r,o,a,c,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},As=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nn=class i extends pn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],p=[],f=0,g=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(p,2));function m(C,d,A,M,F,R,I,B,u,x,P){let D=R/u,T=I/x,_=R/2,b=I/2,O=B/2,k=u+1,Z=x+1,z=0,j=0,Y=new N;for(let q=0;q<Z;q++){let pe=q*T-b;for(let me=0;me<k;me++){let Ne=me*D-_;Y[C]=Ne*M,Y[d]=pe*F,Y[A]=O,h.push(Y.x,Y.y,Y.z),Y[C]=0,Y[d]=0,Y[A]=B>0?1:-1,l.push(Y.x,Y.y,Y.z),p.push(me/u),p.push(1-q/x),z+=1}}for(let q=0;q<x;q++)for(let pe=0;pe<u;pe++){let me=f+pe+k*q,Ne=f+pe+k*(q+1),W=f+(pe+1)+k*(q+1),de=f+(pe+1)+k*q;c.push(me,Ne,de),c.push(Ne,W,de),j+=6}a.addGroup(g,j,P),g+=j,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oi=class i extends pn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,l=c+1,p=e/a,f=t/c,g=[],m=[],C=[],d=[];for(let A=0;A<l;A++){let M=A*f-o;for(let F=0;F<h;F++){let R=F*p-r;m.push(R,-M,0),C.push(0,0,1),d.push(F/a),d.push(1-A/c)}}for(let A=0;A<c;A++)for(let M=0;M<a;M++){let F=M+h*A,R=M+h*(A+1),I=M+1+h*(A+1),B=M+1+h*A;g.push(F,R,B),g.push(R,I,B)}this.setIndex(g),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(C,3)),this.setAttribute("uv",new Wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function fi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nc(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=fi(i[t]);for(let s in n)e[s]=n[s]}return e}function Nc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $l(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wa(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var bh={clone:fi,merge:Ft},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fi(e.uniforms),this.uniformsGroups=$l(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sr=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bs,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xt('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xt('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gs=class extends Sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bs,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Vr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qr=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pr=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var kn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},br=class extends kn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Aa,endingEnd:Aa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ga:r=e,a=2*t-n;break;case pa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ga:o=e,c=2*n-t;break;case pa:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let h=(n-t)*.5,l=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,m=(n-t)/(s-t),C=m*m,d=C*m,A=-f*d+2*f*C-f*m,M=(1+f)*d+(-1.5-2*f)*C+(-.5+f)*m+1,F=(-1-g)*d+(1.5+g)*C+.5*m,R=g*d-g*C;for(let I=0;I!==a;++I)r[I]=A*o[l+I]+M*o[h+I]+F*o[c+I]+R*o[p+I];return r}},Tr=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=(n-t)/(s-t),p=1-l;for(let f=0;f!==a;++f)r[f]=o[h+f]*p+o[c+f]*l;return r}},Gr=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hr=class extends kn{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=this.inTangents,p=this.outTangents;if(!l||!p){let m=(n-t)/(s-t),C=1-m;for(let d=0;d!==a;++d)r[d]=o[h+d]*C+o[c+d]*m;return r}let f=a*2,g=e-1;for(let m=0;m!==a;++m){let C=o[h+m],d=o[c+m],A=g*f+m*2,M=p[A],F=p[A+1],R=e*f+m*2,I=l[R],B=l[R+1],u=iu(n,t,M,I,s);r[m]=Th(u,C,F,B,d)}return r}};function Th(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function nu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function iu(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Th(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=nu(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var _t=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mi(t,this.TimeBufferType),this.values=Mi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mi(e.times,Array),values:Mi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),lr(e.settings)&&(n.settings={inTangents:Mi(e.settings.inTangents,Array),outTangents:Mi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new br(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case Mr:t=this.InterpolantFactoryMethodLinear;break;case Ar:t=this.InterpolantFactoryMethodSmooth;break;case da:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return Ar;case this.InterpolantFactoryMethodBezier:return da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;lr(this.settings)&&(zc(this.settings.inTangents,e),zc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;lr(this.settings)&&(kc(this.settings.inTangents,e),kc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ye("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ye("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Fl(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){ye("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ar,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],l=e[a+1];if(h!==l&&(a!==1||h!==e[0]))if(s)c=!0;else{let p=a*n,f=p-n,g=p+n;for(let m=0;m!==n;++m){let C=t[p+m];if(C!==t[f+m]||C!==t[g+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*n,f=o*n;for(let g=0;g!==n;++g)t[f+g]=t[p+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,lr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_t.prototype.ValueTypeName="";_t.prototype.TimeBufferType=Float32Array;_t.prototype.ValueBufferType=Float32Array;_t.prototype.DefaultInterpolation=Mr;var Yn=class extends _t{constructor(e,t,n){super(e,t,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=es;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends _t{constructor(e,t,n,s){super(e,t,n,s)}};Ur.prototype.ValueTypeName="color";var _r=class extends _t{constructor(e,t,n,s){super(e,t,n,s)}};_r.prototype.ValueTypeName="number";var Or=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),h=e*a;for(let l=h+a;h!==l;h+=4)dn.slerpFlat(r,0,o,h-a,o,h,c);return r}},ps=class extends _t{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Or(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Vn=class extends _t{constructor(e,t,n){super(e,t,n)}};Vn.prototype.ValueTypeName="string";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=es;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends _t{constructor(e,t,n,s){super(e,t,n,s)}};Lr.prototype.ValueTypeName="vector";var Nr=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,p){return h.push(l,p),this},this.removeHandler=function(l){let p=h.indexOf(l);return p!==-1&&h.splice(p,2),this},this.getHandler=function(l){for(let p=0,f=h.length;p<f;p+=2){let g=h[p],m=h[p+1];if(g.global&&(g.lastIndex=0),g.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gh=new Nr,zr=class{constructor(e){this.manager=e!==void 0?e:Gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ms=class extends Hi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fa=new Ze,Yc=new N,Vc=new N,Es=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=bt,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ln,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fa,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Si||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ur=new N,fr=new dn,hn=new N,ws=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ur,fr,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,fr,hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ur,fr,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,fr,hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_n=new N,Jc=new Ge,Xc=new Ge,Dt=class extends ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_n.x,_n.y).multiplyScalar(-e/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_n.x,_n.y).multiplyScalar(-e/_n.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,Xc),t.subVectors(Xc,Jc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ma=class extends Es{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends Hi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ma}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bs=class extends ws{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ea=class extends Es{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends Hi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Ea}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ri=-90,yi=1,_i=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(Ri,yi,e,t);s.layers=this.layers,this.add(s);let r=new Dt(Ri,yi,e,t);r.layers=this.layers,this.add(r);let o=new Dt(Ri,yi,e,t);o.layers=this.layers,this.add(o);let a=new Dt(Ri,yi,e,t);a.layers=this.layers,this.add(a);let c=new Dt(Ri,yi,e,t);c.layers=this.layers,this.add(c);let h=new Dt(Ri,yi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===Jt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Si)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=C,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(p,f,g),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},kr=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ka="\\[\\]\\.:\\/",su=new RegExp("["+Ka+"]","g"),Za="[^"+Ka+"]",ru="[^"+Ka.replace("\\.","")+"]",ou=/((?:WC+[\/:])*)/.source.replace("WC",Za),au=/(WCOD+)?/.source.replace("WCOD",ru),cu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Za),hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Za),lu=new RegExp("^"+ou+au+cu+hu+"$"),uu=["material","materials","bones","map"],dr=["__proto__","constructor","prototype"],wa=class{constructor(e,t,n){let s=n||tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(su,"")}static parseTrackName(e){let t=lu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(dr.includes(n)||dr.includes(t.objectIndex)||dr.includes(s)||dr.includes(r)){ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;ye("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=wa;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cp=new Float32Array(1);var Wc=new Ze,vs=class{constructor(e,t,n=0,s=1/0){this.ray=new cs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wc),this}intersectObject(e,t=!0,n=[]){return xa(e,this,n,t),n.sort(Kc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xa(e[s],this,n,t);return n.sort(Kc),n}};function Kc(i,e){return i.distance-e.distance}function xa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)xa(r[o],e,t,!0)}}var Ba=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ja(i,e,t,n){let s=fu(n);switch(t){case La:return i*e;case Zr:return i*e/s.components*s.byteLength;case jr:return i*e/s.components*s.byteLength;case Wn:return i*e*2/s.components*s.byteLength;case qr:return i*e*2/s.components*s.byteLength;case Na:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case $r:return i*e*4/s.components*s.byteLength;case Ds:case Is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fs:case Ss:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case to:case io:return Math.max(i,16)*Math.max(e,8)/4;case eo:case no:return Math.max(i,8)*Math.max(e,8)/2;case so:case ro:case ao:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:case Qs:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ro:case yo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Io:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ps:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fu(i){switch(i){case bt:case Ha:return{byteLength:1,components:1};case Ni:case Ua:case rn:return{byteLength:2,components:1};case Wr:case Kr:return{byteLength:2,components:4};case sn:case Xr:case Lt:return{byteLength:4,components:1};case _a:case Oa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function il(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Au(i){let e=new WeakMap;function t(c,h){let l=c.array,p=c.usage,f=l.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,l,p),c.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,h,l){let p=h.array,f=h.updateRanges;if(i.bindBuffer(l,c),f.length===0)i.bufferSubData(l,0,p);else{f.sort(s);let g=0;for(let m=1;m<f.length;m++){let C=f[g],d=f[m];d.start<=C.start+C.count+1?C.count=Math.max(C.count,d.start+d.count-C.start):(++g,f[g]=d)}f.length=g+1;for(let m=0,C=f.length;m<C;m++){let d=f[m];i.bufferSubData(l,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function a(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=e.get(c);if(l===void 0)e.set(c,t(c,h));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,h),l.version=c.version}}return{get:r,remove:o,update:a}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Mu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Du=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Iu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_u=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ou=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ju=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Xu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ju=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,af=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,df=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Af=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,If=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_f=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ed=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,id=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ad=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ld=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ed=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Md=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Id=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Td=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Hd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ud=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_d=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Od=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ld=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Oe={alphahash_fragment:gu,alphahash_pars_fragment:pu,alphamap_fragment:mu,alphamap_pars_fragment:Eu,alphatest_fragment:wu,alphatest_pars_fragment:xu,aomap_fragment:Bu,aomap_pars_fragment:vu,batching_pars_vertex:Cu,batching_vertex:Mu,begin_vertex:Ru,beginnormal_vertex:yu,bsdfs:Du,iridescence_fragment:Iu,bumpmap_pars_fragment:Fu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:bu,color_fragment:Tu,color_pars_fragment:Gu,color_pars_vertex:Hu,color_vertex:Uu,common:_u,defaultnormal_vertex:Ou,displacementmap_pars_vertex:Lu,displacementmap_vertex:Nu,emissivemap_fragment:zu,emissivemap_pars_fragment:ku,colorspace_fragment:Yu,colorspace_pars_fragment:Vu,envmap_fragment:Ju,envmap_common_pars_fragment:Xu,envmap_pars_fragment:Wu,envmap_pars_vertex:Ku,envmap_physical_pars_fragment:af,envmap_vertex:Zu,fog_vertex:ju,fog_pars_vertex:qu,fog_fragment:$u,fog_pars_fragment:ef,gradientmap_pars_fragment:tf,lightmap_pars_fragment:nf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:rf,lights_pars_begin:of,lights_toon_fragment:cf,lights_toon_pars_fragment:hf,lights_phong_fragment:lf,lights_phong_pars_fragment:uf,lights_physical_fragment:ff,lights_physical_pars_fragment:df,lights_fragment_begin:Af,lights_fragment_maps:gf,lights_fragment_end:pf,lightprobes_pars_fragment:mf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:Bf,map_fragment:vf,map_pars_fragment:Cf,map_particle_fragment:Mf,map_particle_pars_fragment:Rf,metalnessmap_fragment:yf,metalnessmap_pars_fragment:Df,morphinstance_vertex:If,morphcolor_vertex:Ff,morphnormal_vertex:Sf,morphtarget_pars_vertex:Qf,morphtarget_vertex:Pf,normal_fragment_begin:bf,normal_fragment_maps:Tf,normal_pars_fragment:Gf,normal_pars_vertex:Hf,normal_vertex:Uf,normalmap_pars_fragment:_f,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:zf,opaque_fragment:kf,packing:Yf,premultiplied_alpha_fragment:Vf,project_vertex:Jf,dithering_fragment:Xf,dithering_pars_fragment:Wf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:qf,shadowmap_vertex:$f,shadowmask_pars_fragment:ed,skinbase_vertex:td,skinning_pars_vertex:nd,skinning_vertex:id,skinnormal_vertex:sd,specularmap_fragment:rd,specularmap_pars_fragment:od,tonemapping_fragment:ad,tonemapping_pars_fragment:cd,transmission_fragment:hd,transmission_pars_fragment:ld,uv_pars_fragment:ud,uv_pars_vertex:fd,uv_vertex:dd,worldpos_vertex:Ad,background_vert:gd,background_frag:pd,backgroundCube_vert:md,backgroundCube_frag:Ed,cube_vert:wd,cube_frag:xd,depth_vert:Bd,depth_frag:vd,distance_vert:Cd,distance_frag:Md,equirect_vert:Rd,equirect_frag:yd,linedashed_vert:Dd,linedashed_frag:Id,meshbasic_vert:Fd,meshbasic_frag:Sd,meshlambert_vert:Qd,meshlambert_frag:Pd,meshmatcap_vert:bd,meshmatcap_frag:Td,meshnormal_vert:Gd,meshnormal_frag:Hd,meshphong_vert:Ud,meshphong_frag:_d,meshphysical_vert:Od,meshphysical_frag:Ld,meshtoon_vert:Nd,meshtoon_frag:zd,points_vert:kd,points_frag:Yd,shadow_vert:Vd,shadow_frag:Jd,sprite_vert:Xd,sprite_frag:Wd},Us=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Nn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:ci});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=Qt),new _i(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},To=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _i(1,10,null),this._boxMesh=new at(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Pn||e.mapping===Xn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Go(i,e,t){return new Us(i,{minFilter:li,generateMipmaps:e,type:rn,colorSpace:ts,depthBuffer:t})}function Yi(i,e,t){return new mn({name:i,uniforms:e,vertexShader:Oe.cube_vert,fragmentShader:t,side:Bt,blending:ci,depthTest:!1,depthWrite:!1})}function Hh(i){return Yi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uh(i){return Yi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kd=256,_h=256,Zd=512,ec=class{constructor(e){this._cubeMapGenerator=new To(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Qo(6/r),16),Kd),a=Math.min(2*o,_h),c=2/a,h=2/o,l=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Go(o,!1,!1),n.texture.minFilter=Qt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jd());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(p.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Pn||e.mapping===Xn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Qo(s),_h),Zd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Go(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jd(){return Yi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var fe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},Bn={basic:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ft([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ft([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ft([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new He(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ft([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ft([fe.points,fe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ft([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ft([fe.common,fe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ft([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ft([fe.sprite,fe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Ft([fe.common,fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Ft([fe.lights,fe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Bn.physical={uniforms:Ft([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Po={r:0,b:0,g:0},qd=new Ze,sl=new Pe;sl.set(-1,0,0,0,1,0,0,0,1);function $d(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,c,h,l=null,p=0,f=null,g=new WeakMap,m=null;function C(I){let B=I.isScene===!0?I.background:null;if(B&&B.isTexture){let u=B.mapping;(u===Pn||u===Xn||u===Rs||u===ys)&&I.backgroundBlurriness>0&&B.isPMREMTexture===!1?B=d(I):B=e.get(B)}return B}function d(I){let B=I.background,u=g.get(I);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},g.set(I,u));let x=I.backgroundBlurriness;if(u.texture!==B||u.version!==B.pmremVersion||u.blurriness!==x){let P=B.image;if(!(P&&(B.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new ec(i)),u.renderTarget=m.fromTexture(B,x,u.renderTarget),u.texture!==B&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),B.addEventListener("dispose",u.onTextureDispose),u.texture=B),u.version=B.pmremVersion,u.blurriness=x}return u.renderTarget.texture}function A(I){let B=!1,u=C(I);u===null?F(o,a):u&&u.isColor&&(F(u,1),B=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||B)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(I,B){let u=C(B);u&&u.isCubeTexture?(h===void 0&&(h=new at(new Nn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:fi(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=u,h.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qd.makeRotationFromEuler(B.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(sl),h.material.toneMapped=Ve.getTransfer(u.colorSpace)!==We,(l!==u||p!==u.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,l=u,p=u.version,f=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):u&&u.isTexture&&(c===void 0&&(c=new at(new oi(2,2),new mn({name:"BackgroundMaterial",uniforms:fi(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=u,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(u.colorSpace)!==We,u.matrixAutoUpdate===!0&&u.updateMatrix(),c.material.uniforms.uvTransform.value.copy(u.matrix),(l!==u||p!==u.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=u,p=u.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function F(I,B){I.getRGB(Po,Wa(i)),t.buffers.color.setClear(Po.r,Po.g,Po.b,B,r)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(I,B=1){o.set(I),a=B,F(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,F(o,a)},render:A,addToRenderList:M,dispose:R}}function eA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(T,_,b,O,k){let Z=!1,z=p(T,O,b,_);r!==z&&(r=z,h(r.object)),Z=g(T,O,b,k),Z&&m(T,O,b,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,R(T,_,b,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function h(T){return i.bindVertexArray(T)}function l(T){return i.deleteVertexArray(T)}function p(T,_,b,O){let k=O.wireframe===!0,Z=n[_.id];Z===void 0&&(Z={},n[_.id]=Z);let z=T.isInstancedMesh===!0?T.id:0,j=Z[z];j===void 0&&(j={},Z[z]=j);let Y=j[b.id];Y===void 0&&(Y={},j[b.id]=Y);let q=Y[k];return q===void 0&&(q=f(c()),Y[k]=q),q}function f(T){let _=[],b=[],O=[];for(let k=0;k<t;k++)_[k]=0,b[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:b,attributeDivisors:O,object:T,attributes:{},index:null}}function g(T,_,b,O){let k=r.attributes,Z=_.attributes,z=0,j=b.getAttributes();for(let Y in j)if(j[Y].location>=0){let pe=k[Y],me=Z[Y];if(me===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(me=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(me=T.instanceColor)),pe===void 0||pe.attribute!==me||me&&pe.data!==me.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function m(T,_,b,O){let k={},Z=_.attributes,z=0,j=b.getAttributes();for(let Y in j)if(j[Y].location>=0){let pe=Z[Y];pe===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(pe=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(pe=T.instanceColor));let me={};me.attribute=pe,pe&&pe.data&&(me.data=pe.data),k[Y]=me,z++}r.attributes=k,r.attributesNum=z,r.index=O}function C(){let T=r.newAttributes;for(let _=0,b=T.length;_<b;_++)T[_]=0}function d(T){A(T,0)}function A(T,_){let b=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;b[T]=1,O[T]===0&&(i.enableVertexAttribArray(T),O[T]=1),k[T]!==_&&(i.vertexAttribDivisor(T,_),k[T]=_)}function M(){let T=r.newAttributes,_=r.enabledAttributes;for(let b=0,O=_.length;b<O;b++)_[b]!==T[b]&&(i.disableVertexAttribArray(b),_[b]=0)}function F(T,_,b,O,k,Z,z){z===!0?i.vertexAttribIPointer(T,_,b,k,Z):i.vertexAttribPointer(T,_,b,O,k,Z)}function R(T,_,b,O){C();let k=O.attributes,Z=b.getAttributes(),z=_.defaultAttributeValues;for(let j in Z){let Y=Z[j];if(Y.location>=0){let q=k[j];if(q===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let pe=q.normalized,me=q.itemSize,Ne=e.get(q);if(Ne===void 0)continue;let W=Ne.buffer,de=Ne.type,we=Ne.bytesPerElement,Re=de===i.INT||de===i.UNSIGNED_INT||q.gpuType===Xr;if(q.isInterleavedBufferAttribute){let Ae=q.data,Te=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,lt=q.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let De=0;De<Y.locationSize;De++)A(Y.location+De,Ae.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let De=0;De<Y.locationSize;De++)d(Y.location+De);i.bindBuffer(i.ARRAY_BUFFER,W);for(let De=0;De<Y.locationSize;De++)F(Y.location+De,me/Y.locationSize,de,pe,Te*we,(lt+me/Y.locationSize*De)*we,Re)}else{if(q.isInstancedBufferAttribute){for(let Ae=0;Ae<Y.locationSize;Ae++)A(Y.location+Ae,q.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ae=0;Ae<Y.locationSize;Ae++)d(Y.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ae=0;Ae<Y.locationSize;Ae++)F(Y.location+Ae,me/Y.locationSize,de,pe,me*we,me/Y.locationSize*Ae*we,Re)}}else if(z!==void 0){let pe=z[j];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(Y.location,pe);break;case 3:i.vertexAttrib3fv(Y.location,pe);break;case 4:i.vertexAttrib4fv(Y.location,pe);break;default:i.vertexAttrib1fv(Y.location,pe)}}}}M()}function I(){P();for(let T in n){let _=n[T];for(let b in _){let O=_[b];for(let k in O){let Z=O[k];for(let z in Z)l(Z[z].object),delete Z[z];delete O[k]}}delete n[T]}}function B(T){if(n[T.id]===void 0)return;let _=n[T.id];for(let b in _){let O=_[b];for(let k in O){let Z=O[k];for(let z in Z)l(Z[z].object),delete Z[z];delete O[k]}}delete n[T.id]}function u(T){for(let _ in n){let b=n[_];for(let O in b){let k=b[O];if(k[T.id]===void 0)continue;let Z=k[T.id];for(let z in Z)l(Z[z].object),delete Z[z];delete k[T.id]}}}function x(T){for(let _ in n){let b=n[_],O=T.isInstancedMesh===!0?T.id:0,k=b[O];if(k!==void 0){for(let Z in k){let z=k[Z];for(let j in z)l(z[j].object),delete z[j];delete k[Z]}delete b[O],Object.keys(b).length===0&&delete n[_]}}}function P(){D(),o=!0,r!==s&&(r=s,h(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:B,releaseStatesOfObject:x,releaseStatesOfProgram:u,initAttributes:C,enableAttribute:d,disableUnusedAttributes:M}}function tA(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,l){l!==0&&(i.drawArraysInstanced(n,c,h,l),t.update(h,n,l))}function a(c,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,l);let f=0;for(let g=0;g<l;g++)f+=h[g];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nA(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(u){return!(u!==on&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(u){let x=u===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==bt&&u!==Lt&&!x&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",l=c(h);l!==h&&(Qe("WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:m,maxTextureSize:C,maxCubemapSize:d,maxAttributes:A,maxVertexUniforms:M,maxVaryings:F,maxFragmentUniforms:R,maxSamples:I,samples:B}}function iA(i){let e=this,t=null,n=0,s=!1,r=!1,o=new nn,a=new Pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||n!==0||s;return s=f,n=p.length,g},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=l(p,f,0)},this.setState=function(p,f,g){let m=p.clippingPlanes,C=p.clipIntersection,d=p.clipShadows,A=i.get(p);if(!s||m===null||m.length===0||r&&!d)r?l(null):h();else{let M=r?0:n,F=M*4,R=A.clippingState||null;c.value=R,R=l(m,f,F,g);for(let I=0;I!==F;++I)R[I]=t[I];A.clippingState=R,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(p,f,g,m){let C=p!==null?p.length:0,d=null;if(C!==0){if(d=c.value,m!==!0||d===null){let A=g+C*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<A)&&(d=new Float32Array(A));for(let F=0,R=g;F!==C;++F,R+=4)o.copy(p[F]).applyMatrix4(M,a),o.normal.toArray(d,R),d[R+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,d}}var Oh=256,sA=3,rA=20,rl=256,ol=16,oA=3,aA=new N,cA=new He,ki=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new To(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=aA}=r,c=this._renderer;this._setSize(o);let h=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,f=c.autoClearColor,g=c.autoClearDepth,m=c.autoClearStencil,C=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(e.background=c.getClearColor(cA));let d=new _i(n,s,l);return d.position.copy(a),d.update(c,e),c.autoClear=p,c.autoClearColor=f,c.autoClearDepth=g,c.autoClearStencil=m,e.background=C,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Oh,Qo(e))}_fromTexture(e,t){e.mapping===Pn||e.mapping===Xn?this._setSize(e.image.length===0?Oh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Go(e,!1,!1),n=Math.log2(e)-sA;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Go(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hA(),this._integrationMaterial=lA());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ol);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-oA)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(rl*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hA(){return Yi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lA(){return Yi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ol}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uA(){return Yi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fA(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?o(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Rs||g===ys)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let C=new Us(m.height);return C.fromEquirectangularTexture(i,f),e.set(f,C),f.addEventListener("dispose",h),a(C.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,m=g===Rs||g===ys,C=g===Pn||g===Xn;if(m||C){let d=t.get(f),A=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==A)return n===null&&(n=new ki(i)),d=m?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let M=f.image;return m&&M&&M.height>0||C&&M&&c(M)?(n===null&&(n=new ki(i)),d=m?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",l),d.texture):null}}}return f}function a(f,g){return g===Rs?f.mapping=Pn:g===ys&&(f.mapping=Xn),f}function c(f){let g=0,m=6;for(let C=0;C<m;C++)f[C]!==void 0&&g++;return g===m}function h(f){let g=f.target;g.removeEventListener("dispose",h);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function l(f){let g=f.target;g.removeEventListener("dispose",l);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function dA(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xt("WebGLRenderer: "+n+" extension not supported."),s}}}function AA(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let C=r.get(m);C&&(e.remove(C),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function h(m,C){return s[C.id]!==void 0||(C.addEventListener("dispose",a),s[C.id]=new WeakRef(C),o.register(C,C.id,C),t.memory.geometries++),C}function l(m){let C=m.attributes;for(let d in C)e.update(C[d],i.ARRAY_BUFFER)}function p(m){let C=m.index,d=m.attributes.position,A=0;if(d===void 0)return;let M=C!==null?C.count:d.count-1,F=d.count>=65535?as:os,R=new F(Math.ceil(M/3)*6,1),I=R.array;if(C!==null){let u=C.array;A=C.version;for(let x=0,P=0;x<M;x+=3){let D=u[x+0],T=u[x+1],_=u[x+2];I[P++]=D,I[P++]=T,I[P++]=T,I[P++]=_,I[P++]=_,I[P++]=D}}else{A=d.version;for(let u=0,x=0;u<M;u+=3){let P=u+0,D=u+1,T=u+2;I[x++]=P,I[x++]=D,I[x++]=D,I[x++]=T,I[x++]=T,I[x++]=P}}R.version=A;let B=r.get(m);B&&e.remove(B),r.set(m,R)}function f(m){let C=r.get(m);if(C){let d=m.index;d!==null&&C.version<d.version&&p(m)}else p(m);return r.get(m)}function g(){for(let m in s){let C=s[m].deref();C!==void 0&&c(C)}}return{get:h,update:l,getWireframeAttribute:f,dispose:g}}function gA(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function h(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),t.update(f,n,g))}function l(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let C=0;for(let d=0;d<g;d++)C+=f[d];t.update(C,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l}function pA(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mA(i,e,t){let n=new WeakMap,s=new $e;function r(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=l!==void 0?l.length:0,f=n.get(a);if(f===void 0||f.count!==p){let P=function(){u.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,C=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],F=0;g===!0&&(F=1),m===!0&&(F=2),C===!0&&(F=3);let R=a.attributes.position.count*F,I=1;R>e.maxTextureSize&&(I=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let B=new Float32Array(R*I*4*p),u=new ss(B,R,I,p);u.type=Lt,u.needsUpdate=!0;let x=F*4;for(let D=0;D<p;D++){let T=d[D],_=A[D],b=M[D],O=R*I*4*D;for(let k=0;k<T.count;k++){let Z=k*x;g===!0&&(s.fromBufferAttribute(T,k),B[O+Z+0]=s.x,B[O+Z+1]=s.y,B[O+Z+2]=s.z,B[O+Z+3]=0),m===!0&&(s.fromBufferAttribute(_,k),B[O+Z+4]=s.x,B[O+Z+5]=s.y,B[O+Z+6]=s.z,B[O+Z+7]=0),C===!0&&(s.fromBufferAttribute(b,k),B[O+Z+8]=s.x,B[O+Z+9]=s.y,B[O+Z+10]=s.z,B[O+Z+11]=b.itemSize===4?s.w:1)}}f={count:p,texture:u,size:new Ge(R,I)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let C=0;C<h.length;C++)g+=h[C];let m=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function EA(i,e,t,n,s){let r=new WeakMap;function o(h){let l=s.render.frame,p=h.geometry,f=e.get(h,p);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==l&&(g.update(),r.set(g,l))}return f}function a(){r=new WeakMap}function c(h){let l=h.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}var wA={[Ia]:"LINEAR_TONE_MAPPING",[Fa]:"REINHARD_TONE_MAPPING",[Sa]:"CINEON_TONE_MAPPING",[Qa]:"ACES_FILMIC_TONE_MAPPING",[ba]:"AGX_TONE_MAPPING",[Ms]:"NEUTRAL_TONE_MAPPING",[Pa]:"CUSTOM_TONE_MAPPING"};function xA(i,e,t,n,s,r){let o=new Ut(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,h=null,l=new pn;l.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let p=new Sr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new at(l,p),g=new Bs(-1,1,1,-1,0,1),m=null,C=null,d=!1,A,M=null,F=[],R=!1,I=performance.now();this.setSize=function(B,u){o.setSize(B,u),a!==null&&a.setSize(B,u),c!==null&&c.setSize(B,u);for(let x=0;x<F.length;x++){let P=F[x];P.setSize&&P.setSize(B,u)}},this.setEffects=function(B){F=B,R=F.length>0&&F[0].isRenderPass===!0;let u=o.width,x=o.height;F.length>0&&a===null&&(a=new Ut(u,x,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new Ut(u,x,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&F.some(D=>D.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&h===null&&(h=new Qn(u,x),r===!0&&(h.format=wn,h.type=ui)),o.dispose(),o.depthTexture=P?h:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let D=0;D<F.length;D++){let T=F[D];T.setSize&&T.setSize(u,x),P&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(h)}},this.begin=function(B,u){if(d||B.toneMapping===En&&F.length===0)return!1;if(M=u,u!==null){let x=u.width,P=u.height;(o.width!==x||o.height!==P)&&this.setSize(x,P)}return R===!1&&B.setRenderTarget(o),A=B.toneMapping,B.toneMapping=En,!0},this.hasRenderPass=function(){return R},this.end=function(B){B.toneMapping=A,d=!0;let u=performance.now(),x=(u-I)/1e3;I=u;let P=o,D=a;for(let T=0;T<F.length;T++){let _=F[T];_.enabled!==!1&&(_.render(B,D,P,x),_.needsSwap!==!1&&(P=D,D=D===a?c:a))}if(m!==B.outputColorSpace||C!==B.toneMapping){m=B.outputColorSpace,C=B.toneMapping,p.defines={},Ve.getTransfer(m)===We&&(p.defines.SRGB_TRANSFER="");let T=wA[C];T&&(p.defines[T]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,B.setRenderTarget(M),B.render(f,g),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),l.dispose(),p.dispose()}}var al=new Pt,cl=new Qn(1,1),hl=new ds(1),ll=new ss,ul=new Ir,fl=new fs,Lh=[],Nh=[],zh=new Float32Array(16),kh=new Float32Array(9),Yh=new Float32Array(4);function Vi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=Nh[e];t===void 0&&(t=new Int32Array(e),Nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function BA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2fv(this.addr,e),pt(t,e)}}function CA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;i.uniform3fv(this.addr,e),pt(t,e)}}function MA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4fv(this.addr,e),pt(t,e)}}function RA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(gt(t,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),pt(t,n)}}function yA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(gt(t,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),pt(t,n)}}function DA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(gt(t,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),pt(t,n)}}function IA(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function FA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2iv(this.addr,e),pt(t,e)}}function SA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3iv(this.addr,e),pt(t,e)}}function QA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4iv(this.addr,e),pt(t,e)}}function PA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2uiv(this.addr,e),pt(t,e)}}function TA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3uiv(this.addr,e),pt(t,e)}}function GA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4uiv(this.addr,e),pt(t,e)}}function _o(i){return i.version===0&&(i.compareFunction=Ya,i.needsUpdate=!0),i}function HA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_o(cl):r=al,t.setTexture2D(e||r,s)}function UA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ul,s)}function _A(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_o(hl):r=fl,t.setTextureCube(e||r,s)}function OA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ll,s)}function LA(i){switch(i){case 5126:return BA;case 35664:return vA;case 35665:return CA;case 35666:return MA;case 35674:return RA;case 35675:return yA;case 35676:return DA;case 5124:case 35670:return IA;case 35667:case 35671:return FA;case 35668:case 35672:return SA;case 35669:case 35673:return QA;case 5125:return PA;case 36294:return bA;case 36295:return TA;case 36296:return GA;case 35678:case 36198:case 36298:case 36306:case 35682:return HA;case 35679:case 36299:case 36307:return UA;case 35680:case 36300:case 36308:case 36293:return _A;case 36289:case 36303:case 36311:case 36292:return OA}}function NA(i,e){i.uniform1fv(this.addr,e)}function zA(i,e){let t=Vi(e,this.size,2);i.uniform2fv(this.addr,t)}function kA(i,e){let t=Vi(e,this.size,3);i.uniform3fv(this.addr,t)}function YA(i,e){let t=Vi(e,this.size,4);i.uniform4fv(this.addr,t)}function VA(i,e){let t=Vi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function JA(i,e){let t=Vi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function XA(i,e){let t=Vi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function WA(i,e){i.uniform1iv(this.addr,e)}function KA(i,e){i.uniform2iv(this.addr,e)}function ZA(i,e){i.uniform3iv(this.addr,e)}function jA(i,e){i.uniform4iv(this.addr,e)}function qA(i,e){i.uniform1uiv(this.addr,e)}function $A(i,e){i.uniform2uiv(this.addr,e)}function eg(i,e){i.uniform3uiv(this.addr,e)}function tg(i,e){i.uniform4uiv(this.addr,e)}function ng(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_o(cl):o=al;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ig(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ul,r[o])}function sg(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_o(hl):o=fl;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function rg(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ll,r[o])}function og(i){switch(i){case 5126:return NA;case 35664:return zA;case 35665:return kA;case 35666:return YA;case 35674:return VA;case 35675:return JA;case 35676:return XA;case 5124:case 35670:return WA;case 35667:case 35671:return KA;case 35668:case 35672:return ZA;case 35669:case 35673:return jA;case 5125:return qA;case 36294:return $A;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}var tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=LA(t.type)}},nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=og(t.type)}},ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function Vh(i,e){i.seq.push(e),i.map[e.id]=e}function ag(i,e,t){let n=i.name,s=n.length;for(qa.lastIndex=0;;){let r=qa.exec(n),o=qa.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Vh(t,h===void 0?new tc(a,i,e):new nc(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new ic(a),Vh(t,p)),t=p}}}var zi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);ag(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Jh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cg=37297,hg=0;function lg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xh=new Pe;function ug(i){Ve._getMatrix(Xh,Ve.workingColorSpace,i);let e=`mat3( ${Xh.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(i)){case ns:return[e,"LinearTransferOETF"];case We:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lg(i.getShaderSource(e),a)}else return r}function fg(i,e){let t=ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dg={[Ia]:"Linear",[Fa]:"Reinhard",[Sa]:"Cineon",[Qa]:"ACESFilmic",[ba]:"AgX",[Ms]:"Neutral",[Pa]:"Custom"};function Ag(i,e){let t=dg[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bo=new N;function gg(){Ve.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function mg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Eg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Hs(i){return i!==""}function Kh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(wg,xg)}function xg(i,e){let t=Oe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sc(t)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(Bg,vg)}function vg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Cg={[Cs]:"SHADOWMAP_TYPE_PCF",[Oi]:"SHADOWMAP_TYPE_VSM"};function Mg(i){return Cg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rg={[Xn]:"ENVMAP_MODE_REFRACTION"};function yg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dg={[Vr]:"ENVMAP_BLENDING_MULTIPLY",[ph]:"ENVMAP_BLENDING_MIX",[mh]:"ENVMAP_BLENDING_ADD"};function Ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dg[i.combine]||"ENVMAP_BLENDING_NONE"}function Fg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Mg(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=yg(t),p=Ig(t),f=pg(t),g=mg(r),m=s.createProgram(),C,d,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),C.length>0&&(C+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),d.length>0&&(d+=`
`)):(C=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),d=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?Oe.tonemapping_pars_fragment:"",t.toneMapping!==En?Ag("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,fg("linearToOutputTexel",t.outputColorSpace),gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),o=sc(o),o=Kh(o,t),o=Zh(o,t),a=sc(a),a=Kh(a,t),a=Zh(a,t),o=jh(o),a=jh(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,C=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,d=["#define varying in",t.glslVersion===Va?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=A+C+o,F=A+d+a,R=Jh(s,s.VERTEX_SHADER,M),I=Jh(s,s.FRAGMENT_SHADER,F);s.attachShader(m,R),s.attachShader(m,I),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function B(D){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",_=s.getShaderInfoLog(R)||"",b=s.getShaderInfoLog(I)||"",O=T.trim(),k=_.trim(),Z=b.trim(),z=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,I);else{let Y=Wh(s,R,"vertex"),q=Wh(s,I,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+Y+`
`+q)}else O!==""?Qe("WebGLProgram: Program Info Log:",O):(k===""||Z==="")&&(j=!1);j&&(D.diagnostics={runnable:z,programLog:O,vertexShader:{log:k,prefix:C},fragmentShader:{log:Z,prefix:d}})}s.deleteShader(R),s.deleteShader(I),u=new zi(s,m),x=Eg(s,m)}let u;this.getUniforms=function(){return u===void 0&&B(this),u};let x;this.getAttributes=function(){return x===void 0&&B(this),x};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,cg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=I,this}var Sg=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oc(e),t.set(e,n)),n}},oc=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function Qg(i){return i===Wn||i===Qs||i===Ps}function Pg(i,e,t,n,s,r){let o=new bi,a=new rc,c=new Set,h=[],l=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return c.add(u),u===0?"uv":`uv${u}`}function m(u,x,P,D,T,_){let b=D.fog,O=T.geometry,k=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?D.environment:null,Z=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,z=e.get(u.envMap||k,Z),j=f[u.type],Y=n.precision;u.precision!==null&&(Y=n.getMaxPrecision(u.precision),Y!==u.precision&&Qe("WebGLProgram.getParameters:",u.precision,"not supported, using",Y,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=q!==void 0?q.length:0,me=0;O.morphAttributes.position!==void 0&&(me=1),O.morphAttributes.normal!==void 0&&(me=2),O.morphAttributes.color!==void 0&&(me=3);let Ne,W,de,we;if(j){let ue=Bn[j];Ne=ue.vertexShader,W=ue.fragmentShader}else{Ne=u.vertexShader,W=u.fragmentShader;let ue=a.getVertexShaderStage(u),_e=a.getFragmentShaderStage(u);a.update(u,ue,_e),de=ue.id,we=_e.id}let Re=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Te=T.isInstancedMesh===!0,lt=T.isBatchedMesh===!0,De=!!u.map,Ke=!!u.matcap,nt=!!z,ke=nt&&z.isPMREMTexture===!0,Et=!!u.aoMap,ct=!!u.lightMap,Nt=!!u.bumpMap&&u.wireframe===!1,it=!!u.normalMap,Kt=!!u.displacementMap,wt=!!u.emissiveMap,Tt=!!u.metalnessMap,zt=!!u.roughnessMap,kt=u.anisotropy>0,Q=u.clearcoat>0,Yt=u.diffuseRoughness>0,st=u.dispersion>0,rt=u.retroreflectivity>0,re=u.iridescence>0,dt=u.sheen>0,Ie=u.transmission>0,be=kt&&!!u.anisotropyMap,v=Q&&!!u.clearcoatMap,E=Q&&!!u.clearcoatNormalMap,G=Q&&!!u.clearcoatRoughnessMap,$=Yt&&!!u.diffuseRoughnessMap,K=re&&!!u.iridescenceMap,ie=re&&!!u.iridescenceThicknessMap,oe=dt&&!!u.sheenColorMap,J=dt&&!!u.sheenRoughnessMap,X=!!u.specularMap,se=!!u.specularColorMap,Ee=!!u.specularIntensityMap,y=Ie&&!!u.transmissionMap,V=Ie&&!!u.thicknessMap,ee=!!u.gradientMap,ne=!!u.alphaMap,he=u.alphaTest>0,le=!!u.alphaHash,Fe=!!u.extensions,te=En;u.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ue=ke?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ce={shaderID:j,shaderType:u.type,shaderName:u.name,vertexShader:Ne,fragmentShader:W,defines:u.defines,customVertexShaderID:de,customFragmentShaderID:we,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:Y,batching:lt,batchingColor:lt&&T._colorsTexture!==null,instancing:Te,instancingColor:Te&&T.instanceColor!==null,instancingMorph:Te&&T.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:De,matcap:Ke,envMap:nt,envMapMode:nt&&z.mapping,envMapPMREM:ke,envMapMaxLod:ke?Ue.length-1:null,envMapSize:ke?Ue[0].width:null,aoMap:Et,lightMap:ct,bumpMap:Nt,normalMap:it,displacementMap:Kt,emissiveMap:wt,normalMapObjectSpace:it&&u.normalMapType===xh,normalMapTangentSpace:it&&u.normalMapType===bs,packedNormalMap:it&&u.normalMapType===bs&&Qg(u.normalMap.format),metalnessMap:Tt,roughnessMap:zt,anisotropy:kt,anisotropyMap:be,clearcoat:Q,clearcoatMap:v,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Yt,diffuseRoughnessMap:$,dispersion:st,retroreflection:rt,iridescence:re,iridescenceMap:K,iridescenceThicknessMap:ie,sheen:dt,sheenColorMap:oe,sheenRoughnessMap:J,specularMap:X,specularColorMap:se,specularIntensityMap:Ee,transmission:Ie,transmissionMap:y,thicknessMap:V,gradientMap:ee,opaque:u.transparent===!1&&u.blending===Li&&u.alphaToCoverage===!1,alphaMap:ne,alphaTest:he,alphaHash:le,combine:u.combine,mapUv:De&&g(u.map.channel),aoMapUv:Et&&g(u.aoMap.channel),lightMapUv:ct&&g(u.lightMap.channel),bumpMapUv:Nt&&g(u.bumpMap.channel),normalMapUv:it&&g(u.normalMap.channel),displacementMapUv:Kt&&g(u.displacementMap.channel),emissiveMapUv:wt&&g(u.emissiveMap.channel),metalnessMapUv:Tt&&g(u.metalnessMap.channel),roughnessMapUv:zt&&g(u.roughnessMap.channel),anisotropyMapUv:be&&g(u.anisotropyMap.channel),clearcoatMapUv:v&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&g(u.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(u.sheenRoughnessMap.channel),specularMapUv:X&&g(u.specularMap.channel),specularColorMapUv:se&&g(u.specularColorMap.channel),specularIntensityMapUv:Ee&&g(u.specularIntensityMap.channel),transmissionMapUv:y&&g(u.transmissionMap.channel),thicknessMapUv:V&&g(u.thicknessMap.channel),alphaMapUv:ne&&g(u.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(it||kt),vertexNormals:!!O.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!O.attributes.uv&&(De||ne),fog:!!b,useFog:u.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||O.attributes.normal===void 0&&it===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ae,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:me,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:_.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:De&&u.map.isVideoTexture===!0&&Ve.getTransfer(u.map.colorSpace)===We,decodeVideoTextureEmissive:wt&&u.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(u.emissiveMap.colorSpace)===We,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Ot,flipSided:u.side===Bt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Fe&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&u.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function C(u){let x=[];if(u.shaderID?x.push(u.shaderID):(x.push(u.customVertexShaderID),x.push(u.customFragmentShaderID)),u.defines!==void 0)for(let P in u.defines)x.push(P),x.push(u.defines[P]);return u.isRawShaderMaterial===!1&&(d(x,u),A(x,u)),x.push(u.customProgramCacheKey),x.join()}function d(u,x){u.push(x.precision),u.push(x.outputColorSpace),u.push(x.envMapMode),u.push(x.envMapPMREM),u.push(x.envMapMaxLod),u.push(x.envMapSize),u.push(x.mapUv),u.push(x.alphaMapUv),u.push(x.lightMapUv),u.push(x.aoMapUv),u.push(x.bumpMapUv),u.push(x.normalMapUv),u.push(x.displacementMapUv),u.push(x.emissiveMapUv),u.push(x.metalnessMapUv),u.push(x.roughnessMapUv),u.push(x.anisotropyMapUv),u.push(x.clearcoatMapUv),u.push(x.clearcoatNormalMapUv),u.push(x.clearcoatRoughnessMapUv),u.push(x.diffuseRoughnessMapUv),u.push(x.iridescenceMapUv),u.push(x.iridescenceThicknessMapUv),u.push(x.sheenColorMapUv),u.push(x.sheenRoughnessMapUv),u.push(x.specularMapUv),u.push(x.specularColorMapUv),u.push(x.specularIntensityMapUv),u.push(x.transmissionMapUv),u.push(x.thicknessMapUv),u.push(x.combine),u.push(x.fogExp2),u.push(x.sizeAttenuation),u.push(x.morphTargetsCount),u.push(x.numSunLights),u.push(x.numDirLights),u.push(x.numPointLights),u.push(x.numSpotLights),u.push(x.numSpotLightMaps),u.push(x.numHemiLights),u.push(x.numRectAreaLights),u.push(x.numSunLightShadows),u.push(x.numDirLightShadows),u.push(x.numPointLightShadows),u.push(x.numSpotLightShadows),u.push(x.numSpotLightShadowsWithMaps),u.push(x.numLightProbeGrids),u.push(x.shadowMapType),u.push(x.toneMapping),u.push(x.numClippingPlanes),u.push(x.numClipIntersection),u.push(x.depthPacking)}function A(u,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),u.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),u.push(o.mask)}function M(u){let x=f[u.type],P;if(x){let D=Bn[x];P=bh.clone(D.uniforms)}else P=u.uniforms;return P}function F(u,x){let P=l.get(x);return P!==void 0?++P.usedTimes:(P=new Fg(i,x,u,s),h.push(P),l.set(x,P)),P}function R(u){if(--u.usedTimes===0){let x=h.indexOf(u);h[x]=h[h.length-1],h.pop(),l.delete(u.cacheKey),u.destroy()}}function I(u){a.remove(u)}function B(){a.dispose()}return{getParameters:m,getProgramCacheKey:C,getUniforms:M,acquireProgram:F,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:B}}function bg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function el(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function a(f,g,m,C,d,A){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:g,material:m,materialVariant:o(f),groupOrder:C,renderOrder:f.renderOrder,z:d,group:A},i[e]=M):(M.id=f.id,M.object=f,M.geometry=g,M.material=m,M.materialVariant=o(f),M.groupOrder=C,M.renderOrder=f.renderOrder,M.z=d,M.group=A),e++,M}function c(f,g,m,C,d,A,M){M.reversedDepth===!0&&(d=-d);let F=a(f,g,m,C,d,A);m.transmission>0?n.push(F):m.transparent===!0?s.push(F):t.push(F)}function h(f,g,m,C,d,A){let M=a(f,g,m,C,d,A);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function l(f,g){t.length>1&&t.sort(f||Tg),n.length>1&&n.sort(g||$h),s.length>1&&s.sort(g||$h)}function p(){for(let f=e,g=i.length;f<g;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:p,sort:l}}function Gg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new el,i.set(n,[o])):s>=r.length?(o=new el,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new He};break;case"SpotLight":t={position:new N,direction:new N,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Ug(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _g=0;function Og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lg(i){let e=new Hg,t=Ug(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ze,o=new Ze;function a(h){let l=0,p=0,f=0,g=0,m=0,C=0,d=0,A=0,M=0,F=0,R=0,I=0,B=0,u=0,x=0,P=0;h.sort(Og);for(let T=0,_=h.length;T<_;T++){let b=h[T],O=b.color,k=b.intensity,Z=b.distance,z=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Wn?z=b.shadow.map.texture:z=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)l+=O.r*k,p+=O.g*k,f+=O.b*k;else if(b.isSunLight){let j=e.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Y=b.shadow,q=t.get(b);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=z;let pe=Y.getViewportCount();for(let me=0;me<pe;me++)n.sunShadowMatrix[C+me]=Y.getMatrix(me),n.sunShadowCascade[C+me]=Y._cascadeData[me];C+=pe,m++}n.sun[g]=j,g++}else if(b.isDirectionalLight){let j=e.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Y=b.shadow,q=t.get(b);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=b.shadow.matrix,I++}n.directional[d]=j,d++}else if(b.isSpotLight){let j=e.get(b);j.position.setFromMatrixPosition(b.matrixWorld),j.color.copy(O).multiplyScalar(k),j.distance=Z,j.coneCos=Math.cos(b.angle),j.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),j.decay=b.decay,n.spot[M]=j;let Y=b.shadow;if(b.map&&(n.spotLightMap[x]=b.map,x++,Y.updateMatrices(b),b.castShadow&&P++),n.spotLightMatrix[M]=Y.matrix,b.castShadow){let q=t.get(b);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=z,u++}M++}else if(b.isRectAreaLight){let j=e.get(b);j.color.copy(O).multiplyScalar(k),j.halfWidth.set(b.width*.5,0,0),j.halfHeight.set(0,b.height*.5,0),n.rectArea[F]=j,F++}else if(b.isPointLight){let j=e.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),j.distance=b.distance,j.decay=b.decay,b.castShadow){let Y=b.shadow,q=t.get(b);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,q.shadowCameraNear=Y.camera.near,q.shadowCameraFar=Y.camera.far,n.pointShadow[A]=q,n.pointShadowMap[A]=z,n.pointShadowMatrix[A]=b.shadow.matrix,B++}n.point[A]=j,A++}else if(b.isHemisphereLight){let j=e.get(b);j.skyColor.copy(b.color).multiplyScalar(k),j.groundColor.copy(b.groundColor).multiplyScalar(k),n.hemi[R]=j,R++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=p,n.ambient[2]=f;let D=n.hash;(D.sunLength!==g||D.directionalLength!==d||D.pointLength!==A||D.spotLength!==M||D.rectAreaLength!==F||D.hemiLength!==R||D.numSunShadows!==m||D.numDirectionalShadows!==I||D.numPointShadows!==B||D.numSpotShadows!==u||D.numSpotMaps!==x)&&(n.sun.length=g,n.directional.length=d,n.spot.length=M,n.rectArea.length=F,n.point.length=A,n.hemi.length=R,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+x-P,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=P,D.sunLength=g,D.directionalLength=d,D.pointLength=A,D.spotLength=M,D.rectAreaLength=F,D.hemiLength=R,D.numSunShadows=m,D.numDirectionalShadows=I,D.numPointShadows=B,D.numSpotShadows=u,D.numSpotMaps=x,n.version=_g++)}function c(h,l){let p=0,f=0,g=0,m=0,C=0,d=0,A=l.matrixWorldInverse;for(let M=0,F=h.length;M<F;M++){let R=h[M];if(R.isSunLight){let I=n.sun[p];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(A),p++}else if(R.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(A),f++}else if(R.isSpotLight){let I=n.spot[m];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(A),I.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(A),m++}else if(R.isRectAreaLight){let I=n.rectArea[C];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(A),o.identity(),r.copy(R.matrixWorld),r.premultiply(A),o.extractRotation(r),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),C++}else if(R.isPointLight){let I=n.point[g];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(A),g++}else if(R.isHemisphereLight){let I=n.hemi[d];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(A),d++}}}return{setup:a,setupView:c,state:n}}function tl(i){let e=new Lg(i),t=[],n=[],s=[];function r(p){l.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function c(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function h(p){e.setupView(t,p)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function Ng(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new tl(i),e.set(s,[a])):r>=o.length?(a=new tl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yg=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Vg=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],nl=new Ze,Gs=new N,$a=new N;function Jg(i,e,t){let n=new Ln,s=new Ge,r=new Ge,o=new $e,a=new Qr,c=new Pr,h={},l=t.maxTextureSize,p={[Jn]:Bt,[Bt]:Jn,[Ot]:Ot},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:zg,fragmentShader:kg}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let m=new pn;m.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new at(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let A=this.type;this.render=function(B,u,x){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||B.length===0)return;this.type===Yr&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let P=i.getRenderTarget(),D=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),_=i.state;_.setBlending(ci),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let b=A!==this.type;b&&u.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=B.length;O<k;O++){let Z=B[O],z=Z.shadow;if(z===void 0){Qe("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||b===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Oi){if(Z.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ut(s.x,s.y,{format:Wn,type:rn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new Qn(s.x,s.y,Lt),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=un,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ot,z.map.depthTexture.magFilter=ot}else Z.isPointLight?(z.map=new Us(s.x),z.map.depthTexture=new ds(s.x,sn)):(z.map=new Ut(s.x,s.y),z.map.depthTexture=new Qn(s.x,s.y,sn)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=un,this.type===Cs?(z.map.depthTexture.compareFunction=Y?ka:za,z.map.depthTexture.minFilter=Qt,z.map.depthTexture.magFilter=Qt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ot,z.map.depthTexture.magFilter=ot);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,x);let pe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:x.layers;for(let me=0;me<q;me++){let Ne=z.getCamera(me);if(Z.isPointLight){let W=z.camera,de=z.matrix,we=Z.distance||W.far;we!==W.far&&(W.far=we,W.updateProjectionMatrix()),Gs.setFromMatrixPosition(Z.matrixWorld),W.position.copy(Gs),$a.copy(W.position),$a.add(Yg[me]),W.up.copy(Vg[me]),W.lookAt($a),W.updateMatrixWorld(),de.makeTranslation(-Gs.x,-Gs.y,-Gs.z),nl.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nl,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,me),i.clear();else{me===0&&(i.setRenderTarget(z.map),i.clear());let W=z.getViewport(me);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),_.viewport(o)}n=z.getFrustum(me),R(u,x,Ne,Z,pe,this.type)}z.isPointLightShadow!==!0&&this.type===Oi&&M(z,x),z.needsUpdate=!1}A=this.type,d.needsUpdate=!1,i.setRenderTarget(P,D,T)};function M(B,u){let x=e.update(C);f.defines.VSM_SAMPLES!==B.blurSamples&&(f.defines.VSM_SAMPLES=B.blurSamples,g.defines.VSM_SAMPLES=B.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),B.mapPass===null?B.mapPass=new Ut(s.x,s.y,{format:Wn,type:rn}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),f.uniforms.shadow_pass.value=B.map.depthTexture,f.uniforms.resolution.value.set(B.map.width,B.map.height),f.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(u,null,x,f,C,null),g.uniforms.shadow_pass.value=B.mapPass.texture,g.uniforms.resolution.value.set(B.map.width,B.map.height),g.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(u,null,x,g,C,null)}function F(B,u,x,P){let D=null,T=x.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(T!==void 0)D=T;else if(D=x.isPointLight===!0?c:a,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let _=D.uuid,b=u.uuid,O=h[_];O===void 0&&(O={},h[_]=O);let k=O[b];k===void 0&&(k=D.clone(),O[b]=k,u.addEventListener("dispose",I)),D=k}if(D.visible=u.visible,D.wireframe=u.wireframe,P===Oi?D.side=u.shadowSide!==null?u.shadowSide:u.side:D.side=u.shadowSide!==null?u.shadowSide:p[u.side],D.alphaMap=u.alphaMap,D.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,D.map=u.map,D.clipShadows=u.clipShadows,D.clippingPlanes=u.clippingPlanes,D.clipIntersection=u.clipIntersection,D.displacementMap=u.displacementMap,D.displacementScale=u.displacementScale,D.displacementBias=u.displacementBias,D.wireframeLinewidth=u.wireframeLinewidth,D.linewidth=u.linewidth,x.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let _=i.properties.get(D);_.light=x}return D}function R(B,u,x,P,D,T){if(B.visible===!1)return;if(B.layers.test(D)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&T===Oi)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,B.matrixWorld);let O=e.update(B),k=B.material;if(Array.isArray(k)){let Z=O.groups;for(let z=0,j=Z.length;z<j;z++){let Y=Z[z],q=k[Y.materialIndex];if(q&&q.visible){let pe=F(B,q,P,T);B.onBeforeShadow(i,B,u,x,O,pe,Y),i.renderBufferDirect(x,null,O,pe,B,Y),B.onAfterShadow(i,B,u,x,O,pe,Y)}}}else if(k.visible){let Z=F(B,k,P,T);B.onBeforeShadow(i,B,u,x,O,Z,null),i.renderBufferDirect(x,null,O,Z,B,null),B.onAfterShadow(i,B,u,x,O,Z,null)}}let b=B.children;for(let O=0,k=b.length;O<k;O++)R(b[O],u,x,P,D,T)}function I(B){B.target.removeEventListener("dispose",I);for(let x in h){let P=h[x],D=B.target.uuid;D in P&&(P[D].dispose(),delete P[D])}}}function Xg(i,e){function t(){let y=!1,V=new $e,ee=null,ne=new $e(0,0,0,0);return{setMask:function(he){ee!==he&&!y&&(i.colorMask(he,he,he,he),ee=he)},setLocked:function(he){y=he},setClear:function(he,le,Fe,te,Ue){Ue===!0&&(he*=te,le*=te,Fe*=te),V.set(he,le,Fe,te),ne.equals(V)===!1&&(i.clearColor(he,le,Fe,te),ne.copy(V))},reset:function(){y=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let y=!1,V=!1,ee=null,ne=null,he=null;return{setReversed:function(le){if(V!==le){let Fe=e.get("EXT_clip_control");le?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),V=le;let te=he;he=null,this.setClear(te)}},getReversed:function(){return V},setTest:function(le){le?Ae(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(le){ee!==le&&!y&&(i.depthMask(le),ee=le)},setFunc:function(le){if(V&&(le=Qh[le]),ne!==le){switch(le){case pr:i.depthFunc(i.NEVER);break;case mr:i.depthFunc(i.ALWAYS);break;case Er:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case wr:i.depthFunc(i.EQUAL);break;case xr:i.depthFunc(i.GEQUAL);break;case Br:i.depthFunc(i.GREATER);break;case vr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=le}},setLocked:function(le){y=le},setClear:function(le){he!==le&&(he=le,V&&(le=1-le),i.clearDepth(le))},reset:function(){y=!1,ee=null,ne=null,he=null,V=!1}}}function s(){let y=!1,V=null,ee=null,ne=null,he=null,le=null,Fe=null,te=null,Ue=null;return{setTest:function(Ce){y||(Ce?Ae(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Ce){V!==Ce&&!y&&(i.stencilMask(Ce),V=Ce)},setFunc:function(Ce,ue,_e){(ee!==Ce||ne!==ue||he!==_e)&&(i.stencilFunc(Ce,ue,_e),ee=Ce,ne=ue,he=_e)},setOp:function(Ce,ue,_e){(le!==Ce||Fe!==ue||te!==_e)&&(i.stencilOp(Ce,ue,_e),le=Ce,Fe=ue,te=_e)},setLocked:function(Ce){y=Ce},setClear:function(Ce){Ue!==Ce&&(i.clearStencil(Ce),Ue=Ce)},reset:function(){y=!1,V=null,ee=null,ne=null,he=null,le=null,Fe=null,te=null,Ue=null}}}let r=new t,o=new n,a=new s,c={},h=new WeakMap,l={},p={},f={},g=new WeakMap,m=[],C=null,d=!1,A=null,M=null,F=null,R=null,I=null,B=null,u=null,x=new He(0,0,0),P=0,D=!1,T=null,_=null,b=null,O=null,k=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=j>=2);let q=null,pe={},me=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),W=new $e().fromArray(me),de=new $e().fromArray(Ne);function we(y,V,ee,ne){let he=new Uint8Array(4),le=i.createTexture();i.bindTexture(y,le),i.texParameteri(y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ee;Fe++)y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY?i.texImage3D(V,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(V+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return le}let Re={};Re[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(i.DEPTH_TEST),o.setFunc(Ii),it(!1),Kt(va),Ae(i.CULL_FACE),ct(ci);function Ae(y){l[y]!==!0&&(i.enable(y),l[y]=!0)}function Te(y){l[y]!==!1&&(i.disable(y),l[y]=!1)}function lt(y,V){return y===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===V&&f[i.READ_FRAMEBUFFER]===V?!1:(i.bindFramebuffer(i.FRAMEBUFFER,V),f[i.DRAW_FRAMEBUFFER]=V,f[i.READ_FRAMEBUFFER]=V,!0):f[y]===V?!1:(i.bindFramebuffer(y,V),f[y]=V,!0)}function De(y){return y===i.FRAMEBUFFER&&(y=i.DRAW_FRAMEBUFFER),f[y]||null}function Ke(y,V){let ee=m,ne=!1;if(y){ee=g.get(V),ee===void 0&&(ee=[],g.set(V,ee));let he=y.textures;if(ee.length!==he.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Fe=he.length;le<Fe;le++)ee[le]=i.COLOR_ATTACHMENT0+le;ee.length=he.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function nt(y){return C!==y?(i.useProgram(y),C=y,!0):!1}let ke={[hi]:i.FUNC_ADD,[$c]:i.FUNC_SUBTRACT,[eh]:i.FUNC_REVERSE_SUBTRACT};ke[th]=i.MIN,ke[nh]=i.MAX;let Et={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[ah]:i.DST_ALPHA,[oh]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[lh]:i.ONE_MINUS_DST_COLOR,[ch]:i.ONE_MINUS_DST_ALPHA,[fh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[Ah]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(y,V,ee,ne,he,le,Fe,te,Ue,Ce){if(y===ci){d===!0&&(Te(i.BLEND),d=!1);return}if(d===!1&&(Ae(i.BLEND),d=!0),y!==qc){if(y!==A||Ce!==D){if((M!==hi||I!==hi)&&(i.blendEquation(i.FUNC_ADD),M=hi,I=hi),Ce)switch(y){case Li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.ONE,i.ONE);break;case Ma:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ra:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",y);break}else switch(y){case Li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ma:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ra:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",y);break}F=null,R=null,B=null,u=null,x.set(0,0,0),P=0,A=y,D=Ce}return}he=he||V,le=le||ee,Fe=Fe||ne,(V!==M||he!==I)&&(i.blendEquationSeparate(ke[V],ke[he]),M=V,I=he),(ee!==F||ne!==R||le!==B||Fe!==u)&&(i.blendFuncSeparate(Et[ee],Et[ne],Et[le],Et[Fe]),F=ee,R=ne,B=le,u=Fe),(te.equals(x)===!1||Ue!==P)&&(i.blendColor(te.r,te.g,te.b,Ue),x.copy(te),P=Ue),A=y,D=!1}function Nt(y,V){y.side===Ot?Te(i.CULL_FACE):Ae(i.CULL_FACE);let ee=y.side===Bt;V&&(ee=!ee),it(ee),y.blending===Li&&y.transparent===!1?ct(ci):ct(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),o.setFunc(y.depthFunc),o.setTest(y.depthTest),o.setMask(y.depthWrite),r.setMask(y.colorWrite);let ne=y.stencilWrite;a.setTest(ne),ne&&(a.setMask(y.stencilWriteMask),a.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),a.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),Tt(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(y){T!==y&&(y?i.frontFace(i.CW):i.frontFace(i.CCW),T=y)}function Kt(y){y!==Zc?(Ae(i.CULL_FACE),y!==_&&(y===va?i.cullFace(i.BACK):y===jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),_=y}function wt(y){y!==b&&(z&&i.lineWidth(y),b=y)}function Tt(y,V,ee){y?(Ae(i.POLYGON_OFFSET_FILL),(O!==V||k!==ee)&&(O=V,k=ee,o.getReversed()&&(V=-V,ee=-ee),i.polygonOffset(V,ee))):Te(i.POLYGON_OFFSET_FILL)}function zt(y){y?Ae(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function kt(y){y===void 0&&(y=i.TEXTURE0+Z-1),q!==y&&(i.activeTexture(y),q=y)}function Q(y,V,ee){ee===void 0&&(q===null?ee=i.TEXTURE0+Z-1:ee=q);let ne=pe[ee];ne===void 0&&(ne={type:void 0,texture:void 0},pe[ee]=ne),(ne.type!==y||ne.texture!==V)&&(q!==ee&&(i.activeTexture(ee),q=ee),i.bindTexture(y,V||Re[y]),ne.type=y,ne.texture=V)}function Yt(){let y=pe[q];y!==void 0&&y.type!==void 0&&(i.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(y){ye("WebGLState:",y)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(y){ye("WebGLState:",y)}}function re(){try{i.texSubImage2D(...arguments)}catch(y){ye("WebGLState:",y)}}function dt(){try{i.texSubImage3D(...arguments)}catch(y){ye("WebGLState:",y)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(y){ye("WebGLState:",y)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(y){ye("WebGLState:",y)}}function v(){try{i.texStorage2D(...arguments)}catch(y){ye("WebGLState:",y)}}function E(){try{i.texStorage3D(...arguments)}catch(y){ye("WebGLState:",y)}}function G(){try{i.texImage2D(...arguments)}catch(y){ye("WebGLState:",y)}}function $(){try{i.texImage3D(...arguments)}catch(y){ye("WebGLState:",y)}}function K(y){return p[y]!==void 0?p[y]:i.getParameter(y)}function ie(y,V){p[y]!==V&&(i.pixelStorei(y,V),p[y]=V)}function oe(y){W.equals(y)===!1&&(i.scissor(y.x,y.y,y.z,y.w),W.copy(y))}function J(y){de.equals(y)===!1&&(i.viewport(y.x,y.y,y.z,y.w),de.copy(y))}function X(y,V){let ee=h.get(V);ee===void 0&&(ee=new WeakMap,h.set(V,ee));let ne=ee.get(y);ne===void 0&&(ne=i.getUniformBlockIndex(V,y.name),i.uniformBlockBinding(V,ne,ne),ee.set(y,ne))}function se(y,V,ee){let he=h.get(V).get(y);c[he]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,ee),c[he]=ee)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},p={},q=null,pe={},f={},c={},g=new WeakMap,m=[],C=null,d=!1,A=null,M=null,F=null,R=null,I=null,B=null,u=null,x=new He(0,0,0),P=0,D=!1,T=null,_=null,b=null,O=null,k=null,W.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ae,disable:Te,bindFramebuffer:lt,getBoundFramebuffer:De,drawBuffers:Ke,useProgram:nt,setBlending:ct,setMaterial:Nt,setFlipSided:it,setCullFace:Kt,setLineWidth:wt,setPolygonOffset:Tt,setScissorTest:zt,activeTexture:kt,bindTexture:Q,unbindTexture:Yt,compressedTexImage2D:st,compressedTexImage3D:rt,texImage2D:G,texImage3D:$,pixelStorei:ie,getParameter:K,updateUBOMapping:X,uniformBlockBinding:se,texStorage2D:v,texStorage3D:E,texSubImage2D:re,texSubImage3D:dt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:be,scissor:oe,viewport:J,reset:Ee}}function Wg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,l=new WeakMap,p=new Set,f,g=new WeakMap,m=new Set,C=new FinalizationRegistry(v=>m.delete(v)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(v,E){return d?new OffscreenCanvas(v,E):is("canvas")}function M(v,E,G){let $=1,K=be(v);if((K.width>G||K.height>G)&&($=G/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let ie=Math.floor($*K.width),oe=Math.floor($*K.height);f===void 0&&(f=A(ie,oe));let J=E?A(ie,oe):f;return J.width=ie,J.height=oe,J.getContext("2d").drawImage(v,0,0,ie,oe),Qe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ie+"x"+oe+")."),J}else return"data"in v&&Qe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),v;return v}function F(v){return v.type===Lt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function R(v){i.generateMipmap(v)}function I(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(v,E,G,$,K,ie=!1){if(v!==null){if(i[v]!==void 0)return i[v];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let oe;$&&(oe=e.get("EXT_texture_norm16"),oe||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&oe&&(J=oe.R16_EXT),G===i.SHORT&&oe&&(J=oe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),E===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&oe&&(J=oe.RG16_EXT),G===i.SHORT&&oe&&(J=oe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&oe&&(J=oe.RGB16_EXT),G===i.SHORT&&oe&&(J=oe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),E===i.RGBA){let X=ie?ns:Ve.getTransfer(K);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=X===We?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&oe&&(J=oe.RGBA16_EXT),G===i.SHORT&&oe&&(J=oe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function u(v,E){let G;return v?E===null||E===sn||E===ui?G=i.DEPTH24_STENCIL8:E===Lt?G=i.DEPTH32F_STENCIL8:E===Ni&&(G=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===sn||E===ui?G=i.DEPTH_COMPONENT24:E===Lt?G=i.DEPTH_COMPONENT32F:E===Ni&&(G=i.DEPTH_COMPONENT16),G}function x(v,E){return F(v)===!0||v.isFramebufferTexture&&v.minFilter!==ot&&v.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?E.mipmaps.length:1}function P(v){let E=new WeakRef(v);n.get(v).__ref=E,m.add(E),C.register(v,E,E)}function D(v){let E=n.get(v).__ref;E!==void 0&&(m.delete(E),C.unregister(E))}function T(v){b(v.target)}function _(v){O(v.target)}function b(v){v.removeEventListener("dispose",T),D(v),Z(v),v.isVideoTexture&&l.delete(v),v.isHTMLTexture&&p.delete(v)}function O(v){v.removeEventListener("dispose",_),D(v),j(v)}function k(){for(let v of m){let E=v.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):b(E))}m.clear(),p.clear()}function Z(v){let E=n.get(v);if(E.__webglInit===void 0)return;let G=v.source,$=g.get(G);if($){let K=$[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(v),Object.keys($).length===0&&g.delete(G)}n.remove(v)}function z(v){let E=n.get(v);i.deleteTexture(E.__webglTexture);let G=v.source,$=g.get(G);delete $[E.__cacheKey],o.memory.textures--}function j(v){let E=n.get(v);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=v.depthTexture;if(G&&G.renderTarget===v&&b(G),v.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let ie=0;ie<E.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=v.textures;for(let K=0,ie=$.length;K<ie;K++){let oe=n.get($[K]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove($[K])}n.remove(v)}let Y=0;function q(){Y=0}function pe(){return Y}function me(v){Y=v}function Ne(){let v=Y;return v>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,v}function W(v){let E=[];return E.push(v.wrapS),E.push(v.wrapT),E.push(v.wrapR||0),E.push(v.magFilter),E.push(v.minFilter),E.push(v.anisotropy),E.push(v.internalFormat),E.push(v.format),E.push(v.type),E.push(v.generateMipmaps),E.push(v.mipmapsAutoUpdate),E.push(v.premultiplyAlpha),E.push(v.flipY),E.push(v.unpackAlignment),E.push(v.colorSpace),E.join()}function de(v,E){let G=n.get(v);if(v.isVideoTexture&&dt(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&G.__version!==v.version){let $=v.image;if($===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(G,v,E);return}}else v.isExternalTexture&&(G.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function we(v,E){let G=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&G.__version!==v.version){ct(G,v,E);return}else v.isExternalTexture&&(G.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Re(v,E){let G=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&G.__version!==v.version){ct(G,v,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function Ae(v,E){let G=n.get(v);if(v.version>0&&G.__version!==v.version){Nt(G,v,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Te={[Fi]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},lt={[ot]:i.NEAREST,[Jr]:i.NEAREST_MIPMAP_NEAREST,[Ga]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Eh]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},De={[vh]:i.NEVER,[Ya]:i.ALWAYS,[Ch]:i.LESS,[za]:i.LEQUAL,[Mh]:i.EQUAL,[ka]:i.GEQUAL,[Rh]:i.GREATER,[yh]:i.NOTEQUAL};function Ke(v,E){let G=E.magFilter,$=E.minFilter;if(E.type===Lt&&E.format!==un&&E.format!==wn&&e.has("OES_texture_float_linear")===!1&&((G!==ot||$!==ot&&$!==Jr)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ot,$=$!==ot&&$!==Qt&&E.mipmaps.length>0?Jr:ot),i.texParameteri(v,i.TEXTURE_WRAP_S,Te[E.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,Te[E.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,Te[E.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,lt[G]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,lt[$]),E.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ot||E.minFilter!==Ga&&E.minFilter!==li||E.type===Lt&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(v,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function nt(v,E){let G=!1;v.__webglInit===void 0&&(v.__webglInit=!0,E.addEventListener("dispose",T),P(E));let $=E.source,K=g.get($);K===void 0&&(K={},g.set($,K));let ie=W(E);if(ie!==v.__cacheKey){K[ie]===void 0&&(K[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),K[ie].usedTimes++;let oe=K[v.__cacheKey];oe!==void 0&&(K[v.__cacheKey].usedTimes--,oe.usedTimes===0&&z(E)),v.__cacheKey=ie,v.__webglTexture=K[ie].texture}return G}function ke(v,E,G){return Math.floor(Math.floor(v/G)/E)}function Et(v,E,G,$){let ie=v.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,$,E.data);else{ie.sort((Ee,y)=>Ee.start-y.start);let oe=0;for(let Ee=1;Ee<ie.length;Ee++){let y=ie[oe],V=ie[Ee],ee=y.start+y.count,ne=ke(V.start,E.width,4),he=ke(y.start,E.width,4);V.start<=ee+1&&ne===he&&ke(V.start+V.count-1,E.width,4)===ne?y.count=Math.max(y.count,V.start+V.count-y.start):(++oe,ie[oe]=V)}ie.length=oe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ee=0,y=ie.length;Ee<y;Ee++){let V=ie[Ee],ee=Math.floor(V.start/4),ne=Math.ceil(V.count/4),he=ee%E.width,le=Math.floor(ee/E.width),Fe=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,le),t.texSubImage2D(i.TEXTURE_2D,0,he,le,Fe,te,G,$,E.data)}v.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function ct(v,E,G){let $=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=i.TEXTURE_3D);let K=nt(v,E),ie=E.source;t.bindTexture($,v.__webglTexture,i.TEXTURE0+G);let oe=n.get(ie);if(ie.version!==oe.__version||K===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let te=Ve.getPrimaries(Ve.workingColorSpace),Ue=E.colorSpace===bn?null:Ve.getPrimaries(E.colorSpace),Ce=E.colorSpace===bn||te===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let X=M(E.image,!1,s.maxTextureSize);X=Ie(E,X);let se=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),y=B(E.internalFormat,se,Ee,E.normalized,E.colorSpace,E.isVideoTexture);Ke($,E);let V,ee=E.mipmaps,ne=E.isVideoTexture!==!0,he=oe.__version===void 0||K===!0,le=ie.dataReady,Fe=x(E,X);if(E.isDepthTexture)y=u(E.format===wn,E.type),he&&(ne?t.texStorage2D(i.TEXTURE_2D,1,y,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,y,X.width,X.height,0,se,Ee,null));else if(E.isDataTexture)if(ee.length>0){ne&&he&&t.texStorage2D(i.TEXTURE_2D,Fe,y,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)V=ee[te],ne?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,V.width,V.height,se,Ee,V.data):t.texImage2D(i.TEXTURE_2D,te,y,V.width,V.height,0,se,Ee,V.data);E.generateMipmaps=!1}else ne?(he&&t.texStorage2D(i.TEXTURE_2D,Fe,y,X.width,X.height),le&&Et(E,X,se,Ee)):t.texImage2D(i.TEXTURE_2D,0,y,X.width,X.height,0,se,Ee,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ne&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,y,ee[0].width,ee[0].height,X.depth);for(let te=0,Ue=ee.length;te<Ue;te++)if(V=ee[te],E.format!==on)if(se!==null)if(ne){if(le)if(E.layerUpdates.size>0){let Ce=ja(V.width,V.height,E.format,E.type);for(let ue of E.layerUpdates){let _e=V.data.subarray(ue*Ce/V.data.BYTES_PER_ELEMENT,(ue+1)*Ce/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ue,V.width,V.height,1,se,_e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,V.width,V.height,X.depth,se,V.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,y,V.width,V.height,X.depth,0,V.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,V.width,V.height,X.depth,se,Ee,V.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,y,V.width,V.height,X.depth,0,se,Ee,V.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ne&&he&&t.texStorage2D(i.TEXTURE_2D,Fe,y,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)V=ee[te],E.format!==on?se!==null?ne?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,V.width,V.height,se,V.data):t.compressedTexImage2D(i.TEXTURE_2D,te,y,V.width,V.height,0,V.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,V.width,V.height,se,Ee,V.data):t.texImage2D(i.TEXTURE_2D,te,y,V.width,V.height,0,se,Ee,V.data)}else if(E.isDataArrayTexture)if(ne){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,y,X.width,X.height,X.depth),le)if(E.layerUpdates.size>0){let te=ja(X.width,X.height,E.format,E.type);for(let Ue of E.layerUpdates){let Ce=X.data.subarray(Ue*te/X.data.BYTES_PER_ELEMENT,(Ue+1)*te/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,X.width,X.height,1,se,Ee,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,se,Ee,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,y,X.width,X.height,X.depth,0,se,Ee,X.data);else if(E.isData3DTexture)ne?(he&&t.texStorage3D(i.TEXTURE_3D,Fe,y,X.width,X.height,X.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,se,Ee,X.data)):t.texImage3D(i.TEXTURE_3D,0,y,X.width,X.height,X.depth,0,se,Ee,X.data);else if(E.isFramebufferTexture){if(he)if(ne)t.texStorage2D(i.TEXTURE_2D,Fe,y,X.width,X.height);else{let te=X.width,Ue=X.height;for(let Ce=0;Ce<Fe;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,y,te,Ue,0,se,Ee,null),te>>=1,Ue>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==te){te.appendChild(X),p.add(E),te.onpaint=_e=>{let ut=_e.changedElements;for(let Zt of p)ut.includes(Zt.image)&&(Zt.needsUpdate=!0)},te.requestPaint();return}let Ue;try{Ue=te.getElementImageDefaultSize(X)}catch(_e){if(_e.name!=="InvalidStateError")throw _e;te.requestPaint();return}let Ce=Math.ceil(Ue.width),ue=Math.ceil(Ue.height);if(Ce===0||ue===0)return;(he||v.__width!==Ce||v.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),v.__width=Ce,v.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:Ce,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&he){let te=be(ee[0]);t.texStorage2D(i.TEXTURE_2D,Fe,y,te.width,te.height)}for(let te=0,Ue=ee.length;te<Ue;te++)V=ee[te],ne?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se,Ee,V):t.texImage2D(i.TEXTURE_2D,te,y,se,Ee,V);E.generateMipmaps=!1}else if(ne){if(he){let te=be(X);t.texStorage2D(i.TEXTURE_2D,Fe,y,te.width,te.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,Ee,X)}else t.texImage2D(i.TEXTURE_2D,0,y,se,Ee,X);F(E)&&E.mipmapsAutoUpdate===!0&&R($),oe.__version=ie.version,E.onUpdate&&E.onUpdate(E)}v.__version=E.version}function Nt(v,E,G){if(E.image.length!==6)return;let $=nt(v,E),K=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+G);let ie=n.get(K);if(K.version!==ie.__version||$===!0){t.activeTexture(i.TEXTURE0+G);let oe=Ve.getPrimaries(Ve.workingColorSpace),J=E.colorSpace===bn?null:Ve.getPrimaries(E.colorSpace),X=E.colorSpace===bn||oe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let se=E.isCompressedTexture||E.image[0].isCompressedTexture,Ee=E.image[0]&&E.image[0].isDataTexture,y=[];for(let ue=0;ue<6;ue++)!se&&!Ee?y[ue]=M(E.image[ue],!0,s.maxCubemapSize):y[ue]=Ee?E.image[ue].image:E.image[ue],y[ue]=Ie(E,y[ue]);let V=y[0],ee=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),he=B(E.internalFormat,ee,ne,E.normalized,E.colorSpace),le=E.isVideoTexture!==!0,Fe=ie.__version===void 0||$===!0,te=K.dataReady,Ue=x(E,V);Ke(i.TEXTURE_CUBE_MAP,E);let Ce;if(E.isDepthTexture){if(he=u(E.format===wn,E.type),Fe)if(le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,V.width,V.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,he,V.width,V.height,0,ee,ne,null)}else if(se){le&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,he,V.width,V.height);for(let ue=0;ue<6;ue++){Ce=y[ue].mipmaps;for(let _e=0;_e<Ce.length;_e++){let ut=Ce[_e];E.format!==on?ee!==null?le?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e,0,0,ut.width,ut.height,ee,ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e,he,ut.width,ut.height,0,ut.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e,0,0,ut.width,ut.height,ee,ne,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e,he,ut.width,ut.height,0,ee,ne,ut.data)}}}else{if(Ce=E.mipmaps,le&&Fe){Ce.length>0&&Ue++;let ue=be(y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,he,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Ee){le?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,y[ue].width,y[ue].height,ee,ne,y[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,he,y[ue].width,y[ue].height,0,ee,ne,y[ue].data);for(let _e=0;_e<Ce.length;_e++){let Zt=Ce[_e].image[ue].image;le?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e+1,0,0,Zt.width,Zt.height,ee,ne,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e+1,he,Zt.width,Zt.height,0,ee,ne,Zt.data)}}else{le?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,ne,y[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,he,ee,ne,y[ue]);for(let _e=0;_e<Ce.length;_e++){let ut=Ce[_e];le?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e+1,0,0,ee,ne,ut.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e+1,he,ee,ne,ut.image[ue])}}}F(E)&&E.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),ie.__version=K.version,E.onUpdate&&E.onUpdate(E)}v.__version=E.version}function it(v,E,G,$,K,ie){let oe=r.convert(G.format,G.colorSpace),J=r.convert(G.type),X=B(G.internalFormat,oe,J,G.normalized,G.colorSpace),se=n.get(E),Ee=n.get(G);if(Ee.__renderTarget=E,!se.__hasExternalTextures){let y=Math.max(1,E.width>>ie),V=Math.max(1,E.height>>ie);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ie,X,y,V,E.depth,0,oe,J,null):t.texImage2D(K,ie,X,y,V,0,oe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,Ee.__webglTexture,0,rt(E)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,Ee.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(v,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,v),E.depthBuffer){let $=E.depthTexture,K=$&&$.isDepthTexture?$.type:null,ie=u(E.stencilBuffer,K),oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(E),ie,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(E),ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,v)}else{let $=E.textures;for(let K=0;K<$.length;K++){let ie=$[K],oe=r.convert(ie.format,ie.colorSpace),J=r.convert(ie.type),X=B(ie.internalFormat,oe,J,ie.normalized,ie.colorSpace);re(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(E),X,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(E),X,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,X,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(v,E,G){let $=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(E.depthTexture);K.__renderTarget=E;let ie=$?E.depthTexture.image[0]:E.depthTexture.image;(!K.__webglTexture||ie.width!==E.width||ie.height!==E.height)&&(ie.width=E.width,ie.height=E.height,E.depthTexture.needsUpdate=!0),$?Ae(E.depthTexture,0):de(E.depthTexture,0);let oe=K.__webglTexture,J=rt(E),X=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,se=E.depthTexture.format===wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===un)re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,X,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,se,X,oe,0);else if(E.depthTexture.format===wn)re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,X,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,se,X,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(v){let E=n.get(v),G=v.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==v.depthTexture){let $=v.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=$}if(v.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let $=0;$<6;$++)wt(E.__webglFramebuffer[$],v,$);else v.texture.mipmaps.length>0?wt(E.__webglFramebuffer[0],v,0):wt(E.__webglFramebuffer,v,0);else if(G){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=i.createRenderbuffer(),Kt(E.__webglDepthbuffer[$],v,!1);else{let K=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}}else if(v.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Kt(E.__webglDepthbuffer,v,!1);else{let K=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(v,E,G){let $=n.get(v);E!==void 0&&it($.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Tt(v)}function kt(v){let E=v.texture,G=n.get(v),$=n.get(E);v.addEventListener("dispose",_),P(v);let K=v.textures,ie=v.isWebGLCubeRenderTarget===!0,oe=K.length>1;if(oe||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=E.version,o.memory.textures++),ie){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let X=0;X<E.mipmaps.length;X++)G.__webglFramebuffer[J][X]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(oe)for(let J=0,X=K.length;J<X;J++){let se=n.get(K[J]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(v.samples>0&&re(v)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let X=K[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let se=r.convert(X.format,X.colorSpace),Ee=r.convert(X.type),y=B(X.internalFormat,se,Ee,X.normalized,X.colorSpace,v.isXRRenderTarget===!0),V=rt(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(G.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let X=0;X<E.mipmaps.length;X++)it(G.__webglFramebuffer[J][X],v,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,X);else it(G.__webglFramebuffer[J],v,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);F(E)?R(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let J=0,X=K.length;J<X;J++){let se=K[J],Ee=n.get(se),y=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(y=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(y,Ee.__webglTexture),Ke(y,se),it(G.__webglFramebuffer,v,se,i.COLOR_ATTACHMENT0+J,y,0),F(se)&&R(y)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(J=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,$.__webglTexture),Ke(J,E),E.mipmaps.length>0)for(let X=0;X<E.mipmaps.length;X++)it(G.__webglFramebuffer[X],v,E,i.COLOR_ATTACHMENT0,J,X);else it(G.__webglFramebuffer,v,E,i.COLOR_ATTACHMENT0,J,0);F(E)?R(J):E.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}v.depthBuffer&&Tt(v)}function Q(v){let E=v.textures;for(let G=0,$=E.length;G<$;G++){let K=E[G];if(F(K)&&K.mipmapsAutoUpdate===!0){let ie=I(v),oe=n.get(K).__webglTexture;t.bindTexture(ie,oe),R(ie),t.unbindTexture()}}}let Yt=[];function st(v){if(v.samples>0){if(re(v)===!1){let E=v.textures,G=v.width,$=v.height,K=i.COLOR_BUFFER_BIT,ie=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(v),J=E.length>1;if(J)for(let se=0;se<E.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let se=0;se<E.length;se++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[se]);let Ee=n.get(E[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,K,i.NEAREST),c===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+se),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&Yt.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let se=0;se<E.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,oe.__webglColorRenderbuffer[se]);let Ee=n.get(E[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&c){let E=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function rt(v){return Math.min(s.maxSamples,v.samples)}function re(v){let E=n.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function dt(v){let E=o.render.frame;l.get(v)!==E&&(l.set(v,E),v.update())}function Ie(v,E){let G=v.colorSpace,$=v.format,K=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||G!==ts&&G!==bn&&(Ve.getTransfer(G)===We?($!==on||K!==bt)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",G)),E}function be(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(h.width=v.naturalWidth||v.width,h.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(h.width=v.displayWidth,h.height=v.displayHeight):(h.width=v.width,h.height=v.height),h}this.allocateTextureUnit=Ne,this.resetTextureUnits=q,this.getTextureUnits=pe,this.setTextureUnits=me,this.setTexture2D=de,this.setTexture2DArray=we,this.setTexture3D=Re,this.setTextureCube=Ae,this.rebindTextures=zt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=re,this.dispose=k}function Kg(i,e){function t(n,s=bn){let r,o=Ve.getTransfer(s);if(n===bt)return i.UNSIGNED_BYTE;if(n===Wr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_a)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ha)return i.BYTE;if(n===Ua)return i.SHORT;if(n===Ni)return i.UNSIGNED_SHORT;if(n===Xr)return i.INT;if(n===sn)return i.UNSIGNED_INT;if(n===Lt)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===La)return i.ALPHA;if(n===Na)return i.RGB;if(n===on)return i.RGBA;if(n===un)return i.DEPTH_COMPONENT;if(n===wn)return i.DEPTH_STENCIL;if(n===Zr)return i.RED;if(n===jr)return i.RED_INTEGER;if(n===Wn)return i.RG;if(n===qr)return i.RG_INTEGER;if(n===$r)return i.RGBA_INTEGER;if(n===Ds||n===Is||n===Fs||n===Ss)if(o===We)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===to||n===no||n===io)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===oo||n===ao||n===co||n===Qs||n===ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qs)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lo||n===uo||n===fo||n===Ao||n===go||n===po||n===mo||n===Eo||n===wo||n===xo||n===Bo||n===vo||n===Co||n===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===yo||n===Do)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Fo||n===Ps||n===So)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ps)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ui?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new As(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:Zg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends fn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,p=null,f=null,g=null,m=null,C=typeof XRWebGLBinding<"u",d=new ac,A={},M=t.getContextAttributes(),F=null,R=null,I=[],B=[],u=new Ge,x=null,P=null,D=new Dt;D.viewport=new $e;let T=new Dt;T.viewport=new $e;let _=[D,T],b=new kr,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let de=I[W];return de===void 0&&(de=new Ti,I[W]=de),de.getTargetRaySpace()},this.getControllerGrip=function(W){let de=I[W];return de===void 0&&(de=new Ti,I[W]=de),de.getGripSpace()},this.getHand=function(W){let de=I[W];return de===void 0&&(de=new Ti,I[W]=de),de.getHandSpace()};function Z(W){let de=B.indexOf(W.inputSource);if(de===-1)return;let we=I[de];we!==void 0&&(we.update(W.inputSource,W.frame,h||o),we.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let W=0;W<I.length;W++){let de=B[W];de!==null&&(B[W]=null,I[W].disconnect(de))}O=null,k=null,d.reset();for(let W in A)delete A[W];if(e.setRenderTarget(F),g=null,f=null,p=null,s=null,R=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(u.width,u.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&C&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(F=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(u),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Re=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=M.stencil?wn:un,Re=M.stencil?ui:sn);let Te={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),R=new Ut(f.textureWidth,f.textureHeight,{format:on,type:bt,depthTexture:new Qn(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Ut(g.framebufferWidth,g.framebufferHeight,{format:on,type:bt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function j(W){for(let de=0;de<W.removed.length;de++){let we=W.removed[de],Re=B.indexOf(we);Re>=0&&(B[Re]=null,I[Re].disconnect(we))}for(let de=0;de<W.added.length;de++){let we=W.added[de],Re=B.indexOf(we);if(Re===-1){for(let Te=0;Te<I.length;Te++)if(Te>=B.length){B.push(we),Re=Te;break}else if(B[Te]===null){B[Te]=we,Re=Te;break}if(Re===-1)break}let Ae=I[Re];Ae&&Ae.connect(we)}}function Y(W,de){de===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(de.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let de=W.near,we=W.far;d.texture!==null&&(d.depthNear>0&&(de=d.depthNear),d.depthFar>0&&(we=d.depthFar)),b.near=T.near=D.near=de,b.far=T.far=D.far=we,(O!==b.near||k!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),O=b.near,k=b.far),b.layers.mask=W.layers.mask|6,D.layers.mask=b.layers.mask&-5,T.layers.mask=b.layers.mask&-3;let Re=W.parent,Ae=b.cameras;Y(b,Re);for(let Te=0;Te<Ae.length;Te++)Y(Ae[Te],Re);b.projectionMatrix.copy(D.projectionMatrix),b.projectionMatrixInverse.copy(D.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),q(W,b,Re)};function q(W,de,we){we===null?W.matrix.copy(de.matrixWorld):(W.matrix.copy(we.matrixWorld),W.matrix.invert(),W.matrix.multiply(de.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(de.projectionMatrix),W.projectionMatrixInverse.copy(de.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Rr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=W)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(b)},this.getCameraTexture=function(W){return A[W]};let pe=null;function me(W,de){if(l=de.getViewerPose(h||o),m=de,l!==null){let we=l.views;g!==null&&(e.setRenderTargetFramebuffer(R,g.framebuffer),e.setRenderTarget(R));let Re=!1;we.length!==b.cameras.length&&(b.cameras.length=0,Re=!0);for(let De=0;De<we.length;De++){let Ke=we[De],nt=null;if(g!==null)nt=g.getViewport(Ke);else{let Et=p.getViewSubImage(f,Ke);nt=Et.viewport,De===0&&(e.setRenderTargetTextures(R,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(R))}let ke=_[De];ke===void 0&&(ke=new Dt,ke.layers.enable(De),ke.viewport=new $e,_[De]=ke),ke.matrix.fromArray(Ke.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ke.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(nt.x,nt.y,nt.width,nt.height),De===0&&(b.matrix.copy(ke.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Re===!0&&b.cameras.push(ke)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){p=n.getBinding();let De=p.getDepthInformation(we[0]);De&&De.isValid&&De.texture&&d.init(De,s.renderState)}if(Ae&&Ae.includes("camera-access")&&C){e.state.unbindTexture(),p=n.getBinding();for(let De=0;De<we.length;De++){let Ke=we[De].camera;if(Ke){let nt=A[Ke];nt||(nt=new As,A[Ke]=nt);let ke=p.getCameraImage(Ke);nt.sourceTexture=ke}}}}for(let we=0;we<I.length;we++){let Re=B[we],Ae=I[we];Re!==null&&Ae!==void 0&&Ae.update(Re,de,h||o)}pe&&pe(W,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let Ne=new il;Ne.setAnimationLoop(me),this.setAnimationLoop=function(W){pe=W},this.dispose=function(){}}},qg=new Ze,dl=new Pe;dl.set(-1,0,0,0,1,0,0,0,1);function $g(i,e){function t(d,A){d.matrixAutoUpdate===!0&&d.updateMatrix(),A.value.copy(d.matrix)}function n(d,A){A.color.getRGB(d.fogColor.value,Wa(i)),A.isFog?(d.fogNear.value=A.near,d.fogFar.value=A.far):A.isFogExp2&&(d.fogDensity.value=A.density)}function s(d,A,M,F,R){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?r(d,A):A.isMeshLambertMaterial?(r(d,A),A.envMap&&(d.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(r(d,A),p(d,A)):A.isMeshPhongMaterial?(r(d,A),l(d,A),A.envMap&&(d.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(r(d,A),f(d,A),A.isMeshPhysicalMaterial&&g(d,A,R)):A.isMeshMatcapMaterial?(r(d,A),m(d,A)):A.isMeshDepthMaterial?r(d,A):A.isMeshDistanceMaterial?(r(d,A),C(d,A)):A.isMeshNormalMaterial?r(d,A):A.isLineBasicMaterial?(o(d,A),A.isLineDashedMaterial&&a(d,A)):A.isPointsMaterial?c(d,A,M,F):A.isSpriteMaterial?h(d,A):A.isShadowMaterial?(d.color.value.copy(A.color),d.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(d,A){d.opacity.value=A.opacity,A.color&&d.diffuse.value.copy(A.color),A.emissive&&d.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(d.map.value=A.map,t(A.map,d.mapTransform)),A.alphaMap&&(d.alphaMap.value=A.alphaMap,t(A.alphaMap,d.alphaMapTransform)),A.bumpMap&&(d.bumpMap.value=A.bumpMap,t(A.bumpMap,d.bumpMapTransform),d.bumpScale.value=A.bumpScale,A.side===Bt&&(d.bumpScale.value*=-1)),A.normalMap&&(d.normalMap.value=A.normalMap,t(A.normalMap,d.normalMapTransform),d.normalScale.value.copy(A.normalScale),A.side===Bt&&d.normalScale.value.negate()),A.displacementMap&&(d.displacementMap.value=A.displacementMap,t(A.displacementMap,d.displacementMapTransform),d.displacementScale.value=A.displacementScale,d.displacementBias.value=A.displacementBias),A.emissiveMap&&(d.emissiveMap.value=A.emissiveMap,t(A.emissiveMap,d.emissiveMapTransform)),A.specularMap&&(d.specularMap.value=A.specularMap,t(A.specularMap,d.specularMapTransform)),A.alphaTest>0&&(d.alphaTest.value=A.alphaTest);let M=e.get(A),F=M.envMap,R=M.envMapRotation;F&&(d.envMap.value=F,d.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(R)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(dl),d.reflectivity.value=A.reflectivity,d.ior.value=A.ior,d.refractionRatio.value=A.refractionRatio),A.lightMap&&(d.lightMap.value=A.lightMap,d.lightMapIntensity.value=A.lightMapIntensity,t(A.lightMap,d.lightMapTransform)),A.aoMap&&(d.aoMap.value=A.aoMap,d.aoMapIntensity.value=A.aoMapIntensity,t(A.aoMap,d.aoMapTransform))}function o(d,A){d.diffuse.value.copy(A.color),d.opacity.value=A.opacity,A.map&&(d.map.value=A.map,t(A.map,d.mapTransform))}function a(d,A){d.dashSize.value=A.dashSize,d.totalSize.value=A.dashSize+A.gapSize,d.scale.value=A.scale}function c(d,A,M,F){d.diffuse.value.copy(A.color),d.opacity.value=A.opacity,d.size.value=A.size*M,d.scale.value=F*.5,A.map&&(d.map.value=A.map,t(A.map,d.uvTransform)),A.alphaMap&&(d.alphaMap.value=A.alphaMap,t(A.alphaMap,d.alphaMapTransform)),A.alphaTest>0&&(d.alphaTest.value=A.alphaTest)}function h(d,A){d.diffuse.value.copy(A.color),d.opacity.value=A.opacity,d.rotation.value=A.rotation,A.map&&(d.map.value=A.map,t(A.map,d.mapTransform)),A.alphaMap&&(d.alphaMap.value=A.alphaMap,t(A.alphaMap,d.alphaMapTransform)),A.alphaTest>0&&(d.alphaTest.value=A.alphaTest)}function l(d,A){d.specular.value.copy(A.specular),d.shininess.value=Math.max(A.shininess,1e-4)}function p(d,A){A.gradientMap&&(d.gradientMap.value=A.gradientMap)}function f(d,A){d.metalness.value=A.metalness,A.metalnessMap&&(d.metalnessMap.value=A.metalnessMap,t(A.metalnessMap,d.metalnessMapTransform)),d.roughness.value=A.roughness,A.roughnessMap&&(d.roughnessMap.value=A.roughnessMap,t(A.roughnessMap,d.roughnessMapTransform)),A.envMap&&(d.envMapIntensity.value=A.envMapIntensity)}function g(d,A,M){d.ior.value=A.ior,A.diffuseRoughness>0&&(d.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=A.diffuseRoughnessMap,t(A.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),A.sheen>0&&(d.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),d.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(d.sheenColorMap.value=A.sheenColorMap,t(A.sheenColorMap,d.sheenColorMapTransform)),A.sheenRoughnessMap&&(d.sheenRoughnessMap.value=A.sheenRoughnessMap,t(A.sheenRoughnessMap,d.sheenRoughnessMapTransform))),A.clearcoat>0&&(d.clearcoat.value=A.clearcoat,d.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(d.clearcoatMap.value=A.clearcoatMap,t(A.clearcoatMap,d.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,t(A.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(d.clearcoatNormalMap.value=A.clearcoatNormalMap,t(A.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Bt&&d.clearcoatNormalScale.value.negate())),A.dispersion>0&&(d.dispersion.value=A.dispersion),A.retroreflectivity>0&&(d.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(d.iridescence.value=A.iridescence,d.iridescenceIOR.value=A.iridescenceIOR,d.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(d.iridescenceMap.value=A.iridescenceMap,t(A.iridescenceMap,d.iridescenceMapTransform)),A.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=A.iridescenceThicknessMap,t(A.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),A.transmission>0&&(d.transmission.value=A.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),A.transmissionMap&&(d.transmissionMap.value=A.transmissionMap,t(A.transmissionMap,d.transmissionMapTransform)),d.thickness.value=A.thickness,A.thicknessMap&&(d.thicknessMap.value=A.thicknessMap,t(A.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=A.attenuationDistance,d.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(d.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(d.anisotropyMap.value=A.anisotropyMap,t(A.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=A.specularIntensity,d.specularColor.value.copy(A.specularColor),A.specularColorMap&&(d.specularColorMap.value=A.specularColorMap,t(A.specularColorMap,d.specularColorMapTransform)),A.specularIntensityMap&&(d.specularIntensityMap.value=A.specularIntensityMap,t(A.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,A){A.matcap&&(d.matcap.value=A.matcap)}function C(d,A){let M=e.get(A).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ep(i,e,t,n){let s={},r={};function o(M,F){let R=F.program;n.uniformBlockBinding(M,R,s[M.id])}function a(M,F){let R=s[M.id];R===void 0&&(m(M),R=c(M),s[M.id]=R,M.addEventListener("dispose",d));let I=F.program;n.updateUBOMapping(M,I);let B=e.render.frame;r[M.id]!==B&&(h(M),r[M.id]=B)}function c(M){let F=i.createBuffer(),R=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,R,I),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function h(M){let F=s[M.id],R=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let B=0,u=R.length;B<u;B++){let x=R[B];if(Array.isArray(x))for(let P=0,D=x.length;P<D;P++)l(x[P],B,P,I);else l(x,B,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(M,F,R,I){if(f(M,F,R,I)===!0){let B=M.__offset,u=M.value;if(Array.isArray(u)){let x=0;for(let P=0;P<u.length;P++){let D=u[P],T=C(D,!0);p(D,M.__data,x),x+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else p(u,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,M.__data)}}function p(M,F,R){typeof M=="number"||typeof M=="boolean"?F[R]=M:M.isMatrix3?(F[R]=M.elements[0],F[R+1]=M.elements[1],F[R+2]=M.elements[2],F[R+3]=0,F[R+4]=M.elements[3],F[R+5]=M.elements[4],F[R+6]=M.elements[5],F[R+7]=0,F[R+8]=M.elements[6],F[R+9]=M.elements[7],F[R+10]=M.elements[8],F[R+11]=0):ArrayBuffer.isView(M)?F.set(M.subarray(0,F.length-R),R):M.toArray(F,R)}function f(M,F,R,I){let B=M.value,u=F+"_"+R;if(Array.isArray(B)){I[u]===void 0&&(I[u]=[]);let x=I[u],P=!1;for(let D=0;D<B.length;D++)g(B[D],x,D)===!0&&(P=!0);return P}return g(B,I,u)}function g(M,F,R){if(F[R]===void 0)return typeof M=="number"||typeof M=="boolean"?F[R]=M:ArrayBuffer.isView(M)?F[R]=M.slice():F[R]=M.clone(),!0;{let I=F[R];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return F[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function m(M){let F=M.uniforms,R=0,I=16;for(let u=0,x=F.length;u<x;u++){let P=Array.isArray(F[u])?F[u]:[F[u]];for(let D=0,T=P.length;D<T;D++){let _=P[D],b=Array.isArray(_.value)?_.value:[_.value],O=Array.isArray(F[u])||Array.isArray(_.value),k=R;for(let z=0,j=b.length;z<j;z++){let Y=b[z],q=C(Y,O),pe=R%I,me=pe%q.boundary,Ne=pe+me;R+=me,Ne!==0&&I-Ne<q.storage&&(R+=I-Ne),z===0&&(k=R),R+=q.storage}let Z=_.type==="int"?Int32Array:_.type==="uint"?Uint32Array:Float32Array;_.__data=new Z((R-k)/Float32Array.BYTES_PER_ELEMENT),_.__offset=k}}let B=R%I;return B>0&&(R+=I-B),M.__size=R,M.__cache={},this}function C(M,F){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=16,R.storage=48):M.isMatrix4?(R.boundary=16,R.storage=64):M.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",M),F===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function d(M){let F=M.target;F.removeEventListener("dispose",d),i.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function A(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:A}}var tp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xn=null;function np(){return xn===null&&(xn=new hs(tp,16,16,Wn,rn),xn.name="DFG_LUT",xn.minFilter=Qt,xn.magFilter=Qt,xn.wrapS=ln,xn.wrapT=ln,xn.generateMipmaps=!1,xn.needsUpdate=!0),xn}var Ho=class{constructor(e={}){let{canvas:t=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=bt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let C=g,d=new Set([$r,qr,jr]),A=new Set([bt,sn,Ni,ui,Wr,Kr]),M=new Uint32Array(4),F=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,B=null,u=[],x=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,T=!1,_=null,b=null,O=null,k=null;this._outputColorSpace=yt;let Z=0,z=0,j=null,Y=-1,q=null,pe=new $e,me=new $e,Ne=null,W=new He(0),de=0,we=t.width,Re=t.height,Ae=1,Te=null,lt=null,De=new $e(0,0,we,Re),Ke=new $e(0,0,we,Re),nt=!1,ke=new Ln,Et=new Fr,ct=!1,Nt=!1,it=new Ze,Kt=new N,wt=new $e,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function kt(){return j===null?Ae:1}let Q=n;function Yt(w,S){return t.getContext(w,S)}let st,rt,re,dt,Ie,be,v,E,G,$,K,ie,oe,J,X,se,Ee,y,V,ee,ne,he,le;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ue,!1),Q===null){let S="webgl2";if(Q=Yt(S,w),Q===null)throw Yt(S)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(w){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ye("WebGLRenderer: "+w.message),w}function Fe(){st=new dA(Q),st.init(),ne=new Kg(Q,st),rt=new nA(Q,st,e,ne),re=new Xg(Q,st),rt.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),b=Q.createFramebuffer(),O=Q.createFramebuffer(),k=Q.createFramebuffer(),dt=new pA(Q),Ie=new bg,be=new Wg(Q,st,re,Ie,rt,ne,dt),v=new fA(D),E=new Au(Q),he=new eA(Q,E),G=new AA(Q,E,dt,he),$=new EA(Q,G,E,he,dt),y=new mA(Q,rt,be),X=new iA(Ie),K=new Pg(D,v,st,rt,he,X),ie=new $g(D,Ie),oe=new Gg,J=new Ng(st),Ee=new $d(D,v,re,$,m,c),se=new Jg(D,$,rt),le=new ep(Q,dt,rt,re),V=new tA(Q,st,dt),ee=new gA(Q,st,dt),dt.programs=K.programs,D.capabilities=rt,D.extensions=st,D.properties=Ie,D.renderLists=oe,D.shadowMap=se,D.state=re,D.info=dt}C!==bt&&(P=new xA(C,t.width,t.height,a,s,r));let te=new cc(D,Q);this.xr=te,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(w){w===void 0||w===Ae||(Ae=w,this.setSize(we,Re,!1))},this.getSize=function(w){return w.set(we,Re)},this.setSize=function(w,S,L=!0){if(te.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=w,Re=S,t.width=Math.floor(w*Ae),t.height=Math.floor(S*Ae),L===!0&&(t.style.width=w+"px",t.style.height=S+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,S)},this.getDrawingBufferSize=function(w){return w.set(we*Ae,Re*Ae).floor()},this.setDrawingBufferSize=function(w,S,L){we=w,Re=S,Ae=L,t.width=Math.floor(w*L),t.height=Math.floor(S*L),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,S)},this.setEffects=function(w){if(C===bt){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let S=0;S<w.length;S++)if(w[S].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pe)},this.getViewport=function(w){return w.copy(De)},this.setViewport=function(w,S,L,H){w.isVector4?De.set(w.x,w.y,w.z,w.w):De.set(w,S,L,H),re.viewport(pe.copy(De).multiplyScalar(kt()).round())},this.getScissor=function(w){return w.copy(Ke)},this.setScissor=function(w,S,L,H){w.isVector4?Ke.set(w.x,w.y,w.z,w.w):Ke.set(w,S,L,H),re.scissor(me.copy(Ke).multiplyScalar(kt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(w){re.setScissorTest(nt=w)},this.setOpaqueSort=function(w){Te=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(w=!0,S=!0,L=!0){let H=0;if(w){let U=!1;if(j!==null){let ae=j.texture.format;U=d.has(ae)}if(U){let ae=j.texture.type,xe=A.has(ae),ce=Ee.getClearColor(),ge=Ee.getClearAlpha(),Me=ce.r,Se=ce.g,Ye=ce.b;xe?(M[0]=Me,M[1]=Se,M[2]=Ye,M[3]=ge,Q.clearBufferuiv(Q.COLOR,0,M)):(F[0]=Me,F[1]=Se,F[2]=Ye,F[3]=ge,Q.clearBufferiv(Q.COLOR,0,F))}else H|=Q.COLOR_BUFFER_BIT}S&&(H|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),L&&(H|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&Q.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),_=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),P!==null&&P.dispose(),Ee.dispose(),oe.dispose(),J.dispose(),be.dispose(),Ie.dispose(),v.dispose(),$.dispose(),G.dispose(),he.dispose(),le.dispose(),K.dispose(),te.dispose(),te.removeEventListener("sessionstart",lc),te.removeEventListener("sessionend",uc),Zn.stop()};function Ue(w){w.preventDefault(),Ja("WebGLRenderer: Context Lost."),T=!0}function Ce(){Ja("WebGLRenderer: Context Restored."),T=!1;let w=dt.autoReset,S=se.enabled,L=se.autoUpdate,H=se.needsUpdate,U=se.type;Fe(),dt.autoReset=w,se.enabled=S,se.autoUpdate=L,se.needsUpdate=H,se.type=U}function ue(w){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let S=w.target;S.removeEventListener("dispose",_e),ut(S)}function ut(w){Zt(w),Ie.remove(w)}function Zt(w){let S=Ie.get(w).programs;S!==void 0&&(S.forEach(function(L){K.releaseProgram(L)}),(w.isShaderMaterial||w.isNodeMaterial)&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,S,L,H,U,ae){S===null&&(S=Tt);let xe=U.isMesh&&U.matrixWorld.determinantAffine()<0,ce=El(w,S,L,H,U);re.setMaterial(H,xe);let ge=L.index,Me=1;if(H.wireframe===!0){if(ge=G.getWireframeAttribute(L),ge===void 0)return;Me=2}let Se=L.drawRange,Ye=L.attributes.position,ve=Se.start*Me,Le=(Se.start+Se.count)*Me;ae!==null&&(ve=Math.max(ve,ae.start*Me),Le=Math.min(Le,(ae.start+ae.count)*Me)),ge!==null?(ve=Math.max(ve,0),Le=Math.min(Le,ge.count)):Ye!=null&&(ve=Math.max(ve,0),Le=Math.min(Le,Ye.count));let ht=Le-ve;if(ht<0||ht===1/0)return;he.setup(U,H,ce,L,ge);let qe,je=V;if(ge!==null&&(qe=E.get(ge),je=ee,je.setIndex(qe)),U.isMesh)H.wireframe===!0?(re.setLineWidth(H.wireframeLinewidth*kt()),je.setMode(Q.LINES)):je.setMode(Q.TRIANGLES);else if(U.isLine){let vt=H.linewidth;vt===void 0&&(vt=1),re.setLineWidth(vt*kt()),U.isLineSegments?je.setMode(Q.LINES):U.isLineLoop?je.setMode(Q.LINE_LOOP):je.setMode(Q.LINE_STRIP)}else U.isPoints?je.setMode(Q.POINTS):U.isSprite&&je.setMode(Q.TRIANGLES);if(U.isBatchedMesh)if(st.get("WEBGL_multi_draw"))je.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let vt=U._multiDrawStarts,Be=U._multiDrawCounts,St=U._multiDrawCount,Xe=ge?E.get(ge).bytesPerElement:1,jn=Ie.get(H).currentProgram.getUniforms();for(let Ct=0;Ct<St;Ct++)jn.setValue(Q,"_gl_DrawID",Ct),je.render(vt[Ct]/Xe,Be[Ct])}else if(U.isInstancedMesh)je.renderInstances(ve,ht,U.count);else if(L.isInstancedBufferGeometry){let vt=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,Be=Math.min(L.instanceCount,vt);je.renderInstances(ve,ht,Be)}else je.render(ve,ht)};function hc(w,S,L,H){_!==null&&w.isNodeMaterial&&_.setObject(H,w),ct===!0&&X.setState(w,L,!1),w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1?(w.side=Bt,w.needsUpdate=!0,Xi(w,S,H),w.side=Jn,w.needsUpdate=!0,Xi(w,S,H),w.side=Ot):Xi(w,S,H)}this.compile=function(w,S,L=null){L===null&&(L=w),_!==null&&_.renderStart(w,S,L),B=J.get(L),B.init(S),x.push(B),L.traverseVisible(function(U){U.isLight&&U.layers.test(S.layers)&&(B.pushLight(U),U.castShadow&&B.pushShadow(U))}),w!==L&&w.traverseVisible(function(U){U.isLight&&U.layers.test(S.layers)&&(B.pushLight(U),U.castShadow&&B.pushShadow(U))}),B.setupLights(),_!==null&&_.updateLights(B.state.lightsArray),Nt=this.localClippingEnabled,ct=X.init(this.clippingPlanes,Nt),ct===!0&&X.setGlobalState(this.clippingPlanes,S),_!==null&&se.render(B.state.shadowsArray,L,S);let H=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ae=U.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let ce=ae[xe];hc(ce,L,S,U),H.add(ce)}else hc(ae,L,S,U),H.add(ae)}),B=x.pop(),_!==null&&_.renderEnd(),H},this.compileAsync=function(w,S,L=null){let H=this.compile(w,S,L);return new Promise(U=>{function ae(){if(H.forEach(function(xe){let ge=Ie.get(xe).currentProgram;(ge===void 0||ge.isReady())&&H.delete(xe)}),H.size===0){U(w);return}setTimeout(ae,10)}st.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Lo=null;function pl(w){Lo&&Lo(w)}function lc(){Zn.stop()}function uc(){Zn.start()}let Zn=new il;Zn.setAnimationLoop(pl),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(w){Lo=w,te.setAnimationLoop(w),w===null?Zn.stop():Zn.start()},te.addEventListener("sessionstart",lc),te.addEventListener("sessionend",uc),this.render=function(w,S){if(S!==void 0&&S.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;_!==null&&_.renderStart(w,S);let L=te.enabled===!0&&te.isPresenting===!0,H=P!==null&&(j===null||L)&&P.begin(D,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(S),S=te.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,S,j),B=J.get(w,x.length),B.init(S),B.state.textureUnits=be.getTextureUnits(),x.push(B),it.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),S.isArrayCamera?Et.setFromArrayCamera(S):ke.setFromProjectionMatrix(it,Jt,S.reversedDepth),Nt=this.localClippingEnabled,ct=X.init(this.clippingPlanes,Nt),I=oe.get(w,u.length),I.init(),u.push(I),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let xe=D.xr.getDepthSensingMesh();xe!==null&&No(xe,S,-1/0,D.sortObjects)}No(w,S,0,D.sortObjects),I.finish(),_!==null&&_.updateLights(B.state.lightsArray),D.sortObjects===!0&&I.sort(Te,lt),zt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,zt&&Ee.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),ct===!0&&X.beginShadows();let U=B.state.shadowsArray;if(se.render(U,w,S),ct===!0&&X.endShadows(),(H&&P.hasRenderPass())===!1){let xe=I.opaque,ce=I.transmissive;if(B.setupLights(),S.isArrayCamera){let ge=S.cameras;if(ce.length>0)for(let Me=0,Se=ge.length;Me<Se;Me++){let Ye=ge[Me];dc(xe,ce,w,Ye)}zt&&Ee.render(w);for(let Me=0,Se=ge.length;Me<Se;Me++){let Ye=ge[Me];fc(I,w,Ye,Ye.viewport)}}else ce.length>0&&dc(xe,ce,w,S),zt&&Ee.render(w),fc(I,w,S)}j!==null&&z===0&&(be.updateMultisampleRenderTarget(j),be.updateRenderTargetMipmap(j)),H&&P.end(D),w.isScene===!0&&w.onAfterRender(D,w,S),he.resetDefaultState(),Y=-1,q=null,x.pop(),x.length>0?(B=x[x.length-1],be.setTextureUnits(B.state.textureUnits),ct===!0&&X.setGlobalState(D.clippingPlanes,B.state.camera)):B=null,u.pop(),u.length>0?I=u[u.length-1]:I=null,_!==null&&_.renderEnd()};function No(w,S,L,H){if(w.visible===!1)return;if(w.layers.test(S.layers)){if(w.isGroup)L=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(S);else if(w.isLight)B.pushLight(w),w.castShadow&&B.pushShadow(w);else if(w.isSprite){let xe=S.isArrayCamera?Et:ke;if(!w.frustumCulled||w.intersectsFrustum(xe)){H&&wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(it);let ce=$.update(w),ge=w.material;ge.visible&&I.push(w,ce,ge,L,wt.z,null,S)}}else if(w.isMesh||w.isLine||w.isPoints){let xe=S.isArrayCamera?Et:ke;if(!w.frustumCulled||w.intersectsFrustum(xe)){let ce=$.update(w),ge=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),wt.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),wt.copy(ce.boundingSphere.center)),wt.applyMatrix4(w.matrixWorld).applyMatrix4(it)),Array.isArray(ge)){let Me=ce.groups;for(let Se=0,Ye=Me.length;Se<Ye;Se++){let ve=Me[Se],Le=ge[ve.materialIndex];Le&&Le.visible&&I.push(w,ce,Le,L,wt.z,ve,S)}}else ge.visible&&I.push(w,ce,ge,L,wt.z,null,S)}}}let ae=w.children;for(let xe=0,ce=ae.length;xe<ce;xe++)No(ae[xe],S,L,H)}function fc(w,S,L,H){let{opaque:U,transmissive:ae,transparent:xe}=w;B.setupLightsView(L),ct===!0&&X.setGlobalState(D.clippingPlanes,L),H&&re.viewport(pe.copy(H)),U.length>0&&Ls(U,S,L),ae.length>0&&Ls(ae,S,L),xe.length>0&&Ls(xe,S,L),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function dc(w,S,L,H){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[H.id]===void 0){let ve=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[H.id]=new Ut(1,1,{generateMipmaps:!0,type:ve?rn:bt,minFilter:li,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let ae=B.state.transmissionRenderTarget[H.id],xe=H.viewport||pe;ae.setSize(xe.z*D.transmissionResolutionScale,xe.w*D.transmissionResolutionScale);let ce=D.getRenderTarget(),ge=D.getActiveCubeFace(),Me=D.getActiveMipmapLevel();D.setRenderTarget(ae),D.getClearColor(W),de=D.getClearAlpha(),de<1&&D.setClearColor(16777215,.5),D.clear(),zt&&Ee.render(L);let Se=D.toneMapping;D.toneMapping=En;let Ye=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),B.setupLightsView(H),ct===!0&&X.setGlobalState(D.clippingPlanes,H),Ls(w,L,H),be.updateMultisampleRenderTarget(ae),be.updateRenderTargetMipmap(ae),st.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Le=0,ht=S.length;Le<ht;Le++){let qe=S[Le],{object:je,geometry:vt,material:Be,group:St}=qe;if(Be.side===Ot&&je.layers.test(H.layers)){let Xe=Be.side;Be.side=Bt,Be.needsUpdate=!0,Ac(je,L,H,vt,Be,St),Be.side=Xe,Be.needsUpdate=!0,ve=!0}}ve===!0&&(be.updateMultisampleRenderTarget(ae),be.updateRenderTargetMipmap(ae))}D.setRenderTarget(ce,ge,Me),D.setClearColor(W,de),Ye!==void 0&&(H.viewport=Ye),D.toneMapping=Se}function Ls(w,S,L){let H=S.isScene===!0?S.overrideMaterial:null;for(let U=0,ae=w.length;U<ae;U++){let xe=w[U],{object:ce,geometry:ge,group:Me}=xe,Se=xe.material;Se.allowOverride===!0&&H!==null&&(Se=H),ce.layers.test(L.layers)&&Ac(ce,S,L,ge,Se,Me)}}function Ac(w,S,L,H,U,ae){_!==null&&U.isNodeMaterial&&_.setObject(w,U),w.onBeforeRender(D,S,L,H,U,ae),w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(D,S,L,H,w,ae),U.transparent===!0&&U.side===Ot&&U.forceSinglePass===!1?(U.side=Bt,U.needsUpdate=!0,D.renderBufferDirect(L,S,H,U,w,ae),U.side=Jn,U.needsUpdate=!0,D.renderBufferDirect(L,S,H,U,w,ae),U.side=Ot):D.renderBufferDirect(L,S,H,U,w,ae),w.onAfterRender(D,S,L,H,U,ae)}function gc(w){let S=0;for(let L of w)L.texture!==null&&S++;return S}function Xi(w,S,L){S.isScene!==!0&&(S=Tt);let H=Ie.get(w),U=B.state.lights,ae=B.state.shadowsArray,xe=U.state.version,ce=K.getParameters(w,U.state,ae,S,L,B.state.lightProbeGridArray),ge=K.getProgramCacheKey(ce),Me=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?S.environment:null,H.fog=S.fog;let Se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=v.get(w.envMap||H.environment,Se),H.envMapRotation=H.environment!==null&&w.envMap===null?S.environmentRotation:w.envMapRotation,Me===void 0&&(w.addEventListener("dispose",_e),Me=new Map,H.programs=Me,H.programVariants=new Map);let Ye=Me.get(ge);if(Ye!==void 0){if(H.currentProgram===Ye&&H.lightsStateVersion===xe)return mc(w,ce),Ye}else ce.uniforms=K.getUniforms(w),_!==null&&w.isNodeMaterial&&_.build(w,L,ce),w.onBeforeCompile(ce,D),Ye=K.acquireProgram(ce,ge),Me.set(ge,Ye),H.uniforms=ce.uniforms;let ve=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ve.clippingPlanes=X.uniform),mc(w,ce),H.needsLights=xl(w),H.lightsStateVersion=xe,H.needsLights&&(ve.ambientLightColor.value=U.state.ambient,ve.sunLights.value=U.state.sun,ve.sunLightShadows.value=U.state.sunShadow,ve.directionalLights.value=U.state.directional,ve.directionalLightShadows.value=U.state.directionalShadow,ve.spotLights.value=U.state.spot,ve.spotLightShadows.value=U.state.spotShadow,ve.rectAreaLights.value=U.state.rectArea,ve.ltc_1.value=U.state.rectAreaLTC1,ve.ltc_2.value=U.state.rectAreaLTC2,ve.pointLights.value=U.state.point,ve.pointLightShadows.value=U.state.pointShadow,ve.hemisphereLights.value=U.state.hemi,ve.sunShadowMatrix.value=U.state.sunShadowMatrix,ve.sunShadowCascade.value=U.state.sunShadowCascade,ve.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ve.spotLightMatrix.value=U.state.spotLightMatrix,ve.spotLightMap.value=U.state.spotLightMap,ve.pointShadowMatrix.value=U.state.pointShadowMatrix),H.numLightProbeGrids=gc(B.state.lightProbeGridArray),H.currentProgram=Ye,H.uniformsList=null,Ye}function ml(w,S,L,H,U){let ae=Ie.get(w),xe=ae.currentProgram.id+","+H+","+U,ce=ae.programVariants.get(xe);return ce===void 0?(ce=Xi(w,S,L),ae.programVariants.set(xe,ce)):(ae.currentProgram=ce,ae.uniformsList=null,ae.outputColorSpace=H,ae.toneMapping=U),ce}function pc(w){if(w.uniformsList===null){let S=w.currentProgram.getUniforms();w.uniformsList=zi.seqWithValue(S.seq,w.uniforms)}return w.uniformsList}function mc(w,S){let L=Ie.get(w);L.outputColorSpace=S.outputColorSpace,L.batching=S.batching,L.batchingColor=S.batchingColor,L.instancing=S.instancing,L.instancingColor=S.instancingColor,L.instancingMorph=S.instancingMorph,L.skinning=S.skinning,L.morphTargets=S.morphTargets,L.morphNormals=S.morphNormals,L.morphColors=S.morphColors,L.morphTargetsCount=S.morphTargetsCount,L.numClippingPlanes=S.numClippingPlanes,L.numIntersection=S.numClipIntersection,L.vertexAlphas=S.vertexAlphas,L.vertexTangents=S.vertexTangents,L.toneMapping=S.toneMapping}function El(w,S,L,H,U){S.isScene!==!0&&(S=Tt),be.resetTextureUnits();let ae=S.fog,xe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?S.environment:null,ce=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ve.workingColorSpace,ge=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Me=v.get(H.envMap||xe,ge),Se=H.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,Ye=!!L.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ve=!!L.morphAttributes.position,Le=!!L.morphAttributes.normal,ht=!!L.morphAttributes.color,qe=En;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(qe=D.toneMapping);let je=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,vt=je!==void 0?je.length:0,Be=Ie.get(H),St=B.state.lights;if(ct===!0&&(Nt===!0||w!==q)){let et=w===q&&H.id===Y;X.setState(H,w,et)}let Xe=!1,jn=!1;H.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==St.state.version||U.isBatchedMesh&&Be.batching===!1||!U.isBatchedMesh&&Be.batching===!0||U.isBatchedMesh&&Be.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&Be.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&Be.instancing===!1||!U.isInstancedMesh&&Be.instancing===!0||U.isSkinnedMesh&&Be.skinning===!1||!U.isSkinnedMesh&&Be.skinning===!0||U.isInstancedMesh&&Be.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Be.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Be.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Be.instancingMorph===!1&&U.morphTexture!==null||Be.envMap!==Me||H.fog===!0&&Be.fog!==ae||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==X.numPlanes||Be.numIntersection!==X.numIntersection)||Be.vertexAlphas!==Se||Be.vertexTangents!==Ye||Be.morphTargets!==ve||Be.morphNormals!==Le||Be.morphColors!==ht||Be.morphTargetsCount!==vt||Be.numLightProbeGrids!==gc(B.state.lightProbeGridArray)?Xe=!0:(Be.outputColorSpace!==ce||Be.toneMapping!==qe)&&(jn=!0):(Xe=!0,Be.__version=H.version);let Ct=Be.currentProgram;(Xe===!0||jn===!0)&&(Ct=jn===!0?ml(H,S,U,ce,qe):Xi(H,S,U),_&&H.isNodeMaterial&&_.onUpdateProgram(H,Ct,Be));let Ns=!1,Tn=!1,qn=!1,Je=Ct.getUniforms(),mt=Be.uniforms;if(re.useProgram(Ct.program)&&(Ns=!0,Tn=!0,qn=!0),H.id!==Y&&(Y=H.id,Tn=!0),Ns||q!==w){re.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Je.setValue(Q,"projectionMatrix",w.projectionMatrix),Je.setValue(Q,"viewMatrix",w.matrixWorldInverse);let At=Je.map.cameraPosition;At!==void 0&&At.setValue(Q,Kt.setFromMatrixPosition(w.matrixWorld)),rt.logarithmicDepthBuffer&&Je.setValue(Q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Je.setValue(Q,"isOrthographic",w.isOrthographicCamera===!0),q!==w&&(q=w,Tn=!0,qn=!0)}if(Be.needsLights&&(St.state.sunShadowMap.length>0&&Je.setValue(Q,"sunShadowMap",St.state.sunShadowMap,be),St.state.directionalShadowMap.length>0&&Je.setValue(Q,"directionalShadowMap",St.state.directionalShadowMap,be),St.state.spotShadowMap.length>0&&Je.setValue(Q,"spotShadowMap",St.state.spotShadowMap,be),St.state.pointShadowMap.length>0&&Je.setValue(Q,"pointShadowMap",St.state.pointShadowMap,be)),U.isSkinnedMesh){Je.setOptional(Q,U,"bindMatrix"),Je.setOptional(Q,U,"bindMatrixInverse");let et=U.skeleton;et&&(et.boneTexture===null&&et.computeBoneTexture(),Je.setValue(Q,"boneTexture",et.boneTexture,be))}U.isBatchedMesh&&(Je.setOptional(Q,U,"batchingTexture"),Je.setValue(Q,"batchingTexture",U._matricesTexture,be),Je.setOptional(Q,U,"batchingIdTexture"),Je.setValue(Q,"batchingIdTexture",U._indirectTexture,be),Je.setOptional(Q,U,"batchingColorTexture"),U._colorsTexture!==null&&Je.setValue(Q,"batchingColorTexture",U._colorsTexture,be));let jt=L.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&y.update(U,L,Ct),(Tn||Be.receiveShadow!==U.receiveShadow)&&(Be.receiveShadow=U.receiveShadow,Je.setValue(Q,"receiveShadow",U.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&S.environment!==null&&(mt.envMapIntensity.value=S.environmentIntensity),mt.dfgLUT!==void 0&&(mt.dfgLUT.value=np()),Tn){if(Je.setValue(Q,"toneMappingExposure",D.toneMappingExposure),Be.needsLights&&wl(mt,qn),ae&&H.fog===!0&&ie.refreshFogUniforms(mt,ae),ie.refreshMaterialUniforms(mt,H,Ae,Re,B.state.transmissionRenderTarget[w.id]),Be.needsLights&&Be.numLightProbeGrids>0){let et=R,At=0;for(let an of B.state.lightProbeGridArray)an.texture!==null&&(et.textures[At]=an.texture,et.min[At]=an.boundingBox.min,et.max[At]=an.boundingBox.max,et.resolution[At]=an.resolution,et.intensity[At]=an.intensity,At++);for(let an in et)et[an].length=At;mt.probesSH.value=et.textures,mt.probesMin.value=et.min,mt.probesMax.value=et.max,mt.probesResolution.value=et.resolution,mt.probesIntensity.value=et.intensity}zi.upload(Q,pc(Be),mt,be)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(zi.upload(Q,pc(Be),mt,be),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Je.setValue(Q,"center",U.center),Je.setValue(Q,"modelViewMatrix",U.modelViewMatrix),Je.setValue(Q,"normalMatrix",U.normalMatrix),Je.setValue(Q,"modelMatrix",U.matrixWorld),H.uniformsGroups!==void 0){let et=H.uniformsGroups;for(let At=0,an=et.length;At<an;At++){let wc=et[At];le.update(wc,Ct),le.bind(wc,Ct)}}return Ct}function wl(w,S){w.ambientLightColor.needsUpdate=S,w.sunLights.needsUpdate=S,w.sunLightShadows.needsUpdate=S,w.directionalLights.needsUpdate=S,w.directionalLightShadows.needsUpdate=S,w.pointLights.needsUpdate=S,w.pointLightShadows.needsUpdate=S,w.spotLights.needsUpdate=S,w.spotLightShadows.needsUpdate=S,w.rectAreaLights.needsUpdate=S,w.hemisphereLights.needsUpdate=S}function xl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,S,L){let H=Ie.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ie.get(w.texture).__webglTexture=S,Ie.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:L,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,S){let L=Ie.get(w);L.__webglFramebuffer=S,L.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(w,S=0,L=0){j=w,Z=S,z=L;let H=null,U=!1,ae=!1;if(w){let ce=Ie.get(w);if(ce.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(Q.FRAMEBUFFER,ce.__webglFramebuffer),pe.copy(w.viewport),me.copy(w.scissor),Ne=w.scissorTest,re.viewport(pe),re.scissor(me),re.setScissorTest(Ne),Y=-1;return}else if(ce.__webglFramebuffer===void 0)be.setupRenderTarget(w);else if(ce.__hasExternalTextures)be.rebindTextures(w,Ie.get(w.texture).__webglTexture,Ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Se=w.depthTexture;if(ce.__boundDepthTexture!==Se){if(Se!==null&&Ie.has(Se)&&(w.width!==Se.image.width||w.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(w)}}let ge=w.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ae=!0);let Me=Ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Me[S])?H=Me[S][L]:H=Me[S],U=!0):w.samples>0&&be.useMultisampledRTT(w)===!1?H=Ie.get(w).__webglMultisampledFramebuffer:Array.isArray(Me)?H=Me[L]:H=Me,pe.copy(w.viewport),me.copy(w.scissor),Ne=w.scissorTest}else pe.copy(De).multiplyScalar(Ae).round(),me.copy(Ke).multiplyScalar(Ae).round(),Ne=nt;if(L!==0&&(H=b),re.bindFramebuffer(Q.FRAMEBUFFER,H)&&re.drawBuffers(w,H),re.viewport(pe),re.scissor(me),re.setScissorTest(Ne),U){let ce=Ie.get(w.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+S,ce.__webglTexture,L)}else if(ae){let ce=S;for(let ge=0;ge<w.textures.length;ge++){let Me=Ie.get(w.textures[ge]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+ge,Me.__webglTexture,L,ce)}}else if(w!==null&&L!==0){let ce=Ie.get(w.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ce.__webglTexture,L)}Y=-1};function Ec(w){let S=Ie.get(w);return(S.__readFormat!==w.format||S.__readType!==w.type)&&(S.__readFormat=w.format,S.__readType=w.type,S.__formatReadable=rt.textureFormatReadable(w.format),S.__typeReadable=rt.textureTypeReadable(w.type)),S}this.readRenderTargetPixels=function(w,S,L,H,U,ae,xe,ce=0){if(!(w&&w.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(ge=ge[xe]),Array.isArray(ge)&&(ge=ge[0]),ge){let Me=re.getBoundFramebuffer(Q.READ_FRAMEBUFFER);re.bindFramebuffer(Q.READ_FRAMEBUFFER,ge);try{let Se=w.textures[ce],Ye=Se.format,ve=Se.type;w.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+ce);let Le=Ec(Se);if(Le.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}S>=0&&S<=w.width-H&&L>=0&&L<=w.height-U&&Q.readPixels(S,L,H,U,ne.convert(Ye),ne.convert(ve),ae)}finally{re.bindFramebuffer(Q.READ_FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(w,S,L,H,U,ae,xe,ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(ge=ge[xe]),Array.isArray(ge)&&(ge=ge[0]),ge)if(S>=0&&S<=w.width-H&&L>=0&&L<=w.height-U){let Me=re.getBoundFramebuffer(Q.READ_FRAMEBUFFER);re.bindFramebuffer(Q.READ_FRAMEBUFFER,ge);let Se=w.textures[ce],Ye=Se.format,ve=Se.type;w.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+ce);let Le=Ec(Se);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ht),Q.bufferData(Q.PIXEL_PACK_BUFFER,ae.byteLength,Q.STREAM_READ),Q.readPixels(S,L,H,U,ne.convert(Ye),ne.convert(ve),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(Q.READ_FRAMEBUFFER,Me);let qe=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Sh(Q,qe,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ht),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ae),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(ht),Q.deleteSync(qe),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,S=null,L=0){let H=Math.pow(2,-L),U=Math.floor(w.image.width*H),ae=Math.floor(w.image.height*H),xe=S!==null?S.x:0,ce=S!==null?S.y:0;be.setTexture2D(w,0),re.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,L,0,0,xe,ce,U,ae),re.unbindTexture()},this.copyTextureToTexture=function(w,S,L=null,H=null,U=0,ae=0){let xe,ce,ge,Me,Se,Ye,ve,Le,ht,qe=w.isCompressedTexture?w.mipmaps[ae]:w.image;if(L!==null)xe=L.max.x-L.min.x,ce=L.max.y-L.min.y,ge=L.isBox3?L.max.z-L.min.z:1,Me=L.min.x,Se=L.min.y,Ye=L.isBox3?L.min.z:0;else{let Je=Math.pow(2,-U);xe=Math.floor(w.width*Je),ce=Math.floor(w.height*Je),w.isDataArrayTexture?ge=qe.depth:w.isData3DTexture?ge=Math.floor(qe.depth*Je):ge=1,Me=0,Se=0,Ye=0}H!==null?(ve=H.x,Le=H.y,ht=H.z):(ve=0,Le=0,ht=0);let je=ne.convert(S.format),vt=ne.convert(S.type),Be;S.isData3DTexture?(be.setTexture3D(S,0),Be=Q.TEXTURE_3D):S.isDataArrayTexture||S.isCompressedArrayTexture?(be.setTexture2DArray(S,0),Be=Q.TEXTURE_2D_ARRAY):(be.setTexture2D(S,0),Be=Q.TEXTURE_2D),re.activeTexture(Q.TEXTURE0),re.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,S.flipY),re.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),re.pixelStorei(Q.UNPACK_ALIGNMENT,S.unpackAlignment);let St=re.getParameter(Q.UNPACK_ROW_LENGTH),Xe=re.getParameter(Q.UNPACK_IMAGE_HEIGHT),jn=re.getParameter(Q.UNPACK_SKIP_PIXELS),Ct=re.getParameter(Q.UNPACK_SKIP_ROWS),Ns=re.getParameter(Q.UNPACK_SKIP_IMAGES);re.pixelStorei(Q.UNPACK_ROW_LENGTH,qe.width),re.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,qe.height),re.pixelStorei(Q.UNPACK_SKIP_PIXELS,Me),re.pixelStorei(Q.UNPACK_SKIP_ROWS,Se),re.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ye);let Tn=w.isDataArrayTexture||w.isData3DTexture,qn=S.isDataArrayTexture||S.isData3DTexture;if(w.isDepthTexture){let Je=Ie.get(w),mt=Ie.get(S),jt=Ie.get(Je.__renderTarget),et=Ie.get(mt.__renderTarget);re.bindFramebuffer(Q.READ_FRAMEBUFFER,jt.__webglFramebuffer),re.bindFramebuffer(Q.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let At=0;At<ge;At++)Tn&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ie.get(w).__webglTexture,U,Ye+At),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ie.get(S).__webglTexture,ae,ht+At)),Q.blitFramebuffer(Me,Se,Me+xe,Se+ce,ve,Le,ve+xe,Le+ce,Q.DEPTH_BUFFER_BIT,Q.NEAREST);re.bindFramebuffer(Q.READ_FRAMEBUFFER,null),re.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||Ie.has(w)){let Je=Ie.get(w),mt=Ie.get(S);re.bindFramebuffer(Q.READ_FRAMEBUFFER,O),re.bindFramebuffer(Q.DRAW_FRAMEBUFFER,k);for(let jt=0;jt<ge;jt++)Tn?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Je.__webglTexture,U,Ye+jt):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Je.__webglTexture,U),qn?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,mt.__webglTexture,ae,ht+jt):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,mt.__webglTexture,ae),U!==0?Q.blitFramebuffer(Me,Se,Me+xe,Se+ce,ve,Le,ve+xe,Le+ce,Q.COLOR_BUFFER_BIT,Q.NEAREST):qn?Q.copyTexSubImage3D(Be,ae,ve,Le,ht+jt,Me,Se,xe,ce):Q.copyTexSubImage2D(Be,ae,ve,Le,Me,Se,xe,ce);re.bindFramebuffer(Q.READ_FRAMEBUFFER,null),re.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else qn?w.isDataTexture||w.isData3DTexture?Q.texSubImage3D(Be,ae,ve,Le,ht,xe,ce,ge,je,vt,qe.data):S.isCompressedArrayTexture?Q.compressedTexSubImage3D(Be,ae,ve,Le,ht,qe.width,qe.height,ge,je,qe.data):Q.texSubImage3D(Be,ae,ve,Le,ht,xe,ce,ge,je,vt,qe):w.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ae,ve,Le,xe,ce,je,vt,qe.data):w.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ae,ve,Le,qe.width,qe.height,je,qe.data):Q.texSubImage2D(Q.TEXTURE_2D,ae,ve,Le,xe,ce,je,vt,qe);re.pixelStorei(Q.UNPACK_ROW_LENGTH,St),re.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Xe),re.pixelStorei(Q.UNPACK_SKIP_PIXELS,jn),re.pixelStorei(Q.UNPACK_SKIP_ROWS,Ct),re.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ns),ae===0&&S.generateMipmaps===!0&&S.mipmapsAutoUpdate===!0&&Q.generateMipmap(Be),re.unbindTexture()},this.initRenderTarget=function(w){Ie.get(w).__webglFramebuffer===void 0&&be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?be.setTextureCube(w,0):w.isData3DTexture?be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?be.setTexture2DArray(w,0):be.setTexture2D(w,0),re.unbindTexture()},this.resetState=function(){Z=0,z=0,j=null,re.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var Oo=class extends si{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Nn;e.deleteAttribute("uv");let t=new ai({side:Bt}),n=new ai,s=new xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new at(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new us(e,n,6),a=new It;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new at(e,Ji(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let h=new at(e,Ji(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let l=new at(e,Ji(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let p=new at(e,Ji(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let f=new at(e,Ji(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let g=new at(e,Ji(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ji(i){return new gs({color:0,emissive:16777215,emissiveIntensity:i})}var Kn={p:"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",n:"ACN6BCN6ByN6CiN6DyN5EiN5FCN4FyN4HSh1ITRvHExiFWdHDXE5DHA6EHA6FnI0GXYpG3oVHnsDH3v5IHv3HXv4GXz5GXz+En76En76JHr3NXP3Qmz5TmT5YFP6aEn7bj/7cjf8czb9bz38bUH7bEP7akb8akX2a0UAbEP3bEP/aUf8a0X9bEL8aUf8akX8bEP9a0X/akX2akMUYTs5UDJVPSlnMBtzFQV99/J+3OF2x9Vpu8hbqrxBp7IttJoHrKEIyo0FRpYEZbQEbsEFfOcFfvQDfvUEffoUf/sCf/kIfwEIf/8Kfv0NfvwNfvwOfvsOfvkPfv8QfgASfv4Sff0UffsVffoVffsWff8WfQAXfP4afPwafvoRfPsdfPoZfP4afP4ZfPwafPsZffkUfPsbffwYfvwOfv4QfgEPegUidAY0bAdCZAZPWwZYUwZgSwZmRAdrPAhwNwhyOghxSAZpTwJjQAFtFwB96QB93gR69wd+Bwh/Ewl9PAdwXAFXT/9kFP99zP90n/5SmgFMughp3Ap54Qh73QZ62QN50QB2yP9ywQFuuwRrtQZmrQdgpQdYnAZOlAZCjAU0hgQjggAPgv4Rg/wTg/kUg/sYgvoQg/sYhPsag/0ZhP0ZhPkbhP4chPoag/oYhP0Zg/8Yg/8Xg/kVggATg/oTgvoSgv4SggAQggEQgvoPggANgvwLgfwJgQAIgQAHgQAGgfkEgfsJgvv1gfYCgvQDhOYAkMb0lb0PuJcELIkAV6YUW6j+WbAsVb1CSMRVNdFpIeF3B/R+6Qd9zxxywSpmrzNUnz02mEQYlUT8lEP8lEP8lUX7l0b7lEP6lUT6lkYClUX4k0EBlUT3lUX8lUT8lUT8k0H8kT78jjj8jjj7kj/6mUr9oVP2s2X6vmz5zHP53Hr47X357X356H356H3543v34Hrz3Xr74nsH5HkZ5XYo6nI08HA68nA68HE46WdG40ti3zNw5Sd26iR47CR47iN58iN59iN6+SN6/CN6iQMrjwU6lwZHnwZSqAZbsAZitwVnvQNswwFvywBz1gF43AR64Ad74gh7zgh1pwNamABJsAJj7QR+NQJ0WwBZUQJiJQZ5Cgh+AAd/5wV83QJ6/wJ/LwJ2TAJmTQRlQQdtNwhyOQhxQAdtSAZpUAVjWAVcYAVTaQZHcQY6eAMqh/8njQM1kgRAmgRMowRWrAVfsgVkuARovgJsxQFx0AB22wJ64QV74gh72wd5ugNqnABOoQNUywdzEAd+SwNmWwBZPgFvFgZ9BQh/8gV+3QJ67AN9GgV8QgRtUANjSQRoPAZwNwdyPAZwQwVrTANmVANfXQNXZgRMbgQ/dAM0ef4miv8ujwI6lgJGnwJRqANbrwNitANmuQNpwAFuygBz1wB44QJ75QZ84Qh7zAV0qAFbmgFMsgVk6gl9LwZ2VwFcUgBhLAN3DQh++gZ/4gJ74QF7BQR/MQR1SwNmTgNkQwRsOAZyOAVyPgRvRwJpUAJjWQJbYgJRawNFcQM6dgEwif4tjgA4kgE/mgFLowJXrANfsgNktgNnuwJrwwFw0AB13gB65wJ95gZ82QZ5uQJpnQFQogNWzAdzCwh+RwNpWgBaQwFsHQV8Agd/6QN93AF68gN+HQR8QQRtTwNjSgNnPQRvNgRzOgNxQgJsSwJmVQFfXgJWZwNKbgM/cgE3dv4ujf41kAE7lQFFngJRqANbrwNitANmuAJpvgFtyAFy1wB45QF86wN94gV7yQNyqAJbnANOswZl6Qd9KwV4VAFfUv9hMQF1DgV+8gR+3gF65QJ8CQV/MQR1SwNnTgNkRANrOANyNwNyPgNvRgJqUAJjWgJaYwJQawJFcAI7dP81i/4xjwA7kgE/mgNLowNWrAJfsgJktgJnugJqwgJvzgF13gB66wF96gN91wR4twJonwJSpAVYzAZ0CQV/QQRtVwBdRQBrIAN7/gR/5AJ83gF69gN/HwR7QQRtTwNkSgNnPQNvNgNzOgJxQgJtSwJnVQJeXwJUZwJKbgJAcQA7df4yjv84kQE9lQJFngNRpwJbrwJitAJltwJovQJsxwFx1QF45gF87gJ+4wN8xwJyqgFdnwNStQZm6AZ9JQd5TwNjUQBiNAJ0DgN+7QJ+3QF66QJ9DAN+MgR1SgRnTgNkQwNsOAJyNwJzPQJvRgJqUQJiWwJYZANPawJEbwE9cv85jv03kQA+kwJBmQNLowNWqwJfsgJktQJnuQFpwAFuzQF03gF67AF97AJ91wF4uAFpogFWpwRazAd0Bgh/PgVvVAFfRQFrIQN7+wN/4QJ74QJ7+wN/IQN7QQNtTgNkSQJoPAJwNgJzOQFyQQFtTAJmVwJdYANTaANJbQJBbwA+cv44kP47kgFAlgJGngNQpwNargJhswJltwJovAFrxQFw1AB35gF87wF+5QF8yQFyrAFfogJVtgVn6Ad9JAZ6TQNlUAJjNQJ0DgN+6gJ93QF67QJ+EAN+NAN0SwNnTQNlQgJtNwJyNgFzPQFwRwFqUgJhXAJXZANOawJFbgFAcP88jfw3k/9BlAFDmgJLogNVqgJdsQJjtQJmuAJpvwJtywFz3QB67QF+7QF+2QF5ugFqpQJYqARczAZ0BgZ/OwVwUgNhRQFrIgF6+gF/3wF74wF8/wN/JQR5QwRsTgNlSAJpOwJxNQFzOQFyQgFsTQFlWAJcYAJTZwJKbAFCbf9Bcv04kf09lABDlwFHnQJQpgJZrQJgswJltgJouwJrxAJw0gF25QF88AF+5wB8zAB0rwFipANYuAZo6Qd9IgZ6SgNnTgFkNAB0DQB+6QB93QF68AJ+FAN9NwVzSgNnTAJmQAJtNgFzNgFzPQFvSAFoUwFgXQFXZAJOagFGbABCb/49j/07lf5ElgBGmgFMoQJVqQJdsAJitQJmuQJpvwJtygJz2wF57AB97gB+3AB6vQBsqAJbqwRezgZ1BwZ/OQVxTwJkQgBtIAB7+QB/4AF75AJ8AgN/JwR5QgNsTAJmRgFqOgFxNQF0OQFyQwFsTgFkWQJaYQJSZwJKawFEawBEcf47kv4/lv9GmABJngJRpQJZrAJgsgJktgJouwFqwwFv0AF24wF87wB+5wB9zQF0sQJjpwNbuQVp6gZ9IgZ6RgRqSgFnMgB1DQF+6gJ93gF68QJ+FQN9NgNzSQJoSgJnPwFuNgFzNgFzPQFvSQJoVANfXgNWZAJOaQFHawBEbf5CkP47lv9GlwBHmwFNogJVqQNcrwNitAJmuAJovgFsyAFy2AF56gB97gF+3QF6vwJtqgNerQRgzwZ1Bgd/NgVzSwJnQQFtIQF7+gF/3wF75QJ8AwJ/JwJ5QgJtSwJmRQJrOQFxNQFzOgFxRAJrUANjWQNaYQJSZwFLagBFav9GcP48k/5Cl/9HmQBKnwFSpgJZrAJfsQJktQJnugFqwgFvzwF14QB77wB+6gF90AF2tANmqQRcuQVp6AZ9HgV7QgNsSAFoMgF1DAF+6QB93wF79AJ+FwJ9OANySQJoSQJoPQJvNQFzNwFzPwJuSwNmVQReXQNXZAFPaQBIagBGbP5Dkv0/l/9ImABInABOogFWqQJcrwJhswJltwJovQJsxwFy1wB46QB98AB+4QB7xAFwrQNgrgRhzQZ0AQV/MgN1SAJoQAFuHwF7+AB/4QB76AJ9BgN/KgN4QwNsSgJnQwFsOAFyNQFzOwJwRgNqUQRiWQNbXwJUZgFLagBHaf9Ibv9Alf5EmP9ImQBLnwFSpgFarAFfsQFktQJnuQJpwAFuzQB03wB77wB+6/991AB3uABoqwJeugVq5QZ8GwR8QQJtRwFpMQB1CgB/6QB94gF79gJ/GgR8OANySAJoSAJpPAFwNQFzOAFyQgJtTQNlVQNeWwJZYgFQaAFIaQBIa/5Ekf09mP5JmQBKnAFOowFWqQFcrgFhtAFmtwJovAFrxQFw1AF36AB97wB+4f97xv9xsABjsANjzAZ0/gZ/MAR2RwJpPgBvHf989wB/4gB76gF9CQN/KwN3QgJsSQJoQgFtNwFyNgFzPgJvSANoUgNhWANcXgJVZgFMaABIZ/5KcP08lP1Dmf9KmgBMnwJSpgJZqwFesQFktQFnuQFpvwFtzAF03gF67QB+6/991f94uwFrrgJhuwVr4wZ8GQV9PwNuRQJrLgB2CAB/6QB94wB8+gJ/GwN8OQNySAJpRgFqOwBwNgFzOgJxRAJrTgNkVQNeWgNZYgJRZwFKZ/9KbP5Ckf09mv5Lmv9MnQFQowJWqAJbrgJhtAFmtwFouwFrxQFw1AF35gF87gB+4/98yQFzswJlswRlzgZ1/gZ/LwV2RQNrOwJwHAF89gB/4wB87gF+DAN+LAN3QgNsSAFpQABuNwByOAFyQAJuSQJoUgJhWAJbXgNVZQJNZwBLZv9Lb/89lP5Dmv9MnP9OoABTpQFZqwJesQJjtQJnuAJpvwJtzAF03QB66wB96wB92AB5vgJssQNjvgVs5Ad8FgZ9PARwQgJsLAF3BgB/6P995gB8/wJ/HgR7OQRxRgNqRAFsOwBxNwByPAFwRQFrTgJkVgJeWwJYYQJSZQBNZv9Mav5Fkf49mv9Lm/9NngBQowBWqAFcrgJhswJltwJouwJqwwJw0gF25P987v9+5QB8zAF0tgJntQRnzwd1+wd/KgV4QgJtOQBxGP998/9+5AB88wJ+EQN+LQR3QQNtRQJrPgBvOAByOQFxQQFtSgFnUwJhWQJbXgFVYwBQZf9NZv5Mbf5Blv5Gmv9MnABPoABUpgFaqwJfsQJjtQJnuAJpvgJtyQJy2QF56gB97P992/96wgFvtANmwAVu5Ad8EgZ+OANyQAFuKv94A/9/6AB96gF9AwN/IAR7OARyRANrQQFtOgBxOAByPQFvRgJqTwJjVgJdWwFYYAFTZABOZf9Nav5Gk/5Bmv5MnP9OnwBSowFXqQFdrgFhswFltwJouwJqwgJvzwJ14QF77QB+5v980P92uwFruQRp0QZ2+wZ/JwV5PgNvNgFzFgB98wB+5gB89gF/EwN+LgR2QANuQwJsPAFwOAByOwFxQgJsSwJnUwJgWQJbXgFWYgBRZP9OZf5Mbf5Alv9Gm/9NnQBQoQBVpgFarAFfsAFjtQJnuQJpvgJsxwNy1wJ45wF86/993f56xwBxuQJpwwVv5AV8EQV+NQRzPQJwJwF5AwB/6QB97AB9BgJ/IgR6OARyQgJsPwFuOQByOQFxPwJuRwNpTwNjVgJdWwFZXwBUY/9QZf5Oav5Gkf4+m/9NnP9PnwBSpAFXqQFdrgFhswFltwJouwJrwgNvzgN13gF66QB95v580/53wABtvANr0QZ2+QZ/JAV6PANwMwJ0FAB98gB+5wB9+QF/FgN9LwR2PQRvQAFtOwBwOQByPQJvRANrSwNmUwNgWAJbXQFXYQBTY/9PZf5Nb/09lP5EnP9OngBRogBVpgFaqwFfsAFjtQFnuQJqvwJtxwJy1AJ34wB86f993v56yv9zvgJsxQVw4wd8DwZ+MwN0OgJxIwB6AP9/6f997wB+CwJ/JQR5NwRyPgJvPQBwOQBxOwFwQQJtSANpTwNjVQJeWgFaXgBVYv9RZP5ObP1Dkf09m/9Nnf9QoABTpAFYqQFcrgFhswFluAFovAJrwgJvzAJ02gF55gB85P581f54xQFwwQRu0gZ2+Ad/IgV6OQJxMQB1EP9+8v5+6gB9/gJ/GwN8MQR1OwNxPAFwOgBxOgBxPgFvRQFrTAJmUgJhVwJcXAFYXwBUY/9QZP9Ob/89lP5CnP5On/9SogBWpgFaqwFesAFjtgFnugFqvwFtxgJx0gJ23wF75v983/97zgB1wwNwyQZy4wh7Cwd+LgR2OAFyIQB7/v9/6/999AF+DwJ+KQN4NwNyOwJwOgFxOgBxPQBwQgFsSQFoTwFjVQFfWQFaXQBWYQBSY/9Pav5HkAA7m/5Nnv5Rof9UpQBYqQFcrQFgswFluAFovQFswgFvywJz1wF44gB75P982f95ygJzxgVx1Qh39Qh+HAV8NQJzLgB2Dv9+8f9+7QB+AgN/HgR7MgR1OQNxOgFxOQByOwBwQABuRgFqTQFlUgFhVwFcWwBYXwBVYv9RZP9Obv5Alf5Fnf5PoP9TowBXpwBbqwFesAFitQFmugFqwAFuxgJx0AF23AB64/984P570wB3yQNyzQZ04wl7Bwd/KQR4MwF0Hv97/f9/7f9++AJ/EgR+KQV4NgRzOQJyOAByOgBxPgBvQwBsSgFoUAFjVQFfWQBbXQBXYP9TY/5Pav5Gkf49m/5Nnv5Rov9VpQBZqQBdrQBgsgFkuAFovQFswwJvygJz1QF43wB74/983P560AB1zAR01wd48wh+GAZ9MAJ2KgB4DP9+8f5+8v9+CAJ/IAV7MAR2NgJzNwFyOAByPABwQQBtRwBpTQBlUgFhVwBdWgBZXv9VYf5RZP5Obf1BlP5Cnf5PoP9TpP9XpwBbqwBfsABjtQFnugFqwAFuxgJxzwJ12QF54f974P572P940AF10wV24gd7Awd/JQR6MAF2HP98+/1/7v5+AAB/GAN9KQR4MwN0NgFzNwBzOgBxPwBvRABrSgBnUABjVQBfWP9bXP9YYP5UYv5Qav1Hjv03mv5Mn/9Sov9WpgBZqQBdrgBhswBluABovQFswwFvygFz0wF33QB64f973f961QB40wN32gZ58Ah+EgZ+KwJ4J/95Cvx/8f1++AB/EAN+IwR6LgN2MwJ0NQBzOAByPP9wQf9tR/9pTf9lUv9hV/9dWv9ZXv5WYf5SY/1PcP08kv4/nf9Pof9UpP9YpwBbqwBfsABjtQBnugBqwABuxgBxzgB11wB43/974P972v951gJ42AV55Qh8AAl/HQZ7KQB4GPx9/Px/9AB+BgN/GwR8KQR4MAJ2MwF0NgBzOf9xPv9vRP5rSv5nUP5jVf5fWP5bXP5YX/5UYv1RbP1Cjv04mv5Mn/9So/9Wpv9Zqf9drv9hs/9luP9ovf9swwBvygBz0gB32/954P973v962QF52AN53wZ78gh+DQh+IQR7H/57Cvx/+P9//wN/EgR+IwR6LAN3MAF2MwB0N/9zO/9wQf5tR/5pTf5lU/5gV/5dWv5aXf5WYP1TZP1Pcv05lP1Dnf1Pof5UpP5YqP5bq/5fsP5jtf5muv9qwf9uxv9xzgB11gB43f964P973gB62gJ53QR66Qd9/wh/FQZ9HgB7FP19AP1//AF/CgN/GwR8JwN5LQJ3MQB1NP90Of5yPv5vRP5rSv5nUP5iVf5fWP5bW/5YX/1VYv1RbPtCjP0zmvxMn/1So/5Wpv5aqf5drf1gsv1kuP5ovv5sxP9wyv9z0gB22v953/974P973gB63QN64wV89Ad+CQd/FwN9GP59Cfx//v5/BAJ/FAR9IgR6KQJ4LgF3Mf91Nv5zO/5wQf1tR/1pTf1lU/1gV/1dWv1aXf1XYPxUZPtPb/49k/pBnvtQov1VpP1Yp/1bq/1esP1itf1mu/1rwf5uyP5yzv911f943P964P974f973wF74AR77AZ9/wd/DgV+FgF9D/1+A/1/AgB/DwN+HAR8JQJ6KgF4LgB2M/90OP5yPv1vRPxrSvxnUPxiVfxeWfxbW/xYXvxVYftSa/pEjvY4nPhOoftUo/tXpvtZqftcrftgsvtkuPtpvvxtxf1wy/5z0v522f953v964f974gB74QN75wZ89gd+BgZ/EAN+Ef9+Cf1/BP9/CgJ/FgN9IAN7JwF5KwB3MP92Nf50Ov1xQfxtR/tpTftlU/tgV/tcWvtZXftXX/pUY/hPcPU7l+9FofdTovlWpPpYp/pbq/pesPlitvpnvPprwvtvyf1yz/511f543P564f974/984wF85gR87wd+/Qd/CQV/DgF+DP5+B/5/CAF/EAJ+GwJ8IwF6KAB4Lf93Mf51N/1zPfxvQ/tsSfpnUPljVfleWPlbW/lYXflWX/hUaPJInNhDpPJWo/hWo/hWpvhZqfhcrfhgs/hluvlpwPpux/txzf100/532f553/564/985QB85gJ87AV99gZ+AQV/CQN/CwB+Cf5/CP9/DQF+FgJ9HgJ7JQB6Kf94Lv12M/x0OftxP/puRflqTPhlU/hgV/hcWvhZXPhXXfhWXPNWY91IssZSsOlgp/daovpVpPdXqPZbq/desPdit/dovvlsxPpwy/tz0fx21v543P564f575f985wB96wJ98gR++wV/BAN/CAF/Cf9/Cf5/DAB+EgF+GgJ8IQF7Jv95Kv14L/x2NftzO/pwQfhtSPdoT/djVfdeWPZbXPdXXvlWWvhaUetgT8VPqK0nWLs8Taw4BKJV09Nut+9mpftZoPpTpfZYqvVdrvdgtPhlu/hrwvlvyPpyz/t11Px32v153/575P585/996wF98AN+9wR//gN/BAF/B/9/Cf5/C/9+EAB+FwF9HQB8Iv96J/15K/x3Mft1N/pyPflvRPhrTPhmUvdhVvVdW/ZYYPtUXPxYS/JmLNZv/6RXtq09p7o6QMtgT8VQU79HQrdRE75r4Nh0t/BnovxVn/pRp/VarfZgsvhkuPlov/ptxvpxzPt00vx22Px43f164v575v586gB97wF+9AN++gN/AAJ/BAB/B/9/Cv5/D/9+FAB9Gf98Hv57I/16KP14Lvx2NPt0OvpxQPptSPlpTvhkUvVgWfVaYfpRX/1US/RlItx17sBsv7dRrb5GscJNL9lvPtJlScpZTcRRP79ZGsRt5tl2tfBmnvxRn/lRqvVdsfdjtfpnvPtrw/xvyfxzz/111f142/554P575f586f997gB+8gF+9wJ//AF/AQF/BQB/Cf9/Df9+Ef9+Fv99G/98IP57Jf55K/14MP11NvxzPfxvRPtrSvpnTvZkVfRdYvlQY/1QTvJjH9t16cdvwr9as8NQtslXws5jzddtGul6KeB0NddsQs9hSMdYPcNdHcdu5dl2sfFinPxOofhUsPVitvlnufxpv/1txv5xzf500/932P953f964gB85wB97AF98AF+9QF++QJ//gF/AgF/BgF/CwF/DwF+FAB9GAB9HQB8IgB6KP95Lf93M/50Of5xQP1tRvxqSfhoT/RjYPhTZv5LUvNgIdp158hvxMReuMdYvc5fyNZq1d5z5Oh69QJ+Bft/E/B9IOZ4Lt1xO9RoQcxgOcdiGslw4dl1rfFfmvtMpvZZuPVou/tqvP5sw/9vygBz0AB21gF42wF64AJ75QJ86gJ97gN+8wN+9wN//AN/AAN/BAN/CQN/DQN+EQN+FgJ9GwJ8IAJ7JQF6KgF4MAB2NgBzPf9vQ/5sRPprSPVoW/hYaP5JV/RcJNt068pxyMdjv8xgxdNn0Nxw3eV36+98+fp/CQF/3hN57gx9/AF/C/Z+Gex7J+N1MtpvONJoMsxoFcxy3tp0qfJbmvpMr/VhwPduv/5twAFuxwJxzQJ00wN32AN53gR64wR75wR97AV98AV+9QV++QV//gV/AgV/BgV/CwV+DwV+FAV9GAR9HQR8IgN6KAN5LQN3MwJ0OQJxPwFuQP1uQfdtVPlfZ/5KWvRZKNtz78xzz8tox9Fnzdlu2eJ15ut78/V+Av9/EQt9IRJ5vCtiyCNt1xt15hB79QV+BPt/EfJ9Hel5KeB0MNhuKtFuDtB1195zpPRXnvtRuvdqx/pxwgFvwwRwygRz0AV21gV42wV54AZ75QZ86gd97gd+8wd+9wd++wd/AAd/BAd/CQd/DQd+EQd+Fgd9GwZ8IAZ7JQV5KgV4MAR2NgRzPANwPABwOvpxS/pmY/9PW/dYK99z9dB119Buz9du1d9z4eh57vF9/Pp/CgV+GQ98KBp2NiFuQypjqjdMtjBbwiln0B9x3xV57Qp9+wB/CPh+Fe98IeV4J910Idd0Btd40ORyovdVp/xaxvlxy/5zxARwxwZxzQd00wd32Ah43gh64wh75wl87Al98Ql+9Ql++Ql+/gl/Agp/Bgl+Cwl+Dwl+FAl9GAl8HQh7Igh6Jwd5LQd3MwZ0OQZxOgRxNf5zQPptXv1WXfhWL+Vz+9d44NZ02dx03uV36e189vZ+BAB/Egp9IRR5Lx5yPCdpSS9dVTZNl0MYnkAypztFsTRVvSxiyiNt2Bp25hB78wd+Af1/DfN+Gep7H+N4GN54/t97x+two/lWs/xlz/11zQJ0xgdxyghz0Al11gp32wp54Ap75Qt86gt97gt98wt+9wx+/Ax+AAx+BAx+CQx+DQx+EQt9Fgt9Gwt8Hwp7JQp5Kgl4MAl1NglzOQdxMgJ1NPx0UvphXvdVNulxAt566d144uJ45+p68vN9/vx/CwZ+GRB8Jxl2NSNuQSxkTTNXWDpHYEA1aEIgl0QWnUIspD0/rTdQuC9exSdp0h5y3hV57Ax9+QJ/Bfd/Eu99F+l7EOR79eV8v+9sp/tbwf9u1QF3zAV0yQlyzQt00wx22Ax43g164w175w187A598Q599Q5++Q5+/g5+Ag5+Bw5+Cw5+Dw59FA59GA18HQ17Ig16Jwx4LQx2Mwt0NglyMgV1KwF3Qf1tWvhZQu1rDOV78eR76ul77vB9+fd+BwB/FAp9IBR5Lh1zOydqRy9fUTZRWzxBY0EvaUQYlkQTm0MnoT84qjlKtDJYvytkyyJu2Bp25BB78AV+/vx/DPR+D+99COt96ut7ufRpsv5kzwF11gN4zQd0zQt00A511Q932w954A965RB76hB87xB98xB99xB+/BB+ABB+BBB+CRF+DRB9ERB9FhB8GxB7IA96JQ95Kg93Lw51Mwt0Mgh1KAV4MQJ1TvxkSfBnGul6+ep98+999fV+/fx/DgR+HA57Jxh2NCFvQCplSzJaVThMXj47ZEIqakMVmEcPmUUdnkAypjtEsDVTui5gxiZq0B1y3BN46Ap8+AJ/Bvp/B/R+/+9+3u15ufZpwQBu2AN51QZ30Ap10Q510xF22BF33RJ54xJ65xJ77BJ88RN99RN9+RN9/hN+AhN+BhN9CxN9DxN9FBJ8GBJ7HRJ6IhJ5KBF3LBF2Lw51MAp1KQd4JgV5PP9wSPVoJ+13A+5+/PN+/ft/AwJ/FAp9JBJ5LhpzOiNrRS1gTzVUWDtGYUA0ZkUfZ0gRl0MWnEEsoz0+rDdNtjBbwCllyCFt1Rh14hB68Ql+/QB//vd/8/B90+91wPpu0gR22wd51gp41A521BJ21hN22hR44BR55RV66hV77hV88xV99xV9/BV9ABV9BBV9CBV9DRV9ERV8FhV7GxR6IBR5JRR4KhR2LBJ2LQ52Kgp3Iwd6LAR3P/puMfF0D/F9BPZ/Bv9/Cwh+GhF7KRd2MxxxQCRnTC5bVDdPXD1AY0EuakIYlkQTm0MmoD83qDlIsjJWuythwiRpzxxy3RV46g588gN+8/l+5/J80PV1zgF12gh52wp52Q541xJ31hV22BZ33Rd44hd55xd67Bh78Rh89Rh8+Rh9/hh9Ahh9Bhh9Cxh8Dxh8FBd7GBd6HRd5Ihd4JxZ3KRV2KRJ3KA54JAp5Iwl6MgJ1Mvd0GvN8Dvh+DwF+Ewt9IBV5LBx0NiBuRidjUi9VWDhIXz45ZEIpakMVl0YQmUUenUAvpDpBrjNSti1dvSdlyyBv2Rp24RB66AV96Pt93vd61f132gZ53gt63Q553BJ42RV32Bh22xl33xp45Rp56Rp67hp78xp89xp8+xp8ABp8BBp8CRp8DRp8Ehp7Fhp6Gxp5IBl4JRl3Jxh2JxZ3JRJ4Ig55IAt6Jgd5LP13Ifd6GPp9GQN8HA17Jxh3MCBxOiVrSyxdWDNNXTlBYj8yZ0UeZ0gRlkMVmj8poDs6qjVNsy9ZuithxyVr0Rxy1hJ33Qd63/973f163QN64Qp74g964BN53hZ42xl32ht23Rx34hx45xx57Bx68Bx79Rx7+Rx8/hx8Ahx8Bxx8Cxx7EBx7FBx6GRx5Hhx4Ixx3Jht2JRl3Ixd4IBN5HQ97Hgp7IwN6I/16IP57IwV6JxB4LhpzNiJuPilnTzBXXDZFYTw4ZUArakIYlkIXmEEinD0ypjhFrzNTti5dwSdnxx1uzBNy0wl22wN54AN75Qh85w985RV64hh53xp43Bx33B123x535B546R557h568x579x57/B57AB57BB57CR57DR57Eh56Fx55HB54IR53JB12JBx3Ihp4Hhh5GhV7GA98Gwl8IQN7JgN5LAl3MhJzNxxvOyRrQytjUzNRYDg+ZD0wZ0EkakMSl0YPl0MYmkApojw8qjZMsi9YuShivR1oxBRuzg502gt55Ax77BF87Bd76Bp64hx43x133R133h924SB35iB46yB58CB69SB6+SB7/iB7AiB7ByB7CyB6ECB6FSB5GiB4HyB3Ih92Ix52Ih13Hhx4GBp6Exd7FBF8HA17Jwt4Mg50OxRvQR1qQydlSTBcVzdLYjo4aD4oaEMdakUPlUMRmEEhnT00pTdGrDFRsCdath5ivxpqzBhx2xh36Rt68B177h965x954R533h533h534CB35CF36CJ47SJ58iJ69yJ6+yJ6ACF7BCJ6CSJ6DiJ6EyJ5FyJ4HCF3ICB3Ih93Ih53IB53Gh94Eh56EB17Fxt6JBh3MxhyQBprSR5jTSddUjJTWzpDZD0xaj4gakQRa0QJlEIOlkAbmj0soDg9oy9JqCdTsiVdviVmzidu4Cpz7St28Cl36yZ34yJ33h923h534B934yF35iJ46yN47yN59SN6+SJ6/iJ6AiN6ByJ6DCN6ECN5FSN4GSJ4HSF3IB93Ih53Ih92HiJ3FiV3ECh3Eyp2Hyp0MCdvQCVnTSVeVShVWjFLYDo8Zz4pa0AYbUEKlEEMkz4UlTslmTQ1ni5Cpi9NszJYwzZh1Tpo5Dtt7Dhw6jJz4yt03SZ03SJ13yF24yJ35SN36SN47CN4EyN4FyN4GyN3HSJ3ISB2IyJ1IyV0Hit0FjJzFDdxGzttKjppPDZiTDJZWS9OYDFDZjc1ajwjbT8QbUEGkDkPkjcgljQunTY6qT1GuURRy0lZ20tg5Uhl5kJq4Tlt3DNv2i9w3S5x4zBy4zJx5Sd2Gyd2HTJxHTByIi5xJS9wJTNuIDltGkFqG0hlJEtgNEhaRkRSVj1HYjc8ajUubjcfcTkOjzgMkDgWljwloUUxsE49wlVH0llO3VdV4FNb3U1f20ph3kth4k1h5lBf51NdGFJeGVBfH01gI0phJElhIkxgIFFcIldWLVhQPlVITk89XkYyaTwmcDgXcjcMkz8Om0oYqlYlul4wyWM51mRB3WRG4GNJ4WRI5mZH7GhG8GlG7mtCD2xCEWlFFmdHGWVJHmRJIWJKI2JIKWRCNmM6Rl8wVlYmZEoZbT8OpVgMtmYSwmsc0W8p3XEv53Mx63Mx7HQw73Qy8XI28nA6DXE5D3I3EXMzE3QxFnMwG3EzI3AwL28pPWwdSWYTXFYOy3MO3HgV6nob73sd7Xkh7Hcn7XUu7XI1EnI1E3UuE3coEnkhEHoeFnodJXgVNHMN6HwI8n4K7H0Q6XoY6Hkg53YpGXUqGHghF3oaFH0PDn4MGHwI53wH53wM5HoT43kaHHgdHXoTGXwNGXwJ4XsGH3sJADGLBzKMEzWOHziSKDqXLj6bNUKiNEqnOE+tLlmzK1+4Ime9I2zHJ2/RJXDQHnPSH3XaIXjoIXrwH3v5IHv3HXv4GXz5GXz+En76En76JHr3NXP3Qmz5TmT5YFP6aEn7bj/7cjf8czb9bz38bUH7bEP7akb8akX2a0UAbEP3bEP/aUf8a0X9bEL8aUf8akX8bEP9a0X/akX2Zz/YXjfAUi2qPSKWLRKLFPyD9umE3NeNycedtb2yqbjFqazatJoHrKEIyo0FRpYEZbQEbsEFfOcFfvQDfvUEffoUf/sCf/kIfwEIf/8Kfv0NfvwNfvwOfvsOfvkPfv8QfgASfv4Sff0UffsVffoVffsWff8WfQAXfP4afPwafvoRfPsdfPoZfP4afP4ZfPwafPsZffkUfPsbffwYfvwOfv4QfgEPfwH8fAHldgTSbwbDZwi2XgirVgijTQicRgiWPwiSOAiOMgeLLAeJJweHIQeGHAeEFweDEgeDDgeCCQeCBAeBAAeB+weB9weC8geC7geD6QeD5AeE3weG2QeH1AeJzgeLyAiOwQiSugiWswicqgijogirmQi1kQXDigPShADkgQD7ggAPgv4Rg/wTg/kUg/sYgvoQg/sYhPsag/0ZhP0ZhPkbhP4chPoag/oYhP0Zg/8Yg/8Xg/kVggATg/oTgvoSgv4SggAQggEQgvoPggANgvwLgfwJgQAIgQAHgQAGgfkEgfsJgvv1gfYCgvQDhOYAkMb0lb0PuJcELIkAV6YUW6j+W7DaV7fHR8GrOs2bIteNBuqD7/2C1w+JwhuUriqooDjCmULflUT8lEP8lEP8lUX7l0b7lEP6lUT6lkYClUX4k0EBlUT3lUX8lUT8lUT8k0H8kT78jjj8jjj7kj/6mUr9oVP2s2X6vmz5zHP53Hr47X357X356H356H3543v34Hrz3Xr73Hjs2nbj3Xbf3nTa3HHT3W/O3mvF3Ga901+50lqzylGuzEuoykOi0j+c2jmV4DSR7DKN+TGLgv3xhgDbjQPKlQa8nQiwpgmnrgmgtgmZvQiUxAiQywiN0QiK1giI3AiH4QiF5giE6wiD8AiC9AiC+QiB/giBAgiBBwiBCwiCEAiCFQiDGgiEHwiFJAiGKQiILwiKNQiNPAiQQwiUSgmZUgmgWgmnYwmxawe8cwTLegHcfv3ygfr7hPzkiv7RkQHCmgW1ogerqQmjsQqduQmXwAmTxwmPzgmM0wmJ2QmH3gmG5AiF6AiD7QiD8giC9wiC+wiBAAiBBQiBCQiCDgiCEwiDFwiDHAiEIQiGJwmHLAmJMgmMOQmPQAmTRwmXTwmdVwmkXwisZga1bgLBdv/RfPzkf/n6gvryh/zajv7IlwC5nwOupwemrgmgtQqavAqVwwqRygmN0AmL1gmI3AmH4QiF5giE6weD8AeC9AeC+QeB/geBAgeBBweBCweCEAeCFQeDGgiEHwiFJAmHKgmILwmLNgmNPAqRQwqVSwqaUgmfWgemYQSuaQG4cf7FefzZfvrzgfv5hfzhi/3Pk/++nQGxpQSnrAahsgicuQqXwAqTxgmPzQiM0wiJ2AeI3geG4waF6AWD7QWD8gSC9wSB+wSBAASBBQSBCQSBDgSCEwWDGAWDHQaEIgeGJweHLQiJMwmMOQmPQAmTRwmXTQmbVAehXASoZAKxa/+8dP3Me/vhf/v8gvrwiPzXkP7EmQG1ogOqqgWjsAadtwiZvQmVwgiRyQeOzwaL1QWJ2gSH4AOF5QOE6gKD7wKC9AKC+QKB/gKBAgKBBwKBCwKCEQKCFgKDGwOEIASFJQWHKwWJMQaLNgeNPAiRQwiUSQiZTwedVgWjXwOrZgG1b/7Bd/zVfvrxgv31hvvejf7LlgC7nwKupwSlrgSftQaaugeWvweTxAaQywWN0QOK1wKI3AKG4gGF5wGD7AGD8QGC9wGB/AGBAAGBBAGBCQGBDgGCFAGDGQGDHgKFIwOGKAOILgSKNAWMOgaPQAaSRgeWTAaaUQWfWQSlYQGvav+5cv7Jevzef/33g/vrif3SkgDAmwGzowKpqwSisgWcuAaXvQaVwQWSxwSPzgOL0wKJ2QGH3wGF5AGE6QCD7gCC9ACC+QCB/gCBAgCBBgCBCwCBEQCCFgGDHAGEIgGGJgKHLAOJMQOLOASOPQWRRAWVSQaYTgWcVAShXAKoZQCzbf+/dv7Rff3rgvv2h/zbj/7HmAG4oAKtqASlrwWetgWZuwWWvgSUwwORywKN0AKK1gGI3AGG4gCF5wCE7ACD8QCC9wCB/ACBAACBBACBCACBDgCCFACDGQCDHwCFJQGGKQKILwKKNQONOwSQQQSTRwWXTAWaUASeVwOjXwGsaQC4cf/Hef7bfvz1g/vpi/3Olf+8nQKwpQOnrAWhswWbuAWXuwSVvwKTxwKPzQKM0gGK2QGH3wGF5ACE6QCD7gCC9ACC+QCB/gCBAgCBBgCBCwCBEQCCFwCDHAGEIwGGKAGHLAKJMgKLOQOOPgORRASVSQSYTgScUwSgWgOmYwGxbf++df7Qffzogvr1iPzXkf7CmgC0owKqqgSjsASetgSZuQSXuwOVwgKRygKNzwGL1QGJ3AGG4QGF5gCE7ACD8QCC9wCB/ACBAACBBACBCACBDgCCFACDGgCEIAGFJgGHKgKIMAKKNgONPAOQQgOTRwOXTASaTwSdVQOiXQKqZwC2cf7GeP3Yfvz1g/vqjf3Ll/+5nwGtpwKlrQOgswSbtwOYuQOXvgKUxwKPzQKM0QGK2AGH3gGG4wCE6QCD7gCC9ACC+gCB/wCBAgCBBgCBCwCBEgCCFwCDHQCEJAGGKQGILQKJMwKMOQOOPwOSRQOVSgOZTQObUQOeWAKkYQCubP+8df7Off3pgvz1if3Ukv/AnACypAKpqwKisAOdtQOZuAOXuwOWwgORygONzgKL1QKJ2wGG4QGF5gCE7ACD8QCC9/+B/QCBAQCBBACBCACBDgCCFQCDGgCEIQCFJwGHLAGJMAKLNgKNPAOQQgOTRwOXTAOaTwOdUwKgWwGnZgC0cP/EeP7Vfv3yg/7ojf/JmAC3oAGsqAKlrgOfswObtwOYuQOXvgOUxgOPywKM0QKK2AKI3QGG4wCE6QCD7gCC8/+C+v+BAACBAgCBBQCBCv+BEgCCGACDHQCEJAGGKgGILgKKNAKMOgKPPwOSRQOVSgOZTQObUQOeVgOjXwKsav+7dP7MfPzmgv3viv7RlP++nQGwpQKoqwOhsQOdtQOZuAKXvAKVwgORyAOOzgKL1AKJ2gGH4ACF5gCE6wCD8P+C9v+B/f+BAgCBAwCBBwCBD/+CFgCDGwCEIQGFJwGHLAGJMQKLNwKNPAKQQgKTRwKXTAKaTwOdUwOgWgOmZAGxb/7Cd/3Uff/shf7fj//GmgG1ogKrqQKkrgOfswObtgKZugKWvwKTxQKQywKN0QKK1wGI3ACG4wCE6QCD7QCC8/+C+v+BAf+BAwCBBACBCv+BEwCCGAGDHgGEJAGGKgGILwGKNAKMOgKPPwKSRQKVSgKZTgKbUQOeVgOjXgKqaAC3c/7Ke/3ig/3ri/7PlQC8nwKupgOmrAOhsQOdtAKauAKYvAKVwgKRxwKOzgKL1AGJ2QGH3wCF5gCE6wCD7wCC9v+B/v+BAwCBAwCBBQCBEACCFwCDGwGEIQCFKAGHLQGJMgGLNwGOPAKQQgKUSAKXTAKaTwKdVAKgWQKmYQGubAC+dv7Sff3shv3dkADDmwKzowOpqQOjrgOfsgKbtgKZugKWvwKTxAKQygKN0AGK1gGI2wGG4gGE6QGD7ACD8gCC+gCBAQCBBQCBAgCBCgCBFQCDGQCDHQCEJQCGKwGILwGKNQGMOgGPQAKSRQKVSgKZTgKcUQKeVgKiXQKpZgG1cQDGe//fg/3qjQDKlwK5oAKtpgKmrAKhsAKdtAKauAKYvAKVwgKRxwKOzQKM0wGJ2AGH3wKF5gGE6gCD7gCC9gCB/QCBBACBBACBBACBEACCGACDGgCEIQCFKACILQGJMgGLOAGOPQGRQwKUSAKXTAKaTwKdUwKgWQKlYQKubAG9dQDPff3rhv7ckgHAnAKyowKpqQKjrgKfsgKctgKZugKWvwKTxQKQygKN0AKL1QGI3AGG4gGF5wGD6wCD8gGC+gGBAQGBBACBAwCBCgCBFQCDGQCDHQGEJQGHKwGJMAGKNQGNOwGPQAGSRQGWSgKZTgKcUQKeVgKiXQKpZgG0cQDFe/7hhP3lj//HlwG4oAGtpgKmrAKhsAKdtAGbuAGXvQKUwgGRxwGOzQGM0gGK2QGH3wGF5QGE6QGD7wGC9gGB/gGBAwCBAwCBBf+BEP+CGACDGwCEIQGFKAGILQGJMgGLOAGOPQGRQgGUSAGXTAKbTwKdUwKgWQKlYAGtawC7dP7Nff7ph/7YkwC/nAGyowGpqQGjrgKfsgGctgGZugGWvwGTxAGQygCNzwCL1QCI3ACG4gCF5wCD7AGD8gGC+gGBAAGBAwCBAwCBCv+BFgCDGgCEHgCFJQGHKwGJMAGKNQGNOwGPQAGSRQKWSgKZTgKcUQKeVQKiWwKoZACyb/7Def3bhf3hkP/EmAC3oAGtpwGmrAGhsAGdtAGbuAGXvAGVwQGSxwCPzQCM0gGK2QGH3wGF5QCE6gCD7wGC9gGB/QGBAgGBAgCBBQCBEAGCGACDHACEIgCGKQGILQGJMgGLOAGOPQGRQwGUSAKXTAKbUAGdUwKgWAKkXwGraQC5c//LfP3kiv/SlAC9nAGxpAGoqgGjrgGfsgGctgGZugGWvgGTxACQygCN0AGL1QGI3AGG4gGF6ACD7QGC8wGC+gGBAAGBAgCBAwCBCwKBFQGDGQCDHgCFJgCHKwCJMACKNQGNOwGPQAGTRgGWSgGZTgGcUQGfVQGiWwGnYwGwbgHAeP7Xhv3ckf/DmQC2oQGspwKlrAGhsAGeswGbtwGYvACVwQCSxwGPzQGM0gGJ2QGH3wGF5QCE6wCD8AGC9gGB/QGBAQCBAwCBBwGBEAKCFgGDGgCEIwCGKQCILQCJMwCMOAGOPgGRQwGUSAGXTAGbUAGdVAGgWAKkXgKrZwG2cQDHe/3gi/7PlgC7ngGwpQKoqgKjrgGfsQGctQCZuQCXvgCTxAGQygGN0AGL1gCI3AGG4gGF6ACD7gCC8wGC+QGB/wCBAQCBBQCBDAGCEwGCFwCDHgGFJgGHKwCIMACKNgCNOwCQQAGTRQGWSgGZTgGcUgGfVgKiWwKnYgKwbAC9d//Uhv7ckv/AmgC0ogGrpwGlqwGhrwGeswCbtwCYvACVwQCRxwCOzQCM0wCJ2QCH3wGF5AGE6wGD8AGC9gGB/AGBAACBAwCBCAGBEAGCFQGDGwGEIgGGKACILQCJMwCMOQCOPgCRQwGUSAGXTQGbUAGdVAGhWAGkXgKrZgG1b//De/3giv/SlgC6ngGvpQGoqQGjrQCgsQCdtQCauQCWvwCTxACQygCNzwCL1gCI3ACG4gGF5wGD7QGC8wGC+QCB/gCBAQCBBQCBDAGCEwCCGACDHwGFJQCHKwCIMACLNgCNPACQQQCTRgCWSgCZTwGcUgGfVgGjWwGnYQGvagC7d/3Th/7akwC/mwCzogCrpwClqwCirwCfswCbtwCYvACVwgCRxwCOzQCM0wCJ2QCH3wGF5AGE6gGD8AGC9gCB/ACBAACBAwCBCQCBEAGCFQCDGwCEIgCGKACHLQCJMwCMOP+OPv+RQwCUSACXTQCbUQCeVAChWAGlXQGqZQCzbv7Aev7bi//OlwC5nwGupQGnqQCjrACgsACdtQCauf+Wv/+TxP+QygCN0ACK1gCI3ACG4gCF6ACD7QCC8wCC+QCB/gCBAQCBBgCBDQGCEgCCFwCDH/+FJQCHKwCIMP+KNf+NO/+QQf+TRv+WSwCZTwCdUwCgVgGjWgGnYACtaf+4dP7NiADWlP69m/+zogCqpwCmqgCirv+fsv+bt/+YvP+Vwv+Rx/+OzQCM0wCJ2gCH3wCF5QCE6gCD8ACC9gGB/ACBAACBAwCBCgCBDwCCFACDGwCEIwCGKACHLf+JMv+LOP+OPv+RRP+USP+YTQCbUQCeVQChWAGlXQGqZAGybQC/eP7Xjv7ImP63n/+upQCoqP+krP+hsP+dtf6auf6Wv/+Txf+Qyv+N0f+K1/+I3QCG4gCF6ACD7QCC8wGC+QGB/gCBAQCBBwCBDQCCEQCCFgCDHgCFJf+HK/+IMP+KNf+NOwCQQf+TRv+WS/+aTwCdUwCgVwCjWwGnYAGtaAC3c//Kiv7Rlf68nP+xo/+qp/+mqv+jrv6fs/6bt/6YvP6Vwv6Rx/+Ozv6L1P+J2v+H4ACF5QCE6gCD8ACC9gCB+wCB/wCBBACBCgGBDwCCEwCDGgCEIgCGKP+HLf+JM/+LOP+OPv+RRP+VSf+YTf+bUgCfVQCiWQClXQCqYwCxa/+8d/zTjv/HmQC2oACtpf+oqP6lrP6hsP6dtf6auv6Wv/6Txf6Qyv6N0f6K2P+I3v+G4wCE6ACD7QCC8wCC+QCB/QCBAgCBBwCBDACCEQCCFgCDHgCFJQCGKgCIL/+KNf+NO/+QQf+TRv+WS/+aUP+dVP+hV/+kWwCnYACtZv+1cv3Hif3Ulv66nf+xov+qpv6mqf6jrv6fsv6ct/6Yvf6Uwv6RyP6Ozv6L1f+J2/+G4f+F5v+E6wCD8ACC9gCB+wCBAACBBACBCgCBDwCCFACDGgGEIQCFJwCHLP+JMv+LOP+OPv6RQ/6USP6YTf6bUv+fVv+iWf+mXf+qYv+waf65d/3Ujv3Imv61oP+tpP6op/2lq/2hsP2etf2auv2WwP2Sxf6Py/6N0f+K2P+H3v+G4/+E6f+D7gCC8wCC+QCB/QCBAgCBBwCBDACCEgCCFwCDHQCEJACGKf+IL/+KNf6NO/6QQf6TRv6WS/6aUP6dVP6hWP+kW/+oYP+sZf+zcv7JivzRl/24nf6wov6rpf2nqfykrvygsvycuPyYvf2Uw/2Qyf6Oz/6L1f+I2/+G4f+F5v+E7P+D8f+C9gCB+wCBAACBBACBCQCBDwCCFQCDGgCEIACFJv+HLP6JMv6LOP2OPv2RRP2VSf2YTv2cUv2fVv2jWv6mXf6qYv6vaP23dvzRj/vGmv20oP2to/ypp/ymq/yisPudtfuZu/yVwfySx/yPzP2M0/6J2f6H3v+G5P+E6f+D7/+C9P+C+QCB/QCBAgCBBwCBDACCEgCCFwCDHf+EIv+GKP6ILv6KNP2MOv2PQfyTRvyWS/yaUPyeVPyhWP2lXP2oX/2sZP2yb/zCjf7Kl/u4nfywofyrpfuoqfukrfugs/ubuPuXvvuUxPuQyvyN0P2K1v2I3P6G4f6F5v+E7P+D8v+C9/+B+wCBAACBBACBCQCBDwCCFACDGv+EH/+FJf6GK/6IMf2LN/yNPfyRQ/uUSPuYTvucU/ugV/ukW/ynXvyqYfyuZ/u2d/vTkfjDm/mzoPquo/qqp/qmq/misPqetfqZu/qWwfqSx/uOzvuL1PyJ2v2H3/6F5P6E6f+D7/+C9P+C+f+B/gCBAgCBBwCBDACCEQCCF/+DHP+EIf6FJ/6HLf2JM/yMOfyPP/uSRfqWS/maUPmeVfmiWfqmXPqpX/usY/uwbvnBjfPMmfa2nvivofmspPioqfikrvifs/mbufmXvvqTxfqQy/uN0vuK2PyI3f2G4v6F5/6E7P+D8v+C9/+B/P+BAACBBQCBCQCBDv+CFP+DGf+DHv6FJP6GKf2IL/yKNfuNO/qQQfmTR/iXTfecU/egV/ekW/ioXvmrYPmuZfezc/TLlfC+nvawoPetoverpvanrPahsfedt/iZvPmVwvqRyPuOz/uL1vyI2/yG4P2F5f6E6v6D7/+C9f+C+v+B/v+BAv+BB/+BC/+CEP+CFv+DG/6EIf2FJv2HLPyJMfuLN/qOPfiRQ/eVSvaZT/adVfWiWfWmXfaqX/etYfava/G9mt28oPKuoPeuoPatpPSqqvOksPSetfaauviWwPmSxvqPzPuM0/yJ2fyH3v2G4/2E6P6D7f6C8v+C9/+B/P+BAP+BBf+BCf+BDv+CE/+CGP6DHf2EI/2GKPyILvqKM/mMOfiPP/eSRvaWTPWbUfSfV/OkXPSpX/asX/asX/GtZtu/WarkrMK4q+mkoviqn/mvoPWupvKnr/KgtfSaufaXvviUxPmQyvqN0PuL1/yI3PyG4f2F5v2E6/6D8P6C9f6C+f6B/v6BAv6BB/6BC/6CEP6CFf6DGv2EH/yFJPuGKvqIL/mKNfiNO/eQQveUSfaYTvScU/KhWvKoYPWtYPitXPapVOikU8K2qajjWbXOSafK/56vz9CVsfCeoPysnPqyoPSuqvCktfGbufSXvPeVwviSyPmOzvqL1PuJ2vyH3/yF5P2E6f2D7v2C8v2C9/6B/P6BAP2BBf2BCf2BDv2CEv2CF/yDHPyEIfuFJvqHLPqJMfmLN/iOPviSRfeWSfWZTvGdVvCkYPSuY/qwXfqpTu2dMdCV/p+utqjKqLXMUby6VLnBQrK1ELmY2deOsPGenf2wmfq2ofGtse2eu/CXvfWUwPiTxfmQzPqM0vuK1/uI3fyG4vyF5/2E6/2D8P2C9f2C+f2B/v2BAv2BB/2BC/2CEP2CFPyDGfyEHvyFI/uGKPuILvqKNPqMO/mQQfmTRfaWSPGYUO6fX/KtZvu1YP2tTO+cJ9SP7LmZvLO1rLnAr725vcOnNM6XQMejS8KvT723QLitFb+V3NaOr/Cfmf61lvm6pe+puuyYwvGSwfeSw/qRyfuOz/uL1fyJ2vyH4PyF5f2E6f2D7v2C8/6C9/6B/P6BAP2BBP2BCf2BDf2CEv2CF/2DG/2EIPyFJfyHK/yJMfuLN/uOPfqRQfiTQvKUSO2ZW/Gpafu5Zf6zTfCcItSO6L2XvbqusL23tcGvv8miztCWD+WFH96KLNWROM2aRcamS8CwPrupF7+V3tWOrPGilP+9lvi7re6hw+2SyPSPxfqQxvyPzP2M0v2K2P2I3f6G4v6F5/6D7P+D8P+C9f+B+f+B/v+BAv+BB/+BC/+BEP+CFP+DGf+DHv6FI/6GKP6HLv2JNP2MOvyPPfqRPPSRP+6TVO+iavq6av25UO+fINWN6L+WwbuqtsCvvMamx86a09eR49+J+viBCPCCFuaGJNyMMtOUPsufRMSnOb6jFsKU3NaOpvOnkP/Emfa2ue2ZzfCNy/iNx/2Pyf6Nz/+L1f+I2wCH4ACF5QCE6gCD7gGC8wGC9wGB/AGBAAGBBAGBCQGBDQGCEgGCFgGDGwCEIACFJQCHK/+IMP+LNv6NOv2POPiON/GPSe+aZ/i2bf2/VO6iH9SN6cKUx76kvcSnw8ue0NKU3NyL6uaG+PCCCPiC4giF8QCC//WBDuuEHeGIKtiPNtCYPMifMsOdEsWR2NePn/KvjvzIovOryO6P1PSJzfuMyf+OzACM0wGJ2AGH3QKG4wKE5wKD7AOD8AOC9QOC+QOB/gOBAgOBBgOBCwOBDwOCFAODGAKDHQKEIgKGKAGHLQGJMwGMN/+NNfuNMPSLPe+SX/esbv3BWvCoIdWN6cWSzMOdxMmey9CX19iP5eGI8+yDAvWBDwCCHwiFuiWdzBqP2hCI6QWD+PqBB/CCFOaFIt2LLtWSNM2YK8iXDcqO0dmRmPO4kfvCsvKd1/GJ2PiIzv2LywGN0AOL1gOI2wSH4ASF5QSE6gWD7gWC8wWC9wWB/AWBAAWBBAWBCQWBDQWCEQWCFgSDGwSEIASFJQSHKgOIMAOKNAGMM/6MK/eJL/CLUvOgbfu/YfKvKdiP78iP08iXzc6X0tWR3t6K7OeF+/GCCfuBGAWDJhCINBmPQiOZrDGvuSmfxh+U1BWL4gqF8ACC//aBDOyDGuOHJtqNK9ORJM6RB8+Lxt6Ulfa9mvm0x/KP4PWG2PuIzv+LzwOL0wWJ2QaH3gaG4waF5weE7AeD8QeC9QeC+geB/geBAgeBBgeBCweCDweCFAeDGAaEHQaFIgaGKAaILQWJMQOLMQCLKfuII/SGQPGTZ/e2ZvS1M96R986M282R1dOR29uM5uOH8+yDAfaBEAGCHguFLRWLOx+URyifVDCtXzjBmEHfoDvFqjSztCykwCOYzhmO2w+H6QWD9/uBBfGCEuiFHuCJI9iMHdON/tWJuOWbk/i/qvaj2/WH4/mF1v6I0QKK0wWJ1weI2wiH4AiF5QmE6gmD7gmD8wmC9wmC/AmBAAmBBAqBCQmCDQmCEQmDFgmDGwmEIAiFJQiHKgeILgaKLwOKKf+IHfmFK/SJWvWnafS6P+OV/dWI49SN3tmM4+CI7umE+/KCCfuBFwWDJRCIMxqPQCOYTCykVzSzYTvGaEHgl0Hhnj3Lpja5sC+pvCacyB2S1RSK4gqF8ACC/faBCu2DFeWGG96JFdmJ7dyIqOqnmPa4wvaS6PmE4f2F1gGI1QWJ1wiI2QqH3gqG4wuF6AuE7AuD8QuC9QuC+QyC/gyCAgyCBgyCCwyCDwuCFAuDGAuEHQuFIguGJwqIKgiILAWJKgGIHv6FG/qEQ/eVZvW2TOeeCduH6tqJ5t+I6+aG9u6DBPeBEACCHQqFKxSKOR6SRSedUC+pWje5Yj3LaUHil0HknT/Pozm+rTGutyqhwiKWzhmO2w6H6AWD9vyBA/OCDuuEFOOGDOCG2eCLoeuvqvSj3vmG7P6D3gCG2AOI2QeH2gqH3AyH4A2G5Q2F6g2E7w6D8w6C9w6C/A6CAA6CBA6CCQ6CDQ6CEQ6DFg2EGw2FIA2GJAyHJwuIKAeIKQSIIQCFFf6DKvuIWfamV+umG96I8d+G7eWF8+uD/fOCC/yCGAaDJA+HMRiNPiKWSiqiVDKvXTm/Yz/QaULkmUbnm0LZoDvFqTS0si6mvSWbyByR1BOK4gqF8AGC/PiBB/CCDeiEAOOExuKTpO6qyfmO7/+C6AKD3AOG2waH3AqH3A2H3g+G4xCF6BCE7BCE8RCD9RCD+hCC/hCCAhCCBhCCCxCCDxCDFBCEGBCEHRCFIg+GJA2HJAqHJQaHIwOGFwCDGP6DQviUV+2mLeKN/OOE9OmE+vGCBPiBEgCCHwqFKhOKNxuRRCSbTi2nVzW0YDvFZkLaZ0bol0DgnjzKpje6rjCsuCefwh+WzheO3Q6H6QaD9P2C/vSCBOyD7eSGuOiat/aZ5QGE8QWC4gSF3gaG4AqG3w2G3xCH4RKG5RKF6hKE7xKE8xOD9xOD/BOCABOCBBOCCRODDRKDERKEFhKEGxKFHxKGIhCHIQ6GIQqGIgaGGwOEEQKCJ/6HTPGbOuSTCuWE/O2DAfWCC/yBGgWEJw6ILxaMOx2USSafUy+sWze6Yj3LaUHhl0HinD7PojnAqDGysimkvSKayRmR2BGJ4gqF7AKD9viC+O6D2eiKu/CX1P+J8waC6gWD4QaF4wqF4w6F4RGG4ROG4xSG6BWF7BWE8RWE9RWD+RWD/hWDAhWDBhWDCxWDDxWEFBWEGBWFHRSGHxOGHxGGHQ6FHgqFHQaEEwWDFASDM/uMPuyTHOeHCO+CCfiCEACCIgmGLhOLMxqPPh+WTSejWDCyXjjBYz/QaUHkl0Pnm0DVnjrIozK5riupuCSexB2U0xaL3A+H5QaE7PuD6fCEz+6MzvuL7QaD8AaC5gaE5guE5w+E5RGF4xSG4xaG5ReG6heF7heE8xeE9xeD/BiDABiDBBeDCReDDReEEReEFheFGxeGHRaGHRSGGxGFGg+FGguEFgeDEAeCHQWEMviMKO6JFfKEEvuCFQODKAyINhaPOB2SQiOZUiupXTK6YjrJZULaZkfol0TrmULemjzRnzXBqy2ttiehwSGXzhqO1RGK2weH4fyF3fSH1PiJ4wWE8QeC7AeD6gyE6hCE6BOF5hSF5BeG5RiG5xmG7BqF8RqF9RqE+RqE/hqEAhqEBhqECxqEDxqFFBqFGBqGGxmGGxeGGhSFGBKFFxCEFQyDEQmDEgiDIQGFKPaIIPWGHf2EHgeFLRGKPRqTPSCVRSedVi+wYjfEZjvSakDjlkDlmD3YnDfIqTGysiqlvSSaxxySzBKO0QiK2P+I2fuH4AGF7geD8QmC7w2D7hKE7BSE6RaF5xeG5hmG5xuG6hyG7hyF8xyF9xyE/ByEAByEBByECRyEDRyFEhyFFhyGGRuGGhmGGRiGFxaFFRSEExGEDw2DDgqCFAWDIP6FJfqHKP+HKwqJNBaOQR6XQyOaSiuiWjS3ZTrNaD/aaUDjmETmlj/hmjvQpTW5ri6quCefvx2XwhOTyQqO0gSK3QOG6gaD8wmC9Q6C8xOD7xaE7BiF6RiF6BqG6BuG6R2G7B6G8B6G9R6F+R6F/h2EAh2EBx6FCx6FDx6GFB6GFx2GGBuGGBqGFxmFFBiFERaEDRODCg+CDQqCFwWDIwKGLQSJNgyOPReTRSCaSSWfUS6pXTe+Zj3UaUHiaUTrlUDomT7YoDnDqTGysSmlth+euhaYxBCR0Q2L4g2F8A+D+ROD+RaD9BmE7xqF6xqF6RqG6RuG6hyG7B6G7h+G8h+G9h6F+x2EAByEBR2ECh6FDh+GER+GFB6GFhyGFxuGFxqGFRqFERqFDBmEBhaDBhODEBCDHw6GLw2LPBCRRhiZTCGgUCmmWDGyYjnGaD7aakLqlUHrlz/fmzrNojO7qSqtriGlthydwxuU1ByM5x6H9h+F/B+F+R6F8h2F7BuG6hqG6hqG6xuG7ByG7h6G8B+G8h2F9xyE/RqEAxqECRyEDR2FEB+GEh6GFB2GFRuGFhqGFhqGFBuGDh2FBx6FBB+FCiCFGSCILB6NPRyUSh2dUyKmVyuvXjS8ZjrQaj7hbEHtlEDtlD3mlznVnTLDoiu2qiistyqhxy2Y2zCQ7TGM+C+K+SqI9CWH7SCH6RyG6RuG6hqG7BuF7hyF7x2F8ByF8xuF+RqEABqEBxqEDRuFEByFER2FEhyFFBuFFRqGFxqGFxyGFCCHDCWHByqICS+KEzKNJDGROC6YSiqhViisXiu3ZDPEajnXbT3obEDwkTnqlDbZmDLKoDG9rDayvDyn0ECe4kOY70GU9DuQ8jON6yqK5yOJ5x+I6R2H6xyG7huF7xuF7xuF8BqF9RqE/BuEAxuEChqEDxqFERuFERuFEhyFFByGFx2GGR+HGSOJFSqKDzONDDuQEECUHUOYMEGeQzynUzaxYDG9aDLLbTXacDfrjzfskjbhmDrSo0DGs0i5xU+v2FKn5lGi7Uyc7EOW5zmR4zCO5CuM5iiK6SaJ7CKH7h+G7RyG7hqF8xmE+RqEABuEBxqEDRmEEhqFEx2GEh+GFCGHFySIGieKHCyMHTGOGTmRFEOWE0ycGlGhKFKoOk+wTEm5XEHFaDnSbzbhcTbslD7onEjgrFLPvVvFzl673V6z5Vqr5lOk4kue30OZ40CW5z+V6T6U6juR7DWO6i6M6yaJ7yKH9iGG/SCFAyCFCiGGESKHFSiJFC6LEzSOFjiQGjuTGz+VHUKYIEabHUyfGlSkG1qrI16zM168Q1vGVFLQZEfdbD7oqVjlumXgxWnX1GrJ3mjA4mS44mGz4V6w5V2t61ys7Vyq7Vqp7Val6U+f50WY6jyS8TeO+TSMADKLBjOMDzeOFz2TGUaZFE+fElWkFFmnFVyqFl6tG1+wHmCzHWO1HWW5IWi/LGnIPGjXSWPhXFTnzXHk2nPa43LR53LO6HLM6nHJ7nDG8G3C8Gu97me46GCx4Vep4U2g6EaZ8kGU/D6RBD6RDUGTGEaZIE2gHleoF2GxEme4EGu9EG7CE3DHF3HLGHLNGHPPG3PRJXPYM3Di5Hno7nvm7Hrj63jc7HbW7XTP7HDI52vA3mK31Veu00qj2kOb5TuT9DmPADeNCzqPGD2TJUGZLUmjK1atIWK2F2u/E3DHE3TPFHbWFnjcFXrjEnvnG3ro6Xvs6Xrm53jf53TT4nDLH27JG3TTGXjeF3rmGHvt4njl4HXcIHjknxhOluVAx4/6IZm+TsSwVMmyVsq0sgtkqNlTy437FqKuPdCbQ9acRtafyvtzvctez4v4Bq2gJuCLLOWML+aN4Ox5zr9hyo7w8byWD/CDFfWDGfWE99p537Few5Pr2s2S9gOB/AiBAQeBDshx8KRWvJfpwt+W3RaI5BuH6hqGI7diAZdIu5nlse2fxyiWzi2U0yySN6tMEo0yvZrdo/eqtDWpuTuovDunRKM2G4getqDblQC7pT2/qkO/rES+S58hGoUTqKfqiAnXm0PZoEnZoUrYTZsGGoQIoqsHgg4Bl0f8m038nE/7SpznGoT3qagdiAwonEYioEwjok0kRKHPGobms6IlkwRBpEA9qkY+rUdBO6i6ForWvpspoftUsThStj5TuT9VJ7KkB5LBwpgls/BkxS1nyzNnzjNpEL+U9J2ywZcgxOVt3B924iV25iV3+s6L4ampwZUc1thx8g99+RV9/RR94eGJzLilwpQa6slwC/1+EgJ+FgF9yvKOusWox5EWALlpI+t4KfB3LPF2tQGZqtGwy44RE6tcOdtrPuFqQeFpog+rmt29yo4NIaBMTM1YUdJWVNNUlRvCj+bNy40FLZY1WsFAX8c+Ycg8iyPehu7jyo0ANI8bY7kiaL8hacAghyb8gvH+yI4DNo0FZ7YFa7wFbL0EiiYbhfAayY4HNI3wZLbnaLznab7nkyE4jOwxyY0CLZHVW7vJX8HJYcLKnxhOluVAx4/6IZm+TsSwVMmyVsq0dicafPEZN44HzI3xnLXomLvpl7zqeSj8fvICOI8My40MmrUHlrsGlbwGdiPffO7pOY8MzpEjnbolmMAjl8EibBrCcubPN44I1Jc3psJBochAoMk+XRCrZd28NI0I3Z5Js8xXr9JWrdNUSwOaVdKuMowL6qhZxdhpwN5ovd5mNPKNQcSlMo0R/bVn3Ol41+530+51HeGIMLakNpAYEsVv9Pt+7gB+6gB9BtCLH6moPZUdKdZxDg5+BxN9AhJ+776VDp2yRJkfQOhrJiF1HyZ1GiV32a+m/JHCRZsjUfVhPDFlNjZmMTZoyKW87YnYRZ4pX/9UTjxRSEFRREJUvp7S6IXrTaQqbAhCWkQ7VEo8UUs/upjq64P7W60feBInYksfXFEhWlIjuZcG7oIGY7EDfRb+ZU38YFP7X1T7upsi64QTW6vpdw7WYUfYXE3WWk3SvqQ56IgjTaHfawG8WTy9U0K7UEK3xq1N6o0yQJjcXPSqTTKpSDioRTil2bhh+ZZGP5XkTuqeOyaWNSyVMSyT8slyEaZYRpjrP96XJBaIHRqHFxqGCNp5IrJfQJTsKs6TDAOCBgiBAQeBH+x5Mr5hN4/wELyW8vCD7faD6faDNftzQspeMYv3+66f2+CL1uaL0+eMTAllVthUNIz766OsxdKav9iavdicYRhOa+U/Oo/43pq9scWwrMqyqcu0biI2dewtN47+05HUpLrKn8DLnsHOdicafPEZN44HzI3xnLXomLvpl7zq57Vk7e189Rx7+TF1AE9kE337ERCDCuOFCt6GC+GF2Lhh4+978Rx7+DB1BE1lJHr+Gw+FD+OFDd6GD+CGyr1d2vJ47R169zB1B0tmNHQDJgyHE+KGEd2HEuCGwcFa1PV36R959DJ0BkxmO3AGLQiKF+CHE9yIFN+HvMVZz/l15SN38DZyAlBjPW8GNAKMHNuKF9iKFtyItsxZyAJy3i1y6EBr+llaPXABP/WSJdCQHc+OGdWLq9xYvhRr1T5m31Fc8mdJQW33Td+hML2gJb6aH8aTn/ZStixe0VJV3WNI9XM0UWDuVcW3NKi1KKuqIrSgmQ9ItkFQ1mFG5W45AXkmYk7sUrLHLprEI5y6H6Sulx9BuU9G3mo98HQyD3oha0HrS6nKJJPKHJTDG5m6lyc8vFVC5G07+HQ0GXcmbzvuRKfFHJLIFpLFGJTBlCwyu1g85W06+nI3HXMuczb5QqbDGpLFFZHHGJHHkDEht1ww4m81+HM2G3EzdTEKRqTLHZHJGI/LG4/OjTUOtGEg3nMp9HYtF3Mwcy8YSqDbIY7UHIvWH4vajTb/smMQ23Yb8XogFHgmcTMcTJ3qJIriH4jlIYjpjDP0sGMC2HgO7nwVEHscbzcdT532J4juIYbyI4b3jC/qr2H11ngC6n0LDH0VbDweUZ7/Koj4JIb9JYcEjSvfrl7o1Hf26H0ACH4NaUEeU6EILYkDJocKJogSkCbSr1va1HXp5nz1BX8FZUQiVKMVLosQJokWJoselSLFslfO1HPg5XvuAn8CX0gtUqYjLowZJosfJY0mmR69tFTH1HHa5Hrp/3//WksxUqgpL44fJowkJI8smxq3tVDA02/V4Xjl+3/8V04xVKssMZAkJ48qJJEznxSwtku50mvO3nbg9n74U1IyVrAxM5MpKJIxI5U6pgynuUWxz2fI2HPb7H33Rlk5V7c4N5gvKpY3JJlBsQKcvD2nzGLC0G7X33r1MWFCVr9DPJ42Lps9Jp5HuviWvjShyFu7ymnR1XbwImZDVclMQKQ9MqBDKKNNvu+VviydxFS2xWPK0HPnG2w+VdJSQ6xDNqdILKlSweWVviOZwk2ww1zCzG/eFXA4VNtYRbNKOa5OL7BXxt2VwBuVw0apw1e6y2vVEHQxUORfRLpRObVVMLdczNWUxRORxj+ixlGxzmjKDHcrSetmQMBaN7tcLr1i08+UzAyNzDmbzEyp0mTBB3klQPJtOcZiMcFjK8Nn3cqT1QaJ1DSV1Eih2GG4A3sgNPdzMMtpKsZpJMhs5caS4AKF3zCP30Sa41+xAnwbJ/t5I89wH8puG8xx7sOS6/+D6y6L60KW7l2sA30YGf58FtF0FMxyEs909sKR9f6B9iyJ9kGT+FypAn0XDP9+C9J2Cs10CdB1/sKR//6BACyJAUGTAlypAn0XAP9//9N3AM51ANB2BsORCv+BCy2KDEKUDF2qA30Z9P5+9NJ29c109891EcWRFQGDFi+MFkOXFF6t/3wb5vx86NBz68tx7s1zHMiSIQSFIDKQIEabHGCy+3sd2fl53c1v4chu5ctwJsuTLAiJKzWVKkmhJGK4+HsgzPZz0spp18Vp3MdsLc+UNAyNMzqbM02oLGXB93klwfFtyMZiz8Bj1cNnNNWUOxKROj+iOVGwMmjK9ncquOxnwcFaybxc0b5iOdyUPxmVPUWpPVa5NWvU8nQxseVgvLtSxrZVz7hcPeSUQiKZP0ywP1vCNm7e7nE3rN1YurRKxq9P0bFXQe2UQiucPFO2PGLKM3Lo6Gw+qtNSvK1DyahJ1KpSR/iXQjShOFu7NWnQKnfu22dBqslMwKU9zqFD2KNNUgOfRT2pNGLBLW7VHHvxxmA8qr9DxZ430ps9255HWgynR0WxMWfIJ3PaEX3zt1g2qrg7yZgx1pY33plCWRKnRUq0LmvNJHXfDn76uFU9rrM7zZQs2JIy35U8VBajQk60LG3QInflEH4DxVJOta8/0JIp2pAt3ZI1XBusRlG8K2/VH3noDH4JxU1Stas60pAl2o4p3JAvaiPDTVbLLHLdHHrtAn8Ipkc2q6Ya0Y0a24wj244qcyvfUVzgK3XpGHz2938EkDwDq6L204oJ3IkZ3IsidS/vUWHwKHj3E34A8X4IkDwIsJ762IgA3oYK3YgUczLvTmT4JXkCEH4I7n0PkToWs5v/24f64YX+34UDczX0TWUBJHkMDn0R63sXkDYatZr73Yfy44Xz4IX2czf/TWQOI3gYDXsd6nkhjjIatpvv3ojm5Ifn4YfpcjYOS2IfIXQnC3cq53UsjC8Wt57e4IzX5YrY44rbcDIhSF0vHXA0B3M15HEyizAKu6PN5JDK6Y7M5o7ObC0xRFk7Gm46BHI34nIujDT6vqbE55LF7JHH6ZHHaSk7Q1ZCG208BnQ05XYnkDnvvabE5ZLH65HF6pTBaCFBRVBGIWo+DnQz73kilD/st6jK3pPK5pTC55m6ZxFISUNPKWJGGW85/XkmnEzsr7DI05nF3py64qSuYfdRSS1dLlNVImNICnQzrl/uq8O4zae12aqr37SgVt5XQxZqKz9lIlNaDmhHvmz3sdyjz7uh2r2b4caUTM1YOgNxIy5xGkJqB1pZwm8CvfOV2c6S4s6P5tSMRMRZMfl1HCN3EjdxAFBixHAGygGN4tqK6NiK6tyIPL9bK/R3Fx95DTJ0/E1lynMF1AmJ6eCH7NyI7N+HNLxeJfF5FB16CjF1+0xl0HYC3AyH7eKG792H7uCHKblhHu96EBx7CDB1/E1l2nn/5A+F8eOF8t6G8eCGHLZjFe58DBx7BzF1/k5k6H387RCE9eOF9d6G9OGGErVlDu19CBx8BDF1/09j8X769BCD+eOE+d6G+OGFCrRlB+19BBx8AjF1/09j9n76+RGC/OOE/d6G/OGFAbRmAO1+ABx8ADF1AE9j/3/5ABGCAOOEAN6GAOGF97Rm+e19/Bx8/jF1AU9jCH/6BhGCA+OEA96GBOGF8LVl9O19+Rx8/DF1AE9jDH76CxGDB+OEB96GB+GF57Vk7e189Rx7+TF1AE9kE337ERCDCuOFCt6GC+GF0uFy3LFcCYL0K7ufMvaMMv6LMwCME+J6ELFi/4Ly77qX6/aD6/2D6/+DQ+NoNbJV94L2xLqouvWXuf2XuP+XTeRhPbNQ9YL6vLmwsPSer/yerv6fOeZvLLVc+IH7zramxfKQxPmQw/uRGeh6E7dm+4H76LWd5e+F5feE5PmEBeh9A7do/YH6+rWa+u+C+/eB/PmB9ed89rVm/4H5CLaZC/GCDPiCDvqC6eV67bRkAYH2EreZF/OEGfqEG/yE8+N79bNkAIL1CrmXDvSCDvyCD/6CFeN6ELJj+4L17LmY6vWD6f2D6P+DN+NvK7Jb9oL3zrmjxvWQxf2Qw/6RReRnNrNV9YL7wbist/SZtvuZtP2aQ+ZpNbVY94H8xbaruvGXufmXuPuYO+huL7Zc+YH9zbWnw/CSwveRwfmSOOlwLbde+oH90LSmx++QxvaPxviPO+luL7dc+YH9zbSow++Sw/eRxPiQQuhqNrZY+oH8yLWqvfCWvfeVvfmUSedlPLZU+oH8wrWutfCbtfiatfqaUedfQrZP+YH9u7a0rfChrfigrfqgWedXSLZK94H/tLa6pfCppfiopPqoYedOT7ZC94EArbXDnfCznPiynPqyaudCV7Y4+IEAp7bNlPC/lPi+k/q/ceczXbUs94EBobbYjfHNjPnMjPrMd+UkYbQf9oEDm7fmh/Pdhvrch/zbe+MPZLMN9YECl7n2gvTygvzxgv7we+P5ZLL69YIAl7kGgvUHgf0Hgf4IeePnY7Ps9YEDmbkWhPQahPwbhP4ddOXVX7Td+IEEn7clivMtivouivwwbefEWrXP+YEEpbYxkfE9kfk+kvpAZei3VLbD+4EDrbU7mvBJmvdLmvlMXemtTbe6+4EDtLRDou9UovZVovhVVemkR7e0/YEFvLRLq+5dqvZdqvhdTemeQbev/4EGw7RSs+9ksvZksvhkRemYO7eq/4EGybRWu+9puvZquvhqPumUNLem/oEFzrRZwu9twfduwfhuOOmQLrej/oEF07RcyO9xyPdyyPhyMumNKreh/4EG2LRezu90zvd0zvh0LOiLJbef/4EG3bVg1O921Pd31Pl3JuiJILed/4EG4bVh2u942vd52vl5IeiIG7ec/4EG5rVj3+963/d63/l6HOiGGLebAIEG6rVk5O975Pd85Pl8F+iFFLeaAYEG7rVl6e986fd96fl9EuiFD7aaAIEG8rVl7u997vd97vl9DeiEC7aZ/4EG9bVm8u998vd+8vl+CeiEB7aZ/4EG+bVm9+9+9/d+9/l+BOiDBLeYAIEG/LVm/O9+/Pd//Pl/AOiDALeYAIEGALVmAO9+APd/APl/++iD/LaZAIEGA7VmBe9+Bfd/Bfl/9+iE+LaZAIEGB7VmCe9+Cfd+Cfl+8uiE9LaZAIEGCrVmDu99Dvd+Dvl+7uiF8LeaAIEGDrVlEu99Evd9Evl96eiF7beaAoEGE7VkF+98F/d9F/l95eiG6rebAoEGF7VkHO97HPd8HPl83+iI5bacAoEGG7VjIe95Ifd6Ifl62uiJ4LeeAYEGH7ViJu94J/d5J/l51OiL27efAIEGI7VgLO92LPd3LPl3z+iN17ehAoEGKLReMu90Mvd0Mvl0yOmQ0rejAoEFLbRcOO9xOPdxOPhywumUzLemAoEFMrRZPu9tP/duP/huu+mYxreqAoEFOLRVRe9pRvZqRvhqs+mewLeuAoEFPrRRTe9kTvZkTvhkq+mkube0A4EFRbRLVe9dVvZdVvhdo+mtsre7BIEETLREXu9UXvZVXvhWm+i3rLbEBYEEU7U8ZvBKZvdLZflMk+bEprXPB4EEW7Yyb/I9bvk+bftAjOTUobPdCYEFYrgmdvQtdvsudf0wh+LmnrLrC4IEZ7oXfPUbfP0ce/8eheL5nbH6DIIBaroGfvYIf/4IfwAJheIPnbIODIICabr1fvbxfv3wfv/wieQkoLMgC4IEZrjmefTdevvbef3aj+YzpLUsCoECYLfZdPLNdPnMc/vLludBqbU3CYEAWbbNbPG/bPi+bPq+n+dOsbZCCIH/U7XDZPCzZPiyZPqyp+dXuLZKCIH/TLW7W/CpXPipXPqpr+dfv7ZQCIH+Rra0U/ChVPihVfqit+ZlxbVUCIH8P7auS/GbTfmbTvucvuVpy7RXCIH6OripRfOWRvqWSPyXxONs0bJZCYL4NbmlPvWSP/ySQf6Ty+Jw17FbCYL3MLqiN/aOOP2OOP+O0+Nz3bJeCYL3KrqfMPWLL/2KLv+K2eR24rNhB4H4JLieKfOIJ/uHJf2H3ud45rVjBoH6H7aeI/GHIvmGIPqF4Ol557dlB4H8HrWeIu+HIfeGIPiF1ul137djB4H9J7SiLe+KLfaKLfiJvOdoyrVYCoH9PLasR/GYSPmXSfuYqONXurNIDIL9Trm5XPWpXfypXv6rrOJavrFKDYL5TLu1WPelWf6mWwCn0uFy3LFcCYL0K7ufMvaMMv6LMwCM",uv:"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FwULABcFFgAXBSEAFwUsABcFOAAXBUMAFwVOABcFWQAXBWQAgAUAAIAFCwCABRYAgAUhAIAFLACABTgAgAVDAIAFTgCABVkAgAVkAOYFAADmBQsA5gUWAOYFIQDmBSwA5gU4AOYFQwDmBU4A5gVZAOYFZAATBgAAEwYLABMGFgATBiEAEwYsABMGOAATBkMAEwZOABMGWQATBmQAPAYAADwGCwA8BhYAPAYhADwGLAA8BjgAPAZDADwGTgA8BlkAPAZkAGsGAABrBgsAawYWAGsGIQBrBiwAawY4AGsGQwBrBk4AawZZAGsGZACJBgAAiQYLAIkGFgCJBiEAiQYsAIkGOACJBkMAiQZOAIkGWQCJBmQAsAYAALAGCwCwBhYAsAYhALAGLACwBjgAsAZDALAGTgCwBlkAsAZkAN8GAADfBgsA3wYWAN8GIQDfBiwA3wY4AN8GQwDfBk4A3wZZAN8GZAASBwAAEgcLABIHFgASByEAEgcsABIHOAASB0MAEgdOABIHWQASB2QAVgcAAFYHCwBWBxYAVgchAFYHLABWBzgAVgdDAFYHTgBWB1kAVgdkAIwHAACMBwsAjAcWAIwHIQCMBywAjAc4AIwHQwCMB04AjAdZAIwHZADJBwAAyQcLAMkHFgDJByEAyQcsAMkHOADJB0MAyQdOAMkHWQDJB2QABQgAAAUICwAFCBYABQghAAUILAAFCDgABQhDAAUITgAFCFkABQhkAEcIAABHCAsARwgWAEcIIQBHCCwARwg4AEcIQwBHCE4ARwhZAEcIZACICAAAiAgLAIgIFgCICCEAiAgsAIgIOACICEMAiAhOAIgIWQCICGQAzwgAAM8ICwDPCBYAzwghAM8ILADPCDgAzwhDAM8ITgDPCFkAzwhkACoJAAAqCQsAKgkWACoJIQAqCSwAKgk4ACoJQwAqCU4AKglZACoJZABwCQAAcAkLAHAJFgBwCSEAcAksAHAJOABwCUMAcAlOAHAJWQBwCWQAwAkAAMAJCwDACRYAwAkhAMAJLADACTgAwAlDAMAJTgDACVkAwAlkACgKAAAoCgsAKAoWACgKIQAoCiwAKAo4ACgKQwAoCk4AKApZACgKZAB7CgAAewoLAHsKFgB7CiEAewosAHsKOAB7CkMAewpOAHsKWQB7CmQAzQoAAM0KCwDNChYAzQohAM0KLADNCjgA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Oh9kALQfAAC0HxEAtB8hALQfMgC0H0MAtB9TALQfZAAjIAAAIyARACMgIQAjIDIAIyBDACMgUwAjIGQAkyAAAJMgEQCTICEAkyAyAJMgQwCTIFMAkyBkAAkhAAAJIREACSEhAAkhMgAJIUMACSFTAAkhZAB8IQAAfCERAHwhIQB8ITIAfCFDAHwhUwB8IWQA7CEAAOwhEQDsISEA7CEyAOwhQwDsIVMA7CFkAF4iAABeIhEAXiIhAF4iMgBeIkMAXiJTAF4iZADRIgAA0SIRANEiIQDRIjIA0SJDANEiUwDRImQAQyMAAEMjEQBDIyEAQyMyAEMjQwBDI1MAQyNkALUjAAC1IxEAtSMhALUjMgC1I0MAtSNTALUjZAApJAAAKSQRACkkIQApJDIAKSRDACkkUwApJGQAmiQAAJokEQCaJCEAmiQyAJokQwCaJFMAmiRkAAolAAAKJREACiUhAAolMgAKJUMACiVTAAolZACAJQAAgCURAIAlIQCAJTIAgCVDAIAlUwCAJWQA8SUAAPElEQDxJSEA8SUyAPElQwDxJVMA8SVkAF4mAABeJhEAXiYhAF4mMgBeJkMAXiZTAF4mZADRJgAA0SYRANEmIQDRJjIA0SZDANEmUwDRJmQAQCcAAEAnEQBAJyEAQCcyAEAnQwBAJ1MAQCdkAA==",ao:"////////////////////////////////+/3//////////Pv///////////////////////////////zx2rujsaKpxczT2+Tr7/P29vf7/Pz8/v39///////////////////////////////////////////////////9/////fL9/////f/////////////////////////////////////////////////+/f39/Pz8+fn29vLw6+Pb1MnEs6WmtMLU5/b+/////////////////////////////vz9//////////////////3//////////////////////////////////////////////f////Ly/////f3/////////////////////////////////////////+/////vn9v////3///////////////////////////////////////39//v////u5vj///v9/////////////////////////////////////f39//v////54/H9//v7/////////////////////////////////////f39/f/9////7eb2//v7//////////////////////////////////////34/f/7/////ent/f/7+/////////////////////////////////////35+v////////fp9v/6+//////////////////////////////////////9+P3///////3s7f39+/3////////////////////////////////////9+/3////////36fb/+vv//////////////////////////////////////fj9///////97O39/fv///////////////////////////////////////39////////9+v2//r7//////////////////////////////////////39/f///////e7x/f37///////////////////////////////////////9/f////////nu9v/6+//////////////////////////////////////9/f3////////09P3/+////////////////////////////////////////f3////////58vb/+/3//////////////////////////////////////f39////////9vb9//v///////////////////////////////////////39/////////fL4//3////////////////////////////////////////9/f////////b2/f/7///////////////////////////////////////9/f////////32+P/9/////////////////////////////////////////f3////////29v3//f///////////////////////////////////////f3////////99v3//f////////////////////////////////////////39////////+fb9///////////////////////////+///////////////9/////////fb9///////////////////////+///+/v/////////////9/f////////n4///////////////////////+/v///v7//////////////f////////34/f/////////////////////+/v///v7+///////////////////////9/f/////////////////////+/v7//v7+/v/////////////////////9+P3////////////////////+/v7//v7+/v7//////////////////////f3//////////////////////v7+//3+/v7///////////////////////39/////////////////////v7+/v3+/v7+//////////////////////39/////////////////////v7+/v78/v7+/v7+///////////////////9//////////////////7///7+/v78/v79/v7+///////////////////9/f////////////////7+/v79/v79+/39/f7+/v///////////////////f/////////////////+/v79/f78+fv9/f3+/f////////////////////3//////////////////f79/P39+vj9/f38/f3//////////////////////////////////////fz9/Pz6+vT6+fv7/fz//////////////////////////////////////vz7+/v8+vXx9/n5+/z+//////////////////////////////////////z6+/n7+PXt8/f5+vz8//////////////////////////////////////78+vj5+fbv6/T1+Pv8/v/////////////////////////////////////8+vr49/bw4Oz19/T6/P///////////////////////////////////////Pr59/Xy5uHq7vH1+/7+/////////////////////////////////////fn59/f06NXg5urv9vr8/v7////////////////////////////////+/vn39vXw6+PL1d7j6vL4/P7+/v///////////////////////////////v759/Tw8Oji4pm7tNDc1Nbd7Pb8/f7+//////////////////////////////////358u/r5OLp4aut3My7vNHd1dTf8Pr9/////////////v///////////////////////vvz7+fd3uPcu7jF6d7PwcDO4dTU3/b8//////////////7///////////////////////z58OTX29/Vwb7P4PX47ePVyMPP49fW6Pr//////////////////////////////////////fv25tnZ3tXHx9fs+v7//vv15tzNyM/n29by/P////////////////////////////////////79+eXZ2uPcy9Df9Pv+///////99+vg1M7S6dzc+v7//////////////////////////////////////Ozc2ubn09jv+f7////////////++vTj29fW7ODr/f//////////////////////////////////////9+Dc7+3d6Pb7/v/////////////////99+vf2dv05Pn///////////////////////////////////////zl3e/y8fP6/f///////////////////////vrz5N/p9O79//////////////////////////////////////7z3O/29fj7/////////////////////////////fXx7O74+v///////////////////////////////////////Oft+Pj6/f////////////////////////////359PH3/P3///////////////////////////////////////Xw+/z9///////////////////////////////7+fb7/f///////////////////////////////////////fb8/////////////////////////////////fv8/f////////////////////////////////////////39/////////////////////////////////fz+/////////////////////////////////////////f/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8//////////////////////////////////////////39/P7///////////////////////////////////38//////////////////////////////////////////////////////////////////////////////////////////////////37//////////////////////////r////////6/P/////////7/f/////////8+//////////////////////////////98+TRwLKxoqnFzNPb5Ovv8/b29/v8/Pz+/f3///////////////////////////////////////////////////////////////////////////////////////////////////////////////////79/f38/Pz5+fb28vDr49vUycSzpaaetdbq/P/////////////////////////////+/P3//////////////////f37///////////6/fr//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////v/////+/////////////////////////////////////////////////v/////+/v///////////////////////////////////////////////v7////+/v7//////////////////////////////////////////////v7+//7//v7//////////////////////////////////////////////v7+/v7+/v7+//////////////////////////////////////////////7+/v/+/v7+/v////////////////////////////////////////////7+/v79/f7+/v7///////////////////////////////////////////7+/v79/P7+/v7///////////////////////////////////////////7+/v78/P3+/v7+/////////////////////////////////////////v7+/v79/Pv+/v7+/v7+//////////////////////////////////////7+/f3++/v6/f79/v7+//////////////////////////////////////7+/f39/Pr4+/v9/P79/v/////////////////////////////////////+/f39/fj5+Pv8/Pz8/v/////////////////////////////////////9/fz9/fv38/f6/Pz7/P3////////////////////////////////////+/Pz7+/r38vP4/Pr6+vz//////////////////////////////////////Pz7+fn28ev0+Pn5+vv+//////////////////////////////////////z6+vf17+vt9Pj4+Pn8//////////////////////////////////////z7+vj18urf7/X39/j7/f///////////////////////////////////v77+ff08ung5fD09vj4+//////////////////////////////////+/v7++vLw7ebb4eTw8/P1+P7////////////////////////////////+/v78+PXv5+PU0Jnf3+Tr8fP1/v7///////////////////////////////7+/v789+/n4NfLyKamqdzo3ODn7/H7/f////////////////////////////////////z79Onc0s3W0Li3wbG42N7Z2ePu9Pv+///////////////////////////////////+/fjp3NDQ2M6ztcfX8t3KurnU2tfV4+34/f////////////////////////////////////3689jQ1NzMurnK2Of//Pjl1L7A1NzX0uPx+/////////////////////////////////////7899jR1N7Mv8TR4On3///++/PazMjR4drO5fn+/////////////////////////////////////f3kz9LgzsTJ2OTy+f7///////z349TP1OHX0OX9/////////////////////////////////////v7x0NLiz8jQ3+j2/P7///////////768dzW4uPS2vf//////////////////////////////////////vvV1OfS0djh8Pj+//////////////////347+Tq49Pj/v////////////////////////////////////7+59Ts0dXb5vX7/v///////////////////////fr37+/c1vP///////////////////////////////////////vX8dfX3/D5/f///////////////////////////fn19Nvc/f//////////////////////////////////////6fHl3O31+v7///////////////////////////36+PbY8///////////////////////////////////////+/Lv6fL5/f/////////////////////////////9/PLq/f//////////////////////////////////////+ffw9vv+//////////////////////////////7x+////////////////////////////////////////fv3+/3//////////////////////////////Pv////////////////////////////////////////9/f39//////////////////////////////3//////////////////////////////////////////v/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9//////////////////////////////////////////////////////////3+//////////////////////////////////////////////////////7////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8///////////////////////////////////6+/v7+//////////6+vr9///////92L25tf///NnAubL///zWvbet///81rmzq/7+/NGzrKb3+PzOr6Wg6Ov5x66imdjq+cWon5LN3PbFppmOwNT1wqCUirHO9cOjjoOq0PPFn4x+w9H0zJuNfNba8tWekoHy9fbVpJKI/Pv416qYjv/+/NmwnJH///3Yr5mQ///91ayZjv///NqtnJD///zfuJ+T///85L2kmf///eO/sZz///vhz72p///738/AtP///dnGu7T///3Yvbm1///72cO6p////dnNva7///7ZzcSy///93Lu5sv///Ni/uLX///vZvLyx///62b25r////dS8s6n9/f3QtKyl9Pb8zq+pnubp+sywopfZ4PnJq56Rz9b3xaWajLzU9sKgkoi20Pa+louArszyw5eFesjR9M6Zi3rZ2vPToI588/f20qSThv38+tOqmI3///vXsJyT///7066Xjv//+Nqvmo7///rctKCQ///73ryilf//++W4q5X///vZw7qnzvj////80tHS0tP4/////NTRz9HW+P////3V0M7Q2fj////x1c/Mztn4////9NbLy8re+v////XXzc7I6P3////32M7Lxur/////8tTKycXa/////+vJxsbC2//////pxcS/vdj6///+58bAurnT+v///efEvrm30/r///zswry5t9T4////7cO5trbR+P///+7EuLa10Pj9///sxbi2tcf2/f//6se8ubjH9fv//+vHvbq4x/f7///qyb+5uMf1+///8cXAvbzC9f////DFtb2uwvX////xy7axsML1////8821srO99f/9//jQuba2vfP////5072+urrz/f/9/NnDv7668/3/+/vbyMPGuvP9/f/74MzJy7rz/f3//+DS0M248/3////k1tPQuvP+////59jW2L31/////+ra2NnG9f/////r3dnaxvf/////697b28b3/////+rg29zG9//////m4N3dxvf/////5d/d3sT3/////+Xc3trG9//////o3t/awff/////5N7c28T3/////eTf19rE9f////3f3NXYxPX////839XY2cT1/////N/W19nJ9f////vc0dbWyff////53NDSz8n4////+8/PzsvM+P////fRzs7Lzvj////40szJxs74////9dLLxMTO+P////LMy8TCzPj////zx7u4wc/4///+8Lq+ubfP+P///fC7vbu5z/j///70wLy7utH4///+87+9u7rL+P////G8vby7y/X////utr+8vMT1///96bGqp6bG9f///uqxraqpxvj///7qsq2sq8j6///+8rSurbDN/f////e8rbKz0/v////5wLO4u9P6////+Mu/w7/O9v////nOxMbDx/X////4z8rHx8f1////+9PKyMrH9f////vTzcrMyfj////508/Ozsz4////+dTSz8/L+P////3U09DRyfj////91NTR0cz4/////dLU09LO+P////vS1NTTzPj////80dPS0s74/////NLR0tL////369/g////+Ovb2P////Lm1sr9///y5t7R////9uzl4f////jx7uz////48u/t////9u/q6f////Xq5uD////06ubg////9u/t6////vjv6eP///757ujk///++e3q5v////fs6OX////36eXi////9ufj3/////bn4t7////25uHd////9+bg3P////fl39z////45uDc////+Obf2/////nn3tn////559/Z////9+fh2/////jp5N/////46+jj////+e7r5/////nw7ej////58u7p////+fLv6f////ny7+n////48u/q////+fLw6/////nz8Ov////58/Hs////+fTy7f////n08/D////59fTw////+vX08f////r29fL////69vXz////+vf18/////r39fP////69/Xy////+vf18v////r29PH////69vTx////+vXz8P////r08u/////68/Hu////+fLw7f////ny7+v////58e7q////+PDs6f////ju6uf////37enm////9+zo5f////fr5uT////36uXh////9+rk4P////fq5N7////46ePc////+Oni2v////jp4dn////55+La////+ebh2v////jp5N3////57Obi////+e7o5P////nw6ub////58evn////+fHr5/////jx7ef////48uzp////+PLt6v////fy7Ov////38e3r////9/Lu6/////fy7uz////38+7s////+PTv7P////j08e7////69vPy////+vPw7v////fm3Nb////339HM////9+vf4A==",i:"dgdMB0cATAdIAEcASAAhB0kAIQdIAEwHIQf3BkkA9wYhB/YGIQcgB/YG8wjFAPQI0gGaAJkAmgDSAZsA0QKgAJ8AoQd2B0cA+wJfAF4AbgaZBpgGmAaZBsMG9wZKAEkASwchB0wHSwcgByEHSwd2B3UHdgdLB0wHSgdLB3UHSwdKByAHSgcfByAHLQssC/IK9wsoACsMmQbEBsMGxAaZBpoGxQbEBpoGxAbFBu8GyQDIAGYJyADHAGYJxgDzCCwJxwDGACwJ8wjGAMUAzwDOAGIKLQnzCPQI8wgtCSwJxQC9CPQIxAC9CMUAvQjEAIgIIgf4BiMHEQLmAecBLgYEBi8GBAYuBgMGiQVfBYoFjwO5A44DuQOPA7oDjwOQA7oDkAOPA2UDnQB8Ap4AUgJ8Ap0A0gH9AZsAUgVTBX0FvAi7CDwAuwi8CPEIiAtOC08LiQuIC08LMQAzADIATwRYAFcAeQRPBFcATwR5BE4EdAVKBXUF9QXKBcsFSgVLBXUFSwUhBUwFyALyAscCRQREBBoERAQZBBoEFwTsA+0DQANrA2oDawNAA0EDkANmA5EDZgOQA2UDzQP3A8wDogPNA8wDeQR4BE4EeAR5BKMERQZEBhoGnQXIBccFyAWdBZ4FnQaeBsgGngadBnMGRwYcBh0GSAZHBh0G9QMfBPQDdAdKB3UHIAf1BvYGHwf1BiAH9QbLBvYGdgZLBkwGywbMBvYGzAb3BvYGzAZKAPcGSgDMBksAzAaiBksAUACjBVEAxgWcBccFnAWdBccFRwUdBUgFRwUcBR0F5QDkADYNZgudC2ULLAtmC2ULZgssCy0LOQwHDDoM9wvCCyoAKQD3CyoA9wspACgAwQuJC4oLwgvBC4oLwQvCC/cLcQdHB3IHRwdxB0YHxAeZB5oHmQfEB8MHmAeZB8MHmQeYB24HxQbwBu8GmwbFBpoGcAabBpoGmwZwBnEGrQiuCOMIoAvWC9UL1gugC6EL+wD6AHMM9QwiACEAIgDXDCMA1wwiAPUMqwAkBawAUgVRBScFTwUkBSUFrABPBa0AJAVPBawAownKAMkAygCjCeIJownJAGYJygDhCcsA4QnKAOIJywDhCcwA0ACiCt8KxwBnCWYJZwnHACwJvgi9CIgITQciByMHvAD3ByYIggCBABABOAEOATkBgwAOAYQADgENAYQADQEOATgBYwE5AWQBYwE4ATkBCwGHAIYAhwAKAYgACgGHAAsBZQGPAWQBEgGAAH8AEwESAX8AfgATAX8AQQEXAUIB6wLBAuwCwALrAuoC6wLAAsECXwDQAmAA+wLQAl8A3AQHBQYFhwVcBV0FhgWxBbAFhgWHBbEFXAWGBVsFhgVcBYcFsQXbBbAFhAWvBa4FPAZmBjsGZgZlBjsGZQZmBpAGZgaRBpAGOgZlBmQGZQY6BjsGsALaAq8ChQKwAq8CXwVgBYoFigSLBLUEtQO2A+ADMwM0A14DNAMzAwkDtgPhA+ADCwQ2BDUE4QMLBOADCwQKBOADCgQLBDUEuwLmAuUC5gK7ArwCkgJoApMCaAQ9BD4EkARmBJEEuQO4A44DjwNkA2UDZAOPA44DkAO7A7oDuwOQA5EDRQJwAm8CnALHAsYCcgJxAkcCnAJxAnICnQLIAscCnAKdAscCnQKcAnICSANHAx0DYQFgATYBYAFhAYsBhAKFAq8ChQKEAloChAJZAloCWQKEAoMCUgIoAlMCUQUmBScF/QQoBScFKAX9BP4EKAVSBScFUgUoBVMFpgWnBdEFpwLRAp8ApwKfAJ4AfAKnAp4AVAJ+AlMCiQOIA14DdgegB3UHoQegB3YH8Ai7CPEIKAnwCPEIugjwCO8I8Ai6CLsIKQkoCfEIKQkqCWMJOwC8CDwAOwA6ALwIIQhRCFAIUQghCCIIQQAjCFMIUQhSCIQIUghRCCIIUghBAFMIhwg9ADwAuwiHCDwAugiHCLsIUgiFCIQIhQhSCFMIhwtNC04LhwuIC78LiAuHC04LTgsUC08LFAsVC08L4Ak1ADQAogmhCTcANgCiCTcAognfCaEJ3wmiCeAJNQCiCTYAogk1AOAJIArgCTQAiQtQC4oLUAuJC08LFQtQC08LKglkCWMJ3AmfCd0JnwmgCd0JZAmfCWMJnwlkCaAJoAneCd0JHQreCR4K3gkdCt0J3gnfCR4K3gmgCaEJ3wneCaEJIghEAEMARQDLB6EHywegB6EHRgChB0cARgBFAKEHVgCkBFcApAR5BFcAeQSkBKMEpATOBKMEUANeAF0AnQVzBZ4FcwV0BZ4F9gX1BcsFnwV0BXUFdAWfBZ4FIQUiBUwF+AQiBfcEIgUhBfcEoQV3BaIFygWgBcsFoAWhBcsFoAWfBXUFnwWgBcoFzgT5BPgEUwD5BFQAxwLxAsYC8gLxAscC8gLzAh0D8wLyAsgCSAMeA0kDHgMfA0kDHgNIAx0D8wIeAx0DSAJyAkcCHQJIAkcCwgPsA8ED7APCA+0DRgRwBEUEFwQWBOwDGATuAxkEGAQXBO0D7gMYBO0DPwNAA2oDwAPqA78DawOVA2oDlQPAA78DFATqAxUElQOUA2oDlAOVA78DZgNnA5EDGAPtAu4CRAJFAm8CwgLtAuwCwQLCAuwCwgLBApcCmALCApcCxQKbAsYCcQKbAnACmwKcAsYCmwJxApwC9wP2A8wD+AP3A80DoQOiA8wDoQOgA3YDogOjA80DowOiA3gDeQOjA3gDowN5A6QDTAN3A3YDdwOhA3YDoQN3A6IDogN3A3gDcwOeA50DcwN0A54DcwNIA0kDdANzA0kDHwNKA0kDSgN0A0kDogTMBKEEogR4BKMEdAOfA54DnwPJA54DcAZvBkUGRAZvBm4GbwZEBkUGbwZwBpoGmQZvBpoGbwaZBm4GyAXyBccFHAbyBR0G9AX1BR8G9AXKBfUFGwZFBhoGnQZyBnMGcgZIBnMGSAZyBkcGRwZyBnEGRwZGBhwGRgZwBkUGcAZGBnEGRgZHBnEGGwZGBkUGRgYbBhwGHQRIBEcExwPIA/IDyQPIA54DngPIA50DyAPHA50DHwRKBEkESgR0BEkESQcfB0oHdAdJB0oHcwdJB3QH9QbKBssGdAaeBnMGngZ0Bp8GoAbKBp8GygagBssGdQZKBksGdgZ1BksGdQZ0BkoGdAZ1Bp8GdQagBp8GoAZ1BnYGdwZ2BkwGTQZ3BkwGogZMAEsAdwZMAKIGTAB3Bk0GRAYZBhoGHAXyBB0F8QTyBBwFRwVyBXEFcgWcBXEFnAVyBZ0FcgVHBUgFcwVyBUgFcgVzBZ0FbgydDG0MPAxuDG0MxQzmDMQMAg3mDPMANw3lADYNKA03DTYNKQ0VDRYNKQ0oDRUNNw0pDTgNKQ03DSgN/Qz8DOAMFQ39DBYN/Az9DBUNZgueC50LNQp0CjQK9Ak1CjQK9Qn0CbUJ9An1CTUKdgq1CrQKtQrxCrQKLAvxCvIK8Qq1CvIKBwwIDDoMOQxqDDgMmQxqDJoMaww5DDoMawybDJoMagxrDJoMawxqDDkMbAxrDDoMmwxrDGwMBgw5DDgMOQwGDAcMoAtpC6ELKgtkC2MLBgzSCwcM0gsGDNELKQsqC2MLKAAnACsMJwBdDCsMJwAmAF0MJgBcDF0MXAwmACUAjQxcDCUAiwvCC4oL9Qv0C78L9Av1CykMwAuIC4kLwQvAC4kLiAvAC78LwAv1C78LHAdHB0YHcQdwB0YHcAdFB0YHmwdwB3EHcAebB5oH7AftBxgIxAfFB+8HxQfEB5oHmwfFB5oHxQebB8YH7gftB8MHxAfuB8MH7gfEB+8H7AbtBhcHmAdtB24HQgdtB2wHwgeYB8MH7QfCB8MHwgfsB8EH7AfCB+0HmQdvB5oHbweZB24HbwdwB5oHcAdvB0UH7QYYBxcHGAdCBxcHnAabBnEGcgacBnEGnAZyBp0GSwgcCEwIGwgcCEsISQhKCHwISggbCEsIjgZjBmQGYwaOBo0GjwZlBpAGZQaPBmQGjwaOBmQGjgaPBrkGPQw+DG8Mbgw9DG8MPQxuDDwM1wvWC6ELDAzXC9gL5gz0APMA9ADmDMUM9QD0AMUMxgz1AMUMdAz7AHMMdwx4DAMAAgB3DAMAFAwTDN8L4QsWDBUM4gsWDOELDwzbCxAMTApLCgsKSwpMCosK1wy0DCMAtAzXDLMMigxYDFkMWAwmDFkMGQBBDRoA6gsfDB4M6wsfDOoLsgyKDLMMzwSrAKoAqQDPBKoAJAX6BCUF+gTPBNAE+gQkBasAzwT6BKsAfAVSBX0FfAVRBVIFUQV8BXsFpwV8BX0FfAWmBXsFpgV8BacFUAVPBSUFUAVRBXsFJgVQBSUFUAUmBVEFzgAiCmIKIgrhCeIJIgojCmIKIwoiCuIJoQrPAGIKoQrQAM8AoQqiCtAALQloCSwJaAlnCSwJiQi+CIgIigiJCFYIvQj1CPQIvgj1CL0I0weoB6kH0gfRB6cH0QfSB/0HqAfSB6cH0geoB9MHLAheCCsI0gf+B/0H/gfSB9MH+Ab5BiMH+Qb4Bs4GpQfPB6QHzwelB9AHfwapBn4Gowd5B6QHeQejB3gHdwdNB3gHzAe6ALkA+wfPB9AHzwf7B/oHTwV5Ba0AeQWuAK0AzgWwAK8Adwe3AE0HtwC2ACIHTQe3ACIHJQgkCMAAvQC8ACYIJQi9ACYIiwjACIoIxADDAIgItgC1ACIHtQD4BiIHMQYGBgcGfwVUBVUFVAUqBVUFKQYoBv4FqQaoBn4GqAapBtMGsQAjBrIAsAAjBrEAowa0ALMA0QDQAN8KGgvRAN8K0QAaC9IAogqjCt8KowpkCmUKZAqjCqIKGgtUC9IA4AAQDeEAEA0RDeEAtgyPDJAMjwy2DNsAtgzcANsA3AC2DNgMgQARARABEQE7ARABOwERATwBEQGBAIAAEQESATwBEgERAYAADgEPATkBDwEOAYMADwGDAIIADwGCABABDQGFAIQACwEMATYBDAELAYYAhQAMAYYADAGFAA0BOwE6ARABOgE7AWUBOgEPARABDwE6ATkBOQE6AWQBOgFlAWQBZgE7ATwBOwFmAWUBvAGRAZIB5gG8AecBjwG6AbkBkQFnAZIBZwFoAZIBZgFnAZEBZwFmATwBfgAUARMBPgEUAT8BFAE+ARMBFAF+AH0AFwF7AHoAvQG8AZIBvAG9AecBEgI9AjwCEQISAjwCEgIRAucBlAK+ApMCnAFxAXIBGwEaAXcAQAMWA0EDFgPrAuwCmgFvAXABnQGcAXIBHgIdAvMBSAIeAkkCHgJIAh0CnwGeAXQBnQGeAcgBkAWPBWUFjwWQBboFDQU4BTcFDAUNBTcFYgZjBo0G4gW3BbgFtwWNBbgFjQW3BYwFhwSGBFwEhgSHBLEEMwVeBV0FXgVfBYkFCgXgBAsFigS0BIkEtASKBLUEtASzBIkEswS0BN4EMAUFBQYF2gQFBQQFLgYtBgMG3QUIBgcGiAWHBV0FswWIBYkFXgWIBV0FiAVeBYkFMgUzBV0FXAUyBV0FMgUIBTMFCAUyBQcFWgWEBVkFWgUwBVsFhgWFBVsFhQVaBVsFWgWFBYQFhQWGBbAFrwWFBbAFhQWvBYQFrQWsBYIFrAXWBasF2AWtBa4FgwWEBa4FrQWDBa4FhAWDBVkFgwWtBYIF2wXaBbAF2gWvBbAFrwXZBa4F2QUEBgMG2QXaBQQG2gXZBa8F2AXZBQMG2QXYBa4FOgYQBjsGEAY6Bg8GEAYPBuUF5gUQBuUFOAY3Bg0GDgY4Bg0GYgY4BmMGOAZiBjcGDgbkBQ8GDwbkBeUF5AW6BeUF2wKwArEC2wLaArAC2wIGAwUD2gLbAgUDMQIyAlwCMgIxAgcCWwIxAlwCWwKFAloCsAKGArEChQKGArAChgKHArEChwKGAlwChgJbAlwCWwKGAoUC4gHjAQ0CiwVhBYwFYQWLBWAFiwW1BYoFYAWLBYoFYASLBIoEiwRgBGEEYAQ2BGEENgRgBDUECwQMBDYEDAQLBOEDDQQMBOIDDAThA+IDXQSHBFwEXgRdBDMEMgRdBFwEXQQyBDMENAReBDMENAQKBDUE5wS8BL0EjASLBGEEYgSMBGEEYwRiBDgEDAQ3BDYENwQMBA0ENgQ3BGEENwRiBGEENwQNBDgEYgQ3BDgE4AThBAsF4QQMBQsFZwM8Az0DPANnA2YD6AK+AukCZwJmAjwCPQJnAjwCZwI9AmgCkgJnAmgCuwKRArwCkQKSArwCZwKRAmYCkQJnApICkgS8BJEEvASSBL0EaARnBD0EkgRnBGgEZgRnBJEEZwSSBJEEPAQ7BBEEOwQ8BGYEZwQ8BD0EPARnBGYEZQQ7BGYEkARlBGYEZQSQBI8EOwRlBDoE5wTmBLwEEAXmBBEF5gTnBBEFtwO4A+ID4QO3A+IDtwPhA7YDDQQOBDgEuwPlA7oD5QO7A+YDEATmAxEEOwQQBBEEEATlA+YD5QMQBA8EEAQ7BDoEDwQQBDoECgM0AwkD3wIKAwkDCgPfAuACRQJGAnACcQJGAkcCRgJxAnACcgNHA0gDcgNzA50DcwNyA0gDlgAoAZcA/gAoAZYA0wH9AdIBCAIyAgcCMwIIAgkCMgIIAjMC3wEKAgkCiQJfAooCCgLgAQsC3wHgAQoCNQEKAQsBNQELATYBYAE1ATYBNQFgAV8BYQGMAYsBtgGMAbcBjAG2AYsBjAGNAbcBWAJZAoMCggJYAoMCWAKCAlcCMQIGAgcCBgLcAQcC3AEGAtsBKAIpAlMCVAIpAioCKQJUAlMCJwIoAlICnAAnAp0AJwJSAp0AKAInAv0BJwKcAJsA/QEnApsA/AT9BCcFJgX8BCcFgAV/BVUFgQVXBYIFrAWBBYIFgQWsBasFgAWBBasFVwVYBYIFgwVYBVkFWAWDBYIFpgWlBXsFqwKsAtYCUgJ9AnwCfQKnAnwCfQJSAlMCfgJ9AlMC0AOlAKQAogB7A6MAowB7A6QAJgOiAKEAVAJ/An4C/QTTBP4EWQNaA4QDWgNZAy8DMAMvAwUDMAMxA1sDWgMwA1sDMANaAy8DBgMwAwUDMQMwAwYDgQSrBIAEtQO0A4oDtAOJA4oDKQliCSgJYgkpCWMJKQnyCCoJOgDyCLwIvAjyCPEI8ggpCfEIKgnyCDkA8gg6ADkAIAj0B/UHIQggCPUHIAghCFAIQgAiCEMAQgBSCCIIUghCAEEAPgAjCD8AIwhUCFMIhwhUCD0AVAg+AD0APgBUCCMIIwhAAD8AQAAjCEEAuQi6CO8IVgwkDFcMJAxWDCMMDApMCgsKGgobClsKGwpcClsKGwrbCdwJ2wkbChoKDwtKC0kLSguDC0kL3wkfCh4KHwrfCeAJIAofCuAJMwAhCjQAIQogCjQAIQozADEAnwmeCWMJngmfCdwJngliCWMJYgmeCZ0JngnbCZ0J2wmeCdwJXgodCh4KXAqbClsKnAqbClwKRAD2B0UA9gfLB0UA9gdEACIIywf2B/UH9gchCPUHIQj2ByIIXABQA10AJQNQA08DJQP7Al4AUAMlA14AIQb2BfcFSwYhBkwGzAWhBaIF9gXMBfcFoQXMBcsFzAX2BcsFyQXIBZ4FnwXJBZ4FyQWfBcoF9AXJBcoFTgVTAFIAdgV3BaEFSwV2BXUFdgVLBUwFdwV2BUwFdgWgBXUFoAV2BaEFpARVAM4EVQD5BM4E+QRVAFQAVQCkBFYA8QIcAxsDHAPxAvICHAPyAh0DRwMcAx0DHANGAxsDRgMcA0cDxwPxA8YD8QPHA/IDwgPDA+0DwwPuA+0DaANnAz0DEwPoAukCPwMVA0ADFQMWA0ADFgMVA+sC6wIVA+oCFgTrA+wD7APrA8ED6wPAA8ED6wMWBBUE6gPrAxUEwAPrA+oDPQQTBD4EEwQUBD4EuwO8A+YDvAO7A5EDGQMYA+4C7wIZA+4CGQMaA0QDGgMZA+8CbgJEAm8CmQJuAm8CbgKZApgCRAIaAkUCmgKbAsUCmgKZAm8CcAKaAm8CmwKaAnACxALvAu4C7wLEAsUCxAKaAsUCmgLEApkCIQT2A/cDIQRMBEsEoQPLA6ADywP2A/UD9gPLA8wDywOhA8wDeQN6A6QDXAB6A1ADUAN6A08DegN5A08DTANLAyEDSwNMA3YDzQSiBKMEogTNBMwEzATNBPcEzgTNBKMEzQT4BPcEzQTOBPgEIAVLBUoFSwUgBSEFIQX2BPcE9gTMBPcEIAX2BCEF9gQgBfUEHwUgBUoFIAUfBfUEzATLBKEE9gTLBMwEywT2BPUEdwSiBKEEogR3BHgETQQjBE4EeARNBE4EdwRNBHgETQR3BEwEyQPKA/QDnwPKA8kDygOfA6ADygP1A/QDygPLA/UDywPKA6AD8AUbBhoGGwbxBRwG8gXxBccF8QXyBRwG8QXGBccF8QXwBcYF8AXxBRsGdARzBEkEcwRIBEkEHgRIBB0EHwQeBPQDHgQfBEkESAQeBEkESAdJB3MHRwdIB3IHSAdzB3IHygbJBp8GyQaeBp8GngbJBsgG9Ab1Bh8H9AbKBvUG9AbJBsoGSQZ0BnMGdAZJBkoGSAZJBnMGSgZJBh8G+AVPAE4ATwD4BVAATQYiBk4AIgb4BU4AIgZNBkwGIQYiBkwG+AUiBvcFIgYhBvcFKwlkCSoJKwkqCTkAOAArCTkAoQZ3BqIGdwahBnYGoQagBnYGoAahBssGoQbMBssGzAahBqIGTQBNBk4ATQBMAE0GEQYQBuYFEQY8BjsGEAYRBjsGOgU7BWUFOwU6BRAFOwUQBREFPAU7BREFlQVqBWsF8gTzBB0FRgVHBXEFRwVGBRwFGwXxBBwFRgUbBRwFGwVGBUUFagVABWsFlgWVBWsFlQWWBcAFlgXBBcAFwQWWBZcFbAWWBWsFlgVsBZcFmwScBMYEwwTtBMIE4wAmDeQAbgyeDJ0MngzFDMQMnQyeDMQMngxuDG8MmwzBDJoMwQybDMIMwQzjDOIM4wzBDMIMnQycDG0MmwycDMIMnAxsDG0MnAybDGwMAQ3lDAIN5gzlDMQM5QzmDAIN8gACDfMA8gDxAAINGg0BDQIN8QAaDQINGg3xAPAA/AzfDOAMvQzfDN4M3wz7DN4M+wzfDPwMKA0UDRUNFA38DBUN+wwUDRMNFA37DPwMKg0pDRYNKQ0qDTgNKg05DTgNFw0qDRYNaQyZDJgMagxpDDgMaQxqDJkMBQwGDDgMBgwFDNEL/gwXDRYN/Qz+DBYNaAtpC6ALZwtmCy0LZwueC2YLZwstCy4LaAtnCy4LKQvvCioL9Qk2CjUKdgo2CjcKdgp3CrUKdwp2CjcKdQp0CjUKNgp1CjUKdQo2CnYKdQp2CrQKOwxsDDoMCAw7DDoMbAw7DG0MOww8DG0MawtqCzELaQtqC6ELBgk/CQUJtgn1CbUJ+Qn4CbkJ9ArzCrcK8wr0Ci4LLQvzCi4L8wotC/IKZwibCJoIzwiZCJoI/Qn8Cb0J/Am8Cb0JvAl/Cb0JfwmACb0J/Ak9CjwKPQr8Cf0JMgtrCzEL+gr5Cr0K+Qq8Cr0KvAr5CvgK6gmrCesJLAorCusJKwrqCesJKgorCmoKKwoqCuoJ7AksCusJ7AktCiwKrQpuCm8KbgovCm8KLwowCm8KMAovCu8JLwpuCi4K7gkvCi4KLwruCe8JZAubC2MLKwtkCyoLKwvxCiwLKwssC2ULZAsrC2UL1AvTC54L0wvUCwgMngvTC50L0wvSC50L0wsIDAcM0gvTCwcMJACNDCUAwgsrACoAiwsrAMIL9gvBC/cL9gv3CysM9gvAC8ELwAv2C/ULXQwqDCsMKgz2CysM9gsqDPULXAwqDF0MKgxcDCkM9QsqDCkMRQcbB0YHGwccB0YHGQhICBgISAgZCEkI7QcZCBgI7gcZCO0HaQeTB2gHlAdpB2oHaQeUB5MHlgdrB2wHwAeWB8EHQAdrB2oHvgboBr0GFgfsBhcHFgdABxUH7AbCBu0GwgaYBsMG7QbCBsMGwgbsBsEGbQeXB2wHlwdtB5gHwgeXB5gHlweWB2wHlwfCB8EHlgeXB8EHGgcZB+8GGgcbB0UH8AYaB+8GGwcaB/AGRAdvB24HbwdEB0UHRAcaB0UHGgdEBxkHxAbuBsMG7gbtBsMG7gbEBu8GGQfuBu8G7gYYB+0GGAfuBhkHQwdtB0IHGAdDB0IHbQdDB24HQwdEB24HQwcYBxkHRAdDBxkHmwbGBsUGnAbGBpsGxgbwBsUGRgh4CEUIxQfwB+8H8AfFB8YH8AcbCO8HGwjwBxwIegiuCK0IewhJCHwIewhICEkIewh6CEgIegh7CK4IGghKCEkISggaCBsIGQgaCEkIGggZCO4HGgjuB+8HGwgaCO8HugaPBpAGjwa6BrkGOgcPBxAHcwmwCXIJZQiZCJgI2gYEB9kGBAfaBgUHMAcxB1sHCAfeBgkHtAaJBooG5AbjBrkGugbkBrkG5AYPBw4H4wbkBg4H4wa4BrkGjga4Bo0GuAaOBrkGPQwLDD4M1wsLDNYLPgwLDAwMCwzXCwwMxgz2APUA+gByDHMMPgxwDG8MQgx0DHMMQgwPDBAMEQxDDBAMQwxCDBAMQwxEDHUMRAxDDBEMdAxDDHUMQgxDDHQMEgwTDEUMRAwSDEUMEgxEDBEM/QB0DHUMAAD9AHUMAQB3DAIAFAxGDBMMEwxGDEUMRgx3DEUMdwxGDHgM4gsXDBYMowvZC9gLDQwMDNgL2QsNDNgLowukC9kL2gvbCw8MpAvaC9kLFwzjCxgM4wsXDOILsAt5C7ELigpLCosKigrICokKyArHCokKAwvHCgQLxwrICgQLJwxaDFkMJgwnDFkMJwzyC/ML8gsnDCYMXAxbDCkMWwxcDI0MWwyNDIwMWgxbDIwMiwyKDFkMWgyLDFkMigyLDLMMiwy0DLMMiwxaDIwMtAyLDIwMQA0ZABgAGQBADUENCgDnDAsANQ0iDSMNIg00DSENNA0iDTUNQQ00DRoANA01DRoAHAA1DSMNrgyFDIYMUwyEDFIMhAxTDIUM6Qu0C+oL6QsdDOgL6QvqCx4MHQzpCx4MVgxVDCMMVQwiDCMM9Az1DCEA1wzWDLMM1gyyDLMM1gzXDPUM9AzWDPUMiQxYDIoMsgyJDIoMsQyJDLIMWAyJDFcM0wywDNQMsAyxDNQMDA3xDA0N8QwMDfAMzwyrDKwMqwzPDM4MHwxRDB4MUQwfDFIMgAyBDKkMgQyADE8MgAxODE8MTgyADH8MownjCeIJ4wkjCuIJpQnlCeQJ5QmlCaYJpQloCaYJaAmlCWcJzQAiCs4A4QnNAMwAIgrNAOEJIwpjCmIKYwqhCmIKoQpjCqIKYwpkCqIKZAolCmUK5QklCuQJJArjCeQJ4wkkCiMKJQokCuQJJAolCmQKJApjCiMKYwokCmQKJQomCmUKJgolCuUJ5gnlCaYJpwnmCaYJ5gkmCuUJJgrmCScKJwrmCecJ5gmnCecJVQiJCIgIwwBVCIgIVQjDAMIAVQjCAFYIiQhVCFYI9gj1CL4IaQloCS0JaAlpCaYJaQmnCaYJOQk4Cf8INwlzCXIJNwk4CXMJxgj9CMUIxwjGCJEIKgj7BysI+wcqCPoHXghdCCsIXQheCJEIXQgqCCsIKghdCFwIiQi/CL4IvwjACPcIvwiJCIoIwAi/CIoI9gi/CPcIvwj2CL4IjQjDCMII/Qj8CMUI/AjECMUIxAiPCMUIMQkyCW0JwAj4CPcI+AgxCfcIMQn4CDIJqAd+B6kHLQgsCP0H/gctCP0H/wf+B9MH+QYkByMHJAf5BvoGowakBs4GpAajBnkG+QbPBvoGzwbQBvoGzwb5Bs4GpAbPBs4GfAamBnsGpgZ8BqcG0QamBqcGpgbRBtAGegelB6QHpQd6B3sHeQd6B6QHegd5B08HpQemB9AHpgelB3sH0QemB6cHpgfRB9AHqQbUBtMG1Ab+BtMGVAcpByoHTgd5B3gHeQdOB08HTgdNByMHTQdOB3gHJAdOByMHTgckB08HJgf7BvwG+wbRBvwG0Ab7BvoG0Qb7BtAGogfMB7kAdweiB7kAoweiB3gHogd3B3gHuwD3B7wA9we7AMwHuwC6AMwH+Af3B8wH+QfOB/oHzgfPB/oHzgejB6QHzwfOB6QHKQj5B/oHKggpCPoHKQgqCFwI/AfRB/0HLAj8B/0H0Qf8B9AH/Af7B9AH/AcsCCsI+wf8BysIuAB3B7kAuAC3AHcHJAjBAMAAwgDBAFYIwQAkCFYIvgAlCMAAvgC9ACUIvwC+AMAAVwiLCIoIVwgkCCUIVwiKCFYIJAhXCFYIjAiNCMIItQDNBvgGzQa1ALQA+AbNBs4GzQajBs4GowbNBrQAMQYwBgYGCAYyBgcGMgYxBgcGMwYyBggGhgawBoUGVAZ/Bn4GKgZUBikG1gXVBasFVAV+BVMFfgVUBX8FUwV+BX0FVAUpBSoFKQUoBf4EKAUpBVMFKQVUBVMFpwXSBdEFegakBnkGUQZ8BnsGUQYmBicGTwZ6BnkG+QXOBc8F+QWwAM4F+QUjBrAAeAajBrMAowZ4BnkGsgB4BrMAGwtUCxoLVAvTANIAjgtXC48LjwyODF8MjgyPDNsA2gCODNsALQxeDCwMXgyODNoAjgxeDF8MXgwtDF8M+gstDCwM+gv7Cy0M+Qv6CywMWgshC1sLYAyPDF8MjwxgDJAM3QDcANgM2QzdANgM3QD2DN4A3QDZDPYM3wD2DPcMEA3fAPcM3wAQDeAA9gzfAN4AtwzZDNgMtwy2DJAMtgy3DNgM3wy+DOAMvgzfDL0M+Az3DNsM+AwQDfcMEA34DBEN+Az5DBEN+QwSDRENJg0SDRMN+AzcDPkMugzcDNsM3Az4DNsMDAE3ATYBNwFhATYBNwENATgBNwEMAQ0BjgGNAWMBjgFjAWQBjwGOAWQBjgGPAbkBYgE3ATgBNwFiAWEBYwFiATgBjQFiAWMBYgGMAWEBjAFiAY0BkAGPAWUBZgGQAWUBkAFmAZEBkAG6AY8BuwG8AeYBvAG7AZEBuwGQAZEBkAG7AboBuwHmAeUBugG7AeUBPQE+AWgBZwE9AWgBPQESARMBPgE9ARMBEgE9ATwBPQFnATwBFgEXAUEBFgF7ABcBvQGTAb4BaAGTAZIBkwG9AZIB6AG9Ab4BvQHoAecB6AESAucBlAK/Ar4CvwLAAuoC6QK/AuoCvgK/AukCdgAbAXcAHQF1AHQAeQB4ABkBGgF4AHcAeAAaARkBeQAYAXoAGAEXAXoAGAF5ABkBQwEYARkBFwEYAUIBGAFDAUIBRQEaARsBbwFFAXABGAMXA+0C7QIXA+wCFwMWA+wCFgMXA0EDmwFxAZwBcQGbAXABmwGaAXABGgFEARkBRAFDARkBRQFEARoBRAFFAW8BUgFoAGcAUgEnAWgAUgFnAGYAawAnASYBbABrACYBbwBuACMBJQFsACYBIgFvACMBdQGfAXQBSgF1AXQBcwGdAXIBngFzAXQBcwGeAZ0B9AEeAvMBUQJiAGEAYgBRAmMAewJRAmEATwJ5Ak4CeQJPAnoCeQKkAqMCpAJ5AnoCcwKdAnICcwJIAkkCSAJzAnICnQKeAsgCcwKeAp0C+gLQAvsCJQP6AvsCdwNNA3gDTQN3A0wDuwXmBeUF5gW7BbwFugW7BeUFkAW7BboFuQTjBLgE4gQNBQwF4gTjBA0F4gThBLcE4QTiBAwF4gS3BLgE4wTiBLgEjgWNBWMFjQWOBbgFZAWOBWMFjgVkBY8FjwVkBWUFZAU6BWUFDQUOBTgF4wQOBQ0FDAbiBQ0GCwYMBjYGDAY3BjYGNwYMBg0G4QW3BeIFDAbhBeIF4QUMBgsGhgRbBFwENQVgBV8FNQUKBQsFXgU0BV8FNAU1BV8FNQU0BQoFNAVeBTMF3wS0BLUEtATfBN4E4ATfBLUECgXfBOAE3QSzBN4E3QQIBQcFCAXdBN4E3ATdBAcFMQVcBVsFMAUxBVsFMgUxBQcFMQUyBVwFBwUxBQYFMQUwBQYFMAUvBQUFBQUvBQQFLwVaBVkFWgUvBTAFsASGBLEErwSwBNoEqwbWBtUGAQfWBtcG1gasBtcGrAbWBqsGrwbaBtkGrwaEBoUGsAavBoUGrwawBtoGhAZaBoUGMAZaBi8GqgaABqsGqgbUBqkGqgapBn8GgAaqBn8GqgarBtUG1AaqBtUGWAYtBi4GWAaDBoIG3AXbBbEF2wXcBQYGBgbcBQcG3AXdBQcG3QXeBQgG3gXdBbMF3QWyBbMFsgWIBbMFsgXcBbEF3AWyBd0FhwWyBbEFiAWyBYcFAAbWBQEGAAbVBdYFAgbYBQMGLQYCBgMGAgYsBgEGLAYCBi0G1wWsBa0F2AXXBa0F1gXXBQEGrAXXBdYF1wUCBgEGAgbXBdgFXwZgBooGiQZfBooG6AbnBr0G5wa8Br0GOQY4Bg4GOQY6BmQGYwY5BmQGOAY5BmMGOgY5Bg8GOQYOBg8G5AW5BboFjgW5BbgFuQWPBboFuQWOBY8FXQKHAlwCXQIyAjMCMgJdAlwCXAMxAzIDMQNcA1sDtAKJAooCCAMzAzIDMwMIAwkD3ALbArEC2wLcAgYDXQKIAocC4AHhAQsC4QHgAbYB4QG2AbcB4gHhAbcBkQKQAmYCkAKRArsCDgMPAzkDDALiAQ0CDALhAeIBDAI2AgsC4QEMAgsCYgWNBYwFYQViBYwFjQViBWMFYgVhBTcFOAViBTcFYwViBTgFXwRgBIoEXwSKBIkEXgRfBIkEYARfBDUEXwQ0BDUENARfBF4EXQSIBIcEswSIBIkEiAReBIkEiARdBF4EEgU8BREF5wQSBREFtgSMBLcE4QS2BLcEtgThBOAEtgTgBLUEiwS2BLUEjAS2BIsEYwSNBGIEjQSMBGIEtwSNBLgEjASNBLcEDwM6AzkDZAM6A2UDOgNkAzkD5wLmArwCZARlBI8EZQRkBDoE4wMOBA0E4wO4A7kD4wMNBOIDuAPjA+IDOQRjBDgEDgQ5BDgEZAQ5BDoEOQRkBGMEOQQPBDoEOQQOBA8EXwNgA4oDiQNfA4oDNANfA14DXwOJA14DYAM1AzYDCgM1AzQDNQNfAzQDXwM1A2ADiwO1A4oDYAOLA4oDiwO2A7UDYwNkA44DZANjAzkD8AIaA+8C8ALvAsUC8ALxAhsDGgPwAhsD8ALFAsYC8QLwAsYClwBTAZgAKAFTAZcAlACTAP4AlACWAJUAlAD+AJYAkwD/AP4AkgCRAAAB/wCSAAABkgD/AJMAjwCOAAMB/gEoAv0B0wH+Af0B/gEpAigCtgG1AYsB4AG1AbYBtAG1Ad8BtQHgAd8B3gG0Ad8BCALeAQkC3gHfAQkCtAHeAbMBjgAEAQMBXAFbATEBWwEwATEBNAE1AV8BNQE0AQoBXgE0AV8BMwE0AV4BNQIKAgsCNgI1AgsCLAItAlcCLQJYAlcCAgItAiwCiAGyAYcBsgGIAbMB3gHdAbMB3QHeAQgC3QGyAbMBsgHdAdwB3QEIAgcC3AHdAQcC2gGwAdsBBgIFAtsBBQLaAdsB+wT8BCYF+wT6BNAE+wQmBSUF+gT7BCUFKgUrBVUFKwUqBQAFVgUsBVcFgQVWBVcFKwVWBVUFVgUrBSwFVgWABVUFVgWBBYAFWAUuBVkFLgUvBVkFLwUuBQQFpQXQBc8F0AWlBaYF0AWmBdEFpQV6BXsFegVQBXsFUAV6BU8FegV5BU8FeQWkBa4AegWkBXkFpAV6BaUFzgWkBc8FpAWlBc8FrgCkBa8ApAXOBa8ArALXAtYCqAJ9An4CfQKoAqcCggKBAlcCrAKBAoICgQKsAqsCgAKBAqsCAAIrAioCUASoAKcAUAQlBCYEpgAlBKcAJQRQBKcA+wPQA9EDJQT7AyYE+wMlBKYA+wOmAKUA0AP7A6UApgPQA6QAewOmA6QAfAOmA3sD0AOmA9EDfANRA1IDUQN8A3sDUQN7A6IAJgNRA6IA/gPTA9QDqAPTA9IDfQN8A1IDqAN9A34D1QKrAtYC/ATSBP0E0gTTBP0EhQNaA1sDWgOFA4QD2QOvA9oDrwOwA9oDhQOvA4QDrwOFA7ADBwQGBNwD/wP+A9QD1QP/A9QDrwOuA4QDrgOvA9kDgwOuA60DgwNZA4QDrgODA4QDKgX/BAAF/wTVBAAF/wQpBf4EKQX/BCoFqgR/BIAEqwSqBIAE1QSqBKsEVgSBBIAEgQRWBFcEgQSsBKsE1wSsBK0EVgQsBFcErAPXA9YD1wOsA60D3wO1A+AD3wO0A7UDCgTfA+ADCQTfAwoECQQ0BDMENAQJBAoECAQJBDMEMgQIBDMEBwQIBDIE3QMHBNwD3QMIBAcEiQOzA4gDtAOzA4kDngdzB3QHywfKB6AHygfLB/UH9AfKB/UHyQfKB/QHhQi4CIQIuQi4CIUIuQiGCLoIhgi5CIUIhgiHCLoIhghUCIcIhgiFCFMIVAiGCFMIGwkaCeMIrgjkCOMI5AgbCeMIVAkaCRsJfQiwCHwISgh9CHwIfQhKCEsIuAuBC7kLTghPCIEITwggCFAIgghPCFAITwiCCIEIgwiCCFAIUQiDCFAIgwhRCIQIGwocClwKHQocCt0JHArcCd0JHAobCtwJTAsSC00LEgtMCxELmwqaClsKFAvYChUL1wrYChQLDgsPC0kLTAtLCxELSwtMC4ULTAuGC4ULhwuGC00LhgtMC00LgQuCC7kLgwuCC0kLYAofCiAKHwpfCh4KXwpeCh4KYApfCh8KFgtQCxULJAMlA08D+gIkA/kCJAP6AiUD9gL3AiED9AL1Ah8DHgP0Ah8D9AIeA/MCIAYhBksGIQYgBvYFIAZKBh8GSgYgBksG9QUgBh8G9gUgBvUFzAXNBfcFzQXMBaIFzQX4BfcFzQWiBaMFUADNBaMF+AXNBVAA8wXJBfQF8gXzBR0G8wXyBcgFyQXzBcgFIwX5BFMATgUjBVMA+QQjBfgEIwUiBfgEeAVSAFEAeAVOBVIAowV4BVEAogV4BaMFdwV4BaIFlgOVA2sDwAOWA8EDlQOWA8ADRgNFAxsDRQMaAxsDRQNvA0QDGgNFA0QDcgNxA0cDcQNGA0cDHATxA/IDHQQcBPIDHAQdBEcERgQcBEcEcQRGBEcEmwRxBJwEcQRwBEYEcQSbBHAEmAPDA8IDwwOYA5kDxAPDA5kDwwPEA+4D8QPwA8YD8APFA8YD7gPvAxkEGQTvAxoExAPvA+4D7wPEA8UD7wPwAxoE8APvA8UDFgRABBUEQAQ/BBUEFAQ/BD4EPwQUBBUEPgNoAz0DEwM+Az0DvQOSA5MDkgNoA5MDkgO8A5EDvAOSA70DZwOSA5EDaAOSA2cDFAMVAz8DPgMUAz8DFAM+AxMDFQMUA+oCFAPpAuoCFAMTA+kCPAQSBD0EEgQTBD0EEgQ8BBEEEgToAxMEQgMXAxgDFwNCA0EDGwJGAkUCGgIbAkUCmQLDApgCxALDApkCwwLCApgCwwLEAu4C7QLDAu4CwgLDAu0CIAQhBEsEIQQgBPYDSgQgBEsEIARKBB8EIAQfBPUD9gMgBPUDWAAkBFkAJARYAE8EJARPBE4EIwQkBE4EzgP4A80DowPOA80DzgOjA6QDzwPOA6QDpQNcAFsApQN6A1wAegOlA6QDpQPPA6QDWgClA1sApQNaAM8DoAN1A3YDdQNLA3YDnwN1A6ADSwN1A0oDSgN1A3QDdQOfA3QDSQVzBUgFSQUfBUoFdAVJBUoFcwVJBXQFTAR2BEsEdwR2BEwEdgR3BKEEIgRNBEwE+AMiBPcDIgT4AyMETQQiBCMEIgQhBPcDIQQiBEwE8wMeBB0E8wMdBPID8wPJA/QDHgTzA/QDyAPzA/ID8wPIA8kDHQdIB0cHHQccB/IGHAcdB0cHSAceB0kHSQceBx8HHgf0Bh8HHQceB0gHKwllCWQJoAllCaEJZAllCaAJoQllCTcAZQk4ADcAZQkrCTgA5wXmBbwF5wURBuYFZgU7BTwFZgWQBWUFOwVmBWUFlAVqBZUFQwYZBkQGQwYYBhkGQwZEBm4GZwZmBjwGZgZnBpEGHgVJBUgFSQUeBR8FHQUeBUgF8wQeBR0FcAVGBXEFRgVwBUUF8AXFBcYFcAVvBUUFbwVwBZoF8QTwBMYEGwXwBPEE7QTsBMIE7ATtBBcF7ATBBMIEwQTsBOsEFgXsBBcF7AQWBesEFgVABRUF6wQWBRUFRQRvBEQEcARvBEUEEQ3iAOEA4wDiACYNEg3iABEN4gASDSYNwAzBDOIMwAyZDJoMwQzADJoMwwydDMQM5QzDDMQMwwycDJ0MnAzDDMIMAQ0ZDQANGg0ZDQENFA0nDRMNJw0UDSgNJw0oDTYNJw0mDRMN5AAnDTYNJg0nDeQALQ0aDfAALQ0ZDRoNNw3mAOUA5gA3DTgNOQ1CDTgN5gBCDecAQg3mADgNQw1CDTkN5wBCDegAQg1DDegAaQw3DDgMNwwFDDgMBAw3DDYMNwwEDAUM/gz/DBcN/wzjDAAN4wz/DOIM/wz+DOIM4Qz9DOAM4Qz+DP0M/gzhDOIM4QzADOIMZwufC54L1AufC9ULnwvUC54LnwugC9ULnwtoC6ALnwtnC2gL9Am0CbUJtAl3CbUJdwm0CXYJMArwCTEK8AkwCu8JsAnwCe8JtQq2CvIKdwq2CrUKtgrzCvIKtgp3CngKtwq2CngK8wq2CrcKdwo4CngKOAp3CjcKdQqzCnQKswp1CrQKOwwJDDwMCQzUC9UL1AsJDAgMCQw7DAgMogtqC2sL1wuiC9gLogvXC6ELaguiC6ELogujC9gLowuiC2sLBAnNCAUJBAk9CQMJzgjNCJgIzgjPCAYJzggGCQUJzQjOCAUJmQjOCJgIzwjOCJkI9gk2CvUJtgn2CfUJNgr2CTcK+Qk5CvgJOAo5CngKOQo4CvgJ9AovCy4LLwtoCy4LaAsvC2kL9woyCzELMgv3CvgK0QibCJwI0QgJCQgJCQlCCQgJQgkJCUMJugl9CbsJ+gm6CbsJugn5CbkJugn6CfkJewl6CT8JCQkKCUMJrAviC+ELqwusC+ELrAurC3QLwAmDCcEJvwnACf8JRwmCCUYJgglHCYMJggmBCUYJgQmCCb8JwAmCCYMJggnACb8J/gm/Cf8JPwr+Cf8JwAkACv8JAQoACsEJAArACcEJvAq7Cn0Kuwq8CvgK9wq7CvgKugq7CvcKfgq8Cn0KvAp+Cr0KMwsyC/gK+QozC/gKNQs0C/oKNAv5CvoKMws0C20LNAszC/kKvwqACoEK+wo1C/oKaQoqCmoKqwmqCW0JqgmrCeoJ7QnuCS4K7QnsCa0JLQrtCS4K7AntCS0KqwmsCesJrAnsCesJ7AmsCa0JmwucC9ELnAubC2QLnAvSC9ELnAtkC2ULnQucC2UL0gucC50LKwvwCvEKswrwCu8K7wrwCioL8AorCyoL8QrwCrQK8AqzCrQKJQskC+oKrQquCuoKrgqtCm8KtQy0DIwMjQy1DIwMJAC1DI0MtAy1DCMAtQwkACMAlAe+B5MHlQeUB2oHlQeWB8AHaweVB2oHlgeVB2sH6gcVCOkHFwjsBxgI6wfAB8EH6wfqB8AH7AfrB8EHFwjrB+wHwAbqBr8G4Qe3B+IHvgbpBugG6gbpBr8G6Qa+Br8GQQcWBxcHFgdBB0AHQAdBB2sHQgdBBxcHQQdCB2wHawdBB2wH7AbrBsEGFgfrBuwG6wYWBxUH6gbrBhUH6wbABsEGwAbrBuoGHAfxBvIGGwfxBhwH8QYbB/AGxgbxBvAGxwacBp0GxwbGBpwGxwbxBsYG8QbHBvIGxwbIBvIGxwadBsgGeghHCEgIFwhHCEYISAhHCBgIRwgXCBgI5wbmBrwGDwc5Bw4HOgc5Bw8HAwgCCNcHNAhmCDMIZghlCDMIZQhmCJkImQhmCJoIZghnCJoIZgg0CGcI2gcFCNkHaQidCJwIOQgJCAoIBgfcBgcHMQcGBwcHBgcwBwUHBgcxBzAHMgcxBwcHCAcyBwcHCAfdBt4G3QbcBrIG3AbdBgcH3QYIBwcH5AblBg8H5QbkBroGDwflBhAH5QbmBhAHMwcIBwkHMgczB10HMwcyBwgHNAczBwkHDQfjBg4HCwwKDNYLCgwLDD0MCgw9DDwMCQwKDDwM1gsKDNULCgwJDNULnwzGDMUMcAyfDG8MnwyeDG8MngyfDMUMdgwAAHUMRAx2DHUMdgwBAAAAdgxEDEUMdwx2DEUMAQB2DHcMEgzeCxMMEwzeC98L3gupC98LdAz8APsA/QD8AHQMRwx5DHgMRwwUDBUMRgxHDHgMRwxGDBQMBgAFAKIMBgCjDAcAowwGAKIMeAwEAAMAeQwEAHgMBAB5DKIMBQAEAKIMMgtsC2sLbAujC2sLbAukC6MLMwtsCzILpAtsC20LbAszC20LcAw/DHEMPwxwDD4MPww+DAwMDQw/DAwMQAxyDHEMPwxADHEMQAw/DA0MpQumC9sL2gulC9sLpQukC20LpQvaC6QLPgs9CwMLPws+CwQLPgsDCwQLSwwZDEwMGQxLDBgM5AvjC64L4wvkCxgM5AsZDBgMegt7C7ILeQt6C7ELeguyC7ELsguzC+gLewuzC7ILswt7C3wLswvpC+gLtAuzC3wL6QuzC7QLtQvrC+oLtAu1C+oLDApNCkwKxwqICokKxgrHCgMLxgqICscKiArGCocKhApFCoUK/wo6CzkLKAwnDPMLJwwoDFoMKAxbDFoMWwwoDCkM9AsoDPMLKAz0CykMPw1ADRgAQA0/DTINHA0bDQQNGw0OAA0ADw0gAB8ADg0PDR8AIAAPDSEADw30DCEACg0iDSENQA0zDUENMw00DUENNA0zDSENMw0gDSENIA0zDTINMw1ADTINNQ0bABoAHAAbADUNIgzuCyMM7gu4C7kL7wzRDPAMUwwgDCEMIQwgDOwLHwwgDFIMIAxTDFIMIAzrC+wLIAwfDOsLHAwdDE8MTgwcDE8MHQwcDOgLGwwcDE4MTQxODH8MTQwbDE4MVQxUDCIMIgxUDCEMVAxTDCEMUwxUDIUMhQxUDIYMVAxVDIYM8wwPDQ4NDw3zDPQM1QyxDLIM1gzVDLIM1QzWDPQMsQzVDNQM1QzzDNQM8wzVDPQMrwywDNMMrwyuDIYMsAyIDLEMiAyJDLEMiAxWDFcMiQyIDFcM8gwODQ0N8QzyDA0N8wzyDNQM8gzzDA4N8gzTDNQM8gzxDNMMqwyDDKwMgwyEDKwMhAyDDFIMgwxRDFIMgQyqDKkMqgyrDM4MHQxQDE8MUAyBDE8MUAwdDB4MUQxQDB4MpQymDMkMeQx6DKIMegyjDKIMegx7DKMMewykDKMMpQykDHwMpAx7DHwM6AznDMkMgAyoDH8MqAyADKkM4wmkCeQJpAmlCeQJpAmjCWYJpAnjCaMJZwmkCWYJpQmkCWcJaQlqCacJxgiQCJEIkAhdCJEIXQiQCFwIkAjGCMUIjwiQCMUIkAiPCFwIxgj+CP0I/gg3Cf0INwn+CDgJ/gjGCMcI/gjHCP8IOAn+CP8I/Ag2CTUJNgn8CP0INwk2Cf0INgk3CXIJcQk2CXIJNglxCTUJjwhbCFwIWwgpCFwIwwiOCMQIjgiPCMQIjgiNCFoIjgjDCI0IWwiOCFoIjghbCI8IMAn2CPcIMQkwCfcI+wjDCMQINAn7CDUJ+wj8CDUJ/Aj7CMQI+Aj5CDIJiwjBCMAIwQj4CMAIwQj5CPgI+QjBCMIIwQiMCMIIjAjBCIsI/wcuCP4HLggtCP4HAAk5Cf8IOQkACToJXgiSCJEIkgjHCJEIJQckB/oGJAclB08H+wYlB/oGJQf7BiYHpgalBnsGpQbPBqQGzwalBtAGpQamBtAGpQZ6BnsGegalBqQGqAbSBqcG0gbRBqcG0QbSBvwG0gaoBtMGUAd6B08HJQdQB08HUAclByYHegdQB3sH1Ab/Bv4G/wYpB/4GKQf/BioH/wbUBtUGfgdTB1QHUwcpB1QH+AcnCPcH9wcnCCYIzgfNB6MHzQfOB/kH+AfNB/kHzQf4B8wHogfNB8wHzQeiB6MHjQhZCFoIjAhZCI0IWQgnCFoIJwhZCCYIVwhYCIsIWAiMCIsIWAhXCCUIWAglCCYIWQhYCCYIWAhZCIwIBQbaBdsFBQbbBQYGMAYFBgYGBQYwBi8GBAYFBi8G2gUFBgQGWwYwBjEGWwaGBoUGWgZbBoUGWwZaBjAGqAZ9Bn4GfQaoBqcGfAZ9BqcGUwYoBikGVAZTBikGUwZUBn4GfQZTBn4G0wXUBf4FqQV+BX8FqQXUBdMF0gWoBdMFqAWpBdMFqAWnBX0FqAXSBacFfgWoBX0FqQWoBX4F/QUoBicGKAb9Bf4F/QXTBf4F/QXSBdMFJgZQBiUGegZQBnsGUAZRBnsGUQZQBiYGUAZPBiUGTwZQBnoG+gX5Bc8F0AX6Bc8F+QUkBiMG+gUkBvkFTwYkBiUGJAb6BSUGJAZOBiMGTgYkBk8GIwZOBrIATgZ4BrIATgZPBnkGeAZOBnkGGwtVC1QLVQvTAFQL/Av7C8cLLgxgDF8MYAwuDC8MLQwuDF8M+wsuDC0MLgz8Cy8M/AsuDPsLLAzZANgAXgzZACwM2QBeDNoA1QD4C9YA+AvVAMML+QvFC/oLkAvFC48LawqpCmoKKwprCmoKaworCiwKJgpmCmUKZgomCicKHAtVCxsL+wvGC8cL+gvGC/sLxQvGC/oLxgvFC5ALkAtYC1kLVwtYC48LWAuQC48L5QqpCuYKkgtaC1sLYAxhDJAMYQxgDC8MJQteCyQLlgyXDL0MvgyXDJgMlwy+DL0M+wz6DN4M+gwSDfkM+gz7DBMNEg36DBMNlAy7DLoMuwzcDLoMkwyUDLoMtwy4DNkMuAGOAbkBjgG4AY0BjQG4AbcBuAHiAbcB4wG4AbkB4gG4AeMBQAEWAUEBQAFqAT8BFgF8AHsAaQE+AT8BagFpAT8BPgFpAWgBaQGTAWgBmgGZAW8BxAGZAZoBmQHEAcMBwQKWApcCwAKWAsECSQFKAXQBcwFJAXQBHQEcAXUAHAF2AHUAdgAcARsBawBqACcBaABqAGkAJwFqAGgAJQFtAGwA/AFlAGQA/AHRAWUA/AFkAGMAIgFwAG8AyQH0AfMByAHJAfMBngHJAcgByQGeAZ8BygHJAZ8ByQHKAfQB0AKmAmAApgJhAGAApgJ7AmEAewJQAlECTwJQAnoCUAJ7AnoC+gLPAtACzwL6AvkCewKlAnoCpQKkAnoCpQKmAtACpgKlAnsCzwKlAtACpQLPAqQCeAJ5AqMCeQJ4Ak4CIgNNA0wDIgNMAyED9wIiAyEDzgLPAvkCzwLOAqQCpALOAqMCzgLNAqMCuwSQBJEEvAS7BJEE5gS7BLwEOQVkBWMFZAU5BToFOQVjBTgFDgU5BTgFuQTkBOME5AQOBeMEtQa0BooGjAZiBo0G4AULBgoG4AXhBQsG3wXgBQoG4AXfBbUFtwW2BYwF4QW2BbcFtgWLBYwFiwW2BbUFtgXgBbUF4AW2BeEFNgVhBWAFNQU2BWAFYQU2BTcFNgUMBTcFDAU2BQsFNgU1BQsFNAUJBQoFCQXfBAoF3wQJBd4ECQUIBd4ECAUJBTMFCQU0BTMF2gTbBAUFsATbBNoEBQXbBAYF2wTcBAYF3ATbBLEE2wSwBLEEsASFBIYErwSFBLAEhQRbBIYEWwSFBFoEgwatBoIGrQasBoIGrAatBtcGrQbYBtcGWQZYBi4GWAZZBoMGWQYuBi8GWgZZBi8GgwZZBoQGWQZaBoQGVQZUBioGVQaABn8GVAZVBn8GVQZWBoAGCQYzBggG3gUJBggGCQbeBd8FCQbfBQoGtAXeBbMFtAWJBYoFtAWzBYkF3gW0Bd8FtQW0BYoF3wW0BbUFAAb/BdUF/wXUBdUF/wUqBikG/wUABioG/wUpBv4F1AX/Bf4FCQY0BjMGNAYJBgoG4wXkBQ4G4wW5BeQF4wUOBg0GuQXjBbgF4wXiBbgF4gXjBQ0GXgJfAokCiAJeAokCXgKIAl0CXgJdAjMCXAOGA1sDhgNcA4cDsQOGA4cDhgOFA1sDhQOGA7ADhgOxA7ADXQNcAzIDiANdA14DhwNdA4gDXANdA4cDXQMzA14DMwNdAzID3gIIA90C3gK0At8C3gLfAgkDCAPeAgkD3AIHAwYDBwPcAt0CBwMxAwYDMQMHAzIDBwMIAzIDCAMHA90CiAKyAocC3AKyAt0ChwKyArECsgLcArECswLeAt0C3gKzArQCsgKzAt0CswKyAogCtAKzAokCswKIAokCBAPaAgUDLwMEAwUDAwMtAwID5gEQAuUBEALmARECEAI7AjoCOwIQAhECZgI7AjwCOwIRAjwCDwPkAuUCDgPkAg8DOAMOAzkDYwM4AzkDCwMKA+ACNQMLAzYDCwM1AwoDtQK0AooC3wK1AuACtAK1At8CiwK1AooCiASyBIcEsgSIBLMEhwSyBLEEsgTcBLEEsgTdBNwE3QSyBLME6ATnBL0E6AQSBecE6AQTBRIF5gIQA+UCEAMPA+UCEAM6Aw8DvQLnArwCvQKSApMCkgK9ArwC5wK9AugCvgK9ApMC6AK9Ar4C5wIRA+YCEQMQA+YCjgSNBGMEZASOBGMEjQSOBLgEjgRkBI8EjgS5BLgEuQSOBI8E5APjA7kD4wPkAw4E5AO5A7oD5QPkA7oDDgTkAw8E5APlAw8EYQOLA2ADYQNgAzYDNwNhAzYDqQF/AaoBfQGZAJgAUwF9AZgAKQFTASgBKQEoAf4A/wApAf4AjwACAZAAAgGPAAMBigG1AbQBtQGKAYsBYAGKAV8BigFgAYsBiQG0AbMBiAGJAbMBiQGKAbQBigGJAV8BiQFeAV8BiQGIAV4BjQAEAY4ABAGNAAUBMgFcATEBhgFcAYcBXAGGAVsBXQEzAV4BXAFdAYcBXQEyATMBMgFdAVwBXQGIAYcBiAFdAV4BBgEwAQUBMAEGATEBWgEwAVsBAgIDAi0CqwGsAdYBrAHXAdYB1wGsAa0BrwGwAdoBhAGvAa4BMAJbAloCWwIwAjECMAIGAjECMAIFAgYCAQUrBQAFKwUBBSwF1QTWBAAF1gTVBKsE1gQBBQAFAQXWBNcErATWBKsE1gSsBNcEAQUCBSwFAgUBBdcErgKEAq8ChAKuAoMCrQKsAoICrQLXAqwCrQKCAoMCrgKtAoMCfwKpAn4CqQKoAn4CqQLTAqgCVgKBAoACVgIrAiwCVgIsAlcCgQJWAlcCegSpAKgAUAR6BKgA/AP7A9ED+wP8AyYE/APRA9ID0QOnA9IDpgOnA9EDpwOoA9IDpwN9A6gDpwOmA3wDfQOnA3wD0wOpA9QDqAOpA9MDqQOoA34DLAMtA1cDLQMsAwIDpwLSAtECqALSAqcC0wLSAqgCJwMoA1IDUQMnA1IDJwNRAyYDKQMoA/4CAAPVAtYC/wIpA/4CKQP/AioD/wIAAyoDAAP/AtUCUQRQBCYE0gSoBNME0QT7BNAE+wTRBPwE0QTSBPwELgQtBAMELAQtBFcELQQCBAMELQQsBAIE2QMEBAMEBAQuBAMEBATZA9oDLgQEBC8ELQRYBFcEWAQtBC4E2wOxA9wDBgTbA9wDsQPbA7ADsAPbA9oDMQQGBAcEMQQHBDIEMQQyBFwEWwQxBFwEfwOpA34D1QOrA9YDqwOsA9YDqwOBA6wDgQOrA4AD/wMpBP4D2AOuA9kDrgPYA60D2APZAwME2APXA60DAgTYAwME1wPYAwIErAOCA60DggODA60DggOBA1cDgQOCA6wDqgSpBH8EqASpBNMEggSBBFcEggSsBIEEWASCBFcErASCBK0ELAQBBAIE1wMBBNYDAQTXAwIEswOyA4gDsgOzA90DsgPdA9wDsgOHA4gDsQOyA9wDsgOxA4cD3QPeAwgEswPeA90D3gOzA7QDCATeAwkE3wPeA7QDCQTeA98Dnwd0B3UHnweeB3QHoAefB3UHngefB8kHygefB6AHnwfKB8kHcwedB3IHngedB3MHkAnNCY8JVAmQCY8JzgmQCZEJkAnOCc0JzAkMCgsKywnMCQsKzQnMCY8JzAnNCQwKSwoKCgsKCgrLCQsKjQqOCswKjgpPCo8KlAlYCVkJEQrSCRIKsAivCHwIrwh7CHwIewivCK4IrwjkCK4IkglWCVcJVgmSCZEJ0AnRCRAK0gnRCZQJ0QkRChAK0QnSCREKVQlUCRsJVQlWCZEJkAlVCZEJVQmQCVQJUwlUCY8JVAlTCRoJ5AgcCRsJHAlVCRsJVQkcCVYJfQixCLAIuAuAC4ELyAeeB8kHyAedB54HHwhPCE4IIAgfCPQHTwgfCCAIxwfIB/IHyAfHB50H8AfxBxwI8QfHB/IH8QfwB8YHxwfxB8YH6wgjCSIJggi1CIEItQi0CIEIJwkmCe8I8AgnCe8IJwnwCCgJnAnZCZsJEgsTC00LTQsTC04LEwsUC04LEwvXChQLSAsOC0kLggtIC0kLSAuCC4ELSwsQCxELEAtLC0oLEAtKCw8Lvgv0C/ML9Au+C78LvguHC78LvguGC4cLhgu9C4ULvgu9C4YL8gu9C/MLvQu+C/MLvQu8C4ULvAu9C/ILJAwlDFcMJQxYDFcMWAwlDCYM7wvuC7kL7wskDCMM7gvvCyMMLgDeCi8A3gouAN0KoAowAC8A3gqgCi8AIQphCiAKYQpgCiAKYQqgCmAKYQohCjEAMABhCjEAoAphCjAAGAtSCxcLnQpdCl4KXgpdCh0KXQocCh0KXQqdCpwKXQqcClwKHApdClwKXwqeCl4KngqdCl4KUQuLC4oLUQtSC4sLUAtRC4oLUgtRCxcLFgtRC1ALUQsWCxcL2QoWCxUL2QqaCpsK2ArZChUL2QrYCpoK2gqbCpwKFgvaChcL2grZCpsK2QraChYLTgN5A3gDTQNOA3gDeQNOA08DTgMkA08DSwMgAyEDIAP2AiED9gIgA/UCIANLA0oDIANKAx8D9QIgAx8DywL2AvUCngLJAsgCyQLzAsgCyQL0AvMCHgbzBfQFHgb0BR8GHgZIBh0G8wUeBh0GSQYeBh8GHgZJBkgGTQV3BUwFTQV4BXcFeAVNBU4FTQUjBU4FIgVNBUwFIwVNBSIFbAOWA2sDbANrA0EDQgNsA0EDbANCA20DnANyA50DnANxA3IDxwOcA50DnAPHA8YDnAObA3EDxQObA8YDmwOcA8YDGwQcBEYEHAQbBPEDGwRGBEUEGwTwA/EDGwRFBBoE8AMbBBoElwPCA8EDlwOYA8IDlgOXA8EDmAOXA20DlwNsA20DbAOXA5YDmANuA5kDbgOYA20DbwNuA0QDbgNvA5kDxAOaA8UDmgObA8UDbwOaA5kDmgPEA5kDGARCBBcEagRABGsEagQ/BEAEPgNpA2gDaQOUA5MDaANpA5MDaQM+Az8DaQM/A2oDlANpA2oDvgOUA78DlAO+A5MDvgO9A5MDvgPoA70DEwTpAxQE6APpAxMEvgPpA+gDFATpA+oD6gPpA78D6QO+A78D5wMSBBEEEgTnA+gD5gPnAxEEvAPnA+YD5wO8A70D6APnA70DGQNDAxgDQwNCAxgDQgNDA20DQwMZA0QDbgNDA0QDQwNuA20DbgJDAkQC7gHEAe8BxAHuAcMB7gHtAcMB7QHuARgCRgIcAkcCGwIcAkYC8QEcAhsCHAIdAkcC8AEaAu8B8AEbAhoC8AHxARsC+gNaAFkAWgD6A88DJAT6A1kAygTLBPUESgR1BHQEdQSfBHQEdQRKBEsEdgR1BEsExwTyBPEEnQTHBJwExwTxBMYEnATHBMYEnwSeBHQEngRzBHQEngSdBHMEnQRyBHMEcwRyBEgEcQRyBJwEcgSdBJwESARyBEcEcgRxBEcEyQbzBsgG9AbzBskGyAbzBvIG8wYdB/IGHgfzBvQG8wYeBx0HuwWRBbwFkQW7BZAFZgWRBZAFkwWUBb4FwgaXBpgGlwbCBsEGbQZDBm4GbQZuBpgGlwZtBpgG6gW/BcAFvwWVBcAFvwWUBZUFlAW/Bb4FFAbqBRUGQAZBBmsGagZABmsGnAWbBXEFmwVwBXEFcAWbBZoFmwWcBcYFxQWbBcYFmwXFBZoFxQXEBZoFbwVEBUUFRAVuBUMFbgVEBW8F7gTtBMMExQSbBMYE8ATFBMYEwATBBOsEwASWBMEE7AXrBcEF6gXrBRUGwQXrBcAF6wXqBcAFQQVCBWwFQQVsBWsFQQUWBRcFQgVBBRcFQAVBBWsFFgVBBUAFmgRvBHAEbwSaBJkEmwSaBHAExQSaBJsEbwRuBEQEbgRvBJkE5AzDDOUM5AzlDAEN5AzjDMIMwwzkDMIM5AwBDQAN4wzkDAAN7gDtAEUN6gDsAOsA7QDsAEUNQw3pAOgAOw3uAEUNAwwCDM4LAwwEDDYMNQwDDDYMAww1DAIMBQzQC9ELBAzQCwUM0AubC9ELvwzhDOAM4Qy/DMAMvgy/DOAMvwy+DJgMmQy/DJgMwAy/DJkM7grvCikL8wn0CTQK8wm0CfQJeAm2CbUJdwl4CbUJPQk8CQMJPAkCCQMJeAk8CT0JPAl4CXcJswqyCnQKsgruCrEKsgqzCu8K7gqyCu8KzAgECQMJBAnMCM0IAgnLCAMJywjMCAMJzAjLCJYIBAk+CT0Jegk+CT8JPwk+CQUJPgkECQUJtwn2CbYJvAn7CbsJ+wn6CbsJ/An7CbwJ+wn8CTwK+gk6CvkJOgo5CvkJ9gr3CjEL9gq6CvcK0AjRCAgJ0QjQCJsImwjQCJoI0AjPCJoIQgl+CX0JfQl+CbsJfwl+CUMJfglCCUMJfgm8CbsJfgl/CbwJQAk/CQYJQAl7CT8J1QgMCdQInwjVCNQIDAkLCdQInQjSCJwI0gjRCJwI0QjSCAkJ0ggKCQkJCwnTCNQI0wgLCQoJ0gjTCAoJ0wjSCJ0InwieCGsIngifCNQI0wieCNQIngjTCJ0IrQvjC+ILrAutC+IL4wutC64L4AurC+EL4AsUDN8L4AvhCxUMFAzgCxUMqQuqC98LqgvgC98L4AuqC6sLDAkNCUYJDQlHCUYJDQnVCNYI1QgNCQwJgAm+Cb0JgQm+CYAJvgn9Cb0JvgmBCb8Jvgn+Cf0J/gm+Cb8JPgr+CT8KPQo+Cn0KPgo9Cv0J/gk+Cv0JPgp+Cn0Kfgo+Cj8KfAq7CroKuwp8Cn0KPQp8CjwKfAo9Cn0KgApBCoEKQQoACgEKQQpCCoEKQgpBCgEKvgqACr8K+wq+Cr8Kvgr7CvoKvgr6Cr0KNwtxC3ALNQs2C28L+wo2CzULbws2C3ALNgs3C3ALQgqCCoEKQwqCCkIKwQqCCoMKggpDCoMKwgrBCoMKhArCCoMKaAppCqcKKgrpCeoJ6QmqCeoJqgnpCakJrwlxCXIJsAmvCXIJrwmwCe8J7gmvCe8JcAk0CTUJcQlwCTUJbgmsCasJMgluCW0JbgmrCW0JrQqsCm4KmAuZC84L6wolC+oKJQvrCiYLrgrrCuoKcAquCm8KcAowCjEKMApwCm8KkQe8B7sHvwe+B5QHlQe/B5QHvge/B+kHvweVB8AHvwfqB+kH6ge/B8AHuAe3B40Htwe4B+IHZwc9B2gHPQdnBzwH6Ae+B+kHFggVCOoHFggXCEYIFghGCEUIFQgWCEUI6wcWCOoHFgjrBxcI4QcMCOAH6QYTB+gGeAh3CEUIeQhHCHoIeQh6CK0IeQh4CEYIRwh5CEYIEQfmBucG5gYRBxAHOAdiBzcHDQc4BzcHOQc4Bw4HOAcNBw4HZQgyCDMIMggDCDMIAwgyCAIIAggyCDEIAwgECDMIBQgECNkHBAg0CDMIBAgFCDQI2AcDCNcH2AeuB9kHBAjYB9kH2AcECAMI/wfUBwAI1Af/B9MH1AfTB6kHqgfUB6kHfweqB6kHfgd/B6kHfwd+B1QHrgevB9kHrwfaB9kHNAg1CGcIBQg1CDQIBggFCNoHBgg1CAUIOAg5CGsIOAgJCDkIOgg5CAoI3wfeB7QH3gffBwoICQjeBwoIhgeFB1sH3QfeBwkIBgfbBtwG2wYGBwUH2gbbBgUHsAbbBtoGtAazBokGswbdBrIGswa0Bt4G3QazBt4GuwblBroG5Qa7BuYGkQa7BpAGuwa6BpAGvAa7BpEG5ga7BrwGDAc3BzYHDAcNBzcH9wD2AMYMcgyhDHEM9wChDPgA3guoC6kLcQuoC3ALqAtxC6kLFABLDRUASA0WABUASA09DT4NMA09DS8NPQ0wDT4NRg0RABAARg1LDREADgzaCw8M2gsODNkLDgwNDNkLDgxADA0McgxBDHMMQAxBDHIMDgxBDEAMQQxCDHMMQgxBDA8MQQwODA8MbgulC20LpQtuC6YLNAtuC20LpgtuC28Lbgs1C28Lbgs0CzULPgt3Cz0L5AvlCxkMTAqMCosKTQqMCkwKjApNCo0KegtBC3sLjgrNCswKzQqOCo8KCQsIC8wKCAsJC0MLzQoJC8wKCQvNCgoLQwsJC0QLCQsKC0QLfQu1C7QLfQu0C3wLQwt9C3wLfQtDC0QLzQkNCgwKDQpNCgwKDQrOCQ4KzgkNCs0JiApJCokKPQsCCwMLAgvGCgMLAgs9CzwLRQpECgQKQwpECoMKRAqECoMKhApECkUKwgkBCsEJwwqECoUKwgrDCv8KwwrCCoQKOgs7C3QLFwA/DRgAMA0xDT4NPw0xDTINMQ0/DT4N5wwDDQsAAw0MAAsAGw0DDQQNDAADDQ0AAw0bDQ0AAw3oDAQN6AwDDecMLg0bDRwNLg0cDS8NDgAuDQ8AGw0uDQ4ACg3uDO8MCg0LDSINCw0MDSMNIg0LDSMNCw0KDe8MDA0LDfAMCw3vDPAMHQAlDR4ADg0lDQ0NJQ0fAB4AJQ0ODR8A7gvtC7gL7QshDOwL7QsiDCEM7QvuCyIM0AzRDO8M7gzQDO8M0AzuDM8M0AzPDKwMsgvnC7EL5wuyC+gLHAznC+gL5wscDBsM8QzSDNMM0gyvDNMM0gzxDPAMrwzSDK4M0QzSDPAM0gzRDK4MhwyIDLAMhwyvDIYMrwyHDLAMiAyHDFYMVQyHDIYMhwxVDFYMUAyCDIEMggyqDIEMgwyCDFEMggxQDFEMggyDDKsMqgyCDKsMTQx+DEwMfgxNDH8MSgwXDBgMSwxKDBgMSgxLDHwMewxKDHwMegxJDHsMSQxKDHsMFwxJDBYMSgxJDBcMyAwKAAkAyAznDAoA5wzIDMkMyAylDMkMyAykDKUM6AzpDAQNpwyoDMsMqAynDH8Mpwx+DH8MfgynDKYMqgzNDKkMzQyqDM4M7AzNDM4MzQzsDOsMqAzMDMsMzAzNDOsMzAyoDKkMzQzMDKkMpwmoCecJagmoCacJLglqCWkJ9QguCfQILgktCfQILglpCS0JKQgoCPkHWwgoCCkIKAj4B/kHKAgnCPgHKAhbCFoIJwgoCFoIbAkwCTEJbAkxCW0JqglsCW0JbAmqCakJbAlrCTAJawlsCakJqAlrCakJawmoCWoJ+gj7CDQJ+wj6CMMIwwj6CMII+gj5CMIILwj/BwAILwguCP8HMAgvCAAILggvCGEIyAgACf8IAAnICMkIxwjICP8IkgjICMcIAAkBCToJAQkACckIyQiTCJQIyAiTCMkIkwjICJII/wYAByoHAAcrByoHAAcBBysHAAf/BtUG1gYAB9UGAAfWBgEHpgd8B6cHfAemB3sHfQd+B6gHfQdTB34HfQeoB6cHfAd9B6cH0gb9BvwG/gb9BtMG/QbSBtMGsQawBoYGhwaxBoYGsQaHBrIGsQbbBrAG3AaxBrIG2waxBtwGhwaIBrIGiAazBrIGswaIBokGMgZcBjEGXAZbBjEGWwZcBoYGXAaHBoYGUwZSBigGUgZTBn0GKAZSBicGUgZRBicGUQZSBnwGUgZ9BnwG1QWqBasF1AWqBdUFqgWABasFgAWqBX8FqgWpBX8FqQWqBdQFJgb8BScG/AX9BScG0gX8BdEF/QX8BdIF+wX6BdAF+wXQBdEF+wUmBiUG+gX7BSUG/AX7BdEF+wX8BSYGjQuOC8MLjQvVANQA1QCNC8ML0wCNC9QAVQuNC9MA/Av9Cy8MxAv4C8ML+AvEC/kLxAuOC48LjgvEC8MLxQvEC48LxAvFC/kL1wD4C/kL1wAsDNgA1wD5CywM+AvXANYA5wohC+YKpAqjCmUKZgqkCmUKpApmCqUK5ArjCqcKHAtWC1ULjQtWC44LVguNC1ULjgtWC1cLxguRC8cLkQvGC5ALkQuSC8cLkguRC1oLkQuQC1kLWguRC1kLIQsgC+YKIAvlCuYKWgsgCyELIAtaC1kL5QqoCqkKaQqoCqcKqArkCqcKqArlCuQKqQqoCmoKqAppCmoKXwslCyYLXwteCyULZwyWDGYMZwyXDJYMNQxnDGYMZww1DDYMaAxpDJgMlwxoDJgMaAw3DGkMNwxoDDYMaAxnDDYMZwxoDJcMlQy7DJQMlgyVDGYMvAyWDL0MvAy9DN4MvAyVDJYMlQy8DLsMzAuWC5cLlgtfC5cLXwuWC14LuAzaDNkM9wzaDNsM9gzaDPcM2QzaDPYMYQyRDJAMkQy3DJAMkQy4DLcMuAyRDJIMawGVAWoBQAFrAWoBawFAAUEBawGWAZUBFAEVAT8BFQFAAT8BfAAVAX0AFQEUAX0AQAEVARYBFQF8ABYBlAFpAWoBlQGUAWoBkwGUAb4BaQGUAZMBbgFEAW8BmQFuAW8BRAFuAUMBlQKWAsACvwKVAsAClQK/ApQCaAJpApMCaQKUApMCPQI+AmgCPgJpAmgCaQI+Aj8ClgHAAZUBSAFzAXIBSAFJAXMBHAFGARsBRgFxAXABRQFGAXABRgFFARsBUAElASYBpgHRAdABbQAkAW4AbgAkASMBJAFOASMBJAFtACUBJQJQAk8CTQEiASMBTgFNASMBSwF1AUoBSwF2AXUB9QHKAcsBygH1AfQBygGgAcsBoAHKAZ8BdQGgAZ8BdgGgAXUBeAKiAncCzQKiAqMCogJ4AqMCeAJNAk4CTQJ4AncC+QEjAvgBIwIiAvgBTQIjAk4CIwJNAiICIgL3AfgB+ALOAvkCzgL4As0CzQL4AvcC+AIiA/cC5QTmBBAF5QS7BOYEugS5BI8EugTkBLkEkAS6BI8EuwS6BJAE5QS6BLsEugTlBOQE3gbfBgkHtAbfBt4GtQbfBrQGYQZgBjYGNwZhBjYGYgZhBjcGjAZhBmIGYAaLBooGiwa1BooGYQaLBmAGiwZhBowGtQaLBrYGiwaMBrYGhQSEBFoEhASFBK8ErgSEBK8ErgatBoMGrQauBtgGrgaDBoQGrwauBoQGrgavBtkG2AauBtkGrAaBBoIGgQasBqsGgAaBBqsGVgaBBoAGVwZYBoIGgQZXBoIGVwaBBlYGVwZWBiwGWAZXBi0GVwYsBi0GVgYrBiwGKwZWBlUGLAYrBgEGKwYABgEGAAYrBioGKwZVBioGCwY1BgoGNQY0BgoGYAY1BjYGNQYLBjYGXwY1BmAGNAY1Bl8GNAIzAgkCNAJeAjMCCgI0AgkCNQI0AgoCNAI1Al8CXgI0Al8C2QIEAwMD2QKuAq8C2gLZAq8CBAPZAtoCWQMuAy8DLgMEAy8DBAMuAwMDLgMtAwMDLQNYA1cDWAOCA1cDggNYA4MDLgNYAy0DgwNYA1kDWAMuA1kDEAIPAuUBDwIQAjoCOQI6AmQCOQIPAjoCNwI4AmICOAI3Ag0CNwIMAg0CDAI3AjYCkAJlAmYCZQI7AmYCjwJlApACOwJlAjoCOgJlAmQCZQKPAmQCugKPApACugKQArsCugK7AuUC5AK6AuUCXwJgAooCYAKLAooCYAI1AjYCNQJgAl8CEAM7AzoDOwM8A2YDOwMRAzwDEQM7AxADOwNmA2UDOgM7A2UDPAMSAz0DEQMSAzwDEgMTAz0DEwMSA+gCEgPnAugCEgMRA+cCYgNhAzcDOANiAzcDYgM4A2MDqwHVAaoB1QGrAdYBAALVAdYB1AH+AdMBqQHUAdMB1AGpAaoB1QHUAaoBfwGAAaoBgAGrAaoBfgF/AakBfgF9AVMBKQFUAVMBVAF+AVMBfgFUAX8BkAABAZEAAgEBAZAAAQECASwBkQABAQABCQGJAIgACgEJAYgANAEJAQoBCQE0ATMBMgEIATMBCAEJATMBCQEIAYkAsAGxAdsBhgGxAbABsQHcAdsBsQGyAdwBsgGxAYcBsQGGAYcBBgGMAIsAjQCMAAUBjAAGAQUBBwEyATEBBgEHATEBBwEGAYsABwEIATIBLwEEAQUBMAEvAQUBWgEvATABBQIEAtoB2AGtAa4B2AEDAgIC1wHYAQIC2AHXAa0BLAFXAVYBrQGDAa4BgwGEAa4BAQIAAtYB1wEBAtYBAQIrAgACAQLXAQICAQICAiwCKwIBAiwCgQGsAasBgQGAAVYBgAGBAasBVwGBAVYBhQGvAYQBhQFaAVsBWgGFAYQBrwGFAbABhgGFAVsBhQGGAbABLAUtBVcFAgUtBSwFLQVYBVcFLQUuBVgF2QSuBK8E2QTaBAQF2QSvBNoE0wLUAv4C1AL/Av4C/wLUAtUC1ALTAqkCfwJVAoACVQJWAoACVQJUAioCVQJ/AlQCKwJVAioCVgJVAisCpQTPBKkAegSlBKkAzwSlBNAEKQQoBP4DfwNVA4AD/AInAyYD0QL8AqAA0gL8AtECoAD8AqEA/AImA6EAKAP9Av4CJwP9AigD/QLTAv4C/QLSAtMC/QL8AtIC/AL9AicDKQNTAygDKANTA1IDUwN9A1IDfQNTA34D1wIBA9YCAQMAA9YCAQPXAgIDLAMBAwIDewR6BFAEUQR7BFAEewSlBHoEfARSBH0EfARRBFIEfAR7BFEEBAQFBC8EBQTbAwYEBQQEBNoD2wMFBNoDqgOrA9UDqwOqA4ADqgPVA9QDqQOqA9QDqgN/A4ADfwOqA6kDfgSoBH0EqQR+BH8EfgSpBKgEKgQpBP8D1ASpBKoE1AT/BP4E0wTUBP4EqQTUBNME/wTUBNUE1ASqBNUEggSDBK0EgwSCBFgEgwSuBK0EgwSEBK4EAATVA9YDAQQABNYDAAT/A9UDAAQqBP8DDwpPCg4KDwrQCRAKqwh3CHgIdwirCKoIrAh5CK0IeQisCHgIrAirCHgIqwisCOEIygmNCcsJCgrKCcsJTQpOCo0KTgqOCo0KTgoNCg4KDQpOCk0KTwpOCg4KjgpOCk8KIQnqCCIJtQjqCLQI6gjrCCIJ6gi1COsITwpQCo8KUAoPChAKDwpQCk8KEQpRChAKUQpQChAKUAqQCo8KkApRCpEKUQqQClAK0gnTCRIKlQmUCVkJlQnSCZQJWgmVCVkJlQnTCdIJlQlaCZYJ0wmVCZYJTQgeCE4IHggfCE4I8QcdCBwIHQjxB/IHHAgdCEwIHQhNCEwIHggdCPIHHQgeCE0IzwnOCZEJkgnPCZEJzwmSCdAJDwrPCdAJzgnPCQ4KzwkPCg4KkgmTCdAJkwnRCdAJ0QmTCZQJkwmSCVcJWAmTCVcJkwlYCZQJjQmOCcsJjgnMCcsJzAmOCY8JjglTCY8J5QivCLAIrwjlCOQI5QgcCeQIRQsKCwsLCgtFC0QL8wfJB/QH8wfIB8kHHwjzB/QHyAfzB/IH8wceCPIHHgjzBx8ImwecB8YHnAfHB8YHnAebB3EHnAdxB3IHnQecB3IHxwecB50HtwiDCIQIuAi3CIQI7Qi3CLgI7gi4CLkI7gjtCLgI7gi5CO8IJgnuCO8IXQkjCSQJXgldCSQJXQleCZkJtgi1CIIItQi2COsIgwi2CIIItwi2CIMIXgmaCZkJmglfCZsJXwmaCV4JnAnaCdkJ2gnbCRoK2wnaCZ0J2gmcCZ0JWgoaClsKmgpaClsKgAtHC4ELRwtIC4ELvAvxC7sLJQzxCyYM8QvyCyYM8Qu8C/ILhAu8C7sLSguEC4MLhAu7C4MLSwuEC0oLhAtLC4ULvAuEC4ULggu6C7kLugvvC7kLuguCC4MLuwu6C4MLnwpfCmAKoAqfCmAKnwqeCl8KngqfCt0KnwreCt0KnwqgCt4K3AqeCt0KngrcCp0KGQsuAC0ALgAZC90KGQvcCt0K3AoZCxgLGAtTC1ILGQtTCxgLUwstACwAUwsZCy0ATgMjAyQD+AIjAyIDIgMjA00DIwNOA00DJAMjA/kCIwP4AvkCnwLJAp4C9ALKAvUCyQLKAvQCygLLAvUCywLKAqACygKfAqACnwLKAskCmwNwA3EDcQNwA0YDcAOaA28DmgNwA5sDRQNwA28DcANFA0YDQgRBBBcEQQQWBBcEQQRABBYEQARBBGsEagRpBD8EaQRoBD4EPwRpBD4EbQJDAm4CbQKYApcCbQJuApgCGQJDAhgC7gEZAhgCQwIZAkQCGQIaAkQCGgIZAu8BGQLuAe8B8gHIAfMBHQLyAfMBHALyAR0C8gEcAvEBxQHwAe8BmwHFAZoBxAHFAe8BxQHEAZoB+gP5A88D+QP6AyQEzgP5A/gD+QPOA88D+AP5AyME+QMkBCMEygTJBJ8EyQSeBJ8EywSgBKEEygSgBMsEoATKBJ8EdQSgBJ8EoAR2BKEEoAR1BHYEvQWTBb4FvQXnBbwFkQWSBbwFkgW9BbwFvQWSBZMFlAVpBWoFkwVpBZQFlgaXBsEGwAaWBsEGFAbpBeoFvwXpBb4F6QW/BeoFEwbpBRQGQQZsBmsGbAaWBmsGbAZtBpcGlgZsBpcGQwZCBhgGbQZCBkMGbAZCBm0GQgZsBkEGGAYXBu0FFwbsBe0FQgYXBhgGFwZCBkEGFgZBBkAGFgZABhUGFwYWBuwFFgYXBkEG6wUWBhUGFgbrBewFvgaUBr8GPwYUBhUGQAY/BhUGagY/BkAG7wXEBcUFGQbvBRoG7wXwBRoG7wXFBfAF7gUYBu0FGAbuBRkG7gXvBRkG7wXuBcQFGQVEBUMFbgVtBUMFbQVCBUMFQgVtBWwFmAVtBW4FbAVtBZcFbQWYBZcFmQTEBMMExATuBMMEmgTEBJkExASaBMUEbASWBGsEbARCBG0EQQRsBGsEbARBBEIEwQSXBMIElgSXBMEElwRsBG0EbASXBJYE6gTrBBUF6gTABOsEwATqBL8EFAXqBBUFlQTABL8ElQRqBGsElgSVBGsEwASVBJYEbgRDBEQEQwQZBEQEQwQYBBkEQwRuBG0EQwRCBBgEQgRDBG0EmASZBMMEmARuBJkEbgSYBG0EmASXBG0EmATDBMIElwSYBMIE7wAtDfAA7wA7DS0NOw3vAO4ASw0SABEAEgAUABMAFAASAEsN7ABKDUUNSg3sAOoA6QBKDeoAOg1DDTkNLQ0sDRkNOw0sDS0NOg0sDTsNzwsDDM4LAwzPCwQMzwvQCwQMmQvPC84LMwrzCTQK7grtCrEKtAmzCXYJ8wmzCbQJeQl4CT0JeAl5CbYJPgl5CT0JeQk+CXoJeQm3CbYJtwl5CXoJOwk8CXcJOwl2CToJOwl3CXYJPAk7CQIJAQk7CToJOwkBCQIJdApzCjQKsgpzCnQKcwozCjQKcwqyCrEKcgpzCrEKMwpzCnIKzQiXCJgIzAiXCM0IlwjMCJYIlQiUCGEIywiVCJYIewm4CXoJuAm3CXoJ+Am4CbkJuAl7CbkJOwr7CTwK+wk7CvoJOwo6CvoJOgp5CjkKeQq3CngKOQp5CngK9QovC/QKagswCzELMAv2CjELMAv1CvYKMAtqC2kLLwswC2kL9QowCy8LzwgHCQYJBwlACQYJBwnQCAgJ0AgHCc8ICwlECQoJCglECUMJRAl/CUMJfwlECYAJaQhqCJ0IagieCJ0InghqCGsIagg4CGsIrQt2C64LPQt2CzwLdgt3C64Ldwt2Cz0LdQusC3QLdQutC6wLdQs7CzwLOwt1C3QLdgt1CzwLdQt2C60LcguqC6kLcQtyC6kLDQkOCUcJDgkNCdYIQQpACgAKQAo/Cv8JAApACv8JQApBCoAKNws4C3ELcgs4CzkLOAtyC3EL/Qo4CzcLNgv8CjcL/Ar9CjcL/Ar7Cr8K/Ao2C/sKZwpmCicKZgpnCqUK6QnoCakJqAnoCecJ6AmoCakJ7QmuCe4JrgmvCe4JrwmuCXEJrglwCXEJrgntCa0JcAmuCa0JrAlvCa0JbwlwCa0JbglvCawJcAlvCTQJ6QqsCq0KrArpCugK6QojC+gKIwvpCiQLJAvpCuoK6QqtCuoKXQsjCyQLXgtdCyQLXAtdC5QLXQtcCyMLcQpwCjEKcQhyCKUIZwdmBzwHZgdnB5EHZAc5BzoHZQdkBzoHvge9B5MH6Ae9B74HtgfhB+AH4Qe2B7cHtQffB7QH3we1B+AHtQe2B+AHtge1B4sHPgdpB2gHPQc+B2gHEwc+Bz0HEQcSBzwHEgcRB+cGEgfnBugGEgc9BzwHEwcSB+gGEgcTBz0HOAdjB2IHYwc4BzkHZAdjBzkHYgdjB40HLAdXB1YHAQcsBysHLAdWBysH1AfVBwAI1QfUB6oHAgjWB9cH1gesB9cHfweAB6oHVweBB1YHgQeAB1YHggeBB1cHgQeCB6wHNQhoCGcIaAibCGcImwhoCJwIaAhpCJwICwgMCDsIOggLCDsICwg6CAoI3wcLCAoICwjfB+AHDAgLCOAHbghtCDsIbQg6CDsIbAifCGsIOQhsCGsIOghsCDkIbQhsCDoIsQewB4YHhgewB4UHsAevB4UHrwewB9oHhwexB4YHsQeHB7IHiAeHB10HhweIB7IHCAjdBwkIOAgICAkIBgjbBwcI2wewB7EH2wcGCNoHsAfbB9oH3AexB7IH3QfcB7IH3AfbB7EH2wfcBwcI3AcICAcICAjcB90HXgc0B18HNAdeBzMHMwdeB10HXgeIB10HiAezB7IHswfdB7IH3QezB94H3gezB7QHrweEB4UHhAevB64HhQdaB1sHWgcwB1sHhAdaB4UHWgeEB1kH4ga4BuMGDQfiBuMGDAfiBg0H+QByDPoA+QChDHIMoQz5APgAoAxwDHEMoQygDHEMnwygDMYMoAyfDHAMoAz3AMYMoAyhDPcAqAunC3ALpwtvC3ALpwumC28LRg1HDUsNSw1HDRUARw1IDRUARw09DUgNrwvkC64LdwuvC64LrwvlC+QL5QuvC7ALGgxNDEwMTQwaDBsMGQwaDEwM5QsaDBkMjArKCosKQgtDC3wLQgsIC0MLewtCC3wLQQtCC3sLCAtCCwcLQgtBCwcLQAt5Cz8LQAt6C3kLQAtBC3oLzgrNCo8KkArOCo8KCgvOCgsLzQrOCgoLBQpFCgQKxQkFCgQKSgoKCksKSQpKCokKSgqKCokKigpKCksKhAnCCcEJwgmECYUJhAlJCYUJgwmECcEJAgpCCgEKwgkCCgEKAgpDCkIKEAkPCdgIEAlJCQ8JAAs6C/8KwwoAC/8KAAs7CzoLSQ0XABYASA1JDRYASQ1IDT4NPw1JDT4NFwBJDT8NHg0xDTANRw08DT0NPA1HDUYNPQ08DS8NPA0uDS8NPA1GDRAADwA8DRAALg08DQ8AJQ0kDQ0NJA0MDQ0NDA0kDSMNJA0lDR0AJA0dABwAJA0cACMNhAytDKwMrQzQDKwM0AytDNEM0QytDK4MrQyEDIUMrgytDIUMfQxLDEwMfgx9DEwMSwx9DHwMfQx+DKYMfQylDHwMfQymDKUMSQxIDBYMFgxIDBUMSAx6DHkMSAxJDHoMSAxHDBUMRwxIDHkMpAzHDKMMowzHDAcAxwwIAAcAyAzHDKQMCADHDAkAxwzIDAkA7QzsDM4MzwztDM4M7gztDM8M6gzpDMsMzAzqDMsM6gzMDOsM6QzKDMsMygynDMsMygzpDOgMpwzKDKYMpgzKDMkMygzoDMkM9ggvCfUILwkuCfUILgkvCWoJLwlrCWoJMAkvCfYIawkvCTAJAQnKCAIJlQjKCJQIygjJCJQIyggBCckIygjLCAIJygiVCMsIkwhgCJQILghgCC0IlAhgCGEIYAguCGEILAhfCF4ILQhfCCwIXwiSCF4IXwiTCJIIYAhfCC0IXwhgCJMIfQdSB1MHUgd9B3wHUwcoBykHKQcoB/4GKAf9Bv4GUgcoB1MHiAZeBokGNAZeBjMGXgZfBokGXgY0Bl8GXQaIBocGXQZcBjIGXAZdBocGXQZeBogGXQYyBjMGXgZdBjMGMAxhDC8M/QswDC8MqwqsCugK5wqrCugKpArgCqMK4AobCxoL4AoaC98KowrgCt8KHgvjCuQKHgtYC1cLHwsgC1kLIAsfC+UKWAsfC1kL5QofC+QKHwseC+QKHgsfC1gL+gzdDN4M3Qy8DN4M3Qz6DPkM3AzdDPkMuwzdDNwMvAzdDLsMAgzNC84LAQzNCwIMzQuYC84LmAvNC5cLzQvMC5cLzQsBDMwLNAw1DGYMNQw0DAIMNAwBDAIMuQy4DJIMuQzaDLgMkwy5DJIM2gy5DNsMuQy6DNsMuQyTDLoMQwFtAUIBbgFtAUMBagKVApQCaQJqApQCagI/AkACagJpAj8CEgITAj0CEwI+Aj0C6AETAhICFgLrAewBHgEdAXQAHgFIAR0BSAEeAUkBIAFyAHEAIAFLAUoBcQFHAXIBRgFHAXEBRwFIAXIBRwFGARwBRwEcAR0BSAFHAR0BUQFQASYBUAFRAXsBJwFRASYBUgFRAScBZQCnAWYA0QGnAWUApgGnAdEB+gHPAdABzwH6AfkBJAJPAk4CJAIlAk8CIwIkAk4CJAIjAvkB+gEkAvkBJAL6ASUCUQImAmMAJgL8AWMAUAImAlECJQImAlACSwFMAXYBTQFMASIBpgGlAXsBpQGmAdABzwGlAdABogKhAncCoQLLAqAC9gH1AcsBOgUPBRAFDwXlBBAFOQUPBToF5QQPBeQEDwU5BQ4F5AQPBQ4FCgc0BwkH3wYKBwkHhARZBFoEWQQvBFoEWQSDBFgEgwRZBIQEWQQuBC8EWQRYBC4E2AIDAwID2ALZAgMD1wLYAgIDrQLYAtcC2AKtAq4C2QLYAq4C5AG6AeUBDwLkAeUBugHkAbkB5AHjAbkBYwI5AmQCOQJjAjgCOAJjAmICDgI5AjgCOQIOAg8CDgI4Ag0C4wEOAg0C5AEOAuMBDgLkAQ8CNwJhAjYCYQJgAjYCYAJhAosCYQI3AmICDQM4AzcDOAMNAw4DYwKNAmICuQK6AuQCugK5Ao8C6ATpBBMF6QQUBRMF6QTqBBQF6gTpBL8EuAONA44DtwONA7gDjQNjA44DjQNiA2MDYQOMA4sDYgOMA2EDjQOMA2IDiwOMA7YDjAO3A7YDjAONA7cD/wHVAQAC/wHUAdUB/wEAAioC1AH/Af4BKQL/ASoC/gH/ASkCfgGoAX0BqAHSAZkAfQGoAZkAqAHTAdIBqAGpAdMBqAF+AakBgAFVAVYBVQGAAX8BVAFVAX8BCAGKAIkAigAHAYsABwGKAAgB2QEEAgMC2QHYAa4B2AHZAQMCBALZAdoBrwHZAa4B2QGvAdoBLwIEAgUCMAIvAgUCWQIvAloCLwIwAloCAgEtASwBLQFXASwBLQECAQMBVwEtAVgBgwGCAVgBgQGCAawBrAGCAa0BggGDAa0BggFXAVgBggGBAVcBWQGDAVgBWQEvAVoBWQFaAYQBgwFZAYQBAwUtBQIFAwXZBAQFLgUDBQQFLQUDBS4FrgTYBK0E2QTYBK4E2ATXBK0E2AQCBdcE2AQDBQIFAwXYBNkE1QKqAqsC1AKqAtUCqgKAAqsCqgJ/AoACqgKpAn8CqgLUAqkCJwQoBFIE/AMnBCYEJwRRBCYEUQQnBFIE/QPTA/4DKAT9A/4D0wP9A9ID/QP8A9ID/QMnBPwDJwT9AygEKwNVAyoDAAMrAyoDKwMBAywDAQMrAwADVgOBA4ADVQNWA4ADKwNWA1UDgQNWA1cDVgMsA1cDVgMrAywDVANTAykDVAMpAyoDVAN/A34DUwNUA34DVQNUAyoDVANVA38DpQSmBNAEewSmBKUEfASmBHsEpgTRBNAEpwR8BH0E0QSnBNIEpgSnBNEEpwSmBHwEqASnBH0EpwSoBNIEMQQwBAYEMAQFBAYEBQQwBC8ELwQwBFoEMARbBFoEMAQxBFsEfgRUBH8EKgRUBCkEUwQoBCkEVARTBCkEUwRUBH4EKARTBFIEUgRTBH0EUwR+BH0EAAQrBCoEKwQsBFYEKwQBBCwEKwQABAEE4AjfCKoIqwjgCKoI4AirCOEI3wjgCBcJrAjiCOEI4gisCK0I4gitCOMIGgniCOMIUQlSCY0JUgmOCY0JjglSCVMJjAlRCY0JygmMCY0JWglbCZYJWwlaCSEJWwkhCSIJIAlaCVkJWgkgCSEJEAvUChELzwqQCpEKzgrPCgsLzwrOCpAKUgqSCpEKUgoRChIKUgpRChEKUQpSCpEK1AnTCZYJ5gjlCLAIsQjmCLAI5gixCOcIfgt9C0QLfQt+C7ULRQt+C0QLfwt+C0UL7gglCe0I7QglCSQJJQleCSQJJQnuCCYJXwklCSYJJQlfCV4JmAldCZkJIwlcCSIJXQlcCSMJXAlbCSIJmAlcCV0J7Ai2CLcI7AjtCCQJ7Ai3CO0ItgjsCOsIIwnsCCQJ7AgjCesIJwlgCSYJYAlfCSYJYAmcCZsJXwlgCZsJGQoYCtkJ2gkZCtkJGQraCRoKWgoZChoKGQpZChgKWQoZCloKRgtFCwsLRgt/C0ULfwtGC4ALRgtHC4AL0AqSCtEKkgrQCpEK0ArPCpEK7wvwCyQM8AslDCQM8AvxCyUMugvwC+8L8QvwC7sL8Au6C7sL2woYCxcL2wrcChgL2grbChcL2wraCpwKnQrbCpwK3ArbCp0KjAtTCywAUwuMC1ILUguMC4sLKwCMCywAjAsrAIsLaQSTBGgEkgSTBL0EkwSSBGgElgJsApcCbAJtApcC8gHHAcgBxwGdAcgBnQHHAZwBxwHyAfEB8AHGAfEBxQHGAfABxgHHAfEBxwHGAZwBxgGbAZwBxgHFAZsByQT0BPME9ATJBMoEHgX0BB8F9AQeBfMEHwX0BPUE9ATKBPUEyATHBJ0EngTIBJ0EyQTIBJ4ExwTIBPIEyATzBPIEyATJBPMEZwVmBTwFZwWRBWYFZwWSBZEFFAU+BRMFlQZqBmsGlgaVBmsGlAaVBr8GlQaUBmoGlQbABr8GlQaWBsAGEQYSBjwG5wUSBhEGkwa+Br0GkwaUBr4GlAZpBmoGaQY/BmoGkwZpBpQGPgYTBhQGPwY+BhQGaQY+Bj8G7AXCBe0FwgXsBcEFwgXBBZcFmAXCBZcFmQWYBW4FxAWZBZoFmQVvBZoFmQVuBW8FGgXwBBsFGQUaBUQFGgUbBUUFRAUaBUUFQgUYBUMFGAUZBUMF7QQYBRcFGAVCBRcF7gQYBe0EGQUYBe4E7wQZBe4ExATvBO4E7wQaBRkFGgXvBPAE7wTFBPAE7wTEBMUEOg1EDUMNRA3pAEMNRA1KDekASg1EDUUNRA07DUUNRA06DTsNKw06DTkNKg0rDTkNKw0qDRcNKw0sDToNLA0YDRkNGQ0YDQANGA0rDRcNKw0YDSwNGA3/DAAN/wwYDRcN0AuaC5sLzwuaC9ALmwuaC2MLmgvPC5kLMgozCnIKMgpxCjEKcQoyCnIK6wrsCiYLmAthC5kLOAl0CXMJdAk4CTkJMghkCDEIZAgyCGUIZAhlCJgIlwhkCJgIYggvCDAILwhiCGEIYgiVCGEIlQhiCJYIOAr3CfgJ9wm4CfgJuAn3CbcJ9wk4CjcK9gn3CTcKtwn3CfYJOwp6CjoKegp5CjoKQglBCQgJQQkHCQgJQQlCCX0JBwlBCUAJRAlFCYAJRQlECQsJgQlFCUYJRQmBCYAJRQkMCUYJRQkLCQwJqgtzC6sLcgtzC6oLcwtyCzkLOgtzCzkLqwtzC3QLcws6C3QLQAp/Cj8KfwpACoAKfwp+Cj8Kvgp/CoAKfgp/Cr0Kfwq+Cr0K/gr/CjkLOAv+CjkL/go4C/0K/gr9CsEK/grCCv8Kwgr+CsEKwAr8Cr8KwAqCCsEK/QrACsEK/ArACv0KwAq/CoEKggrACoEKKAonCucJKApnCicKZwooCmgK6AkoCucJMwluCTIJMwlvCW4JbwkzCTQJMwn6CDQJ+QgzCTIJ+ggzCfkIIgtcC1sLIQsiC1sL5woiCyELIgvnCugKIwsiC+gKXAsiCyMLvAfmB7sHpAhxCKUI2gikCKUIugeQB7sHZgeQB2UHkAeRB7sHkAdmB5EH5Qe6B7sH5gflB7sH5QfmBxEI5QcRCBAIQAgRCEEIEQhACBAIuAfjB+IH4we4B7kHZgc7BzwHOwdmB2UHOwcRBzwHEQc7BxAHOwc6BxAHOwdlBzoHjge4B40HuAeOB7kHYweOB40HjgdjB2QHvQeSB5MHkge9B7wHkweSB2gHkgdnB2gHkge8B5EHZweSB5EHtweMB40HtgeMB7cHjAdiB40HjAe2B4sHYAeKB18HigdgB4sHige1B7QHtQeKB4sHNwdhBzYHYQdgBzYHYgdhBzcHjAdhB2IHYAdhB4sHYQeMB4sHogihCG4IoQhtCG4I1wgOCdYIoQjXCNYI1wihCKIIDgnXCA8JDwnXCNgI1wiiCNgIQAc/BxUHPgc/B2kHaQc/B2oHPwdAB2oHFQgUCOkHFAjoB+kHEQgSCEEI5gcSCBEIFAhECEMIdwhECEUIRAgVCEUIRAgUCBUIAgcBB9cGAgcsBwEH2AYCB9cGAQjWBwII1gcBCNUH1QcBCAAIAQgCCDEIMAgBCDEIAQgwCAAIWAeCB1cHWQdYBy4HgAerB6oHqwfVB6oHqweBB6wHgQerB4AH1gerB6wHqwfWB9UHVgdVBysHgAdVB1YHKwdVByoHVQdUByoHVQd/B1QHVQeAB38HaAg2CGkINghoCDUINggGCAcIBgg2CDUIXAcyB10HhwdcB10HMQdcB1sHMgdcBzEHXAeGB1sHXAeHB4YHagg3CDgINwgICDgINwhqCGkINgg3CGkICAg3CAcINwg2CAcIXgeJB4gHiQezB4gHiQdeB18HsweJB7QHiQeKB7QHigeJB18HgweEB64HWAeDB4IHhAeDB1kHgwdYB1kHLwdaB1kHLwdZBy4HMAcvBwUHWgcvBzAHLwcEBwUHLwcuBwQH4ga3BrgGuAa3Bo0GtwaMBo0GjAa3BrYG3AsRDBAM2wvcCxAMpgvcC9sLpwvcC6YLrwt4C7ALeAuvC3cLsAt4C3kLeQt4Cz8LeAs+Cz8LeAt3Cz4LGgzmCxsM5wvmC7EL5gvnCxsM5gsaDOUL5guwC7EL5gvlC7ALywrKCowKywqMCo0KywoICwcLygrLCgcLywqNCswKCAvLCswKyQqKCosKygrJCosKigrJCsgKBQs/CwQLBQtACz8LyAoFCwQLyQoFC8gKFgnfCBcJTQmICUwJiAlNCYkJxgmICYkJiAnGCcUJxgkFCsUJiAmHCUwJhwmICcUJRQpGCoUKBQpGCkUKSAqICocKSApJCogKyQmMCcoJRwlICYMJSAmECYMJDglICUcJSAkOCQ8JSQlICQ8JhAlICUkJRAoDCgQKAwpECkMKAgoDCkMK2QgQCdgI2QikCNoIEAlKCUkJSQlKCYUJSgmGCYUJxgrFCocKAgvFCsYK7AwHDesMHA0dDS8NHQ0wDS8NHQ0eDTAN7QwIDewMCA0HDewM6gwFDekMBQ0cDQQN6QwFDQQNBQ0dDRwNUAdRB3sHUQdQByYHUQd8B3sHUQdSB3wHMAxiDGEMkQxiDJIMYgyRDGEMAQwADMwLyQuTC5QLkwtcC5QLkwuSC1sLXAuTC1sLbgptCi4KbQotCi4KrAptCm4KqwptCqwKLQpsCiwKbAprCiwKbQpsCi0KbAptCqsK4QqkCqUK4QrgCqQK4grhCqUK4QriChwL4QocCxsL4ArhChsLHQtWCxwL4godCxwLHQviCuMKVgsdC1cLHQseC1cLHgsdC+MKpgpnCmgK4gqmCuMKZwqmCqUKpgriCqUKpgpoCqcK4wqmCqcKlQxlDGYMZQw0DGYMZQyVDJQMawFsAZYBbAFrAUEBbAFBAUIBbQFsAUIBbAGXAZYBlwFsAW0B6QHoAb4B6QETAugBcwAeAXQAHgEfAUkBSQEfAUoBHwFzAHIAcwAfAR4BHwEgAUoBIAEfAXIAcAAhAXEAIQEgAXEAIAEhAUsBIQFwACIBTAEhASIBIQFMAUsBfAFSAWYApwF8AWYAfAFRAVIBUQF8AXsBfAGmAXsBfAGnAaYBJgL7AfwB+wEmAiUC0QH7AdAB/AH7AdEB+wH6AdAB+gH7ASUCTAF3AXYBdwFMAU0BzgH5AfgBzgHPAfkBzAH2AcsB9gHMAfcBegFQAXsBpQF6AXsB9QEfAvQBHgIfAkkC9AEfAh4CnwJ1AqACTAJNAncCTQJMAiICoQLMAssCzAKhAqICywLMAvYC9gLMAvcCzALNAvcCzAKiAs0CCgc1BzQHNAc1B18HYAc1BzYHNQdgB18H4QbiBgwHtwbhBrYG4Qa3BuIGjAJhAmICYQKMAosCjQKMAmICDAMNAzcDDAM3AzYDCwMMAzYDjQKOArgCjwKOAmQCjgJjAmQCjgKNAmMCuQKOAo8CjgK5ArgC4wLkAg4D4wK5AuQCDQPjAg4DuQLjArgCKwEsAVYBVQErAVYBKwEBASwBAQErAQABKgH/AAABKwEqAQABKgErAVUBKgEpAf8AKgFUASkBKgFVAVQBLgIvAlkCWAIuAlkCBAIuAgMCLwIuAgQCLQIuAlgCAwIuAi0CLgEtAQMBLQEuAVgBLgFZAVgBBAEuAQMBLwEuAQQBWQEuAS8BVARVBH8EfwRVBIAEVQRUBCoEKwRVBCoEVQRWBIAEVQQrBFYEUwkZCRoJUgkZCVMJGQniCBoJ4ggZCeEIjAlQCVEJFglQCU8JUQlQCRcJUAkWCRcJIAnpCCEJ6QggCegI6QjqCCEJswjpCOgI6gjpCLQI6QizCLQI6AgfCecIIAkfCegIWAkfCVkJHwkgCVkJswiACLQIgAhOCIEItAiACIEIgAhNCE4IsQiyCOcIsgjoCOcIsgizCOgIkgqTCtEKDgvSCg8L0goOC9EKkwrSCtEK0gqTCpQK0woQCw8L0wrUChAL0grTCg8L0wrSCpQK0wkTChIK1AkTCtMJHglYCVcJHgkfCVgJHgnmCOcIHwkeCecItgt+C38L6wu2C+wLtQu2C+sLfgu2C7ULlwlcCZgJ1AmXCdUJlwmYCdUJlwnUCZYJWwmXCZYJXAmXCVsJYAlhCZwJYQliCZ0JnAlhCZ0JYglhCSgJYQknCSgJYQlgCScJlwqWClcKWQpYChgKWAqXClcKmQrYCtcKmQpZCloK2AqZCpoKmQpaCpoK1gmYCZkJmAnWCdUJ0AoMC88KzwoMCwsLDAtGCwsLRgsMC0cLlASTBGkElASVBL8ElARpBGoElQSUBGoEawJsApYClQJrApYCawJqAkACagJrApUCFgJBAkACQQJrAkACawJBAmwCPwU+BRQFPgU/BWkFQAU/BRUFPwUUBRUFPwVABWoFaQU/BWoFPQVnBTwFEgU9BTwFEwU9BRIFPgU9BRMFvQXoBecF6AUSBucFEgboBRMG6AW9Bb4F6QXoBb4FEwboBekFkgaTBr0GvAaSBr0Gkga8BpEGZwaSBpEGPQYSBhMGPgY9BhMGEgY9BjwGPQZnBjwGwwWZBcQFmQXDBZgFwwXCBZgFwgXDBe0FwwXuBe0F7gXDBcQF8AnxCTEK8QkyCjEKrwrrCq4KrwrsCusKcAqvCq4KcQqvCnAK7QqwCrEK7AqwCu0KsApyCrEKsApxCnIKsAqvCnEKrwqwCuwKYAthC5gLYAtfCyYLYAuYC5cLXwtgC5cLKAvuCikLKAvtCu4KdQk5CToJdQl0CTkJdgl1CToJswl1CXYJZAhjCDEIYwhkCJcIYwgwCDEIYwhiCDAIYwiXCJYIYghjCJYIewp6CjsKewp8CroKfAp7CjwKewo7CjwKuAr0CrcKuAr1CvQKeQq4CrcKegq4CnkKfAlBCX0JQQl8CUAJugl8CX0JfAm6CbkJewl8CbkJQAl8CXsJaAopCmkKKAopCmgKKQooCugJaQopCioKKQrpCSoKKQroCekJogijCNgIowjZCNgI2QijCKQIjwdkB2UHkAePB2UHjgePB7kHjweOB2QHjwe6B7kHjweQB7oH4wfkBw8IDwjkBxAI5AflBxAI5QfkB7oHugfkB7kH5AfjB7kHPggOCA8I4wcOCOIHDgjjBw8IPwgPCBAIPwg+CA8IQAg/CBAIPwhACHIIPwhyCHEIPgg/CHEIoAhsCG0IoQigCG0IbAigCJ8IoAjVCJ8I1QigCNYIoAihCNYIFAc/Bz4HFAc+BxMHFAfqBhUHPwcUBxUHFAfpBuoGFAcTB+kG5wcSCOYH5we9B+gHvQfnB7wH5wfmB7wHEwgUCEMI5wcTCBIIFAgTCOgHEwjnB+gHAgctBywHLActB1cHLQdYB1cHWActBy4HrQeDB64HgwetB4IHrQfYB9cH2AetB64HrAetB9cHggetB6wH3QsSDBEM3AvdCxEM3QveCxIM3QuoC94L3QunC6gL3QvcC6cLQAsGC0ELBQsGC0ALQQsGCwcLBgvKCgcLBgvJCsoKBgsFC8kKcwhACEEIQAhzCHII3AinCN0IFQkWCU8JTQlOCYkJTgmKCYkJiglOCU8JTgkVCU8JxgkGCgUKBgpGCgUKSAoICkkKyQkICsgJxAnFCQQKAwrECQQKxAmHCcUJhwnECYYJSglLCYYJSwmHCYYJSwkSCUwJhwlLCUwJxAoAC8MKxArDCoUKxQqGCocKxAqGCsUKRgqGCoUKhgrECoUKBw0GDesMBg0HDR4NBg3qDOsMHQ0GDR4NBg0FDeoMBQ0GDR0NHw0IDSANCA0fDQcNHw0gDTINBw0fDR4NMQ0fDTINHg0fDTENCA0JDSANIA0JDSENCQ3tDO4MCQ0IDe0MCQ0KDSENCQ3uDAoNUQcnB1IHKAcnB/0GJwcoB1IH/QYnB/wGJwcmB/wGJwdRByYHYwyTDJIMYgxjDJIM/gswDP0LyQv+C/0LyAuTC8kLyAv8C8cLkgvIC8cLkwvIC5ILyAv9C/wLyAvJC/0LqgpsCqsKqgrnCuYKqgqrCucKqQqqCuYKawqqCqkKbAqqCmsKwgHtAewB7QHCAcMBmAGZAcMBwgGYAcMBmAHCAZcBmAFuAZkBmAFtAW4BmAGXAW0BvwHpAb4BwAG/AZUBlAG/Ab4BvwGUAZUBPgIUAj8CEwIUAj4C6QEUAhMCeAFNAU4BeAF3AU0BdwF4AaIBoQF3AaIBoQHMAcsBzAGhAaIBdwGhAXYBoAGhAcsBoQGgAXYBzQHMAaIBzQHOAfgB9wHNAfgBzAHNAfcBJAFPAU4BTwEkASUBUAFPASUBegFPAVABeAGjAaIBowHNAaIBzQGjAc4BdAJzAkkCdAJ1Ap8CdAKeAnMCdAKfAp4CdQJKAksCHwJKAkkCSgJ0AkkCdAJKAnUCTAJ2AksCdgKhAqACoQJ2AncCdgJMAncCdQJ2AqACdgJ1AksCIQJMAksCIQL2AfcBIQL3ASICTAIhAiICNQcLBzYHCwc1BwoHCwcMBzYHCwfhBgwHjAK2AosCtQK2AuACiwK2ArUCDAPiAg0D4wLiArgC4gLjAg0DGAkZCVIJGAlRCRcJGAlSCVEJGQkYCeEI4AgYCRcJGAngCOEIyQmLCYwJiwlQCYwJUAmLCU8JiwmKCU8JiwnJCcgJigmLCcgJfgiyCLEIfghLCEwIfgh9CEsIfgixCH0IfwiACLMIsgh/CLMIgAh/CE0ITQh/CEwIfwh+CEwIfgh/CLIIUwpSChIKEwpTChIKUgpTCpIKUwqTCpIKkwpUCpQKVApVCpQKUwpUCpMKVApTChMKHgkdCeYI5ggdCeUIVgkdCVcJHQkeCVcJHAkdCVYJ5QgdCRwJtgu3C+wLtwvtC+wLtwt/C4ALtwu2C38LtwuAC7gL7Qu3C7gLEwvWCtcK1goTCxILlwrVCpYK1ArVChELlgrVCtQK1QoSCxEL1QrWChIL1grVCpcK1gkVCtUJFQrWCRYKmgnXCZkJ1wnWCZkJ1gnXCRYKDAsNC0cLDQsMC9AKRwsNC0gLSAsNCw4LDgsNC9EKDQvQCtEK6QS+BL8EvgSUBL8EvgTpBOgEvgToBL0EkwS+BL0ElAS+BJMEFwJBAhYCFwIWAuwB7QEXAuwBFwLtARgCZwVoBZIFPQVoBWcFkgVoBZMFaAU9BT4FaAVpBZMFaAU+BWkFaAY+BmkGaAZpBpMGkgZoBpMGaAaSBmcGPQZoBmcGaAY9Bj4GdAmxCXMJsQnxCfAJsQmwCXMJsQnwCbAJJwvsCu0KKAsnC+0K7AonCyYLJwsoC2ELJwtgCyYLYAsnC2ELKAtiC2ELYguaC5kLYQtiC5kLmgtiC2MLYgspC2MLYgsoCykLuQp7CroKewq5CnoKuQq4CnoK9gq5CroK9Qq5CvYKuAq5CvUKcAg+CHEIpAhwCHEIowhwCKQIDggNCOIHDQjhB+IHDQgMCOEHLQcDBy4HAwctBwIHLgcDBwQHBAcDB9kGAwfYBtkGAwcCB9gGdAhzCEEIcwh0CKcIcgimCKUIcwimCHIIpghzCKcI3AimCKcIdgh1CEMIRAh2CEMIdgh3CKoIdghECHcI2wjaCKUI2wgSCdoIpgjbCKUI2wimCNwIFAlOCU0JTgkUCRUJFAncCN0IFQkUCd0IxwkGCsYJxwmKCcgJxwnGCYkJignHCYkJCAoHCsgJBwoICkgKBwrHCcgJxwkHCgYKCQrJCcoJCQoICskJCAoJCkkKCQpKCkkKCQrKCQoKSgoJCgoKhgnDCYUJxAnDCYYJwwnCCYUJwwkCCsIJwwkDCgIKwwnECQMKSwkRCRIJEgkRCdoIEQnZCNoIEQlLCUoJ2QgRCRAJEQlKCRAJAAsBCzsLxAoBCwALAQvECsUKAQvFCgILAQsCCzwLOwsBCzwLRwoHCkgKBwpHCgYKRwpICocKhgpHCocKBgpHCkYKRwqGCkYKZQwzDDQMNAwzDAEMMwwADAEMMQxiDDAMMQxjDGIM/gsxDDAMygvJC5QLygv+C8kLlwHBAZYBwgHBAZcBwQHAAZYBwQHrAcAB6wHBAewBwQHCAewB6gG/AcABvwHqAekB6gEUAukB6wHqAcABFAIVAj8CFQIWAkACPwIVAkACFQLrARYCFQLqAesB6gEVAhQCeQF4AU4BTwF5AU4BeQFPAXoBeQGjAXgBIAIhAksCIQIgAvYBSgIgAksCIAJKAh8C9gEgAvUBIAIfAvUB4AYLBwoHCwfgBuEG4AbfBrUG4AYKB98G4Aa1BrYG4QbgBrYG4QILA+ACtgLhAuAC4QIMAwsD4QLiAgwDlQqWCtQK0wqVCtQKlQrTCpQKVQqVCpQKVAoUClUKFQoUCtUJFAoVClUKFApUChMKFArUCdUJFAoTCtQJmQqYClkKmArWCpcKmAqZCtcK1gqYCtcKmApYClkKWAqYCpcKVgoWClcKVgoVChYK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rBOCE4ETrBOBE6sTShdJF4oXCRdJF0oXSBeJF0kXiReKF0kXGRZRFhoWBRfHFgQXAxdEFwQXBRcEF0UXRBdFFwQXjBaLFscWihaLFlEW/hb/FsEWwhbBFv8Wwhb/FgAXQBcAF/8WFxZPFhgWFxZOFk8WiBZPFk4WiRZPFogWUBZPFokWUBYYFk8WARfDFgAXwhYAF8MWwhbDFocWhxbDFogW9hPLE/UT9hPME8sToRPLE8wToBPLE6ETTBRLFHYUTBQhFEsUdhRLFHUUShR1FEsUHhXzFB0VShUeFR0VShUdFUkVFxbgFRYW4BXfFRYWFxYWFk4WFRYWFt8VFRZNFhYWThYWFk0WSBcIFwcXBxcIF8oWSBdJFwgXCRcIF0kXCRfLFggXyxbKFggXjhZUFo0WUxaNFlQWVRZUFo4WUxZUFhwWVRYeFh0W5xUdFh4WVRYdFlQWHBZUFh0W/RPTE9IT/RPSE/wTqBPSE9MTqBOnE9IT0RP8E9IT0RPSE6cTfxR+FKkUqBSpFH4UqBR+FH0UfxRUFH4UUxR+FFQUUxR9FH4UqBTSFNMU0RT8FNIU/RTSFPwU/RTTFNIU5xWzFbIVrRV8FXsVrRV7FawVrBV7FXoVrRXiFa4VrRWuFXwVfBWuFX0V9BQeFR8V9BTKFMkUnxTJFMoUehR5FKQUoxSkFHkUehSkFKUUzxSlFKQUThRNFHgUThR4FHkUdxR4FE0UoxR5FHgUARQrFCwUARQsFAIUKxRWFCwULRQCFCwUixRhFGAUihSLFGAUihRgFF8UNRQ0FF8UNRRfFGAU4xMNFA4U4xPiEw0UNRQLFAoUNRQKFDQU3xMJFAoUNBQKFAkUNRQ2FAsUNRRgFDYUYRQ2FGAUNxQ2FGEUtxOME7YTixO2E4wTCxM2EwwTNxMMEzYTtxO4E40TYhOME40TtxONE4wTjhONE7gTjhNjE40TYhONE2MTXBNdEzITMxMyE10T3BOxE9sT3BOyE7ETrxPaE7AT2hPbE7AThROvE7AThROwE4YThhOwE7ET2xOxE7ATAxQuFAQUWRQuFFgULRQuFAMULRRYFC4ULhUvFQQVhhSwFLEUNBReFF8UsBSFFK8UsBSvFNoUhhRbFIUU1xbWFhQXExcUF9YWVRdUF5UXlBeVF1QXVRcUF1QXExdUFxQXMRVdFV4VMhUxFV4VjhWNFb8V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aw2JGq8aaQ1qDa8aaQ2uGmgNaQ2vGq4aqxrOGqwazxqsGs4aqxqsGoUahRqsGoYahRqGGlwahhpdGlwaMRpcGl0aMRowGlwaWxqFGlwaWxpcGjAa1hkFGgYa1BnVGaQZ1BkEGtUZ1hmlGdUZpBnVGaUZ1hnVGQUaBBoFGtUZdxaxFngWsxbuFu8WbBetF20XLRdtF24X7xevF+4X7xewF68XbxevF7AXbxduF68XrRftF64XrReuF20XbhdtF64X7heuF+0X7hevF64XbheuF68X1hcVGNcX2hfZFxgY2heaF9kXbxlwGTsZcRlwGaMZBhk7GTwZBhk8GQcZOxlwGTwZcRk8GXAZ2hcYGBkYkBhVGI8YkBhWGFUYGBhVGBkYVhgZGFUYnhfdF94XHBjeF90XnRfdF54XARkCGckYyBgBGckYyBjJGI8YkBiPGMkYkBjJGMoYAhnKGMkYORkDGTgZOBkDGQIZAhkDGcoYnRdcF5wXXhddF54XXhcdF10XnReeF10XnRddF1wXnhZlFmQWnhafFmUWLRZkFmUWLRZlFi4WZhZlFp8WZhYuFmUWxBX5FcUVIBdgF2EXIBdhFyEXYhdhF6IXYhchF2EX4ReiF6EX4BfhF6EXohdhF6EXYBehF2EX4BehF6AXoBehF2AXXxhgGCMYXxgjGCIYqBfnF+gX5hclGOcXYhglGGEYqhl4GXcZqhmrGXgZLBgrGGgYeQ16DWgYeg0sGGgYoRjaGNsYdw14DdsYdw3bGNoYdA17GXMNehlzDXsZdA11DXsZRxl7GXUNERlHGRIZ2RgRGRIZ2RgSGdoYRxl1DRIZdw3aGBIZRRlGGRAZehlGGUUZERlGGUcZERkQGUYZehl7GUYZRxlGGXsZ1xieGJ0YYhicGJ0Y7BfrFyoYmxiaGNQY0xjUGJoYpBelF2QXMxn+GP0YMxn9GDIZzBn8Gc0ZyhnLGZoZyhmaGZkZZhlnGTIZZhmZGWcZmRmaGWcZaBlnGZoZaBkzGWcZMxkyGWcZ+Bn5GckZmBnJGZkZyhmZGckZyhnJGfkZZBmWGZcZxhmWGZUZYxmVGZYZYxmWGWQZExhQGBQYExgUGNUX1hfVFxQYURgUGFAY1hcUGBUYFRgUGFEYiRiKGE8YTxiKGFAYkxfTF5QXEhjTFxEYEhjUF9MX1BeUF9MXTRgRGBAYTRgQGEwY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cxSdFJ4UchSdFHMUHhRJFB8UShQfFEkUSRUdFRwVSBVJFRwVSBUcFRsV8RQbFRwVqBSnFNIUqBR9FKcUfBSnFH0UphSnFHwU0RSnFKYU0RTSFKcU5xXmFR0W5xWyFeYVsRXmFbIVHBYdFuYVJRX6FCQVUBVRFSQVJRVRFVIVJRUkFVEVsRWyFYAVsRWAFX8VUBV/FYAVUBWAFVEVzBT3FM0U+BTNFPcUIRUiFfcU+BT3FCIVfBV9FU0V9BQfFfUU9BT1FMoUdxSiFHgUdxShFKIUzBSiFKEUzBTNFKIUoxR4FKIUoxSiFM0UihRfFIkUtBSKFIkUtBSJFLMUXxReFIkU4hMMFA0UNxQNFAwUNxQMFDYUCxQ2FAwUtxO2E+ETtxPhE+IT4hPhEwwUCxQMFOETixO1E7YTixOME2ETNxM2E2ETYhM3E2ETYhNhE4wTCxMKEzUTCxM1EzYTNBM1EwoTNBNfEzUTiBNeE10TMxNdE14TNBMzE14TNBNeE18TXBOGE4cTXBOHE10ThhOxE4cTshOHE7ETiBNdE4cTiBOHE7ITiBOyE7MTBRQEFC8UBBQuFC8UMBQFFC8UWRQvFC4UXBVbFYsVXBUvFVsVLhVbFS8VLhVaFVsVWhWKFVsVihWLFVsVBxUGFTEVshSxFNwUBxXdFNwUshTcFN0UBxXcFAYVsxSIFLIUsxSJFIgUXhSIFIkUNBQJFDMUNBQzFF4UhRRbFFoUMBRaFFsUMBQvFFoUWRRaFC8UlBdUF1MXkxeUF1MXkxdTF1IXExdTF1QXEhdSF1MXEhdTFxMX2hYXFxgXFhfYFhUXVRcVFxQX1xYUFxUX1xYVF9gW2haeFtkW2hbZFhcXFhcXF9kWFhfZFtgWvRWMFYsVXBWLFYwVXBWMFV0VXRWMFY0VYhYqFmEWKRZhFioWYBZhFikWYBaaFmEW1xabFtYW1habFpoWmhabFmEWYhZhFpsW1xacFpsWYhabFpwW1RaZFtQWmBbUFpkW1RbUFhIXUhdRF5IXlhbRFtIWvxW+FfMVvRW+FYwVvxWNFb4VjRWMFb4VlRS/FMAUEhU9FRMVPhUTFT0VvBTnFL0U6BS9FOcUthSMFIsUixSMFGEUERQ7FDwUZhQ8FDsUERQQFDsUZhQ7FGUUPRRnFGgUPRQ8FGcUZhRnFDwUZhSRFGcUZhSQFJEUZhRlFJAUARbNFcwVnBXNFc4VAhbNFQEWAhbOFc0VnBWbFc0VzBXNFZsVlxXIFckVjxXAFcEV9RXBFcAVkBWPFcEVkBXBFcIVKxb0FSoW8xUqFvQVKxb1FfQV9RXAFfQVvxXzFfQVvxX0FcAV2BadFpwWnhZkFp0WnhadFtkW2BbZFp0WLRb3FfYV9xXCFfYVLRb2FSwW9RUsFvYV9RX2FcEVwhXBFfYVCxXgFAoVCRU0FQoVNRULFQoVNRUKFTQVQBc/F4AXwBeAF78XvxeAF38XPxd/F4AXPhd+F38XPhd/Fz8XRBZDFn0WQhZDFgsWfBZDFkIWfBZ9FkMWfBZ7FrcWtha3FnsWpxV2FXUVRRV1FUYVRhV1FXYVpxV1FaYVqhXeFd8VFRbfFd4VqhWpFd4VqRXdFd4VqRWoFd0V3RWoFdwVpxXcFagVpxWoFXYVqRV3FagVdxV2FagVhhZNFkwWFRZMFk0WhhaFFsEWhhZMFoUWSxaFFkwWERZIFkkWpxXbFdwVpxWmFdsVShYSFkkW3BXbFRIWERZJFhIWERYSFtsVShZJFoMW/Rb8Fj0X+xb8Fr4WPBf8FvsWPBc9F/wWuha7Fn8Wfxa7FoAW+RY6F/oWexc6F3oXoxhqGGkYoxikGGoYOBj7FzcYOBg3GHIYchg3GHEYuBi5GH8YRRh/GIAYuRiAGH8Ytxh+GH0YfRh+GEMYuBh+GLcYuBh/GH4YWxlaGY0ZjBmNGVoZWRmMGVoZWRlaGSUZXBmPGV0ZXBldGSgZKRkoGV0ZXhkpGV0ZXhldGZAZjxmQGV0ZvBi7GPQYuhi7GIEYvBiCGLsYgRi7GIIY8hjxGCcZXBkoGScZ8hgnGSgZXBknGVsZQhpBGmsaahprGkEaQBpqGkEaQBpBGhUamhq8Gr0a2xq9Grwa2hrbGrwa2hq8GrsawBnBGZAZWxmNGY4ZXBlbGY4ZXBmOGY8ZTxojGk4aTRp3Gk4aTxpOGngaeBpOGnca9RkiGiMaTRpOGiIaIxoiGk4a9RkjGvYZxhn1GfYZnBqdGnYawBqeGp0adxqdGp4adxp2Gp0awBqdGr8anBq/Gp0awBq/Gt4awBreGt8aTA1NDd4aTQ3fGt4aIBryGR8aXhlfGSoZxhmVGcUZxhnFGfUZHhpKGh8aHxpKGksadBpLGkoadBpKGnManBp1Gpsamhq9GpsamhqbGnQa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7RayFrEWsxayFu4W7RbuFrIWbBdtFywXLRcsF20X7xYsFy0X7xbuFiwX1heXF5YX1hfXF5cXGBhUGFUYjxhVGFQYjhhUGFMYjhiPGFQY2BcXGNkXUxhUGBcYGBjZFxcYGBgXGFQY2BfZF5kXWReZF5oXmheZF9kXBhkFGTsZbxmiGXAZoxlwGaIZoRmiGW8Z0xmjGaIZoRnSGaIZ0hnTGaIZVhgaGBkYVhhXGBoYkhhXGJEYkBjKGJEYkBiRGFYYVhiRGFcYqBanFuMWNxYAFjYWbRY2FjUW/xU2FgAW/xU1FjYW3xYcFx0XHRccF10XXBddFxwXXBccFxsX3RbcFhoX3RYaFxsX3RahFtwWahZpFqMWlRXGFccV+xXHFcYVYRgkGGAYYBgkGCMY5RcjGCQYYRglGCQY5hflFyQY5hckGCUYqBfoF6kXqhdpF6kXqBepF2gXaBepF2kXYhidGGMYnhhjGJ0Y5xcmGOgX5xclGCYYYhgmGCUYYhhjGCYYDxlEGUUZehl5GawZehlFGXkZrBl5GasZqxl5GXgZRRlEGXkZeBl5GUQZeQ1oGKIYeQ2iGHgNoRjbGKIYeA2iGNsYKxgqGGcYKxhnGGgYaBhnGKIYoRiiGGcYdw0SGXYNdQ12DRIZKRdqFyoXKhdqF2sXKRdpF2oXqhdqF2kX7BesF+sX7BetF6wXbBesF60XbBdrF6wXoBhmGGUYKhhmGGcYoRhmGKAYoRhnGGYY2RifGNgY2BifGJ4Y2RigGJ8YoBhlGJ8YDRnVGNQYmxjVGJwYmxjUGNUY0xgMGdQYCxkMGdMYCxlBGQwZDRnUGAwZZBelF2UXJBdkF2UXJBdlFyUXZhclF2UXZhemF6cX5henF6YXZhdlF6YXpRemF2UX5hemF+UX5RemF6UXJxr6GfkZyhn6GcsZyhn5GfoZ/BkpGioazBnNGZwZnRmcGc0ZaBmbGWkZaBmaGZsZzBmcGZsZaRmbGZwZzBmbGcsZyxmbGZoZiRjDGIoYiRjCGMMY+xjDGMIYxhjFGP4Y/hjFGP0Y0RfSF5IX0RcQGNIXERjSFxAYERjTF9IXkxeSF9IXkxfSF9MXDhhLGA8YDhhKGEsYhhhMGEsYTBgPGEsYhRiGGEsYhRhLGEoYyhqnGskayhrJGugaphrIGskaphrJGqcaUA1RDeEaTw1QDeEaTw3hGuAaxxrlGuYa8xpbDVwNXw1gDV4NYA1dDV4NnRnNGc4ZnRnOGZ4ZzxnOGf4ZzxmeGc4Z/BkqGv0Z/hnOGf0Z/Bn9Gc0ZzRn9Gc4ZAhrSGQEaAhoBGi8aLhovGgEaWxpaGoQaWxovGloagxqEGloaLhpaGi8aVhqAGlcaqBqCGoEaghpYGoEaqBqBGqcagBqnGoEagBqBGlcaWBpXGoEaTBNLE3YTdRN2E0sToBN2E3UToBOhE3YTTBMhE0sT9hIhE/cS+BIiEyMT+BL3EiITIxMiE00TTBNNEyITTBMiEyET9xIhEyITphOnE3wTphN8E3sTURN7E3wTfRN8E6cTURN8E1ITfRNSE3wTXBJdEjISMxIyEl0SXBIyEjESBxIxEjISCBIyEjMSCBIHEjIS2hEEEgUS2hEFEtsRMBIFEi8SBBIvEgUSMBIGEgUSBhLbEQUS4BHfEQoS3xEJEgoS3xC1ELQQsxDeELQQ3xC0EN4QihC0ELUQrxCwEIUQ2hCwEK8Q2hDbELAQ2xCxELAQHhIfEvQRHRLzEfIR8hHzEcgRHhLzER0SHhL0EfMRzBH2EfcRzBHLEfYRHxIgEvURHxL1EfQRyxH1EfYRIBL2EfURyhH1EcsRyhH0EfURShFJEXQRdBFJEXMRdBGeEZ8RnRGeEXMRdBFzEZ4RnRHIEZ4RThEjEU0RzBGhEcsRzBGiEaERdhFLEXURShF1EUsR9hAhEfcQ9hDLEPUQchBzEEgQSBBzEEkQyBDJEJ4QzQ+iD8wPShB1EEsQShBLECAQIRAgEEsQShAgEB8Qzg/4D/kPzw/5D/oPzw/OD/kPpRCmEHsQfBB7EKYQ0RCmENAQpRDQEKYQ0RCnEKYQfBCmEKcQTBB3EE0QeBBNEHcQpRB6EKQQ+w/6DyUQ/A8mECcQ+w8mEPwPUBBRECYQURAnECYQ+w8lECYQUBAmECUQnw/KD6APdg91D6APnw+gD3UPJRIkEk8SJRJPElASehJQEk8SeRJ6Ek8SeBJOEk0SeRJOEngSIxJOEiQSIxJNEk4SeRJPEk4SJBJOEk8SkhbNFs4WCxfOFs0WkxaSFs4WkxbOFs8WzBYJFwoXzBYKF80WCRdKFwoXShdLFwoXCxfNFgoXCxcKF0sXkhZYFpEWkhZZFlgWIRZYFlkWVxaRFlgWVxZYFiAWIRYgFlgWkxaUFloWkxZaFlkWIRbrFeoV6RUgFuoVIRbqFSAWthXqFesVthW1FeoV6RXqFbUVIRZZFiIWIRYiFusVWRZaFiIWIxYiFloWixfLF4wXixeMF0sXlRaUFtAWlBbPFtAWlRbQFtEW7hUkFiUWXBYlFiQWIxZaFlsWlBZbFloWIxZbFiQWXBYkFlsWlRZbFpQWlRZcFlsWihW7FbwVuhW7FYkVihWJFbsVYBZfFpkWmBaZFl8WvRW8FfEVlhZdFlwWXBZdFiUWVhWGFVcVVhWFFYYVfhV9Fa8VrhWvFX0VchRIFEcUHhRIFEkUchRzFEgUcxRJFEgU8RPHE8YT8hPHE/ET8hPIE8cTnBPGE8cTnROcE8cTnRPHE8gToBPKE8sT9RPLE8oToBOfE8oTnxPJE8oT8xP0E8kTHhT0E/MTHhQfFPQT9RP0Ex8U9RPKE/QTyRP0E8oTxxScFMYUxxSdFJwUmxScFHEUmxTGFJwUcRScFHIUchScFJ0UcxR0FEkUnxR0FJ4UcxSeFHQUnxR1FHQUShR0FHUUShRJFHQUyBTHFPIUyBTyFPMU8RTyFMcU8RQcFfIU8xTyFB0VHRXyFBwVsRXlFeYVHBblFRsWHBbmFeUVshWBFYAVsxWBFbIVUhVRFYEVURWAFYEVghWBFbMVghVSFYEVIRVOFSIVfhVOFX0VIRVNFU4VfRVOFU0VUBUkFSMV+BQiFSMV+BTOFM0UzxSkFM4UoxTOFKQUoxTNFM4UIRUgFU0VHxUgFfUUyhTLFKAUyhT1FMsUoRSgFMsUzBShFMsUthPgE+ETthO1E+ATCxTgEwoUCxThE+AT3xMKFOAT3xPgE7UTixOKE7UT3xO1E7QTtROKE7QTBBUvFQUVBBUFFdoUsBTbFLEUsRTbFNwUBhXcFNsUsBTaFNsU2hQFFdsUBhXbFAUVCRQIFDMUhhSxFIcUshSHFLEUshSIFIcUWRSEFFoUWRSDFIQUhRSEFK8UhRRaFIQUrhSEFIMUrhSvFIQU2hbbFp8W2hYYF9sWmBbTFtQWEBfTFtIWkBfQF5EXkhdRF5EX0BfRF5EX0ReSF5EXEBfSFg8X0RYPF9IWFBXpFBMV6BQTFekUwBTqFOsUwBS/FOoUFBUVFeoUFRXrFOoUFBXqFOkUvxTpFOoUlRSUFL8UahSUFJUUaRSUFGoUaRSTFJQUEhURFTwVEhU8FT0VaBSSFJMUkxSSFL0UvBS9FJIUvBSSFJEUaBRnFJIUkRSSFGcUjRRiFIwUNxRiFDgUNxRhFGIUYRSMFGIUthTgFOEUCxXhFOAUCxUMFeEU4hThFAwVlRVlFZQVlRWUFcYVxRXGFZQVlRVmFWUVORVlFWYVORVmFToVDxQ6FBAUEBQ6FDsUZRQ7FDoUZRQ6FGQUORU6FQ8VORUPFQ4V5hQQFREV5hTlFBAVOhUQFQ8V5RQPFRAVuRSOFLgUjRS4FI4UvBSRFLsU5RS7FLoUkRSQFLsUuhS7FJAUvBS7FOYU5hS7FOUUnBVsFZsVQBVsFW0VnBVtFWwVQBU/FWwVyBXHFfwV+xX8FccV/xX+FTUWNBY1Fv4VZBYsFmMWZBZjFp0WnBadFmMWYhacFmMWKxZiFmMWKxZjFiwWCRUKFd8U4BTfFAoVtRTfFOAUtBTfFLUUtBTeFN8UCRXfFN4U/Re/F74Xvxd/F74X/Re+F/wXvRf8F74XvRe+F34Xfhe+F38XRBYMFkMWCxZDFgwWDRYMFkQW1RULFgwWDRbWFQwW1hXVFQwWuhb3FvgWuhb4FrsW+Ra7FvgWHQ5pGC4YthbzFvQWthb0FrcW8xY0F/QWfBa4Fn0WfBa3FrgWeRd6FzkX+Rb4FjkX+RY5FzoXehc6FzkXuxd7F7oXexd6F7oX2BUPFtkV2BXZFaQVpRWkFdkVRxYPFkYWRxZGFoAWRRZ/FkYWfxaAFkYW1xUOFtgV2BUOFg8WDRYOFtcVDRZFFg4WRRZGFg4WDxYOFkYWpRXaFaYVpRXZFdoVERbbFdoVphXaFdsVRRV0FXUVdRV0FaYVpRWmFXQVRRVEFXQVcRWiFaMVohXXFaMV1xXYFaMV2BWkFaMVFRYUFkwWSxZMFhQWFRbeFRQW3RUUFt4VwRaFFsAW/hbAFv0W/hbBFsAWRxaAFoEWRxaBFkgWShYTFhIW3RUTFhQW3RXcFRMW3BUSFhMWShZLFhMWSxYUFhMWSRaCFoMWvhaDFoIWSRZIFoIWSBaBFoIWvRa+FoIWvRaCFoEWgBa7FrwWgBa8FoEW+Rb6FrwW+Ra8FrsWvRa8FvoWvRaBFrwWexc7FzoXPBc7F3wXexd8FzsXPBf7FjsX+xb6FjsX+hY6FzsXHw7cGKMYoxjcGKQYHw4gDtwYMBhqGGsYahikGGsY3xmwGa8Z3xmvGd4ZMBhrGDEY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oA7KDssOoA7LDqEO9g7LDvUOyg71DssOdw54Dk0OeQ54DqMOTg54DnkOTg5NDngOzA73Ds0OUQ8mD1APUQ8nDyYP/A4mDycP/A77DiYPBxYIFtMVCBbUFdMV0hUHFtMV0hXTFaEViQ2hFdMViA2JDdMViA3TFdQVcxZyFqwW5xboFqwWrRZzFqwWrRasFugWbxVuFZ4VnRWeFW4VbxVCFW4VQRVuFUIVQRVtFW4VbRWdFW4VnxXQFdEVnxWeFdAVBRbRFdAVzxXQFZ4VBRbQFQQWzxUEFtAVOBk3GWwZOBlsGW0ZaxlsGTcZaxmeGWwZnxltGWwZnxlsGZ4ZHhhaGFsYHhgdGFoYkhhYGFcYMRpdGjIaMRoyGgQaBBoyGgUaBRoyGjMahxpeGl0ahxqIGl4aXRpeGjIaMxoyGl4arxbrFrAW6hbrFq8W6hYoF+sWKRfrFigX7RaxFuwWsRawFuwW7RbsFioXsBbrFuwWKRcqF+wWKRfsFusWbBcsFysXbBcrF2sXKhdrFysX7hYrFywX7RYqFysX7RYrF+4WlheXF1YXFhcVF1YXVReWF1YXVRdWFxUX2BcWGBcYFRgWGNcX2BfXFxYYUxgXGBYYUhgWGBUYUhhTGBYYBhnNGAUZzBgFGc0YBhnOGM0YzhiUGM0YOxkFGToZbxk7GToZbxk6GW4ZORluGToZ2hfbF5sX2hcZGNsXGRgaGNsXnBebF9sXVxgbGBoYHBgbGFgYVxhYGBsYHBjdFxsYkhjLGMwYkhiRGMsYyhgDGcsYyhjLGJEYqBZvFm4WqBZuFqcWbRanFm4WbRZuFjYWNxZuFm8WNxY2Fm4WNBZsFjUWbRY1FmwWbRamFqcWbRZsFqYWpRamFmwWpRbhFqYWahajFqQW3xakFqMW3xajFt4W3xbeFhwX3RYbF94WGxccF94WWhcaFxkXWhcZF1kXWRcZFxgXGBcZF9sW3BYZFxoX3BbbFhkXGxcaF1sXnBdcF1sXXBcbF1sXWhdbFxoXWhebF1sXnBdbF5sX3RaiFqEW3RbeFqIWoxaiFt4WoxZpFqIWZhafFqAWnxbbFqAW3BahFqAW3BagFtsW+xUyFvwVMxb8FTIWahYzFjIWahYyFmkWqhepF+kX6BfpF6kXnhhkGGMYnhifGGQYZRhkGJ8YKBhkGGUY6BcmGCcYYxgnGCYY6BcnGOkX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XxOJE4oTBhUFFTAVXBVdFTAVXBUwFS8VLxUwFQUVMRUwFV0VMRUGFTAV3BPdE7ITshPdE7MTsxPdE94TCBTeE90TMxQIFDIUEBcRF9MWEBdRFxEXEhfUFhEX1BbTFhEXEhcRF1IXUhcRF1EXURdQF5EXEBdQF1EXEBcPF1AXkBeRF1AXkBdQF08XTxdQFw8X6BS+FL0U6BTpFL4UkxS9FL4UkxS+FJQUvxS+FOkUvxSUFL4UOhVmFWcVPhU9FWoV/xUAFssVzBXLFQAWlxXJFZgVOBRiFGMUjRRjFGIUjRSOFGMUZBRjFI4UthS3FIwUthThFLcUjRSMFLcUjRS3FLgU4hS3FOEU4hS4FLcUuRS4FOMU4hTjFLgUNRViFTYVYxU2FWIVNRU2FQsVCxU2FQwVORU4FWUVORUOFTgVxRWUFZMVxBXFFZMVYxWSFZMVxBWTFZIVlRXHFZYVlRWWFWYVZhWWFWcVlxVnFZYVlxWWFcgVyBWWFccV5RTkFA8VDhUPFeQU5RS6FOQUDhXkFOMUuRTkFLoUuRTjFOQUOhU7FRAVOhVnFTsVERU7FTwVERUQFTsVuRSPFI4UZBSOFI8UuRS6FI8UuhSQFI8UZRRkFI8UZRSPFJAUMxb9FfwVNBb9FTMWyBX9FckVyBX8Ff0VNBb+Ff0VyRX9Ff4V8xYzFzQXMBdxFzEXMBcxFxYOFg4xF/EWGg6xF3EXGg4bDrEX8BexFxsO8RfwFxwO8RccDi4YHQ4uGBwO8BcbDhwONBc1F/QWfRa4FrkWuhZ+FrkWfhZ9FrkWuha5FvcW9xY4F/gW+BY4FzkXeRc5FzgX9xY3FzgXERbaFRAWERYQFkgWRxZIFhAW2RUQFtoVRxYQFg8WDxYQFtkVcRVyFUMVcRWjFXIVpBVyFaMVCQ5DFXIV/Ra/FvwW/RbAFr8Wvha/FoMWvhb8Fr8WSxaEFoUWhRaEFsAWShaEFksWShaDFoQWgxa/FoQWwBaEFr8WpBjcGN0YIA7dGNwYdxd4FzcXNxd4FzgXeRd4F7gXeRc4F3gX9Re3F7YXuBd4F7cXdxe2F7cXdxe3F3gXqBjhGKkY3RmtGSYOJg6tGSUOGRnkGOMYcxpJGnIacxpyGpkaSBpyGkkamBqZGnIabhqVGm8acBpGGm8auBqWGpUalxqWGrkauBq5GpYalxpwGpYacBpvGpYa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iBRdFIcUXhQzFF0UMxQyFF0UPhVqFWsVPhVrFT8VPxVrFWwVmxVsFWsVlxWYFWgVPBU7FWgVlxVoFWcVZxVoFTsVmRWYFcoVmRXKFcsVyRX+FcoVyRXKFZgV/xXKFf4V/xXLFcoVmRVqFWkVmRVpFZgVmBVpFWgVPRVpFWoVPRU8FWkVPBVoFWkVZBQ6FDkUZBQ5FGMUDxQOFDkUDxQ5FDoUDhQ4FDkUOBRjFDkU4hQNFeMUDhXjFA0V4hQMFQ0VDhUNFTgVYxU3FTYVDBU2FTcVDBU3FQ0VOBUNFTcV8xbyFjMXtBbxFvIW8xa1FvIWtRa0FvIWNBd1FzUXtRd2F3UXdhc1F3UX8RcuGPIX8RfyF7MX8BeyF7EX8ReyF/AX8RezF7IXcxeyF7MXcxdyF7IXsReyF3IXcRdyFzEXcRexF3IX9xb2FjcX9xa5FvYWuBb2FrkWqBipGG8Yuhe5F/gXeRe4F7kXeRe5F3oXehe5F7oXcRg3GDYYCQ5zFQgOCQ5yFXMVRBUIDnMVRBVzFXQVpRV0FXMVpRVzFaQVpBVzFXIVbBhrGKUYpBilGGsYpBjdGKUYIg4jDkgZFBkTGUgZIA4TGd0YIg5IGRMZ9Rf2F7cXuBe3F/YXqBjgGOEYgBlNGX8ZTRlMGX8ZgBl/GbAZsBl/Ga8Zrxl/GX4ZTBl+GX8Z5BirGOMYqhjjGKsYcRiqGKsYchhxGKsYrBhyGKsYrBirGOQYqhjiGOMYFxniGOEYqRjiGKoYqRjhGOIYSBpxGnIamBpyGnEaSBpHGnEacBpxGkcalxqYGnEalxpxGnAakhq1GpMakhqTGmwathqTGrUalBqTGrYalBptGpMabRpsGpMabhpFGkQabhpvGkUaRhpFGm8aGRpEGkUaGRpFGhoaRhoaGkUajRm9Gb4Z7Rm+Gb0ZjRm+GY4Zjhm+Gb8Z7RnuGb4Zvxm+Ge4ZRhpHGhsaRhobGhoa7RkaGhsa7RkbGu4ZIRr0GfMZIBrzGfIZIBohGvMZxBnzGfQZxBnDGfMZ8hnzGcMZkxmUGWEZYRmUGWIZxBmUGZMZxBnFGZQZlRmUGcUZlRliGZQZ2BrZGroaQg7ZGkEOQQ7ZGtgaQg5DDtka2hrZGkMO2hq7Gtkauxq6GtkasQ+wD9sP2g/bD7APsQ/bD9wPBhDcD9sPBRAGENsPBRDbD9oPWA9XD4IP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HxseGxcbGBsfGxcbIBsfGxgbGRsgGxgbIRsgGxkbGhshGxkbIhshGxobGxsiGxobIxsiGxsbHBsjGxsbJRskGx0bHhslGx0bJhslGx4bHxsmGx4bJxsmGx8bIBsnGx8bKBsnGyAbIRsoGyAbKRsoGyEbIhspGyEbKhspGyIbIxsqGyIbLBsrGyQbJRssGyQbLRssGyUbJhstGyUbLhstGyYbJxsuGyYbLxsuGycbKBsvGycbMBsvGygbKRswGygbMRswGykbKhsxGykbMxsyGysbLBszGysbNBszGywbLRs0GywbNRs0Gy0bLhs1Gy0bNhs1Gy4bLxs2Gy4bNxs2Gy8bMBs3Gy8bOBs3GzAbMRs4GzAbOhs5GzIbMxs6GzIbOxs6GzMbNBs7GzMbPBs7GzQbNRs8GzQbPRs8GzUbNhs9GzUbPhs9GzYbNxs+GzYbPxs+GzcbOBs/GzcbQRtAGzkbOhtBGzkbQhtBGzobOxtCGzobQxtCGzsbPBtDGzsbRBtDGzwbPRtEGzwbRRtEGz0bPhtFGz0bRhtFGz4bPxtGGz4bSBtHG0AbQRtIG0AbSRtIG0EbQhtJG0EbShtJG0IbQxtKG0IbSxtKG0MbRBtLG0MbTBtLG0QbRRtMG0QbTRtMG0UbRhtNG0UbTxtOG0cbSBtPG0cbUBtPG0gbSRtQG0gbURtQG0kbShtRG0kbUhtRG0obSxtSG0obUxtSG0sbTBtTG0sbVBtTG0wbTRtUG0wbVhtVG04bTxtWG04bVxtWG08bUBtXG08bWBtXG1AbURtYG1AbWRtYG1EbUhtZG1EbWhtZG1IbUxtaG1IbWxtaG1MbVBtbG1MbXRtcG1UbVhtdG1UbXhtdG1YbVxteG1YbXxteG1cbWBtfG1cbYBtfG1gbWRtgG1gbYRtgG1kbWhthG1kbYhthG1obWxtiG1obZBtjG1wbXRtkG1wbZRtkG10bXhtlG10bZhtlG14bXxtmG14bZxtmG18bYBtnG18baBtnG2AbYRtoG2AbaRtoG2EbYhtpG2EbaxtqG2MbZBtrG2MbbBtrG2QbZRtsG2QbbRtsG2UbZhttG2UbbhttG2YbZxtuG2YbbxtuG2cbaBtvG2cbcBtvG2gbaRtwG2gbchtxG2obaxtyG2obcxtyG2sbbBtzG2sbdBtzG2wbbRt0G2wbdRt0G20bbht1G20bdht1G24bbxt2G24bdxt2G28bcBt3G28beRt4G3Ebcht5G3Ebeht5G3Ibcxt6G3Ibext6G3MbdBt7G3MbfBt7G3QbdRt8G3QbfRt8G3Ubdht9G3Ubfht9G3Ybdxt+G3YbgBt/G3gbeRuAG3gbgRuAG3kbehuBG3kbghuBG3obexuCG3obgxuCG3sbfBuDG3sbhBuDG3wbfRuEG3wbhRuEG30bfhuFG30bhxuGG38bgBuHG38biBuHG4AbgRuIG4AbiRuIG4EbghuJG4EbihuJG4IbgxuKG4IbixuKG4MbhBuLG4MbjBuLG4QbhRuMG4QbjhuNG4YbhxuOG4YbjxuOG4cbiBuPG4cbkBuPG4gbiRuQG4gbkRuQG4kbihuRG4kbkhuRG4obixuSG4obkxuSG4sbjBuTG4sblRuUG40bjhuVG40blhuVG44bjxuWG44blxuWG48bkBuXG48bmBuXG5AbkRuYG5AbmRuYG5EbkhuZG5EbmhuZG5IbkxuaG5IbnBubG5QblRucG5QbnRucG5UblhudG5UbnhudG5YblxueG5YbnxueG5cbmBufG5cboBufG5gbmRugG5gboRugG5kbmhuhG5kboxuiG5sbnBujG5sbpBujG5wbnRukG5wbpRukG50bnhulG50bphulG54bnxumG54bpxumG58boBunG58bqBunG6AboRuoG6AbqhupG6IboxuqG6IbqxuqG6MbpBurG6MbrBurG6QbpRusG6QbrRusG6UbphutG6UbrhutG6YbpxuuG6YbrxuuG6cbqBuvG6cbsRuwG6kbqhuxG6kbshuxG6obqxuyG6obsxuyG6sbrBuzG6sbtBuzG6wbrRu0G6wbtRu0G60brhu1G60bthu1G64brxu2G64bvxu+G7cbuBu/G7cbwBu/G7gbuRvAG7gbwRvAG7kbuhvBG7kbwhvBG7obuxvCG7obwxvCG7sbvBvDG7sbxBvDG7wbvRvEG7wbxhvFG74bvxvGG74bxxvGG78bwBvHG78byBvHG8AbwRvIG8AbyRvIG8EbwhvJG8EbyhvJG8IbwxvKG8IbyxvKG8MbxBvLG8MbzRvMG8UbxhvNG8UbzhvNG8YbxxvOG8YbzxvOG8cbyBvPG8cb0BvPG8gbyRvQG8gb0RvQG8kbyhvRG8kb0hvRG8obyxvSG8ob1BvTG8wbzRvUG8wb1RvUG80bzhvVG80b1hvVG84bzxvWG84b1xvWG88b0BvXG88b2BvXG9Ab0RvYG9Ab2RvYG9Eb0hvZG9Eb2xvaG9Mb1BvbG9Mb3BvbG9Qb1RvcG9Qb3RvcG9Ub1hvdG9Ub3hvdG9Yb1xveG9Yb3xveG9cb2BvfG9cb4BvfG9gb2RvgG9gb4hvhG9ob2xviG9ob4xviG9sb3BvjG9sb5BvjG9wb3RvkG9wb5RvkG90b3hvlG90b5hvlG94b3xvmG94b5xvmG98b4BvnG98b6RvoG+Eb4hvpG+Eb6hvpG+Ib4xvqG+Ib6xvqG+Mb5BvrG+Mb7BvrG+Qb5RvsG+Qb7RvsG+Ub5hvtG+Ub7hvtG+Yb5xvuG+Yb8BvvG+gb6RvwG+gb8RvwG+kb6hvxG+kb8hvxG+ob6xvyG+ob8xvyG+sb7BvzG+sb9BvzG+wb7Rv0G+wb9Rv0G+0b7hv1G+0b9xv2G+8b8Bv3G+8b+Bv3G/Ab8Rv4G/Ab+Rv4G/Eb8hv5G/Eb+hv5G/Ib8xv6G/Ib+xv6G/Mb9Bv7G/Mb/Bv7G/Qb9Rv8G/Qb/hv9G/Yb9xv+G/Yb/xv+G/cb+Bv/G/cbABz/G/gb+RsAHPgbARwAHPkb+hsBHPkbAhwBHPob+xsCHPobAxwCHPsb/BsDHPsbBRwEHP0b/hsFHP0bBhwFHP4b/xsGHP4bBxwGHP8bABwHHP8bCBwHHAAcARwIHAAcCRwIHAEcAhwJHAEcChwJHAIcAxwKHAIcDBwLHAQcBRwMHAQcDRwMHAUcBhwNHAUcDhwNHAYcBxwOHAYcDxwOHAccCBwPHAccEBwPHAgcCRwQHAgcERwQHAkcChwRHAkcExwSHAscDBwTHAscFBwTHAwcDRwUHAwcFRwUHA0cDhwVHA0cFhwVHA4cDxwWHA4cFxwWHA8cEBwXHA8cGBwXHBAcERwYHBAcGhwZHBIcExwaHBIcGxwaHBMcFBwbHBMcHBwbHBQcFRwcHBQcHRwcHBUcFhwdHBUcHhwdHBYcFxweHBYcHxweHBccGBwfHBccIRwgHBkcGhwhHBkcIhwhHBocGxwiHBocIxwiHBscHBwjHBscJBwjHBwcHRwkHBwcJRwkHB0cHhwlHB0cJhwlHB4cHxwmHB4cKBwnHCAcIRwoHCAcKRwoHCEcIhwpHCEcKhwpHCIcIxwqHCIcKxwqHCMcJBwrHCMcLBwrHCQcJRwsHCQcLRwsHCUcJhwtHCUcLxwuHCccKBwvHCccMBwvHCgcKRwwHCgcMRwwHCkcKhwxHCkcMhwxHCocKxwyHCocMxwyHCscLBwzHCscNBwzHCwcLRw0HCwcNhw1HC4cLxw2HC4cNxw2HC8cMBw3HC8cOBw3HDAcMRw4HDAcORw4HDEcMhw5HDEcOhw5HDIcMxw6HDIcOxw6HDMcNBw7HDMcPRw8HDUcNhw9HDUcPhw9HDYcNxw+HDYcPxw+HDccOBw/HDccQBw/HDgcORxAHDgcQRxAHDkcOhxBHDkcQhxBHDocOxxCHDocRBxDHDwcPRxEHDwcRRxEHD0cPhxFHD0cRhxFHD4cPxxGHD4cRxxGHD8cQBxHHD8cSBxHHEAcQRxIHEAcSRxIHEEcQhxJHEEcSxxKHEMcRBxLHEMcTBxLHEQcRRxMHEQcTRxMHEUcRhxNHEUcThxNHEYcRxxOHEYcTxxOHEccSBxPHEccUBxPHEgcSRxQHEgcUhxRHEocSxxSHEocUxxSHEscTBxTHEscVBxTHEwcTRxUHEwcVRxUHE0cThxVHE0cVhxVHE4cTxxWHE4cVxxWHE8cUBxXHE8cWRxYHFEcUhxZHFEcWhxZHFIcUxxaHFIcWxxaHFMcVBxbHFMcXBxbHFQcVRxcHFQcXRxcHFUcVhxdHFUcXhxdHFYcVxxeHFYcYBxfHFgcWRxgHFgcYRxgHFkcWhxhHFkcYhxhHFocWxxiHFocYxxiHFscXBxjHFscZBxjHFwcXRxkHFwcZRxkHF0cXhxlHF0cZxxmHF8cYBxnHF8caBxnHGAcYRxoHGAcaRxoHGEcYhxpHGEcahxpHGIcYxxqHGIcaxxqHGMcZBxrHGMcbBxrHGQcZRxsHGQcbhxtHGYcZxxuHGYcbxxuHGccaBxvHGcccBxvHGgcaRxwHGgccRxwHGkcahxxHGkcchxxHGocaxxyHGoccxxyHGscbBxzHGscfxx+HHQcdRx/HHQcgBx/HHUcdhyAHHUcgRyAHHYcdxyBHHYcghyBHHcceByCHHccgxyCHHgceRyDHHgchByDHHkcehyEHHkchRyEHHocexyFHHochhyFHHscfByGHHschxyGHHwcfRyHHHwciRyIHH4cfxyJHH4cihyJHH8cgByKHH8cixyKHIAcgRyLHIAcjByLHIEcghyMHIEcjRyMHIIcgxyNHIIcjhyNHIMchByOHIMcjxyOHIQchRyPHIQckByPHIUchhyQHIUckRyQHIYchxyRHIYckxySHIgciRyTHIgclByTHIkcihyUHIkclRyUHIocixyVHIoclhyVHIscjByWHIsclxyWHIwcjRyXHIwcmByXHI0cjhyYHI0cmRyYHI4cjxyZHI4cmhyZHI8ckByaHI8cmxyaHJAckRybHJAcnRycHJIckxydHJIcnhydHJMclByeHJMcnxyeHJQclRyfHJQcoByfHJUclhygHJUcoRygHJYclxyhHJYcohyhHJccmByiHJccoxyiHJgcmRyjHJgcpByjHJkcmhykHJkcpRykHJocmxylHJocpxymHJwcnRynHJwcqBynHJ0cnhyoHJ0cqRyoHJ4cnxypHJ4cqhypHJ8coByqHJ8cqxyqHKAcoRyrHKAcrByrHKEcohysHKEcrRysHKIcoxytHKIcrhytHKMcpByuHKMcrxyuHKQcpRyvHKQcsRywHKYcpxyxHKYcshyxHKccqByyHKccsxyyHKgcqRyzHKgctByzHKkcqhy0HKkctRy0HKocqxy1HKocthy1HKscrBy2HKsctxy2HKwcrRy3HKwcuBy3HK0crhy4HK0cuRy4HK4crxy5HK4cuxy6HLAcsRy7HLAcvBy7HLEcshy8HLEcvRy8HLIcsxy9HLIcvhy9HLMctBy+HLMcvxy+HLQctRy/HLQcwBy/HLUcthzAHLUcwRzAHLYctxzBHLYcwhzBHLccuBzCHLccwxzCHLgcuRzDHLgcxRzEHLocuxzFHLocxhzFHLscvBzGHLscxxzGHLwcvRzHHLwcyBzHHL0cvhzIHL0cyRzIHL4cvxzJHL4cyhzJHL8cwBzKHL8cyxzKHMAcwRzLHMAczBzLHMEcwhzMHMEczRzMHMIcwxzNHMIczxzOHMQcxRzPHMQc0BzPHMUcxhzQHMUc0RzQHMYcxxzRHMYc0hzRHMccyBzSHMcc0xzSHMgcyRzTHMgc1BzTHMkcyhzUHMkc1RzUHMocyxzVHMoc1hzVHMsczBzWHMsc1xzWHMwczRzXHMwc2RzYHM4czxzZHM4c2hzZHM8c0BzaHM8c2xzaHNAc0RzbHNAc3BzbHNEc0hzcHNEc3RzcHNIc0xzdHNIc3hzdHNMc1BzeHNMc3xzeHNQc1RzfHNQc4BzfHNUc1hzgHNUc4RzgHNYc1xzhHNYc4xziHNgc2RzjHNgc5BzjHNkc2hzkHNkc5RzkHNoc2xzlHNoc5hzlHNsc3BzmHNsc5xzmHNwc3RznHNwc6BznHN0c3hzoHN0c6RzoHN4c3xzpHN4c6hzpHN8c4BzqHN8c6xzqHOAc4RzrHOAc7RzsHOIc4xztHOIc7hztHOMc5BzuHOMc7xzuHOQc5RzvHOQc8BzvHOUc5hzwHOUc8RzwHOYc5xzxHOYc8hzxHOcc6BzyHOcc8xzyHOgc6RzzHOgc9BzzHOkc6hz0HOkc9Rz0HOoc6xz1HOoc9xz2HOwc7Rz3HOwc+Bz3HO0c7hz4HO0c+Rz4HO4c7xz5HO4c+hz5HO8c8Bz6HO8c+xz6HPAc8Rz7HPAc/Bz7HPEc8hz8HPEc/Rz8HPIc8xz9HPIc/hz9HPMc9Bz+HPMc/xz+HPQc9Rz/HPQcAR0AHfYc9xwBHfYcAh0BHfcc+BwCHfccAx0CHfgc+RwDHfgcBB0DHfkc+hwEHfkcBR0EHfoc+xwFHfocBh0FHfsc/BwGHfscBx0GHfwc/RwHHfwcCB0HHf0c/hwIHf0cCR0IHf4c/xwJHf4cCx0KHQAdAR0LHQAdDB0LHQEdAh0MHQEdDR0MHQIdAx0NHQIdDh0NHQMdBB0OHQMdDx0OHQQdBR0PHQQdEB0PHQUdBh0QHQUdER0QHQYdBx0RHQYdEh0RHQcdCB0SHQcdEx0SHQgdCR0THQgdFR0UHQodCx0VHQodFh0VHQsdDB0WHQsdFx0WHQwdDR0XHQwdGB0XHQ0dDh0YHQ0dGR0YHQ4dDx0ZHQ4dGh0ZHQ8dEB0aHQ8dGx0aHRAdER0bHRAdHB0bHREdEh0cHREdHR0cHRIdEx0dHRIdHx0eHRQdFR0fHRQdIB0fHRUdFh0gHRUdIR0gHRYdFx0hHRYdIh0hHRcdGB0iHRcdIx0iHRgdGR0jHRgdJB0jHRkdGh0kHRkdJR0kHRodGx0lHRodJh0lHRsdHB0mHRsdJx0mHRwdHR0nHRwdKR0oHR4dHx0pHR4dKh0pHR8dIB0qHR8dKx0qHSAdIR0rHSAdLB0rHSEdIh0sHSEdLR0sHSIdIx0tHSIdLh0tHSMdJB0uHSMdLx0uHSQdJR0vHSQdMB0vHSUdJh0wHSUdMR0wHSYdJx0xHSYdMx0yHSgdKR0zHSgdNB0zHSkdKh00HSkdNR00HSodKx01HSodNh01HSsdLB02HSsdNx02HSwdLR03HSwdOB03HS0dLh04HS0dOR04HS4dLx05HS4dOh05HS8dMB06HS8dOx06HTAdMR07HTAdPR08HTIdMx09HTIdPh09HTMdNB0+HTMdPx0+HTQdNR0/HTQdQB0/HTUdNh1AHTUdQR1AHTYdNx1BHTYdQh1BHTcdOB1CHTcdQx1CHTgdOR1DHTgdRB1DHTkdOh1EHTkdRR1EHTodOx1FHTodRx1GHTwdPR1HHTwdSB1HHT0dPh1IHT0dSR1IHT4dPx1JHT4dSh1JHT8dQB1KHT8dSx1KHUAdQR1LHUAdTB1LHUEdQh1MHUEdTR1MHUIdQx1NHUIdTh1NHUMdRB1OHUMdTx1OHUQdRR1PHUQdUR1QHUYdRx1RHUYdUh1RHUcdSB1SHUcdUx1SHUgdSR1THUgdVB1THUkdSh1UHUkdVR1UHUodSx1VHUodVh1VHUsdTB1WHUsdVx1WHUwdTR1XHUwdWB1XHU0dTh1YHU0dWR1YHU4dTx1ZHU4dWx1aHVAdUR1bHVAdXB1bHVEdUh1cHVEdXR1cHVIdUx1dHVIdXh1dHVMdVB1eHVMdXx1eHVQdVR1fHVQdYB1fHVUdVh1gHVUdYR1gHVYdVx1hHVYdYh1hHVcdWB1iHVcdYx1iHVgdWR1jHVgdZR1kHVodWx1lHVodZh1lHVsdXB1mHVsdZx1mHVwdXR1nHVwdaB1nHV0dXh1oHV0daR1oHV4dXx1pHV4dah1pHV8dYB1qHV8dax1qHWAdYR1rHWAdbB1rHWEdYh1sHWEdbR1sHWIdYx1tHWIdbx1uHWQdZR1vHWQdcB1vHWUdZh1wHWUdcR1wHWYdZx1xHWYdch1xHWcdaB1yHWcdcx1yHWgdaR1zHWgddB1zHWkdah10HWkddR10HWodax11HWoddh11HWsdbB12HWsddx12HWwdbR13HWwdeR14HW4dbx15HW4deh15HW8dcB16HW8dex16HXAdcR17HXAdfB17HXEdch18HXEdfR18HXIdcx19HXIdfh19HXMddB1+HXMdfx1+HXQddR1/HXQdgB1/HXUddh2AHXUdgR2AHXYddx2BHXYdgx2CHXgdeR2DHXgdhB2DHXkdeh2EHXkdhR2EHXodex2FHXodhh2FHXsdfB2GHXsdhx2GHXwdfR2HHXwdiB2HHX0dfh2IHX0diR2IHX4dfx2JHX4dih2JHX8dgB2KHX8dix2KHYAdgR2LHYAdjR2MHYIdgx2NHYIdjh2NHYMdhB2OHYMdjx2OHYQdhR2PHYQdkB2PHYUdhh2QHYUdkR2QHYYdhx2RHYYdkh2RHYcdiB2SHYcdkx2SHYgdiR2THYgdlB2THYkdih2UHYkdlR2UHYodix2VHYodlx2WHYwdjR2XHYwdmB2XHY0djh2YHY0dmR2YHY4djx2ZHY4dmh2ZHY8dkB2aHY8dmx2aHZAdkR2bHZAdnB2bHZEdkh2cHZEdnR2cHZIdkx2dHZIdnh2dHZMdlB2eHZMdnx2eHZQdlR2fHZQdoR2gHZYdlx2hHZYdoh2hHZcdmB2iHZcdox2iHZgdmR2jHZgdpB2jHZkdmh2kHZkdpR2kHZodmx2lHZodph2lHZsdnB2mHZsdpx2mHZwdnR2nHZwdqB2nHZ0dnh2oHZ0dqR2oHZ4dnx2pHZ4dqx2qHaAdoR2rHaAdrB2rHaEdoh2sHaEdrR2sHaIdox2tHaIdrh2tHaMdpB2uHaMdrx2uHaQdpR2vHaQdsB2vHaUdph2wHaUdsR2wHaYdpx2xHaYdsh2xHacdqB2yHacdsx2yHagdqR2zHagdtR20Haodqx21Haodth21HasdrB22Hasdtx22HawdrR23HawduB23Ha0drh24Ha0duR24Ha4drx25Ha4duh25Ha8dsB26Ha8dux26HbAdsR27HbAdvB27HbEdsh28HbEdvR28HbIdsx29HbIdvx2+HbQdtR2/HbQdwB2/HbUdth3AHbUdwR3AHbYdtx3BHbYdwh3BHbcduB3CHbcdwx3CHbgduR3DHbgdxB3DHbkduh3EHbkdxR3EHbodux3FHbodxh3FHbsdvB3GHbsdxx3GHbwdvR3HHbwdyR3IHb4dvx3JHb4dyh3JHb8dwB3KHb8dyx3KHcAdwR3LHcAdzB3LHcEdwh3MHcEdzR3MHcIdwx3NHcIdzh3NHcMdxB3OHcMdzx3OHcQdxR3PHcQd0B3PHcUdxh3QHcUd0R3QHcYdxx3RHcYd0x3SHcgdyR3THcgd1B3THckdyh3UHckd1R3UHcodyx3VHcod1h3VHcsdzB3WHcsd1x3WHcwdzR3XHcwd2B3XHc0dzh3YHc0d2R3YHc4dzx3ZHc4d2h3ZHc8d0B3aHc8d2x3aHdAd0R3bHdAd3R3cHdId0x3dHdId3h3dHdMd1B3eHdMd3x3eHdQd1R3fHdQd4B3fHdUd1h3gHdUd4R3gHdYd1x3hHdYd4h3hHdcd2B3iHdcd4x3iHdgd2R3jHdgd5B3jHdkd2h3kHdkd5R3kHdod2x3lHdod5x3mHdwd3R3nHdwd6B3nHd0d3h3oHd0d6R3oHd4d3x3pHd4d6h3pHd8d4B3qHd8d6x3qHeAd4R3rHeAd7B3rHeEd4h3sHeEd7R3sHeId4x3tHeId7h3tHeMd5B3uHeMd7x3uHeQd5R3vHeQd8R3wHeYd5x3xHeYd8h3xHecd6B3yHecd8x3yHegd6R3zHegd9B3zHekd6h30Hekd9R30Heod6x31Heod9h31Hesd7B32Hesd9x32Hewd7R33Hewd+B33He0d7h34He0d+R34He4d7x35He4d+x36HfAd8R37HfAd/B37HfEd8h38HfEd/R38HfId8x39HfId/h39HfMd9B3+HfMd/x3+HfQd9R3/HfQdAB7/HfUd9h0AHvUdAR4AHvYd9x0BHvYdAh4BHvcd+B0CHvcdAx4CHvgd+R0DHvgdBR4EHvod+x0FHvodBh4FHvsd/B0GHvsdBx4GHvwd/R0HHvwdCB4HHv0d/h0IHv0dCR4IHv4d/x0JHv4dCh4JHv8dAB4KHv8dCx4KHgAeAR4LHgAeDB4LHgEeAh4MHgEeDR4MHgIeAx4NHgIeDx4OHgQeBR4PHgQeEB4PHgUeBh4QHgUeER4QHgYeBx4RHgYeEh4RHgceCB4SHgceEx4SHggeCR4THggeFB4THgkeCh4UHgkeFR4UHgoeCx4VHgoeFh4VHgseDB4WHgseFx4WHgweDR4XHgweGR4YHg4eDx4ZHg4eGh4ZHg8eEB4aHg8eGx4aHhAeER4bHhAeHB4bHhEeEh4cHhEeHR4cHhIeEx4dHhIeHh4dHhMeFB4eHhMeHx4eHhQeFR4fHhQeIB4fHhUeFh4gHhUeIR4gHhYeFx4hHhYeIx4iHhgeGR4jHhgeJB4jHhkeGh4kHhkeJR4kHhoeGx4lHhoeJh4lHhseHB4mHhseJx4mHhweHR4nHhweKB4nHh0eHh4oHh0eKR4oHh4eHx4pHh4eKh4pHh8eIB4qHh8eKx4qHiAeIR4rHiAeLR4sHiIeIx4tHiIeLh4tHiMeJB4uHiMeLx4uHiQeJR4vHiQeMB4vHiUeJh4wHiUeMR4wHiYeJx4xHiYeMh4xHiceKB4yHiceMx4yHigeKR4zHigeNB4zHikeKh40HikeNR40HioeKx41HioeNx42HiweLR43HiweOB43Hi0eLh44Hi0eOR44Hi4eLx45Hi4eOh45Hi8eMB46Hi8eOx46HjAeMR47HjAePB47HjEeMh48HjEePR48HjIeMx49HjIePh49HjMeNB4+HjMePx4+HjQeNR4/HjQeQR5AHjYeNx5BHjYeQh5BHjceOB5CHjceQx5CHjgeOR5DHjgeRB5DHjkeOh5EHjkeRR5EHjoeOx5FHjoeRh5FHjsePB5GHjseRx5GHjwePR5HHjweSB5HHj0ePh5IHj0eSR5IHj4ePx5JHj4eSx5KHkAeQR5LHkAeTB5LHkEeQh5MHkEeTR5MHkIeQx5NHkIeTh5NHkMeRB5OHkMeTx5OHkQeRR5PHkQeUB5PHkUeRh5QHkUeUR5QHkYeRx5RHkYeUh5RHkceSB5SHkceUx5SHkgeSR5THkgeVR5UHkoeSx5VHkoeVh5VHkseTB5WHkseVx5WHkweTR5XHkweWB5XHk0eTh5YHk0eWR5YHk4eTx5ZHk4eWh5ZHk8eUB5aHk8eWx5aHlAeUR5bHlAeXB5bHlEeUh5cHlEeXR5cHlIeUx5dHlIeXx5eHlQeVR5fHlQeYB5fHlUeVh5gHlUeYR5gHlYeVx5hHlYeYh5hHlceWB5iHlceYx5iHlgeWR5jHlgeZB5jHlkeWh5kHlkeZR5kHloeWx5lHloeZh5lHlseXB5mHlseZx5mHlweXR5nHlweaR5oHl4eXx5pHl4eah5pHl8eYB5qHl8eax5qHmAeYR5rHmAebB5rHmEeYh5sHmEebR5sHmIeYx5tHmIebh5tHmMeZB5uHmMebx5uHmQeZR5vHmQecB5vHmUeZh5wHmUecR5wHmYeZx5xHmYecx5yHmgeaR5zHmgedB5zHmkeah50HmkedR50Hmoeax51Hmoedh51HmsebB52Hmsedx52HmwebR53HmweeB53Hm0ebh54Hm0eeR54Hm4ebx55Hm4eeh55Hm8ecB56Hm8eex56HnAecR57HnAefR58HnIecx59HnIefh59HnMedB5+HnMefx5+HnQedR5/HnQegB5/HnUedh6AHnUegR6AHnYedx6BHnYegh6BHnceeB6CHncegx6CHngeeR6DHngehB6DHnkeeh6EHnkehR6EHnoeex6FHnoehx6GHnwefR6HHnweiB6HHn0efh6IHn0eiR6IHn4efx6JHn4eih6JHn8egB6KHn8eix6KHoAegR6LHoAejB6LHoEegh6MHoEejR6MHoIegx6NHoIejh6NHoMehB6OHoMejx6OHoQehR6PHoQekR6QHoYehx6RHoYekh6RHoceiB6SHocekx6SHogeiR6THogelB6THokeih6UHokelR6UHooeix6VHooelh6VHosejB6WHoselx6WHowejR6XHowemB6XHo0ejh6YHo0emR6YHo4ejx6ZHo4emx6aHpAekR6bHpAenB6bHpEekh6cHpEenR6cHpIekx6dHpIenh6dHpMelB6eHpMenx6eHpQelR6fHpQeoB6fHpUelh6gHpUeoR6gHpYelx6hHpYeoh6hHpcemB6iHpceox6iHpgemR6jHpgepR6kHpoemx6lHpoeph6lHpsenB6mHpsepx6mHpwenR6nHpweqB6nHp0enh6oHp0eqR6oHp4enx6pHp4eqh6pHp8eoB6qHp8eqx6qHqAeoR6rHqAerB6rHqEeoh6sHqEerR6sHqIeox6tHqIerx6uHqQepR6vHqQesB6vHqUeph6wHqUesR6wHqYepx6xHqYesh6xHqceqB6yHqcesx6yHqgeqR6zHqgetB6zHqkeqh60HqketR60Hqoeqx61Hqoeth61HqserB62Hqsetx62HqwerR63HqweuR64Hq4erx65Hq4euh65Hq8esB66Hq8eux66HrAesR67HrAevB67HrEesh68HrEevR68HrIesx69HrIevh69HrMetB6+HrMevx6+HrQetR6/HrQewB6/HrUeth7AHrUewR7AHrYetx7BHrYewx7CHrgeuR7DHrgexB7DHrkeuh7EHrkexR7EHroeux7FHroexh7FHrsevB7GHrsexx7GHrwevR7HHrweyB7HHr0evh7IHr0eyR7IHr4evx7JHr4eyh7JHr8ewB7KHr8eyx7KHsAewR7LHsAezR7MHsIewx7NHsIezh7NHsMexB7OHsMezx7OHsQexR7PHsQe0B7PHsUexh7QHsUe0R7QHsYexx7RHsYe0h7RHsceyB7SHsce0x7SHsgeyR7THsge1B7THskeyh7UHske1R7UHsoeyx7VHsoe1x7WHswezR7XHswe2B7XHs0ezh7YHs0e2R7YHs4ezx7ZHs4e2h7ZHs8e0B7aHs8e2x7aHtAe0R7bHtAe3B7bHtEe0h7cHtEe3R7cHtIe0x7dHtIe3h7dHtMe1B7eHtMe3x7eHtQe1R7fHtQe4R7gHtYe1x7hHtYe4h7hHtce2B7iHtce4x7iHtge2R7jHtge5B7jHtke2h7kHtke5R7kHtoe2x7lHtoe5h7lHtse3B7mHtse5x7mHtwe3R7nHtwe6B7nHt0e3h7oHt0e6R7oHt4e3x7pHt4e6x7qHuAe4R7rHuAe7B7rHuEe4h7sHuEe7R7sHuIe4x7tHuIe7h7tHuMe5B7uHuMe7x7uHuQe5R7vHuQe8B7vHuUe5h7wHuUe8R7wHuYe5x7xHuYe8h7xHuce6B7yHuce8x7yHuge6R7zHuge9R70Huoe6x71Huoe9h71Huse7B72Huse9x72Huwe7R73Huwe+B73Hu0e7h74Hu0e+R74Hu4e7x75Hu4e+h75Hu8e8B76Hu8e+x76HvAe8R77HvAe/B77HvEe8h78HvEe/R78HvIe8x79HvIe/x7+HvQe9R7/HvQeAB//HvUe9h4AH/UeAR8AH/Ye9x4BH/YeAh8BH/ce+B4CH/ceAx8CH/ge+R4DH/geBB8DH/ke+h4EH/keBR8EH/oe+x4FH/oeBh8FH/se/B4GH/seBx8GH/we/R4HH/weCR8IH/4e/x4JH/4eCh8JH/8eAB8KH/8eCx8KHwAfAR8LHwAfDB8LHwEfAh8MHwEfDR8MHwIfAx8NHwIfDh8NHwMfBB8OHwMfDx8OHwQfBR8PHwQfEB8PHwUfBh8QHwUfER8QHwYfBx8RHwYfEx8SHwgfCR8THwgfFB8THwkfCh8UHwkfFR8UHwofCx8VHwofFh8VHwsfDB8WHwsfFx8WHwwfDR8XHwwfGB8XHw0fDh8YHw0fGR8YHw4fDx8ZHw4fGh8ZHw8fEB8aHw8fGx8aHxAfER8bHxAfHR8cHxIfEx8dHxIfHh8dHxMfFB8eHxMfHx8eHxQfFR8fHxQfIB8fHxUfFh8gHxUfIR8gHxYfFx8hHxYfIh8hHxcfGB8iHxcfIx8iHxgfGR8jHxgfJB8jHxkfGh8kHxkfJR8kHxofGx8lHxofJx8mHxwfHR8nHxwfKB8nHx0fHh8oHx0fKR8oHx4fHx8pHx4fKh8pHx8fIB8qHx8fKx8qHyAfIR8rHyAfLB8rHyEfIh8sHyEfLR8sHyIfIx8tHyIfLh8tHyMfJB8uHyMfLx8uHyQfJR8vHyQfMR8wHyYfJx8xHyYfMh8xHycfKB8yHycfMx8yHygfKR8zHygfNB8zHykfKh80HykfNR80HyofKx81HyofNh81HysfLB82HysfNx82HywfLR83HywfOB83Hy0fLh84Hy0fOR84Hy4fLx85Hy4fOx86HzAfMR87HzAfPB87HzEfMh88HzEfPR88HzIfMx89HzIfPh89HzMfNB8+HzMfPx8+HzQfNR8/HzQfQB8/HzUfNh9AHzUfQR9AHzYfNx9BHzYfQh9BHzcfOB9CHzcfQx9CHzgfOR9DHzgfRR9EHzofOx9FHzofRh9FHzsfPB9GHzsfRx9GHzwfPR9HHzwfSB9HHz0fPh9IHz0fSR9IHz4fPx9JHz4fSh9JHz8fQB9KHz8fSx9KH0AfQR9LH0AfTB9LH0EfQh9MH0EfTR9MH0IfQx9NH0IfTx9OH0QfRR9PH0QfUB9PH0UfRh9QH0UfUR9QH0YfRx9RH0YfUh9RH0cfSB9SH0cfUx9SH0gfSR9TH0gfVB9TH0kfSh9UH0kfVR9UH0ofSx9VH0ofVh9VH0sfTB9WH0sfVx9WH0wfTR9XH0wfWR9YH04fTx9ZH04fWh9ZH08fUB9aH08fWx9aH1AfUR9bH1AfXB9bH1EfUh9cH1EfXR9cH1IfUx9dH1IfXh9dH1MfVB9eH1MfXx9eH1QfVR9fH1QfYB9fH1UfVh9gH1UfYR9gH1YfVx9hH1YfYx9iH1gfWR9jH1gfZB9jH1kfWh9kH1kfZR9kH1ofWx9lH1ofZh9lH1sfXB9mH1sfZx9mH1wfXR9nH1wfaB9nH10fXh9oH10faR9oH14fXx9pH14fah9pH18fYB9qH18fax9qH2AfYR9rH2AfbR9sH2IfYx9tH2Ifbh9tH2MfZB9uH2Mfbx9uH2QfZR9vH2QfcB9vH2UfZh9wH2UfcR9wH2YfZx9xH2Yfch9xH2cfaB9yH2cfcx9yH2gfaR9zH2gfdB9zH2kfah90H2kfdR90H2ofax91H2offh99H3Yfdx9+H3Yffx9+H3cfeB9/H3cfgB9/H3gfeR+AH3gfgR+AH3kfeh+BH3kfgh+BH3ofex+CH3ofgx+CH3sffB+DH3sfhR+EH30ffh+FH30fhh+FH34ffx+GH34fhx+GH38fgB+HH38fiB+HH4AfgR+IH4AfiR+IH4Efgh+JH4Efih+JH4Ifgx+KH4IfjB+LH4QfhR+MH4QfjR+MH4Ufhh+NH4Ufjh+NH4Yfhx+OH4Yfjx+OH4cfiB+PH4cfkB+PH4gfiR+QH4gfkR+QH4kfih+RH4kfkx+SH4sfjB+TH4sflB+TH4wfjR+UH4wflR+UH40fjh+VH40flh+VH44fjx+WH44flx+WH48fkB+XH48fmB+XH5AfkR+YH5Afmh+ZH5Ifkx+aH5Ifmx+aH5MflB+bH5MfnB+bH5QflR+cH5QfnR+cH5Uflh+dH5Ufnh+dH5Yflx+eH5Yfnx+eH5cfmB+fH5cfoR+gH5kfmh+hH5kfoh+hH5ofmx+iH5ofox+iH5sfnB+jH5sfpB+jH5wfnR+kH5wfpR+kH50fnh+lH50fph+lH54fnx+mH54fqB+nH6AfoR+oH6AfqR+oH6Efoh+pH6Efqh+pH6Ifox+qH6Ifqx+qH6MfpB+rH6MfrB+rH6QfpR+sH6QfrR+sH6Ufph+tH6Ufrx+uH6cfqB+vH6cfsB+vH6gfqR+wH6gfsR+wH6kfqh+xH6kfsh+xH6ofqx+yH6ofsx+yH6sfrB+zH6sftB+zH6wfrR+0H6wfth+1H64frx+2H64ftx+2H68fsB+3H68fuB+3H7AfsR+4H7AfuR+4H7Efsh+5H7Efuh+5H7Ifsx+6H7Ifux+6H7MftB+7H7MfvR+8H7Ufth+9H7Ufvh+9H7Yftx++H7Yfvx++H7cfuB+/H7cfwB+/H7gfuR/AH7gfwR/AH7kfuh/BH7kfwh/BH7ofux/CH7ofxB/DH7wfvR/EH7wfxR/EH70fvh/FH70fxh/FH74fvx/GH74fxx/GH78fwB/HH78fyB/HH8AfwR/IH8AfyR/IH8Efwh/JH8Efyx/KH8MfxB/LH8MfzB/LH8QfxR/MH8QfzR/MH8Ufxh/NH8Ufzh/NH8Yfxx/OH8Yfzx/OH8cfyB/PH8cf0B/PH8gfyR/QH8gf0h/RH8ofyx/SH8of0x/SH8sfzB/TH8sf1B/TH8wfzR/UH8wf1R/UH80fzh/VH80f1h/VH84fzx/WH84f1x/WH88f0B/XH88f2R/YH9Ef0h/ZH9Ef2h/ZH9If0x/aH9If2x/aH9Mf1B/bH9Mf3B/bH9Qf1R/cH9Qf3R/cH9Uf1h/dH9Uf3h/dH9Yf1x/eH9Yf4B/fH9gf2R/gH9gf4R/gH9kf2h/hH9kf4h/hH9of2x/iH9of4x/iH9sf3B/jH9sf5B/jH9wf3R/kH9wf5R/kH90f3h/lH90f5x/mH98f4B/nH98f6B/nH+Af4R/oH+Af6R/oH+Ef4h/pH+Ef6h/pH+If4x/qH+If6x/qH+Mf5B/rH+Mf7B/rH+Qf5R/sH+Qf7h/tH+Yf5x/uH+Yf7x/uH+cf6B/vH+cf8B/vH+gf6R/wH+gf8R/wH+kf6h/xH+kf8h/xH+of6x/yH+of8x/yH+sf7B/zH+sf9R/0H+0f7h/1H+0f9h/1H+4f7x/2H+4f9x/2H+8f8B/3H+8f+B/3H/Af8R/4H/Af+R/4H/Ef8h/5H/Ef+h/5H/If8x/6H/If/B/7H/Qf9R/8H/Qf/R/8H/Uf9h/9H/Uf/h/9H/Yf9x/+H/Yf/x/+H/cf+B//H/cfACD/H/gf+R8AIPgfASAAIPkf+h8BIPkfAyACIPsf/B8DIPsfBCADIPwf/R8EIPwfBSAEIP0f/h8FIP0fBiAFIP4f/x8GIP4fByAGIP8fACAHIP8fCCAHIAAgASAIIAAgCiAJIAIgAyAKIAIgCyAKIAMgBCALIAMgDCALIAQgBSAMIAQgDSAMIAUgBiANIAUgDiANIAYgByAOIAYgDyAOIAcgCCAPIAcgESAQIAkgCiARIAkgEiARIAogCyASIAogEyASIAsgDCATIAsgFCATIAwgDSAUIAwgFSAUIA0gDiAVIA0gFiAVIA4gDyAWIA4gGCAXIBAgESAYIBAgGSAYIBEgEiAZIBEgGiAZIBIgEyAaIBIgGyAaIBMgFCAbIBMgHCAbIBQgFSAcIBQgHSAcIBUgFiAdIBUgHyAeIBcgGCAfIBcgICAfIBggGSAgIBggISAgIBkgGiAhIBkgIiAhIBogGyAiIBogIyAiIBsgHCAjIBsgJCAjIBwgHSAkIBwgJiAlIB4gHyAmIB4gJyAmIB8gICAnIB8gKCAnICAgISAoICAgKSAoICEgIiApICEgKiApICIgIyAqICIgKyAqICMgJCArICMgLSAsICUgJiAtICUgLiAtICYgJyAuICYgLyAuICcgKCAvICcgMCAvICggKSAwICggMSAwICkgKiAxICkgMiAxICogKyAyICogNCAzICwgLSA0ICwgNSA0IC0gLiA1IC0gNiA1IC4gLyA2IC4gNyA2IC8gMCA3IC8gOCA3IDAgMSA4IDAgOSA4IDEgMiA5IDEgOyA6IDMgNCA7IDMgPCA7IDQgNSA8IDQgPSA8IDUgNiA9IDUgPiA9IDYgNyA+IDYgPyA+IDcgOCA/IDcgQCA/IDggOSBAIDggQiBBIDogOyBCIDogQyBCIDsgPCBDIDsgRCBDIDwgPSBEIDwgRSBEID0gPiBFID0gRiBFID4gPyBGID4gRyBGID8gQCBHID8gSSBIIEEgQiBJIEEgSiBJIEIgQyBKIEIgSyBKIEMgRCBLIEMgTCBLIEQgRSBMIEQgTSBMIEUgRiBNIEUgTiBNIEYgRyBOIEYgUCBPIEggSSBQIEggUSBQIEkgSiBRIEkgUiBRIEogSyBSIEogUyBSIEsgTCBTIEsgVCBTIEwgTSBUIEwgVSBUIE0gTiBVIE0gVyBWIE8gUCBXIE8gWCBXIFAgUSBYIFAgWSBYIFEgUiBZIFEgWiBZIFIgUyBaIFIgWyBaIFMgVCBbIFMgXCBbIFQgVSBcIFQgXiBdIFYgVyBeIFYgXyBeIFcgWCBfIFcgYCBfIFggWSBgIFggYSBgIFkgWiBhIFkgYiBhIFogWyBiIFogYyBiIFsgXCBjIFsgZSBkIF0gXiBlIF0gZiBlIF4gXyBmIF4gZyBmIF8gYCBnIF8gaCBnIGAgYSBoIGAgaSBoIGEgYiBpIGEgaiBpIGIgYyBqIGIgbCBrIGQgZSBsIGQgbSBsIGUgZiBtIGUgbiBtIGYgZyBuIGYgbyBuIGcgaCBvIGcgcCBvIGggaSBwIGggcSBwIGkgaiBxIGkgcyByIGsgbCBzIGsgdCBzIGwgbSB0IGwgdSB0IG0gbiB1IG0gdiB1IG4gbyB2IG4gdyB2IG8gcCB3IG8geCB3IHAgcSB4IHAgeiB5IHIgcyB6IHIgeyB6IHMgdCB7IHMgfCB7IHQgdSB8IHQgfSB8IHUgdiB9IHUgfiB9IHYgdyB+IHYgfyB+IHcgeCB/IHcggSCAIHkgeiCBIHkggiCBIHogeyCCIHoggyCCIHsgfCCDIHsghCCDIHwgfSCEIHwghSCEIH0gfiCFIH0ghiCFIH4gfyCGIH4giCCHIIAggSCIIIAgiSCIIIEggiCJIIEgiiCJIIIggyCKIIIgiyCKIIMghCCLIIMgjCCLIIQghSCMIIQgjSCMIIUghiCNIIUgjyCOIIcgiCCPIIcgkCCPIIggiSCQIIggkSCQIIkgiiCRIIkgkiCRIIogiyCSIIogkyCSIIsgjCCTIIsglCCTIIwgjSCUIIwgliCVII4gjyCWII4glyCWII8gkCCXII8gmCCXIJAgkSCYIJAgmSCYIJEgkiCZIJEgmiCZIJIgkyCaIJIgmyCaIJMglCCbIJMgnSCcIJUgliCdIJUgniCdIJYglyCeIJYgnyCeIJcgmCCfIJcgoCCfIJggmSCgIJggoSCgIJkgmiChIJkgoiChIJogmyCiIJogpCCjIJwgnSCkIJwgpSCkIJ0gniClIJ0gpiClIJ4gnyCmIJ4gpyCmIJ8goCCnIJ8gqCCnIKAgoSCoIKAgqSCoIKEgoiCpIKEgqyCqIKMgpCCrIKMgrCCrIKQgpSCsIKQgrSCsIKUgpiCtIKUgriCtIKYgpyCuIKYgryCuIKcgqCCvIKcgsCCvIKggqSCwIKggsiCxIKogqyCyIKogsyCyIKsgrCCzIKsgtCCzIKwgrSC0IKwgtSC0IK0griC1IK0gtiC1IK4gryC2IK4gtyC2IK8gsCC3IK8guSC4ILEgsiC5ILEguiC5ILIgsyC6ILIguyC6ILMgtCC7ILMgvCC7ILQgtSC8ILQgvSC8ILUgtiC9ILUgviC9ILYgtyC+ILYgwCC/ILgguSDAILggwSDAILkguiDBILkgwiDBILoguyDCILogwyDCILsgvCDDILsgxCDDILwgvSDEILwgxSDEIL0gviDFIL0gxyDGIL8gwCDHIL8gyCDHIMAgwSDIIMAgySDIIMEgwiDJIMEgyiDJIMIgwyDKIMIgyyDKIMMgxCDLIMMgzCDLIMQgxSDMIMQgziDNIMYgxyDOIMYgzyDOIMcgyCDPIMcg0CDPIMggySDQIMgg0SDQIMkgyiDRIMkg0iDRIMogyyDSIMog0yDSIMsgzCDTIMsg1SDUIM0gziDVIM0g1iDVIM4gzyDWIM4g1yDWIM8g0CDXIM8g2CDXINAg0SDYINAg2SDYINEg0iDZINEg2iDZINIg0yDaINIg3CDbINQg1SDcINQg3SDcINUg1iDdINUg3iDdINYg1yDeINYg3yDeINcg2CDfINcg4CDfINgg2SDgINgg4SDgINkg2iDhINkg4yDiINsg3CDjINsg5CDjINwg3SDkINwg5SDkIN0g3iDlIN0g5iDlIN4g3yDmIN4g5yDmIN8g4CDnIN8g6CDnIOAg4SDoIOAg6iDpIOIg4yDqIOIg6yDqIOMg5CDrIOMg7CDrIOQg5SDsIOQg7SDsIOUg5iDtIOUg7iDtIOYg5yDuIOYg7yDuIOcg6CDvIOcg8SDwIOkg6iDxIOkg8iDxIOog6yDyIOog8yDyIOsg7CDzIOsg9CDzIOwg7SD0IOwg9SD0IO0g7iD1IO0g9iD1IO4g7yD2IO4g+CD3IPAg8SD4IPAg+SD4IPEg8iD5IPEg+iD5IPIg8yD6IPIg+yD6IPMg9CD7IPMg/CD7IPQg9SD8IPQg/SD8IPUg9iD9IPUg/yD+IPcg+CD/IPcgACH/IPgg+SAAIfggASEAIfkg+iABIfkgAiEBIfog+yACIfogAyECIfsg/CADIfsgBCEDIfwg/SAEIfwgBiEFIf4g/yAGIf4gByEGIf8gACEHIf8gCCEHIQAhASEIIQAhCSEIIQEhAiEJIQEhCiEJIQIhAyEKIQIhCyEKIQMhBCELIQMhDSEMIQUhBiENIQUhDiENIQYhByEOIQYhDyEOIQchCCEPIQchECEPIQghCSEQIQghESEQIQkhCiERIQkhEiERIQohCyESIQohFCETIQwhDSEUIQwhFSEUIQ0hDiEVIQ0hFiEVIQ4hDyEWIQ4hFyEWIQ8hECEXIQ8hGCEXIRAhESEYIRAhGSEYIREhEiEZIREhGyEaIRMhFCEbIRMhHCEbIRQhFSEcIRQhHSEcIRUhFiEdIRUhHiEdIRYhFyEeIRYhHyEeIRchGCEfIRchICEfIRghGSEgIRghIiEhIRohGyEiIRohIyEiIRshHCEjIRshJCEjIRwhHSEkIRwhJSEkIR0hHiElIR0hJiElIR4hHyEmIR4hJyEmIR8hICEnIR8hKSEoISEhIiEpISEhKiEpISIhIyEqISIhKyEqISMhJCErISMhLCErISQhJSEsISQhLSEsISUhJiEtISUhLiEtISYhJyEuISYhMCEvISghKSEwISghMSEwISkhKiExISkhMiExISohKyEyISohMyEyISshLCEzISshNCEzISwhLSE0ISwhNSE0IS0hLiE1IS0hNyE2IS8hMCE3IS8hOCE3ITAhMSE4ITAhOSE4ITEhMiE5ITEhOiE5ITIhMyE6ITIhOyE6ITMhNCE7ITMhPCE7ITQhNSE8ITQhPiE9ITYhNyE+ITYhPyE+ITchOCE/ITchQCE/ITghOSFAITghQSFAITkhOiFBITkhQiFBITohOyFCITohQyFCITshPCFDITshRSFEIT0hPiFFIT0hRiFFIT4hPyFGIT4hRyFGIT8hQCFHIT8hSCFHIUAhQSFIIUAhSSFIIUEhQiFJIUEhSiFJIUIhQyFKIUIhTCFLIUQhRSFMIUQhTSFMIUUhRiFNIUUhTiFNIUYhRyFOIUYhTyFOIUchSCFPIUchUCFPIUghSSFQIUghUSFQIUkhSiFRIUkhUyFSIUshTCFTIUshVCFTIUwhTSFUIUwhVSFUIU0hTiFVIU0hViFVIU4hTyFWIU4hVyFWIU8hUCFXIU8hWCFXIVAhUSFYIVAhWiFZIVIhUyFaIVIhWyFaIVMhVCFbIVMhXCFbIVQhVSFcIVQhXSFcIVUhViFdIVUhXiFdIVYhVyFeIVYhXyFeIVchWCFfIVchYSFgIVkhWiFhIVkhYiFhIVohWyFiIVohYyFiIVshXCFjIVshZCFjIVwhXSFkIVwhZSFkIV0hXiFlIV0hZiFlIV4hXyFmIV4haCFnIWAhYSFoIWAhaSFoIWEhYiFpIWEhaiFpIWIhYyFqIWIhayFqIWMhZCFrIWMhbCFrIWQhZSFsIWQhbSFsIWUhZiFtIWUhbyFuIWchaCFvIWchcCFvIWghaSFwIWghcSFwIWkhaiFxIWkhciFxIWohayFyIWohcyFyIWshbCFzIWshdCFzIWwhbSF0IWwhdiF1IW4hbyF2IW4hdyF2IW8hcCF3IW8heCF3IXAhcSF4IXAheSF4IXEhciF5IXEheiF5IXIhcyF6IXIheyF6IXMhdCF7IXMhfSF8IXUhdiF9IXUhfiF9IXYhdyF+IXYhfyF+IXcheCF/IXchgCF/IXgheSGAIXghgSGAIXkheiGBIXkhgiGBIXoheyGCIXohhCGDIXwhfSGEIXwhhSGEIX0hfiGFIX0hhiGFIX4hfyGGIX4hhyGGIX8hgCGHIX8hiCGHIYAhgSGIIYAhiSGIIYEhgiGJIYEhiyGKIYMhhCGLIYMhjCGLIYQhhSGMIYQhjSGMIYUhhiGNIYUhjiGNIYYhhyGOIYYhjyGOIYchiCGPIYchkCGPIYghiSGQIYghkiGRIYohiyGSIYohkyGSIYshjCGTIYshlCGTIYwhjSGUIYwhlSGUIY0hjiGVIY0hliGVIY4hjyGWIY4hlyGWIY8hkCGXIY8hmSGYIZEhkiGZIZEhmiGZIZIhkyGaIZIhmyGaIZMhlCGbIZMhnCGbIZQhlSGcIZQhnSGcIZUhliGdIZUhniGdIZYhlyGeIZYhoCGfIZghmSGgIZghoSGgIZkhmiGhIZkhoiGhIZohmyGiIZohoyGiIZshnCGjIZshpCGjIZwhnSGkIZwhpSGkIZ0hniGlIZ0hpyGmIZ8hoCGnIZ8hqCGnIaAhoSGoIaAhqSGoIaEhoiGpIaEhqiGpIaIhoyGqIaIhqyGqIaMhpCGrIaMhrCGrIaQhpSGsIaQhriGtIaYhpyGuIaYhryGuIachqCGvIachsCGvIaghqSGwIaghsSGwIakhqiGxIakhsiGxIaohqyGyIaohsyGyIashrCGzIashtSG0Ia0hriG1Ia0htiG1Ia4hryG2Ia4htyG2Ia8hsCG3Ia8huCG3IbAhsSG4IbAhuSG4IbEhsiG5IbEhuiG5IbIhsyG6IbIhvCG7IbQhtSG8IbQhvSG8IbUhtiG9IbUhviG9IbYhtyG+IbYhvyG+IbchuCG/IbchwCG/IbghuSHAIbghwSHAIbkhuiHBIbkhwyHCIbshvCHDIbshxCHDIbwhvSHEIbwhxSHEIb0hviHFIb0hxiHFIb4hvyHGIb4hxyHGIb8hwCHHIb8hyCHHIcAhwSHIIcAhyiHJIcIhwyHKIcIhyyHKIcMhxCHLIcMhzCHLIcQhxSHMIcQhzSHMIcUhxiHNIcUhziHNIcYhxyHOIcYhzyHOIcchyCHPIcch0SHQIckhyiHRIckh0iHRIcohyyHSIcoh0yHSIcshzCHTIcsh1CHTIcwhzSHUIcwh1SHUIc0hziHVIc0h1iHVIc4hzyHWIc4h2CHXIdAh0SHYIdAh2SHYIdEh0iHZIdEh2iHZIdIh0yHaIdIh2yHaIdMh1CHbIdMh3CHbIdQh1SHcIdQh3SHcIdUh1iHdIdUh3yHeIdch2CHfIdch4CHfIdgh2SHgIdgh4SHgIdkh2iHhIdkh4iHhIdoh2yHiIdoh4yHiIdsh3CHjIdsh5CHjIdwh3SHkIdwh",g:[[0,19656,0],[19656,20244,1],[39900,936,3],[40836,936,3],[41772,4104,2],[45876,3168,3]]};var _s=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},Os=80,Al=2,vn=null;function ip(){if(vn)return vn;let i=_s(Kn.p,Int16Array),e=_s(Kn.n,Int8Array),t=_s(Kn.uv,Int16Array),n=_s(Kn.ao,Uint8Array),s=_s(Kn.i,Uint16Array),r=i.length/3,o=new Float32Array(i.length),a=new Float32Array(e.length),c=new Float32Array(t.length),h=new Float32Array(r*3);for(let g=0;g<i.length;g++)o[g]=i[g]/400,a[g]=e[g]/127;for(let g=0;g<t.length;g++)c[g]=t[g]/100;let[l,p]=Kn.g[1],f=new Set(s.subarray(l,l+p));for(let g of f)c[g*2]*=-1;for(let g=0;g<r;g++){let m=Math.pow(n[g]/255,1.3);h[g*3]=h[g*3+1]=h[g*3+2]=.35+.65*m}vn=new pn,vn.setAttribute("position",new xt(o,3)),vn.setAttribute("normal",new xt(a,3)),vn.setAttribute("uv",new xt(c,2)),vn.setAttribute("color",new xt(h,3)),vn.setIndex(new xt(s,1));for(let g of Kn.g)vn.addGroup(g[0],g[1],g[2]);return vn}function gl(i){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),s=n.createImageData(128,128),r=(a,c)=>{if(a=(a+128)%128,c=(c+128)%128,i==="rib")return Math.pow(Math.abs(Math.sin(a/128*Math.PI*2)),.6);let h=8,l=a/128*h%1,p=(c/128*h+Math.abs(l-.5)*1.1)%1;return Math.pow(Math.sin(l*Math.PI),.7)*(.6+.4*Math.sin(p*Math.PI*2))};for(let a=0;a<128;a++)for(let c=0;c<128;c++){let h=(a*128+c)*4,l=i==="rib"?3.5:2.2;s.data[h]=128-(r(c+1,a)-r(c-1,a))*127*l*.5,s.data[h+1]=128+(r(c,a+1)-r(c,a-1))*127*l*.5,s.data[h+2]=230,s.data[h+3]=255}n.putImageData(s,0,0);let o=new ri(t);return o.wrapS=o.wrapT=Fi,o.anisotropy=8,o}function sp(i,e={}){let t;try{t=new Ho({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!!e.foto})}catch{return null}t.outputColorSpace=yt,t.toneMapping=1,t.toneMappingExposure=.75,t.shadowMap.enabled=!0,t.shadowMap.type=Yr;let n=new si,s=new Dt(24,1,50,600),r=new ki(t);n.environment=r.fromScene(new Oo,.06).texture,n.environmentIntensity=.5,s.position.set(0,6,202),s.lookAt(0,-1,0),n.add(new ms("#ffffff","#f2f2f2",.9));let o=new Ui("#ffffff",2.05);o.position.set(-70,85,120),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-55,right:55,top:55,bottom:-55,near:40,far:300}),o.shadow.radius=6,o.shadow.bias=-.0012,o.shadow.normalBias=.45,n.add(o);let a=new Ui("#dcdcdc",.8);a.position.set(90,40,-110),n.add(a);let c=u=>{let x=document.createElement("canvas");x.width=x.height=e.px||2048;let P=new ri(x);return P.colorSpace=yt,P.anisotropy=t.capabilities.getMaxAnisotropy(),P.repeat.set(1/Os,1/Os),P.offset.set(.5,(Os-Al)/Os),P.generateMipmaps=!0,{c:x,t:P}},h={frente:c(),espalda:c()},l=gl("punto"),p=gl("rib");l.repeat.set(1/2.6,1/2.6),p.repeat.set(1/.62,1);let f={roughness:.92,metalness:0,sheen:.35,sheenRoughness:.8,vertexColors:!0,side:Ot,shadowSide:Ot},g=[new zn({...f,map:h.frente.t,normalMap:l}),new zn({...f,map:h.espalda.t,normalMap:l}),new zn({...f,normalMap:p,normalScale:new Ge(.9,.9)}),new zn(f)];g[0].normalScale.set(.22,.22),g[1].normalScale.set(.22,.22);let m=new at(ip(),g);m.castShadow=m.receiveShadow=!0;let C=new In;C.add(m),n.add(C);let d=document.createElement("canvas");d.width=d.height=128;{let u=d.getContext("2d"),x=u.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"rgba(24,24,24,.13)"),x.addColorStop(1,"rgba(24,24,24,0)"),u.fillStyle=x,u.fillRect(0,0,128,128)}let A=new at(new oi(74,34),new Gi({map:new ri(d),transparent:!0,depthWrite:!1}));A.rotation.x=-Math.PI/2,A.position.y=-41,n.add(A);let M=0,F=0,R=new vs,I=new Ge,B={T:h,rot:0,meta:null,vel:0,on:!1,pinta(){F||(F=requestAnimationFrame(()=>{F=0,B.ya()}))},ya(){let u=e.foto||Math.round(i.clientWidth*Math.min(2,devicePixelRatio||1))||900;u!==M&&(M=u,t.setSize(u,u,!1)),C.rotation.y=B.rot,t.render(n,s)},viste(u,x){/^#f{6}$/i.test(u)&&(u='#f7fbff');for(let P of["frente","espalda"])B.lado(P,u,x);for(let P of[2,3])g[P].color.set(u);B.pinta()},lado(u,x,P){let{c:D,t:T}=h[u],_=D.getContext("2d"),b=D.width/Os;_.setTransform(1,0,0,1,0,0),_.globalAlpha=1,_.globalCompositeOperation="source-over",_.fillStyle=x,_.fillRect(0,0,D.width,D.height),_.setTransform(b,0,0,b,D.width/2,Al*b),P&&P(u,_,b),rp(_,u,x),T.needsUpdate=!0},toca(u,x){let P=i.getBoundingClientRect();I.set((u-P.left)/P.width*2-1,1-(x-P.top)/P.height*2),R.setFromCamera(I,s);let D=R.intersectObject(m)[0];return!D||D.face.materialIndex>1?D?{}:null:{lado:D.face.materialIndex?"espalda":"frente",x:D.uv.x,y:-D.uv.y}},mira(u){B.vel=0;let x=(u-B.rot)%(2*Math.PI);x>Math.PI&&(x-=2*Math.PI),x<-Math.PI&&(x+=2*Math.PI),B.meta=B.rot+x,B.anda()},anda(u){if(u!=null&&(B.vel=u,B.meta=null),B.on)return;B.on=!0;let x=performance.now(),P=D=>{if(!B.on)return;let T=Math.min(.05,(D-x)/1e3);if(x=D,B.meta!=null){let _=B.meta-B.rot;B.rot+=_*(1-Math.exp(-T*7)),Math.abs(_)<.002&&(B.rot=B.meta,B.meta=null)}else if(B.vel)B.rot+=B.vel*T;else{B.on=!1,B.ya();return}B.ya(),requestAnimationFrame(P)};requestAnimationFrame(P)},para(){B.on=!1}};return B}function rp(i,e,t){let n=parseInt(t.slice(1),16),s=(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11<110;i.lineWidth=.13;let r=s?"rgba(255,255,255,.16)":"rgba(0,0,0,.17)",o=s?"rgba(255,255,255,.13)":"rgba(0,0,0,.13)";for(let a of[-1,1]){let c=(h=0)=>{i.beginPath(),i.moveTo(a*(20.6-h),3.6),i.bezierCurveTo(a*(18.6-h),12,a*(18.8-h),23,a*(25-h*.4),33.4)};i.save();for(let[h,l]of[[2.2,.03],[1.2,.04],[.5,.06]])i.lineWidth=h,i.strokeStyle=`rgba(0,0,0,${l})`,c(),i.stroke();i.lineWidth=.15,i.strokeStyle=s?"rgba(0,0,0,.6)":"rgba(0,0,0,.3)",c(),i.stroke(),i.setLineDash([.3,.2]),i.lineWidth=.09,i.strokeStyle=o,c(.6),i.stroke();for(let h of[1.9,2.25]){let l=.657*h,p=.754*h;i.beginPath(),i.moveTo(a*(38.5-l),21-p),i.lineTo(a*(26.8-l),31.2-p),i.stroke()}i.restore()}i.save(),i.setLineDash([.3,.2]),i.lineWidth=.09,i.strokeStyle=o;for(let a of[70.7,71.05])i.beginPath(),i.moveTo(-26,a),i.lineTo(26,a),i.stroke();i.restore(),i.strokeStyle=r,i.lineWidth=.1,i.beginPath(),i.moveTo(-26,71.3),i.lineTo(26,71.3),i.stroke()}return yl(op);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
