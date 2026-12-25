/* Avisos de algo nuevo por atender: sonido, notificación del navegador y contador. Lo usan el Taller y Borrerix Fiesta. */
window.BXAviso=(()=>{
let cx=null;const A=window.AudioContext||window.webkitAudioContext,T0=document.title;
// El navegador solo deja sonar después de un toque o una tecla en la página.
const abre=()=>{try{cx=cx||new A();if(cx.state==='suspended')cx.resume().catch(()=>{})}catch(e){}};
for(const e of['pointerdown','keydown'])addEventListener(e,abre,{passive:true});
document.head.append(Object.assign(document.createElement('style'),{textContent:'.bx-n{display:inline-block;min-width:20px;margin-inline-start:6px;padding:0 6px;border-radius:980px;background:#c4231c;color:#fff;font:700 13px/20px system-ui,sans-serif;text-align:center}'}));
return{
 mudo:()=>localStorage.getItem('bx-mudo')==='1',
 calla(v){localStorage.setItem('bx-mudo',v?'1':'0')},
 puede:()=>!!cx&&cx.state==='running',
 suena(){if(this.mudo()||!this.puede())return false;const t=cx.currentTime;[[0,784],[.18,988],[.36,1319]].forEach(([d,f])=>{const o=cx.createOscillator(),g=cx.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.35,t+d+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.5);o.connect(g).connect(cx.destination);o.start(t+d);o.stop(t+d+.55)});return true},
 permiso:()=>'Notification'in window?Notification.permission:'no',
 async pide(){abre();try{return await Notification.requestPermission()}catch(e){return'no'}},
 // En algunos teléfonos esto no existe: ahí quedan el sonido y la franja.
 notifica(t,b,id){try{if(this.permiso()!=='granted')return false;const n=new Notification(t,{body:b,tag:id,renotify:true,icon:'/logo-b.png'});n.onclick=()=>{window.focus();n.close()};return true}catch(e){return false}},
 cuenta(n){document.title=(n?`(${n}) `:'')+T0;if(window===top)try{n?navigator.setAppBadge?.(n):navigator.clearAppBadge?.()}catch(e){}},
 hace(t){const m=Math.max(0,Math.floor((Date.now()-t)/6e4));return m<1?'recién':m<60?`hace ${m} min`:m<1440?`hace ${Math.floor(m/60)} h`:`hace ${Math.floor(m/1440)} d`}
}})();
