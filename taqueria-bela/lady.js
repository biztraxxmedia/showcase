// The painted lady: drawn in layers so she can wake up, look around and sing.
// Lady.mouth(0..1) opens her mouth. Lady.beat() bumps the petals. Both are ready for a song.
const Lady=(()=>{
const NS='http://www.w3.org/2000/svg',R=Math.PI/180;
const lerp=(a,b,k)=>a+(b-a)*k,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
const mir=s=>s+`<g transform="translate(1000 0) scale(-1 1)">${s}</g>`;
function petal(L,W,a,b,c){ // two-tone marigold petal, points up from 0,0
 const P=[[0,0],[-W,-.3*L],[-W*.86,-.8*L],[0,-L]],t=.6,m=(p,q)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)],A=m(P[0],P[1]),B=m(P[1],P[2]),C=m(P[2],P[3]),D=m(A,B),E=m(B,C),F=m(D,E),s=p=>p.map(v=>v.toFixed(1)).join(' '),x=p=>[-p[0],p[1]];
 const lobe=q=>`M0 0C${s(q(A))} ${s(q(D))} ${s(q(F))}Q${s(q([-W*.1,-.5*L]))} 0 ${(-.16*L).toFixed(1)}Z`,I=p=>p;
 return `<path d="M0 0C${s(P[1])} ${s(P[2])} ${s(P[3])}C${s(x(P[2]))} ${s(x(P[1]))} 0 0Z" fill="${a}"/><path d="${lobe(I)}" fill="${b}"/><path d="${lobe(x)}" fill="${c}"/>`}
function flower(r,id){let o='';const ring=(n,R1,w,off)=>{for(let i=0;i<n;i++){const L=R1,W=w;o+=`<g transform="rotate(${(i*360/n+off).toFixed(1)})"><path d="M0 0C${-W*.5} ${-L*.3} ${-W*1.05} ${-L*.62} ${-W*.8} ${-L*.88}C${-W*.6} ${-L*1.06} ${-W*.18} ${-L*1.05} 0 ${-L*.93}C${W*.18} ${-L*1.05} ${W*.6} ${-L*1.06} ${W*.8} ${-L*.88}C${W*1.05} ${-L*.62} ${W*.5} ${-L*.3} 0 0Z" fill="url(#fl)" stroke="#ffb52e" stroke-width="${r*.035}" stroke-linejoin="round"/><path d="M0 ${-L*.3}V${-L*.74}M${-W*.22} ${-L*.36}L${-W*.38} ${-L*.7}M${W*.22} ${-L*.36}L${W*.38} ${-L*.7}" stroke="#5e0a12" stroke-width="${r*.022}" stroke-linecap="round" opacity=".65"/></g>`}};
 ring(7,r,r*.47,0);ring(6,r*.7,r*.36,24);ring(6,r*.42,r*.23,4);for(let i=0;i<7;i++){const a=i*TAU/7;o+=`<circle cx="${Math.cos(a)*r*.1}" cy="${Math.sin(a)*r*.1}" r="${r*.05}" fill="#ffcf5a"/>`}return `<g id="${id}">${o}<circle r="${r*.06}" fill="#c4161f"/></g>`}
const TAU=Math.PI*2;
const leaf=(x,y,r,s,f='#2f4a26')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-34 -26 -34 -78 0 -112C34 -78 34 -26 0 0Z" fill="${f}"/><path d="M0 0V-92M0 -34L-15 -52M0 -34L15 -52M0 -58L-12 -74M0 -58L12 -74" stroke="#7fa04a" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>`;
const tulip=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-44 -14 -48 -62 -36 -92L-17 -62L0 -106L17 -62L36 -92C48 -62 44 -14 0 0Z" fill="#c9161e"/><path d="M0 -12C-15 -24 -14 -52 0 -76C14 -52 15 -24 0 -12Z" fill="#f2622a"/></g>`;
const st=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const T='#0e7f96',D='#c4161f';
function socket(){let o='';for(let i=0;i<18;i++){const a=i*TAU/18;o+=`<g transform="translate(${(395+Math.cos(a)*86).toFixed(1)} ${(530+Math.sin(a)*92).toFixed(1)})"><circle r="18" fill="#b3121b"/><circle r="9" cx="${Math.cos(a)*4}" cy="${Math.sin(a)*4}" fill="#f2552c"/></g>`}
 return o+`<ellipse cx="395" cy="530" rx="84" ry="90" fill="#f3b13c"/><ellipse cx="395" cy="530" rx="78" ry="84" fill="url(#so)"/>`}
const N1=15,N2=14;let el={},root;
function build(svg){root=svg;svg.setAttribute('viewBox','-30 -70 1060 1270');
 let p1='',p2='';for(let i=0;i<N1;i++)p1+=`<g class="p1">${petal(262,72,'#ffb91f','#f0641f','#dd4a1a')}</g>`;for(let i=0;i<N2;i++)p2+=`<g class="p2">${petal(205,62,'#ff9d1a','#d93f18','#bd2c14')}</g>`;
 const face='M500 282C645 282 726 388 721 545C718 650 682 728 622 796C578 846 542 872 500 872C458 872 422 846 378 796C318 728 282 650 279 545C274 388 355 282 500 282Z';
 svg.innerHTML=`<defs><radialGradient id="fc" gradientUnits="userSpaceOnUse" cx="500" cy="560" r="335"><stop offset="0" stop-color="#fff1cc"/><stop offset=".5" stop-color="#fbdf9f"/><stop offset=".78" stop-color="#eba94f"/><stop offset="1" stop-color="#9c4a1a"/></radialGradient>
 <radialGradient id="so"><stop offset="0" stop-color="#123c50"/><stop offset=".6" stop-color="#0c1c2b"/><stop offset="1" stop-color="#05060c"/></radialGradient>
 <radialGradient id="ir"><stop offset="0" stop-color="#f6a531"/><stop offset=".55" stop-color="#a24a14"/><stop offset="1" stop-color="#3a1408"/></radialGradient>
 <radialGradient id="fl" gradientUnits="objectBoundingBox" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#5a0711"/><stop offset=".5" stop-color="#c4161f"/><stop offset="1" stop-color="#f5662a"/></radialGradient>
 <linearGradient id="nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a3f16"/><stop offset=".3" stop-color="#e2993f"/><stop offset="1" stop-color="#f6c25e"/></linearGradient>
 <linearGradient id="hr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2140"/><stop offset=".5" stop-color="#140d1c"/><stop offset="1" stop-color="#0d080f"/></linearGradient>
 <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#d98a2b"/><stop offset="1" stop-color="#8a4313"/></linearGradient>
 <linearGradient id="lp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2242c"/><stop offset="1" stop-color="#96101a"/></linearGradient>
 <clipPath id="cf"><path d="${face}"/></clipPath><clipPath id="cs"><path d="M432 780H568C566 880 578 948 650 985C760 1030 850 1070 905 1200H95C150 1070 240 1030 350 985C422 948 434 880 432 780Z"/></clipPath><clipPath id="cm"><path id="cmp"/></clipPath><clipPath id="e0"><path id="e0p"/></clipPath><clipPath id="e1"><path id="e1p"/></clipPath></defs>
 <g id="halo">${p2}${p1}</g>
 <g id="bh"><path d="M500 176C705 176 806 330 800 520C796 700 822 800 868 930C898 1020 890 1110 850 1200H150C110 1110 102 1020 132 930C178 800 204 700 200 520C194 330 295 176 500 176Z" fill="url(#hr)"/>${mir(st('M262 380C228 520 252 700 196 880C168 980 180 1090 210 1190','#3d2f5c',7)+st('M236 420C214 560 226 720 164 900','#33264d',5)+st('M300 760C296 880 236 960 262 1130','#2f2347',6))}</g>
 <g id="body"><path d="M432 780H568C566 880 578 948 650 985C760 1030 850 1070 905 1200H95C150 1070 240 1030 350 985C422 948 434 880 432 780Z" fill="url(#nk)"/><g clip-path="url(#cs)"><path d="M400 780H600V850C560 905 440 905 400 850Z" fill="#6e2d10" opacity=".6"/>${mir(leaf(452,1010,-8,1.05)+leaf(400,1100,-62,1.1)+leaf(300,1130,-80,1.05)+leaf(470,1130,-28,.9)+st('M500 1200C480 1130 440 1090 380 1070C320 1052 262 1068 250 1110C244 1140 276 1150 284 1128',D,10)+st('M180 1190C170 1130 210 1090 246 1100',T,8)+dot(330,1040,7,T)+dot(300,1052,5,D)+dot(350,1165,7,D))}${tulip(500,1090,0,1.5)}</g></g>
 <g id="ear0"></g><g id="ear1"></g>
 <g id="head"><path d="${face}" fill="url(#fc)"/><g clip-path="url(#cf)"><g id="paint">${mir(leaf(392,846,-38,1.0)+leaf(340,770,-22,.86)+leaf(446,872,-52,.6)+st('M452 800C396 790 344 744 330 690C324 660 352 640 370 658C382 672 368 690 355 683',D,11)+st('M300 660C290 636 300 612 318 616',T,8)+st('M322 424C338 384 392 366 432 388C458 404 446 434 424 426',T,10)+st('M352 446C366 424 390 414 412 414',D,6)+dot(300,452,6,T)+dot(314,474,5,D)+dot(462,436,6,T)+dot(470,460,5,D)+dot(400,664,6,T)+dot(424,672,5,D)+dot(304,700,6,T)+dot(316,722,5,T)+dot(420,700,5,T))}
 ${tulip(500,470,0,1.15)}${mir(st('M500 480C478 500 470 526 482 542',T,7))}${tulip(500,884,0,.72)}${mir(dot(466,838,5,T)+dot(452,824,4,D))}</g></g>
 <g id="feat">${mir(socket())}
 ${[0,1].map(i=>`<g transform="translate(${i?605:395} 534)"><g clip-path="url(#e${i})"><rect x="-70" y="-50" width="140" height="100" fill="#fff6e6"/><rect x="-70" y="-50" width="140" height="26" fill="#0a0c14" opacity=".28"/><g id="i${i}"><circle r="27" fill="#2a0e06"/><circle r="25" fill="url(#ir)"/><circle r="12" fill="#070405"/><circle cx="-8" cy="-10" r="7" fill="#fff"/><circle cx="9" cy="9" r="3.5" fill="#ffe3a8"/></g></g><path id="l${i}" fill="none" stroke="#05060a" stroke-width="9" stroke-linecap="round"/><path id="u${i}" fill="none" stroke="#e8a13a" stroke-width="3.5" stroke-linecap="round"/><path id="s${i}" fill="none" stroke="#05060a" stroke-width="5.5" stroke-linecap="round"/></g>`).join('')}
 <path d="M500 610C515 636 535 660 526 680C519 694 505 690 500 678C495 690 481 694 474 680C465 660 485 636 500 610Z" fill="#0b0d16" stroke="#e59a36" stroke-width="4"/>
 <g transform="translate(500 752)"><g id="sti"></g><g clip-path="url(#cm)"><rect x="-110" y="-60" width="220" height="180" fill="#2c0509"/><path id="ton" fill="#c23a45"/><path id="tee" fill="#fff8e8"/></g><path id="lo" fill="url(#lp)"/><path id="up" fill="url(#lp)"/><path id="shi" fill="none" stroke="#ff9a8a" stroke-width="5" stroke-linecap="round" opacity=".75"/></g></g>
 <path id="fh" d="M500 268C610 262 730 340 742 540C700 478 676 400 640 366C600 332 545 326 500 356C455 326 400 332 360 366C324 400 300 478 258 540C270 340 390 262 500 268Z" fill="url(#hr)"/>${mir(st('M476 306C400 300 326 350 290 440','#40325f',6)+st('M470 326C410 324 354 360 322 420','#33264d',5))}
 <g id="g0" transform="translate(238 304)">${leaf(-40,40,-120,1.0,'#33522a')+leaf(-60,-30,-60,.95,'#33522a')+leaf(20,-70,8,.9,'#3b5c2f')}<g>${flower(112,'f0')}</g></g>
 <g id="g1" transform="translate(774 306)">${leaf(70,60,130,1.15,'#33522a')+leaf(80,-50,58,1.1,'#33522a')+leaf(-60,-92,-14,1,'#3b5c2f')}<g>${flower(148,'f1')}</g></g>
 <g transform="translate(626 196)">${flower(66,'f2')}</g></g>`;
 const ear=`<path d="M0 0V26" stroke="#e8a74a" stroke-width="5"/><circle cy="34" r="8" fill="url(#gd)"/><path fill-rule="evenodd" d="M0 42a50 50 0 1 1 0 100a50 50 0 1 1 0-100zM0 52a32 32 0 1 0 0 64a32 32 0 1 0 0-64z" fill="url(#gd)" stroke="#5c2a0c" stroke-width="2"/>${[-30,-10,10,30].map(x=>`<circle cx="${x*.9}" cy="${128-Math.abs(x)*.28}" r="5" fill="#ffe6a0"/>`).join('')}${[-34,0,34].map((x,i)=>`<path d="M${x} ${i==1?142:128}v${i==1?26:20}" stroke="#e8a74a" stroke-width="3"/><path d="M${x} ${i==1?164:146}c-13 20 -13 36 0 36s13 -16 0 -36z" fill="url(#gd)"/>`).join('')}`;
 const q=s=>svg.querySelector(s);['ear0','ear1'].forEach(i=>q('#'+i).innerHTML=ear);
 for(const i of['halo','bh','body','ear0','ear1','head','paint','feat','fh','g0','g1','f0','f1','f2','i0','i1','l0','l1','u0','u1','s0','s1','sti','up','lo','tee','ton','shi'])el[i]=q('#'+i);
 for(const i of['e0p','e1p','cmp'])el[i]=q('#'+i);el.p1=[...svg.querySelectorAll('.p1')];el.p2=[...svg.querySelectorAll('.p2')]}
const S={wake:0,eye:0,gx:0,gy:0,tx:0,ty:0,m:0,mt:0,bump:0,blink:0,nb:2,ea:0,ev:0,sm:0};let last=0;
function eye(i,o,gx,gy){const w=62,h=lerp(2,38,o),h2=lerp(-10,20,o),s=i?1:-1; // almond, outer corner lifted
 const a=[-w,s<0?-8:2],b=[w,s<0?2:-8],up=`${a[0]} ${a[1]}C-34 ${-h} 34 ${-h} ${b[0]} ${b[1]}`,lo=`C34 ${h2} -34 ${h2} ${a[0]} ${a[1]}`;
 el['e'+i+'p'].setAttribute('d',`M${up}${lo}Z`);el['l'+i].setAttribute('d',`M${up}`);el['u'+i].setAttribute('d',`M${a[0]+8} ${a[1]-16}C-32 ${-h-19} 32 ${-h-19} ${b[0]-8} ${b[1]-16}`);
 const x=s*w,y=-8;let d='';for(let k=0;k<4;k++){const t=k/3,X=s*lerp(62,18,t),Y=lerp(y,-h*.74,Math.sqrt(t)),L=lerp(24,13,t),A=lerp(-28,-68,t)*R*(1)+(1-o)*.75*(1-t*.5);d+=`M${X.toFixed(1)} ${Y.toFixed(1)}q${(s*Math.cos(A)*L*.5).toFixed(1)} ${(Math.sin(A)*L*.3+2).toFixed(1)} ${(s*Math.cos(A)*L).toFixed(1)} ${(Math.sin(A)*L).toFixed(1)}`}el['s'+i].setAttribute('d',d);
 el['i'+i].setAttribute('transform',`translate(${gx*22} ${gy*11-2})`)}
function mouth(o,sm){const w=lerp(66,60,o)+sm*10,c=-4-sm*13,iu=lerp(2,-10,o)+sm*3,il=lerp(4,45,o)+sm*3,f=v=>v.toFixed(1);
 el.up.setAttribute('d',`M${f(-w)} ${f(c)}C${f(-w*.55)} ${f(-23+c*.3-o*8)} -17 ${f(-30-o*10)} 0 ${f(-17-o*10)}C17 ${f(-30-o*10)} ${f(w*.55)} ${f(-23+c*.3-o*8)} ${f(w)} ${f(c)}Q0 ${f(iu*2-c+2)} ${f(-w)} ${f(c)}Z`);
 el.lo.setAttribute('d',`M${f(-w)} ${f(c)}Q0 ${f(il*2-c)} ${f(w)} ${f(c)}C${f(w*.6)} ${f(il+27)} ${f(w*.3)} ${f(il+33)} 0 ${f(il+33)}C${f(-w*.3)} ${f(il+33)} ${f(-w*.6)} ${f(il+27)} ${f(-w)} ${f(c)}Z`);
 el.cmp.setAttribute('d',`M${f(-w)} ${f(c)}Q0 ${f(iu*2-c)} ${f(w)} ${f(c)}Q0 ${f(il*2-c)} ${f(-w)} ${f(c)}Z`);
 el.tee.setAttribute('d',`M-46 -40H46V${f(iu+15)}Q0 ${f(iu+22)} -46 ${f(iu+15)}Z`);el.ton.setAttribute('d',`M-34 ${f(il+8)}Q0 ${f(il-28)} 34 ${f(il+8)}Z`);el.shi.setAttribute('d',`M-18 ${f(il+18)}Q0 ${f(il+23)} 18 ${f(il+18)}`);
 let s='';for(const k of[-1,1]){const x0=k*(w+6),x1=k*158,y1=c-34;s+=`<path d="M${x0} ${c}Q${k*(w+50)} ${c-4} ${x1} ${y1}" fill="none" stroke="#1a1016" stroke-width="5" stroke-linecap="round"/>`;for(let i=1;i<5;i++){const t=i/4.6,X=lerp(x0,x1,t),Y=lerp(c,y1,t*t*.9);s+=`<path d="M${f(X)} ${f(Y-13)}L${f(X+k*3)} ${f(Y+13)}" stroke="#1a1016" stroke-width="4.5" stroke-linecap="round"/>`}}el.sti.innerHTML=s}
function draw(now){const t=now/1000,dt=Math.min(.05,t-last||.016);last=t;const w=S.wake?cl((now-S.wake)/1000,0,9):-1,open=w<0?0:back(w/.95),aw=w<0?0:cl((w-.12)/.4);
 S.bump*=Math.exp(-dt*7);S.nb-=dt;if(S.nb<0&&w>1.2){S.blink=1;S.nb=1.8+Math.random()*3.4}S.blink=Math.max(0,S.blink-dt*6);const bl=1-Math.sin(Math.PI*S.blink)*.98;
 S.gx+=(S.tx-S.gx)*Math.min(1,dt*7);S.gy+=(S.ty-S.gy)*Math.min(1,dt*7);S.m+=(S.mt-S.m)*Math.min(1,dt*26);S.sm+=((w<0?.1:.75)-S.sm)*Math.min(1,dt*3);
 const br=Math.sin(t*1.5),gx=S.gx*aw,gy=S.gy*aw,tilt=Math.sin(t*.8)*1.1+gx*2.6+(w<0?-5:0)*(1-open);
 const pet=(L,n,sp,r0,ph,k)=>L.forEach((g,i)=>{const u=i/(n-1)-.5,d=Math.abs(u)*.35,op=w<0?0:back((w-d)/.85),a=u*sp*lerp(.82,1,op)+Math.sin(t*1.25+i*.7+ph)*1.7+S.bump*(i%2?4:-4),sc=lerp(.6,1,op)*(1+.022*Math.sin(t*1.7+i*.9+ph)+S.bump*.1),r=r0*lerp(.86,1,op);
  g.setAttribute('transform',`translate(${(500-gx*9*k+Math.sin(a*R)*r).toFixed(1)} ${(470-gy*5*k-Math.cos(a*R)*r).toFixed(1)}) rotate(${a.toFixed(2)}) scale(${sc.toFixed(3)})`)});
 pet(el.p1,N1,276,232,0,1);pet(el.p2,N2,256,300,2,1.4);
 el.bh.setAttribute('transform',`translate(${-gx*4} 0)`);el.body.setAttribute('transform',`translate(0 ${br*2.5})`);
 const hy=br*3.5-S.m*3-S.bump*8;el.head.setAttribute('transform',`translate(${gx*5} ${gy*4+hy}) rotate(${tilt.toFixed(2)} 500 860)`);el.feat.setAttribute('transform',`translate(${gx*11} ${gy*8})`);el.paint.setAttribute('transform',`translate(${gx*6} ${gy*4})`);
 S.ev+=(-S.ea*42-S.ev*1.6+(-tilt-S.pt||0)*0)*dt+(S.pt!==undefined?-(tilt-S.pt)*5.5:0);S.pt=tilt;S.ea=cl(S.ea+S.ev*dt,-38,38);
 const ex=tilt*R;[[262,690],[738,690]].forEach(([x,y],i)=>{const X=500+(x-500)*Math.cos(ex)-(y-860)*Math.sin(ex)+gx*4,Y=860+(x-500)*Math.sin(ex)+(y-860)*Math.cos(ex)+hy;el['ear'+i].setAttribute('transform',`translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${(S.ea+Math.sin(t*1.9+i)*2).toFixed(2)})`)});
 const sp=w<0?0:(1-Math.min(1,w/1.2))**3;[['f0',1],['f1',-1],['f2',1]].forEach(([k,d],i)=>el[k].setAttribute('transform',`rotate(${(Math.sin(t*.9+i*2)*3+d*sp*200).toFixed(2)}) scale(${(1+S.bump*.12-sp*.2).toFixed(3)})`));
 const o=aw*bl;eye(0,o,gx,gy);eye(1,o,gx,gy);mouth(S.m,S.sm*(1-S.m*.5))}
return{build,draw,S,wake(){if(!S.wake){S.wake=performance.now();S.bump=1}},look(x,y){S.tx=cl(x,-1,1);S.ty=cl(y,-1,1)},mouth(v){S.mt=cl(v)},beat(){S.bump=1}}})();
