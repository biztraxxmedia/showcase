(()=>{
const L={en:["Hey! You hungry? 'Cause I'm just standin' here.","We got tacos, burritos, quesadillas and crazy fries. You name it!","It's cash only, so hit the ATM first.","And please, don't hug me."],
es:["¡Hola! ¿Tienes hambre? Yo aquí nomás, parado.","Tenemos tacos, burritos, quesadillas y papas locas. ¡Tú dime!","Solo aceptamos efectivo, así que pasa primero al cajero.","Y por favor, no me abraces."]};
const $=i=>document.getElementById('np-'+i),n={en:0,es:0};let lang='en',sc=null,open=0,vo=0,target=0,t0=0;
function say(l){lang=l;const s=L[l][n[l]++%4];$('cap').innerHTML='<span></span>';const box=$('cap').firstChild;let t=.1;sc={w:[],end:0,st:performance.now()/1000};
 for(const w of s.split(' ')){const e=document.createElement('i');e.textContent=w;box.append(e,' ');
  const k=Math.max(1,(w.toLowerCase().replace(/e\b/,l=='en'?'':'e').match(/[aeiouyáéíóú]+/g)||[1]).length),d=k*.17+.05;
  sc.w.push({e,t,d,k});t+=d+(/[.!?]$/.test(w)?.38:/,$/.test(w)?.2:.02)}sc.end=t}
function mouth(q){if(!sc)return 0;let m=0;for(const w of sc.w){w.e.className=q>=w.t?(q<w.t+w.d?'on now':'on'):'';
 if(q>=w.t&&q<w.t+w.d){const f=(q-w.t)/w.d*w.k,i=Math.floor(f);m=Math.sin(Math.PI*(f-i))*(i%2?.72:1)}}if(q>sc.end+.3)sc=null;return m}
const P=[{cx:742.5,cy:779.5,r:49,x:8,y:40,vx:0,vy:0,ox:.1,oy:.8},{cx:983.5,cy:749.5,r:37,x:-14,y:14,vx:0,vy:0,ox:-.45,oy:.4}];
let last=0,pv=0;
function step(dt,now){target=mouth(now-(sc?sc.st:0));
 const a=(target-open)*900-vo*42;vo+=a*dt;open+=vo*dt;if(open<0){open=0;vo*=-.25}
 const lift=-open*70,rot=-open*17,idle=Math.sin(now*1.7)*.5;
 $('top').setAttribute('transform',`translate(0 ${147+lift}) rotate(${rot} 462 948)`);
 $('all').setAttribute('transform',`rotate(${idle} 864 2130)`);
 for(const p of P){const lx=Math.sin(now*.6)*.35;p.vx+=((p.ox+lx)*p.r-p.x)*60*dt-p.vx*5*dt;p.vy+=(p.oy*p.r-p.y)*60*dt-p.vy*5*dt+vo*5*dt*9;
  p.x+=p.vx*dt;p.y+=p.vy*dt;const h=Math.hypot(p.x,p.y);if(h>p.r){p.x*=p.r/h;p.y*=p.r/h;p.vx*=-.3;p.vy*=-.3}}
 P.forEach((p,i)=>$('p'+i).setAttribute('transform',`translate(${p.cx+p.x} ${p.cy+p.y})`))}
let seen=1;function loop(ms){requestAnimationFrame(loop);const now=ms/1000;let dt=Math.min(.05,now-last);last=now;if(!seen)return;const k=Math.max(1,Math.ceil(dt/.006));for(let i=0;i<k;i++)step(dt/k,now-dt+dt*(i+1)/k)}
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(document.getElementById('np'));
$('en').onclick=()=>say('en');$('es').onclick=()=>say('es');document.getElementById('np').onclick=()=>say(lang);
const snd=document.getElementById('snd'),cv=document.getElementById('c'),ride=()=>{const b=cv.getBoundingClientRect().bottom;snd.style.bottom=b>130&&b<innerHeight?innerHeight-b+14+'px':''};addEventListener('scroll',ride,{passive:true});addEventListener('resize',ride);ride();
requestAnimationFrame(loop);setTimeout(()=>say('en'),900);
})();
