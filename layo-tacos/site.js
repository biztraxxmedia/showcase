{
const $=i=>document.getElementById(i);
// ---- menu board
const MENU=[
['Tacos and big plates','',[['Taco','Azada steak, chorizo, beef or chicken',3],['Taco al pastor','With cilantro and onions',3.25],['Taco supreme','',3.5],['Burrito','',8],['Burrito supreme','3 meats of your choice',10],['Quesadilla','',7],['Quesadilla, 2 meats','Your choice of meats',8.5],['Hamburger','',4],['Cheeseburger','',5]]],
['Fries, nachos and dogs','',[['Crazy fries','',6],['Azada cheese fries supreme','',7.5],['Cheese fries','',4.5],['French fries','',3.25],['Beef nachos supreme','',7.5],['Cheese nachos','',4.25],['Queso with chips','',6],['Jumbo hot dog','',4],['Corn dog','',2]]],
['Drinks and sides','d',[['Jarritos','',2.75],['Aguas frescas','',3],['Soda','Bottles only',2],['Water','',1],['Side of sour cream, etc.','',1]]]];
const items=MENU.flatMap(m=>m[2]);let n=0,Q={};
try{Q=JSON.parse(localStorage.layo||'{}')}catch(e){}
const money=v=>'$'+(v%1?v.toFixed(2):v);
$('board').innerHTML=MENU.map(([h,c,L])=>`<div class="pane ${c}"><h3>${h}</h3><div class="g">${L.map(([a,d,p])=>{const i=n++;return`<div class="row" id="r${i}"><button class="less" data-i="${i}" data-d="-1" aria-label="Take off one ${a}">−</button><span class="q"></span><button class="it" data-i="${i}" data-d="1"><span class="n">${a}${d?`<small>${d}</small>`:''}</span><span class="p">${p.toFixed(2)}</span></button></div>`}).join('')}</div></div>`).join('');
const tally=()=>{let s=0,k=0;items.forEach((it,i)=>{const q=Q[i]|0;$('r'+i).classList.toggle('on',q>0);$('r'+i).querySelector('.q').textContent=q?q+'×':'';s+=q*it[2];k+=q});if(k)$('tot').textContent=`Bring ${money(s)} cash`;$('cash').classList.toggle('on',k>0);try{localStorage.layo=JSON.stringify(Q)}catch(e){}};
$('board').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=b.dataset.i;Q[i]=Math.max(0,(Q[i]|0)+ +b.dataset.d);tally()});
$('clr').onclick=()=>{Q={};tally()};tally();
// ---- party banners
const flags=()=>{const s=$('flags'),w=s.clientWidth,h=s.clientHeight,k=Math.max(6,Math.round(w/(h*.95))),u=w/k,col=['#f6b02a','#5fae2e','#ffffff','#1f7fc4','#ee6aa3'];let o='';
for(let i=0;i<k;i++){const a=i*u+u*.08,b=u*.84,y=4+Math.sin((i+.5)/k*Math.PI)*h*.1,H=h*.78,z=7;let p=`M${a} ${y}h${b}v${H*.84}`;for(let j=0;j<z;j++)p+=`l${-b/z/2} ${H*.13}l${-b/z/2} ${-H*.13}`;p+='z';const cx=a+b/2,cy=y+H*.42,r=H*.17;p+=`M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`;for(const[m,q]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const X=cx+m*b*.33,Y=cy+q*H*.24,d=H*.075;p+=`M${X} ${Y-d}l${d} ${d}l${-d} ${d}l${-d} ${-d}z`}o+=`<path d="${p}" fill="${col[i%5]}" fill-rule="evenodd"/>`}
s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.innerHTML=o+`<path d="M0 3Q${w/2} ${h*.2} ${w} 3" stroke="#7d0b12" stroke-width="3" fill="none"/>`};
new ResizeObserver(flags).observe($('flags'));
// ---- song: soft start, mute button, pauses for the commercial
const A=$('a'),V=$('v');let ctx,gain,opened=0,mute=false,openAt=0;
const vol=(v,s)=>{if(gain){const t=ctx.currentTime;gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(gain.gain.value,t);gain.gain.linearRampToValueAtTime(v,t+s)}else A.volume=v};
const btn=()=>{const off=mute||A.paused;$('snd').classList.toggle('m',off);$('snd').setAttribute('aria-label',off?'Play the song':'Mute the song')};
function play(){mute=false;if(!ctx)try{ctx=new(window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.gain.value=0;ctx.createMediaElementSource(A).connect(gain);gain.connect(ctx.destination)}catch(e){gain=null}
 ctx&&ctx.resume&&ctx.resume();if(A.ended)A.currentTime=0;const p=A.play();p&&p.catch(()=>{});vol(.32,.5);btn()}
function open(){if(opened)return;opened=1;openAt=performance.now();burst();if(V.paused)play()}
$('snd').onclick=e=>{e.stopPropagation();if(!opened)return open();if(A.paused||A.ended)return play();mute=!mute;vol(mute?0:.32,.25);btn()};
A.onended=A.onpause=A.onplaying=btn;window.duck=v=>{if(!A.paused&&!mute)vol(v,.35)};
$('c').onclick=()=>{if(!opened)open();else if(A.ended||A.paused){burst();play()}else burst()};$('open').onclick=open;
addEventListener('click',e=>{if(!e.target.closest('a,video,#fs,#snd,#c,#open'))open()});
V.onplay=()=>{A.pause();opened=opened||1};
$('fs').onclick=()=>{A.pause();V.muted=false;const p=V.play();p&&p.catch(()=>{});try{if(V.webkitEnterFullscreen){if(V.readyState>0)V.webkitEnterFullscreen();else V.addEventListener('loadedmetadata',()=>V.webkitEnterFullscreen(),{once:true})}else V.requestFullscreen().catch(()=>{})}catch(e){}};
// ---- the truck
const cvs=$('c');cv=cvs;x=cv.getContext('2d');const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let BG,VW=1080,VH=1300,X0=0,Y0=0,ready=0,seen=1,last=0,acc=0,ct=0,C2=[];
const wide=matchMedia('(min-width:1000px) and (min-aspect-ratio:11/10)');
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const asp=h/w;VW=wide.matches&&asp<.85?.0+Math.min(1190,860/asp):1050;VW=Math.min(VW,1080);X0=wide.matches?540-VW/2:16;VH=VW*asp;Y0=wide.matches?Math.max(-1e3,Math.min(215,690-VH/2)):262-VH*.285;S=Math.min(1.5,w*Math.min(2,devicePixelRatio||1)/VW);cv.width=Math.round(VW*S);cv.height=Math.round(VH*S);for(const k in EZ)delete EZ[k];ready&&paint(performance.now())}
new ResizeObserver(size).observe(cv);
const pic=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
function shade(n,im){const c=document.createElement('canvas'),[w,h]=DIM[n],k=.3;c.width=(w+90)*k;c.height=(h+90)*k;const g=c.getContext('2d');g.shadowColor='#07060c';g.shadowBlur=9;g.shadowOffsetX=4000;g.drawImage(im,45*k-4000,45*k,w*k,h*k);return c}
const ry=a=>499+(a-40)*.115,RL={pine:[158,ry(158),182],taco:[408,ry(408),262],bot:[640,ry(640),108],bur:[868,ry(868),152],hat:[572,914,188]},ORD=['pine','taco','bot','bur','hat'];
function burst(){if(calm)return;for(let i=0;i<110;i++)C2.push({x:i%2?330:830,y:640,u:(i%2?-1:1)*(-120+Math.random()*560),v:-500-Math.random()*1100,r:Math.random()*6,c:['#f6b02a','#5fae2e','#fff','#c4161f','#1f8fd6','#ee6aa3'][i%6],k:i%3})}
function shutter(q){// roll-up door in the serving window, q 0 shut .. 1 open
 if(q>=1)return;x.save();x.beginPath();x.moveTo(338,608);x.lineTo(828,652);x.lineTo(824,858);x.lineTo(340,822);x.closePath();x.clip();x.translate(338,606);x.transform(1,.09,0,1,0,0);x.translate(0,-250*q);
 const g=x.createLinearGradient(0,0,0,24);g.addColorStop(0,'#eceeef');g.addColorStop(.75,'#cfd3d6');g.addColorStop(.8,'#8f959a');g.addColorStop(1,'#dfe2e4');for(let i=0;i<10;i++){x.save();x.translate(0,i*24);x.fillStyle=g;x.fillRect(-6,0,510,24.5);x.restore()}
 x.fillStyle='rgba(0,0,0,.28)';x.fillRect(-6,0,510,15);x.fillStyle='#5b6065';x.fillRect(-6,226,510,9);
 x.textAlign='center';x.textBaseline='middle';x.font='92px Squada,Impact';x.lineJoin='round';x.strokeStyle='#fff';x.lineWidth=13;x.strokeText('TAP TO OPEN',244,118);x.fillStyle='#c4161f';x.fillText('TAP TO OPEN',244,118);x.restore()}
function paint(now){
 x.setTransform(S,0,0,S,-X0*S,-Y0*S);
 if(Y0<-60)x.drawImage(BG,0,0,BG.width,3,-107,Y0-2,BG.width,-60-Y0+4);x.drawImage(BG,-107,-60);
 const on=!A.paused&&!A.ended&&A.currentTime>0;let t;if(on){t=A.currentTime+19.79;if(Math.abs(t-ct)<.16)t=lerp(ct,t,.35);ct=t}else t=(now/1000*.55)%30;
 const s=on?sing(t).o:0,lv=calm?0:on?1:.16,k=opened?(now-openAt)/1000:-1,q=opened==1?(calm?1:Math.min(1,eo(clamp(k/.7)))):0;
 ORD.forEach((n,i)=>{let[a,b,w]=RL[n];const H=n==='hat';if(H&&!opened)return;let j=jig(t,i)*(H?10:44)*lv,r=Math.sin(Math.PI*(beat(t).i+beat(t).p)+i*1.7)*(H?.03:.055)*(on?1:.4)*(calm?0:1),sq=1-(j<2&&on?pulse(t)*.05:0);
  if(!H&&k>=0&&k<.75&&!calm){const p=clamp((k-i*.05)/.55);j+=Math.sin(Math.PI*p)*120}
  x.save();if(H){const p=calm?1:back(clamp((k-.35)/.4));b+=(1-p)*300;x.beginPath();x.moveTo(200,600);x.lineTo(335,612);x.lineTo(830,656);x.lineTo(1000,672);x.lineTo(1000,918);x.lineTo(200,902);x.closePath();x.clip()}
  who('h',n,a,b,w,t,{s,j,r,sq,h:i%2?-1:1});x.restore()});
 shutter(q);
 for(const c of C2){x.save();x.translate(c.x,c.y);x.rotate(c.r);x.scale(1,Math.cos(c.r*2.3));x.fillStyle=c.c;c.k?x.fillRect(-11,-7,22,14):x.fill(circ(0,0,9));x.restore()}
}
function loop(now){requestAnimationFrame(loop);if(!ready||!seen)return;if(now-last<31)return;const d=Math.min(.05,(now-last)/1000);last=now;FR++;C2=C2.filter(c=>{c.v+=1500*d;c.u*=1-1.2*d;c.v*=1-1.1*d;c.x+=c.u*d;c.y+=c.v*d;c.r+=6*d;return c.y<Y0+VH+40});paint(now)}
new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(cv);
Promise.all([pic('truck.jpg').then(i=>BG=i),document.fonts.load('60px Squada').catch(()=>{}),...Object.keys(DIM).map(n=>pic(n+'.webp').then(i=>{IM[n]=i;SH[n]=shade(n,i)}))]).then(()=>{ready=1;size();requestAnimationFrame(loop);window.ok=1});
}
