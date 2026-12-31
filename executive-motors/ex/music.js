(function(){
var T=[['Flagship Rock','music/flagship-rock.mp3'],['Christmas Luxury','music/christmas-luxury.mp3'],['Executive Ride','music/executive-ride.mp3'],['Executive Decisions','music/executive-decisions.mp3'],["New Year's Midnight",'music/new-years-midnight.mp3']];
var css='#mz{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:12px;z-index:98;font:700 14px Inter,system-ui,sans-serif}'+
'#mz>button{background:#050809;color:#fff;border:2px solid #ffffff;border-radius:999px;padding:9px 15px;cursor:pointer;box-shadow:0 0 14px rgba(255,255,255,.35)}'+
'#mz .l{margin-top:8px;display:flex;flex-direction:column;gap:6px}'+
'#mz .l button{background:rgba(5,8,9,.9);color:#fff;border:1.5px solid #fff;border-radius:10px;padding:9px 14px;text-align:left;cursor:pointer;min-width:150px}'+
'#mz .l button.on{background:#ffffff;color:#050506;border-color:#ffffff}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
var w=document.createElement('div');w.id='mz';
var main=document.createElement('button');main.textContent='♫ Music';
var list=document.createElement('div');list.className='l';list.hidden=true;
var au=new Audio();au.loop=true;au.volume=0.3;au.preload='none';var cur=-1,btns=[];
function mark(){btns.forEach(function(b,i){b.classList.toggle('on',i===cur);b.textContent=(i===cur?'■ ':'▶ ')+T[i][0]});main.textContent=cur<0?'♫ Music':'♫ '+T[cur][0]}
T.forEach(function(t,i){var b=document.createElement('button');b.onclick=function(){
 if(cur===i){au.pause();cur=-1}else{au.src=t[1];au.currentTime=0;var p=au.play();if(p&&p.catch)p.catch(function(){});cur=i}
 mark()};btns.push(b);list.appendChild(b)});
main.onclick=function(){list.hidden=!list.hidden};
w.appendChild(main);w.appendChild(list);
function add(){document.body.appendChild(w);mark()}
var auto=false;function kick(e){if(auto)return;if(e&&e.target&&w.contains(e.target)){auto=true;return}auto=true;if(cur<0){au.src=T[0][1];var p=au.play();if(p&&p.catch)p.catch(function(){});cur=0;mark()}}
['pointerdown','touchstart','keydown','click'].forEach(function(n){window.addEventListener(n,kick,{capture:true,passive:true})});
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();
