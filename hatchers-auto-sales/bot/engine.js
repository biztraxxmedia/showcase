/* BizBot engine. LIVE (brain.js) plugs in the AI brain, voice and ears; recorded answers always work without it. */
window.LIVE=window.LIVE||{ready:()=>false,mic:()=>false,note:m=>console.log(m)};
/* BizBot engine: one engine, every bot driven by its settings file (bots.js).
   mount: BizBot.mount(rootEl, cfg, {base:'./', embed:false}) -> {destroy()} */
(function(){
'use strict';
const CSS=`
.bb{position:relative;width:100%;height:100%;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(240px,48%) minmax(0,1fr);background:var(--bg);color:#f3f3f5;overflow:hidden;font-family:'Inter',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}
.bb.short{grid-template-rows:minmax(200px,41%) minmax(0,1fr)}
.bb.wide{grid-template-rows:1fr;grid-template-columns:minmax(0,1.15fr) minmax(340px,1fr)}
.bb *{box-sizing:border-box}
.bb.solo{grid-template-rows:minmax(0,1fr)!important;grid-template-columns:minmax(0,1fr)!important}.bb.solo .bb-chat,.bb.solo .bb-start{display:none}
.bb-stage{position:relative;overflow:hidden;min-height:0}
.bb-stage canvas.fx{position:absolute;inset:0;width:100%;height:100%}
.bb-glow{position:absolute;inset:0;background:radial-gradient(55% 45% at 50% 58%,var(--glow),transparent 70%);opacity:.55;pointer-events:none}
.bb-logo{position:absolute;left:50%;top:3%;height:34%;transform:translateX(-50%);opacity:.55;filter:drop-shadow(0 0 22px var(--acc));pointer-events:none}
.bb-extra{position:absolute;inset:0;pointer-events:none}
.bb-blob{position:absolute;left:50%;top:54%;transform:translate(-50%,-50%)}
.bb-blob canvas,.bb-blob svg{position:absolute;inset:0;width:100%;height:100%}.bb-blob svg{overflow:visible}
.wr-spin{animation:wrs .5s linear infinite;transform-origin:0 -146px}@keyframes wrs{50%{transform:scaleX(-1)}}
.bb-x{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:calc(14px + env(safe-area-inset-right,0px));z-index:6;min-width:48px;height:48px;border:0;border-radius:999px;background:#fff;color:#000;font:700 16px Inter,system-ui,sans-serif;padding:0 18px;cursor:pointer;display:none}
.bb-up{position:absolute;right:10px;top:10px;z-index:4;width:44px;height:44px;border:0;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;display:grid;place-items:center;cursor:pointer}.bb-up svg{width:20px}
.bb-all{position:fixed;inset:0;z-index:90;background:#050505}.bb-all .bb{height:100%}.bb-all .bb-x{display:block}.bb-all .bb-up{display:none}.bb-all .bb-head{padding-right:104px}.bb-all .bb.wide .bb-head{padding-top:calc(14px + env(safe-area-inset-top,0px))}.bb-all .bb:not(.wide) .bb-head{padding-right:16px}.bb-x:focus-visible,.bb-up:focus-visible{outline:3px solid #fff;outline-offset:2px}.bb.can .bb-stage{cursor:pointer}
.bb-start{position:absolute;inset:0;display:grid;place-items:end center;padding-bottom:4%;background:linear-gradient(transparent 55%,rgba(0,0,0,.55));cursor:pointer;z-index:3;border:0;width:100%;color:inherit;font:inherit}
.bb-start span{font-weight:700;font-size:17px;padding:13px 22px;border-radius:999px;background:var(--acc);color:var(--on);box-shadow:0 8px 30px rgba(0,0,0,.5),0 0 30px var(--acc);display:flex;align-items:center;gap:10px}
.bb-start:focus-visible span{outline:3px solid #fff;outline-offset:3px}
.bb-chat{display:flex;flex-direction:column;min-height:0;background:linear-gradient(180deg,rgba(24,24,28,.92),rgba(10,10,12,.96));border-top:1px solid rgba(255,255,255,.08);position:relative}
.bb.wide .bb-chat{border-top:0;border-left:1px solid rgba(255,255,255,.08)}
.bb-chat:before{content:"";position:absolute;left:24px;right:24px;top:0;height:2px;background:linear-gradient(90deg,transparent,var(--acc),var(--acc2),var(--acc),transparent);opacity:.85}
.bb-head{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.07)}
.bb-av{width:38px;height:38px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 30%,#fff 0,var(--acc2) 18%,var(--acc) 55%,#000 120%);box-shadow:0 0 14px var(--acc)}
.bb-nm{font-weight:800;font-size:17px;line-height:1.1}
.bb-biz{font-size:13px;color:#a3a3ab;margin-top:2px}
.bb-st{margin-left:auto;display:flex;align-items:center;gap:7px;font-size:13px;color:#cfcfd6;padding:6px 12px;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.08);white-space:nowrap}
.bb-st i{flex:none;width:9px;height:9px;border-radius:50%;background:#3ddc6a;box-shadow:0 0 10px #3ddc6a}
.bb-st.busy i{background:var(--acc);box-shadow:0 0 10px var(--acc)}
.bb-snd{flex:none;min-width:44px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e6e6ea;font:600 12px inherit;font-family:inherit;cursor:pointer;padding:0 10px}
.bb-snd:focus-visible,.bb-chip:focus-visible,.bb-send:focus-visible,.bb-in:focus-visible,.bb-act:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.bb-msgs{flex:1;overflow-y:auto;padding:14px 16px 6px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;-webkit-mask-image:linear-gradient(transparent,#000 22px)}
.bb-m{max-width:88%;font-size:16px;line-height:1.42;padding:11px 15px;border-radius:20px;white-space:pre-wrap;animation:bbIn .3s cubic-bezier(.2,1.2,.4,1)}
.bb-m.b{align-self:flex-start;background:#1c1c21;border:1px solid rgba(255,255,255,.08);border-top-left-radius:6px}
.bb-m.u{align-self:flex-end;background:var(--acc);color:var(--on);border-top-right-radius:6px;font-weight:500}
.bb-m.b .w{opacity:0;transition:opacity .18s}
.bb-m.b .w.on{opacity:1}
.bb-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.bb-act{display:inline-flex;align-items:center;min-height:40px;padding:8px 14px;border-radius:999px;font-size:14px;font-weight:650;text-decoration:none;color:var(--on);background:var(--acc);white-space:nowrap}
.bb-dots{display:flex;gap:6px;padding:14px 16px}.bb-dots span{width:8px;height:8px;border-radius:50%;background:#ddd;animation:bbDot 1s infinite}
.bb-dots span:nth-child(2){animation-delay:.15s}.bb-dots span:nth-child(3){animation-delay:.3s}
.bb-chips{display:flex;gap:8px;overflow-x:auto;padding:6px 16px 8px;scrollbar-width:none}
.bb-chips::-webkit-scrollbar{display:none}
.bb-chip{flex:none;min-height:40px;padding:8px 14px;border-radius:999px;border:1px solid color-mix(in srgb,var(--acc) 55%,transparent);background:rgba(255,255,255,.04);color:#eee;font:600 14px inherit;font-family:inherit;cursor:pointer;white-space:nowrap}
.bb-chip:hover{background:color-mix(in srgb,var(--acc) 18%,transparent)}
.bb-form{display:flex;gap:8px;padding:8px 12px calc(12px + env(safe-area-inset-bottom,0px))}
.bb-in{flex:1;min-width:0;height:48px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.45);color:#fff;font:16px inherit;font-family:inherit;padding:0 18px}
.bb-in::placeholder{color:#7d7d86}
.bb-send{flex:none;width:48px;height:48px;border-radius:50%;border:0;cursor:pointer;background:var(--acc);color:var(--on);display:grid;place-items:center}
.bb-send svg{width:22px;height:22px}
.bb-mic{flex:none;width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.18);cursor:pointer;background:rgba(255,255,255,.06);display:grid;place-items:center;color:#fff}
.bb-mic svg{width:22px;height:22px}
.bb-mic.rec{background:var(--acc);border-color:var(--acc);animation:bbRec 1s ease-in-out infinite}
@keyframes bbRec{50%{box-shadow:0 0 0 10px color-mix(in srgb,var(--acc) 30%,transparent)}}
@keyframes bbIn{from{opacity:0;transform:translateY(10px) scale(.97)}}
@keyframes bbDot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.bb *{animation:none!important;transition:none!important}}
`;
if(!document.getElementById('bb-css')){const s=document.createElement('style');s.id='bb-css';s.textContent=CSS;document.head.appendChild(s)}

const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
const FRAG=SH=>{const SHP=SH&&SH.glsl;return `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 R;uniform float T;
uniform float uKick,uSnare,uSnareSeed,uHat,uHatSeed,uSub,uMid,uDrop,uBuild,uKickSince;
uniform vec3 uRot,uBody,uRim,uHot,uFloor,uGlow;uniform vec4 uStyle;uniform float uTint;uniform float uMatte;uniform float uShape;uniform float uMood;uniform vec3 uMoodA,uMoodB,uMoodC;uniform vec3 uC1,uC2,uC3,uSway;uniform float uSize,uChr,uInk,uStar;uniform sampler2D uTat;
#define PI 3.14159265
mat3 rotXYZ(vec3 a){float cx=cos(a.x),sx=sin(a.x),cy=cos(a.y),sy=sin(a.y),cz=cos(a.z),sz=sin(a.z);
  return mat3(cy*cz,cy*sz,-sy, sx*sy*cz-cx*sz,sx*sy*sz+cx*cz,sx*cy, cx*sy*cz+sx*sz,cx*sy*sz-sx*cz,cx*cy);}
vec3 h31(float n){return fract(sin(vec3(n*127.1,n*311.7,n*74.7))*43758.5453);}
float disp(vec3 q){
  vec3 n=normalize(q);vec3 k=q*uStyle.y;
  float w=sin(k.x*2.7+T*1.3)*sin(k.y*3.1-T*1.1)*sin(k.z*2.3+T*.9);
  w+=.5*sin(k.x*5.3-T*2.)*sin(k.y*4.7+T*1.7)*sin(k.z*5.9+T*1.4);
  float d=w*(uStyle.x+.16*uMid);
  vec3 s=n*7.+uSnareSeed*vec3(1.7,2.3,3.1);
  float sp=max(0.,sin(s.x)*sin(s.y)*sin(s.z));
  d+=pow(sp,2.5)*uStyle.z*uSnare;
  d+=uDrop*.08*sin(q.x*11.+T*6.)*sin(q.y*9.-T*5.)*sin(q.z*10.+T*4.);
  return d;
}
float radius(){return .9+.08*uSub+.13*uKick+.1*uDrop-.05*uBuild;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float sdCap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float sdBone(vec3 p){float d=sdCap(p,vec3(-.6,0,0),vec3(.6,0,0),.25);
 d=smin(d,length(p-vec3(-.76,.23,0))-.28,.12);d=smin(d,length(p-vec3(-.76,-.23,0))-.28,.12);
 d=smin(d,length(p-vec3(.76,.23,0))-.28,.12);d=smin(d,length(p-vec3(.76,-.23,0))-.28,.12);return d;}
float sdTorusXY(vec3 p,vec2 c,float R,float r){return length(vec2(length(p.xy-c)-R,p.z))-r;}
float sdAnchor(vec3 p){
 float ring=sdTorusXY(p,vec2(0,.97),.18,.07);
 float shank=sdCap(p,vec3(0,.8,0),vec3(0,-.7,0),.17);
 float stock=sdCap(p,vec3(-.46,.58,0),vec3(.46,.58,0),.085);
 float arc=max(sdTorusXY(p,vec2(0,-.05),.72,.11),p.y+.2);
 float fl=min(sdCap(p,vec3(-.71,-.22,0),vec3(-.56,-.02,0),.1),sdCap(p,vec3(.71,-.22,0),vec3(.56,-.02,0),.1));
 float d=smin(shank,stock,.07);d=min(d,ring);d=smin(d,arc,.09);d=smin(d,fl,.06);return d;}
${SHP?`
mat2 rot2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 roz(vec3 p,float a){p.xy*=rot2(a);return p;}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float cap(vec3 p,vec3 a,vec3 b,float r){return sdCap(p,a,b,r);}
float cone(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return (length(pa-ba*h)-mix(ra,rb,h))*.9;}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/max(k1,1e-4);}
float rbox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cylx(vec3 p,float r,float h){vec2 d=vec2(length(p.yz)-r,abs(p.x)-h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
float BL(vec3 p,vec3 c,float r){vec3 q=p-c;return length(q)-r*(1.+.06*uSub+.13*uKick+.09*uDrop-.05*uBuild)-disp(q)*.7;}
${SHP}
vec3 shq(vec3 p){return rotXYZ(uSway)*p/(uSize*(1.+.02*uSub));}`:''}
float shapeSDF(vec3 q){if(uShape<.5)return length(q)-radius();float s=1.+.05*uSub+.09*uKick+.07*uDrop-.03*uBuild;float bs=uShape<1.5?1.18:1.;vec3 k=q/(s*bs);return (uShape<1.5?sdBone(k):sdAnchor(k))*s*bs;}
${SHP?`float map(vec3 p){return shp(shq(p)).x*uSize*.62;}`:`float map(vec3 p){p/=uSize;vec3 rr=uShape<.5?uRot:vec3(.06*sin(T*.7),.42*sin(T*.45),.05*sin(T*.9));vec3 q=rotXYZ(rr)*p;return (shapeSDF(q)-disp(q)*(uShape<.5?1.:.4))*.55*uSize;}`}
vec3 nrm(vec3 p){vec2 e=vec2(.002,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec3 env(vec3 d){
  float sky=smoothstep(-.2,1.,d.y);
  vec3 c=mix(vec3(.035,.03,.03),vec3(.22,.2,.2),sky);
  float strip=smoothstep(.93,.995,abs(sin(atan(d.z,d.x)*3.+uRot.y*.4)))*smoothstep(.15,.5,d.y)*smoothstep(.97,.7,d.y);
  c+=vec3(1.,.97,.92)*strip*1.7;
  float box=smoothstep(.45,.97,d.z)*smoothstep(-.5,.35,d.y)*.9;
  c+=uBody*box*(1.05+.25*uSub);
  c+=uFloor*smoothstep(.1,-.85,d.y)*(.55+.6*uSub+.9*uDrop);
  c+=uHot*pow(max(dot(d,normalize(vec3(-.45,.55,.7))),0.),40.)*2.2;
  return c;
}
vec3 studio(vec3 d){
  float az=atan(d.x,d.z),h=d.y+.26+.06*sin(az*2.5+1.)+.04*sin(az*6.+T*.3);
  vec3 sky=mix(vec3(1.,1.02,1.05),vec3(.16,.2,.28),smoothstep(.0,.5,h));sky=mix(sky,vec3(.03,.04,.07),smoothstep(.55,.85,h));sky=mix(sky,vec3(.75,.8,.9),smoothstep(.95,1.25,h));
  vec3 gr=mix(vec3(.01,.01,.014),vec3(.3,.29,.31),smoothstep(-.02,-.3,h));gr=mix(gr,vec3(.95,.93,.92),smoothstep(-.32,-.46,h)*smoothstep(-.66,-.5,h)*.75);gr=mix(gr,vec3(.06),smoothstep(-.5,-.75,h));
  vec3 c=mix(gr,sky,smoothstep(-.02,.02,h));
  c+=1.8*smoothstep(.9,.96,dot(d,normalize(vec3(-.62,.6,.5))));
  c+=smoothstep(.95,.985,dot(d,normalize(vec3(.78,.28,.6))));
  return c;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;
  float r=length(uv);
  float glow=exp(-r*r*(5.5-2.*uSub-1.6*uDrop));
  vec3 col=uGlow*glow*(.22+.35*uSub+.9*uDrop+.25*uBuild+.15*uKick);
  col+=uRim*smoothstep(.02,0.,abs(r-.30-uKickSince*1.4))*exp(-uKickSince*7.)*.55;
  ${SHP?'col*=.8*smoothstep(.5,.2,r);':''}
  float a=clamp(max(col.r,max(col.g,col.b))*.85,0.,1.);
  vec3 ro=vec3(0,0,4.5-.25*uSub-.3*uBuild);
  vec3 rd=normalize(vec3(uv,-1.45));
  float t=0.,hit=0.,md=9.;vec3 p=ro;
  for(int i=0;i<72;i++){p=ro+rd*t;float d=map(p);md=min(md,d);if(d<.0012){hit=1.;break;}t+=d;if(t>7.)break;}
  float cover=hit>0.?1.:smoothstep(.006,0.,md);
  if(cover>0.){
    vec3 n=nrm(p),q=rotXYZ(uRot)*p;
    float fres=pow(1.-max(dot(n,-rd),0.),3.5);
    vec3 rf=reflect(rd,n);
    float my=${SHP?'shp(shq(p)).y':'0.'},mt=floor(my+.5);
    vec3 B=uBody;if(uMood>.5){float h1=.5+.5*sin(q.x*2.3+q.y*1.5+T*.55),h2=.5+.5*sin(q.y*2.7-q.z*1.9-T*.42+1.3);B=mix(mix(uMoodA,uMoodB,smoothstep(.15,.85,h1)),uMoodC,smoothstep(.6,.66,h2)*.97);}
    float ob=1.;${SHP?`vec3 lq=shq(p);if(uMood>1.5){float h=lq.y+.09*sin(lq.x*3.1+T*.8)+.06*sin(lq.x*7.3-T*1.15+lq.z*3.)+.04*sin(lq.x*13.+T*.6);B=mix(uMoodA,uMoodB,smoothstep(-.62,-.3,h));B=mix(B,uMoodC,smoothstep(.3,.8,h));if(mt<.5&&my>.0){float sh=my/.44;B=mix(B,mix(uMoodB*vec3(.25,.55,.8),uMoodC,smoothstep(.3,.85,sh)),smoothstep(.0,.25,sh));}ob=smoothstep(.0,.3,dot(B,vec3(.3,.5,.2)));}
    if(uInk>.5&&mt<.5){float ik=texture(uTat,lq.xy*.4545+.5).r*smoothstep(.02,.3,n.z);float dk=1.-smoothstep(.03,.16,dot(B,vec3(.3,.5,.2)));B=mix(B,mix(vec3(.004,.006,.012),vec3(.3,.8,1.),dk),ik*.95);}`:''}
    float body=mt<.5?1.:0.;if(mt>.5)B=mt<1.5?uC1:mt<2.5?uC2:mt<3.5?uC3:vec3(.82);
    float sw=mix(1.,max(uStyle.w,uMatte),body);float tn=mix(.85,uTint,body),mz=mix(.45,uMatte,body),wz=mix(.6,uStyle.w,body);vec3 base=mix(vec3(.025,.012,.008)+B*.12*tn,B*.55,sw);
    vec3 ev=env(rf);if(body<.5)ev=mix(vec3(dot(ev,vec3(.34))),ev,.25);vec3 c=base+ev*mix(vec3(1.),B*1.15+.08,tn)*(.55+.45*fres)*(1.-.55*wz)*(1.-.94*mz);
    float dif=max(dot(n,normalize(vec3(-.4,.6,.7))),0.);
    c+=B*dif*.75*sw+B*.18*mix(1.,uMatte,body)*(.5+.5*n.y);
    c+=mix(B,uRim,body)*fres*(.55+1.1*uKick+1.*uDrop+.4*uBuild)*(1.-.6*uMatte);
    c+=body*uHot*smoothstep(.1,.5,disp(q))*(.25+uSnare*1.2+uDrop*.7)*(1.-uMatte);
    if(uChr>.5&&body>.5){
      float li=max(dif,0.);
      if(uChr<1.5){vec3 s=studio(rf);vec3 tc=B*1.15+.03;c=s*mix(tc,vec3(1.),fres*.4)*1.1+B*.05+uGlow*fres*(.25+.6*uKick);}
      else{vec3 f=floor(q*46.);float h=fract(sin(dot(f,vec3(127.1,311.7,74.7)))*43758.55);float fl=smoothstep(.93,1.,h)*pow(max(dot(n,-rd),0.),1.5)*(.35+.65*sin(h*900.+T*3.));
        float face=max(dot(n,-rd),0.);c=B*(.22+.95*li)*mix(.42,1.15,face)+B*B*.35*face;c+=(B*1.6+.25)*max(fl,0.)*.8;c+=mix(vec3(.1),vec3(.8),smoothstep(-.3,.8,rf.y))*(.04+.5*fres)+vec3(.5)*smoothstep(.93,.98,dot(rf,normalize(vec3(.7,.35,.62))))+vec3(1.)*pow(max(dot(rf,normalize(vec3(-.4,.6,.7))),0.),60.)*.9+uRim*uKick*.25*fres;}
    }
    if(ob<1.&&body>.5)c=mix(c*c*.35+c*.22,c,max(ob,smoothstep(.12,.4,B.b)));
    if(mt>4.5)c=studio(rf)*.92+vec3(.05)+uGlow*fres*.3;
    col=mix(col,c,cover);a=max(a,cover);
  }
  for(int i=0;i<26;i++){
    vec3 h=h31(float(i)*7.13+uHatSeed*1.37);
    if(h.z>.5)continue;
    float ang=h.x*6.2832,rad=.34+.12*h.y+.06*uKick;
    vec2 sp=vec2(cos(ang),sin(ang))*rad;vec2 dir=normalize(sp);vec2 d=uv-sp;
    float along=dot(d,dir),across=length(d-dir*along);
    vec3 sc;if(uStar>.5){float sr=.016+.016*h.y;vec2 ad=abs(d)/vec2(sr*.74,sr);float f=pow(ad.x,.56)+pow(ad.y,.56);sc=vec3(1.)*smoothstep(1.04,.9,f)*min(1.,uHat*1.4);}else sc=uHot*exp(-dot(d,d)*9000.)*1.4*uHat;
    col+=sc;a=max(a,clamp(max(sc.r,sc.g),0.,1.));
  }
  col=col/(1.+col*.42);
  col=pow(max(col,0.),vec3(.4545));
  float edge=${SHP?'1.-smoothstep(.465,.5,max(abs(uv.x),abs(uv.y)))':'uShape<.5?1.-smoothstep(.34,.49,r):1.-smoothstep(.45,.5,r)'};${SHP?'a=mix(a*smoothstep(.5,.38,r),a,cover);':''}
  o=vec4(col*edge,a*edge);
}`};
const lin=h=>{h=String(h).replace('#','');return [0,2,4].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2))};
const STYLE={chrome:[.045,1,.6,0],glossy:[.06,.9,.3,0],bubbly:[.09,.6,.15,0],porcelain:[.04,1.1,.45,1]};

let ACTX=null,MASTER,VOICE,SFX,ANALYSER;
function audio(){
  if(!ACTX){
    const C=window.AudioContext||window.webkitAudioContext;ACTX=new C();
    MASTER=ACTX.createGain();MASTER.connect(ACTX.destination);
    VOICE=ACTX.createGain();ANALYSER=ACTX.createAnalyser();ANALYSER.fftSize=1024;VOICE.connect(ANALYSER);ANALYSER.connect(MASTER);
    SFX=ACTX.createGain();SFX.gain.value=.55;SFX.connect(MASTER);
  }
  if(ACTX.state==='suspended')ACTX.resume();
  return ACTX;
}
const BUF={};
function load(url){
  if(!BUF[url])BUF[url]=(window.BIZGET?BIZGET(url):fetch(url).then(r=>{if(!r.ok)throw new Error(url);return r.arrayBuffer()})).then(ab=>new Promise((res,rej)=>{const p=audio().decodeAudioData(ab,res,rej);if(p&&p.then)p.then(res,rej)}));
  return BUF[url];
}
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hex=a=>'#'+a.map(v=>Math.round(clamp(v)*255).toString(16).padStart(2,'0')).join('');
function displayText(t){return t.replace('hwy80bodyshop at gmail dot com','hwy80bodyshop@gmail.com').replace('G and S','G&S')}

/* ---------- background particles ---------- */
function sprite(r,stops){const c=document.createElement('canvas');c.width=c.height=r*2;const g=c.getContext('2d');const gr=g.createRadialGradient(r,r,0,r,r,r);stops.forEach(([o,col])=>gr.addColorStop(o,col));g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);return c}
/* The sparkle, exactly like the emoji: four points, sides that curve in, tall and upright. Moose's star. Never draw it as crossed lines. */
function twinkle(g,x,y,r){const w=r*.74;g.beginPath();g.moveTo(x,y-r);[[1,-1],[1,1],[-1,1],[-1,-1]].forEach(([a,b],i)=>{if(i%2)g.bezierCurveTo(x+a*w*.27,y+b*r*.12,x+a*w*.13,y+b*r*.33,x,y+b*r);else g.bezierCurveTo(x+a*w*.13,y+b*r*.33,x+a*w*.27,y+b*r*.12,x+a*w,y)});g.closePath();g.lineJoin='round';g.lineWidth=r*.09;g.fill();g.stroke()}
function twinkleSprite(col){col=col||'#fff';const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=g.strokeStyle=col;g.shadowColor=col==='#fff'?'rgba(255,255,255,.75)':'transparent';g.shadowBlur=col==='#fff'?22:0;twinkle(g,128,128,98);g.shadowBlur=0;twinkle(g,128,128,98);return c}
function Particles(kind,look){
  kind=kind||'stars';const R=Math.random,P=[];const white=kind==='wembers';if(white)kind='embers';
  const acc=look.accent,acc2=look.accent2;
  const S={
    embers:white?[sprite(32,[[0,'rgba(255,255,255,1)'],[.14,'rgba(255,255,255,.8)'],[.4,'rgba(255,240,240,.22)'],[1,'rgba(255,255,255,0)']]),sprite(32,[[0,'rgba(255,255,255,.85)'],[.2,'rgba(255,235,235,.45)'],[1,'rgba(255,220,220,0)']])]:[sprite(32,[[0,'rgba(255,250,210,1)'],[.12,'rgba(255,214,80,.95)'],[.35,'rgba(255,120,0,.45)'],[1,'rgba(255,40,0,0)']]),sprite(32,[[0,'rgba(255,200,120,.95)'],[.16,'rgba(255,90,0,.8)'],[.45,'rgba(220,20,10,.35)'],[1,'rgba(150,0,0,0)']])],
    soft:[sprite(64,[[0,'rgba(255,240,220,.22)'],[.5,'rgba(255,230,200,.08)'],[1,'rgba(255,220,180,0)']])],
    ink:look.smoke?[sprite(64,[[0,look.smoke+'48'],[.5,look.smoke+'1a'],[1,look.smoke+'00']])]:[sprite(64,[[0,'rgba(200,10,20,.28)'],[.5,'rgba(140,0,10,.1)'],[1,'rgba(80,0,0,0)']])]
  };
    const N={embers:150,road:0,none:0,snow:80,hearts:26,notes:24,bubbles:38,steam:26,ink:22,leaves:34,confetti:60,stars:30,spray:70}[kind]||60;
  for(let i=0;i<N;i++)P.push({x:R(),y:R(),s:R(),v:.3+R(),ph:R()*6.28,rot:R()*6.28,c:R()});
  if(kind==='stars'){S.tw=twinkleSprite(look.star);P.forEach((p,i)=>{p.x=(.5+i*.618034)%1;p.y=(i+.3+.4*R())/N*1.16-.08;p.s=(i*.754878)%1>.34?.1+.4*R():.62+.38*R()})}
  const leafCols=['#4f9e2f','#7bd84a','#2f7a24','#a6e06a'];
  const confCols=[acc,acc2,'#ffffff','#e8121b'];
  return function draw(g,W,H,t,dt,boost){
    g.clearRect(0,0,W,H);
    if(kind==='road'){
      const vx=W/2,vy=H*.18;g.save();
      for(let lane=-2;lane<=2;lane++){
        for(let k=0;k<14;k++){
          let z=((k/14)+t*.18*(1+boost))%1;const z2=z+.035;
          const y1=vy+(H-vy)*z*z,y2=vy+(H-vy)*z2*z2,x1=vx+lane*W*.42*z*z,x2=vx+lane*W*.42*z2*z2;
          g.strokeStyle=lane===0?acc:'rgba(255,255,255,.55)';g.globalAlpha=(lane===0?.5:.22)*z;g.lineWidth=1+7*z*z;
          g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
        }
      }
      g.globalAlpha=1;const gr=g.createLinearGradient(0,vy,0,vy+H*.25);gr.addColorStop(0,'rgba(0,0,0,.9)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,vy-40,W,H*.3);g.restore();return;
    }
    g.globalCompositeOperation=look.light||/leaves|confetti|hearts|notes/.test(kind)?'source-over':'lighter';
    for(const p of P){
      if(kind==='embers'){
        p.y-=dt*(.05+.1*p.v)*(1+.8*boost);if(p.y<-.05){p.y=1.05;p.x=R()}
        const x=(p.x+Math.sin(t*.7+p.ph)*.03)*W,y=p.y*H,s=(3+9*p.s*p.s)*(W/900+.6);
        g.globalAlpha=clamp((.45+.45*Math.sin(t*6+p.ph))*Math.min(1,p.y*2.5));g.drawImage(S.embers[p.c>.5?1:0],x-s,y-s,s*2,s*2);
      }else if(kind==='bubbles'){
        p.y-=dt*(.03+.05*p.v)*(1+boost);if(p.y<-.1){p.y=1.1;p.x=R()}
        const x=(p.x+Math.sin(t*1.2+p.ph)*.02)*W,y=p.y*H,r=(4+18*p.s)*(W/900+.5);
        g.globalAlpha=.5*Math.min(1,p.y*3);g.strokeStyle=p.c>.5?acc:'#ffffff';g.lineWidth=1.3;g.beginPath();g.arc(x,y,r,0,7);g.stroke();
        g.globalAlpha=.6*Math.min(1,p.y*3);g.fillStyle='#fff';g.beginPath();g.arc(x-r*.35,y-r*.35,r*.18,0,7);g.fill();
      }else if(kind==='steam'||kind==='ink'){
        p.y-=dt*(.02+.03*p.v)*(1+.6*boost);if(p.y<-.2){p.y=1.2;p.x=R()}
        const x=(p.x+Math.sin(t*.4+p.ph)*.06)*W,y=p.y*H,s=(60+120*p.s)*(W/900+.5);
        g.globalAlpha=Math.min(1,p.y*1.5)*(kind==='ink'?.9:.8);g.drawImage(kind==='ink'?S.ink[0]:S.soft[0],x-s,y-s,s*2,s*2);
        if(kind==='ink'&&p.c>.6){g.globalAlpha=.7;g.fillStyle='#fff';g.fillRect(x,y,1.5,1.5)}
      }else if(kind==='stars'){
        p.y-=dt*(.011+.002*p.v)*(1+.6*boost);if(p.y<-.08)p.y=1.08;
        const x=(p.x+Math.sin(t*.25+p.ph)*.02)*W,y=p.y*H,big=p.s>.55,s=(big?17+30*(p.s-.55):7+9*p.s)*(W/900+.6),q=S.tw;
        const put=(ox,oy,k,h)=>{const w=.5+.5*Math.sin(t*(1+p.v)+p.ph+h),r=s*k*(.5+.5*w)*(1+.25*boost)*1.3;g.globalAlpha=clamp((.78+.22*w)*Math.min(1,p.y*8+.64));g.drawImage(q,x+ox*s-r,y+oy*s-r,r*2,r*2)};
        put(0,0,1,0);if(big){put(-.78,-.72,.36,2);put(-1.1,.5,.5,4)}
      }else if(kind==='spray'){
        const cols=look.sprayCols||['#ff3b2f','#a35cff','#7dff3a','#5b8fdb'];
        p.y-=dt*(.012+.025*p.v)*(1+.8*boost);if(p.y<-.05){p.y=1.05;p.x=R()}
        const x=(p.x+Math.sin(t*.5+p.ph)*.03)*W,y=p.y*H,s=(2+10*p.s*p.s)*(W/900+.6);
        g.globalAlpha=(.35+.4*Math.sin(t*2+p.ph)**2)*Math.min(1,p.y*2.5);g.fillStyle=cols[Math.floor(p.c*cols.length)%cols.length];
        g.beginPath();g.arc(x,y,s,0,7);g.fill();g.globalAlpha*=.25;g.beginPath();g.arc(x,y,s*2.6,0,7);g.fill();
      }else if(kind==='snow'){
        p.y+=dt*(.02+.05*p.v)*(1+.6*boost);if(p.y>1.05){p.y=-.05;p.x=R()}
        const x=(p.x+Math.sin(t*.6+p.ph)*.04)*W,y=p.y*H,s=(1+4*p.s*p.s)*(W/900+.6);g.globalAlpha=.35+.5*p.c;g.fillStyle='#fff';g.beginPath();g.arc(x,y,s,0,7);g.fill();
      }else if(kind==='hearts'||kind==='notes'){
        p.y-=dt*(.025+.05*p.v)*(1+boost);if(p.y<-.1){p.y=1.1;p.x=R()}
        const x=(p.x+Math.sin(t*.8+p.ph)*.03)*W,y=p.y*H,s=(5+11*p.s)*(W/900+.6);g.save();g.translate(x,y);g.rotate(Math.sin(t*1.1+p.ph)*.35);g.globalAlpha=(.35+.4*p.c)*Math.min(1,Math.max(0,p.y*3));g.fillStyle=p.c>.6?'#fff':p.c>.3?acc2:acc;
        g.beginPath();if(kind==='hearts'){g.moveTo(0,s*.9);g.bezierCurveTo(-s*1.5,-s*.1,-s*.8,-s*1.1,0,-s*.35);g.bezierCurveTo(s*.8,-s*1.1,s*1.5,-s*.1,0,s*.9);g.fill()}
        else{g.ellipse(-s*.35,s*.75,s*.5,s*.36,-.4,0,7);g.fill();g.fillRect(s*.02,-s,s*.16,s*1.75);g.beginPath();g.moveTo(s*.02,-s);g.quadraticCurveTo(s*.95,-s*.6,s*.6,s*.2);g.quadraticCurveTo(s*.7,-s*.3,s*.02,-s*.45);g.fill()}
        g.restore();
      }else if(kind==='leaves'){
        p.y+=dt*(.025+.04*p.v)*(1+boost);if(p.y>1.1){p.y=-.1;p.x=R()}
        const x=(p.x+Math.sin(t*.9+p.ph)*.05)*W,y=p.y*H,s=(5+9*p.s)*(W/900+.6);p.rot+=dt*(p.c-.5)*2;
        g.save();g.translate(x,y);g.rotate(p.rot+Math.sin(t+p.ph)*.6);g.globalAlpha=.55;g.fillStyle=leafCols[Math.floor(p.c*4)];
        g.beginPath();g.ellipse(0,0,s,s*.45,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();g.moveTo(-s,0);g.lineTo(s,0);g.stroke();g.restore();
      }else if(kind==='confetti'){
        p.y+=dt*(.05+.08*p.v)*(1+boost*1.5);if(p.y>1.05){p.y=-.05;p.x=R()}
        const x=(p.x+Math.sin(t*1.5+p.ph)*.03)*W,y=p.y*H,s=(3+5*p.s)*(W/900+.6);p.rot+=dt*(2+p.v*4);
        g.save();g.translate(x,y);g.rotate(p.rot);g.scale(1,Math.cos(p.rot*1.7));g.globalAlpha=.55;g.fillStyle=confCols[Math.floor(p.c*4)];g.fillRect(-s,-s*.5,s*2,s);g.restore();
      }
    }
    g.globalAlpha=1;g.globalCompositeOperation='source-over';
  };
}
function turboSVG(){
  let b='';for(let i=0;i<9;i++){const a=i*40;b+=`<path d="M0 -14 C 18 -26, 38 -30, 46 -52" transform="rotate(${a})" />`}
  return `<svg viewBox="-60 -60 120 120"><g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><circle r="56" stroke-width="2"/><circle r="12"/>${b}</g></svg>`;
}

/* ---------- mount ---------- */
function mount(root,cfg,opt){
  opt=opt||{};const base=opt.base||'';const L=cfg.look;
  root.innerHTML='';
  const el=document.createElement('div');el.className='bb'+(opt.stageOnly?' solo':'');
  const paint=()=>{const s=el.style,lm=lin(L.accent);s.setProperty('--bg',L.bg);s.setProperty('--acc',L.accent);s.setProperty('--acc2',L.accent2);s.setProperty('--glow',hex(L.glow)+'66');s.setProperty('--on',.2126*lm[0]+.7152*lm[1]+.0722*lm[2]>.3?'#0a0a0a':'#fff')};paint();
  el.innerHTML=`
  <div class="bb-stage">
    <canvas class="fx"></canvas><div class="bb-glow"></div>
    <div class="bb-extra"></div>
    ${L.logo?`<img class="bb-logo" src="${base+L.logo}" alt="">`:''}
    <div class="bb-blob"><canvas></canvas><svg viewBox="0 0 620 620" aria-hidden="true"><defs><filter id="ao-${cfg.id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter></defs>
      <rect class="aoL" fill="rgba(40,10,0,.5)" filter="url(#ao-${cfg.id})"/><rect class="aoR" fill="rgba(40,10,0,.5)" filter="url(#ao-${cfg.id})"/><rect class="eL" fill="#000"/><rect class="eR" fill="#000"/><g class="wr"></g></svg></div><button class="bb-up" type="button" aria-label="Open ${esc(cfg.name)} full screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></button>
    <button class="bb-start" type="button" aria-label="Start talking to ${esc(cfg.name)}"><span>▶ Tap to meet ${esc(cfg.name.replace(/^Your /,'your '))}</span></button>
  </div>
  <div class="bb-chat">
    <div class="bb-head"><div class="bb-av"></div><div><div class="bb-nm">${esc(cfg.name)}</div><div class="bb-biz">${esc(cfg.business)} assistant</div></div>
      <div class="bb-st"><i></i><span>Online</span></div><button class="bb-snd" type="button" title="Sound">All on</button></div>
    <div class="bb-msgs" aria-live="polite"></div>
    <div class="bb-chips"></div>
    <form class="bb-form"><button class="bb-mic" type="button" aria-label="Tap to talk" title="Tap to talk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><input class="bb-in" type="text" placeholder="Ask ${esc(cfg.name)} anything…" aria-label="Message ${esc(cfg.name)}" autocomplete="off" enterkeyhint="send"><button class="bb-send" type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg></button></form>
  </div><button class="bb-x" type="button">Close</button>`;
  root.appendChild(el);
  const $=s=>el.querySelector(s);
  const stage=$('.bb-stage'),fx=$('canvas.fx'),fg=fx.getContext('2d'),blob=$('.bb-blob'),cv=blob.querySelector('canvas');
  const msgs=$('.bb-msgs'),chips=$('.bb-chips'),form=$('.bb-form'),input=$('.bb-in'),st=$('.bb-st'),stT=st.querySelector('span'),snd=$('.bb-snd');
  let drawFx=Particles(L.particles,L),fxKey=L.particles+L.accent+L.accent2;
  // extras
  const extra=$('.bb-extra');let turbos=[];
  if(L.extra==='turbos'){
    extra.innerHTML=`<div style="position:absolute;right:-6%;top:-8%;width:38%;aspect-ratio:1;color:${L.accent};opacity:.13">${turboSVG()}</div><div style="position:absolute;left:-10%;bottom:-12%;width:46%;aspect-ratio:1;color:${L.accent2};opacity:.09">${turboSVG()}</div>`;
    turbos=[...extra.querySelectorAll('svg')];
  }
  // chips
  chips.innerHTML=(cfg.tricks===false?cfg.chips:[...cfg.chips,...(cfg.song?[['Play your song','_song']]:[]),['Dance!','_dance']]).map(([t,id])=>`<button class="bb-chip" type="button" data-id="${esc(id)}">${esc(t)}</button>`).join('');

  /* ---- GL ---- */
  const shapeOf=k=>(window.BIZSHAPES||{})[k]||(window.BIZSPECIAL||{})[k];let SH=shapeOf(L.shape);
  const gl=cv.getContext('webgl2',{premultipliedAlpha:true,alpha:true,antialias:false});
  let U={},prog;const PROGS={};
  function build(){
    if(!gl)return;const key=SH&&SH.glsl?SH.id:'';
    if(!PROGS[key]){
      const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
      const g=gl.createProgram();gl.bindAttribLocation(g,0,'p');gl.attachShader(g,sh(gl.VERTEX_SHADER,VS));gl.attachShader(g,sh(gl.FRAGMENT_SHADER,FRAG(SH)));gl.linkProgram(g);
      const u={};['R','T','uKick','uSnare','uSnareSeed','uHat','uHatSeed','uSub','uMid','uDrop','uBuild','uKickSince','uRot','uBody','uRim','uHot','uFloor','uGlow','uStyle','uTint','uMatte','uShape','uMood','uMoodA','uMoodB','uMoodC','uC1','uC2','uC3','uSway','uSize','uChr','uInk','uStar','uTat'].forEach(n=>u[n]=gl.getUniformLocation(g,n));
      PROGS[key]=[g,u];
    }
    [prog,U]=PROGS[key];gl.useProgram(prog);
  }
  if(gl){
    build();
    const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.clearColor(0,0,0,0);
  }
  /* tattoos: a picture of the ink, wrapped onto the face */
  let TAT=null;if(gl&&L.tattoo){const im=new Image();im.onload=()=>{if(dead)return;const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);TAT=t};im.src=base+L.tattoo}
  let size=300,scale=Math.min(window.devicePixelRatio||1,1.5);
  function layout(){
    const w=el.clientWidth,h=el.clientHeight;el.classList.toggle('wide',w>h*1.15&&w>720);el.classList.toggle('short',h<760);
    const sw=stage.clientWidth,sh=stage.clientHeight;
    fx.width=Math.round(sw*Math.min(devicePixelRatio||1,2));fx.height=Math.round(sh*Math.min(devicePixelRatio||1,2));
    const hat=L.wear&&L.wear.hat;size=Math.round((L.logo?Math.min(sw*.8,sh*.8):Math.min(sw*.98,sh*1.02))*(hat?.84:1)*(L.scale||1));blob.style.width=blob.style.height=size+'px';
    blob.style.top=(L.logo?64:hat?57:52)+'%';
    if(gl){cv.width=Math.round(size*scale);cv.height=Math.round(size*scale);gl.viewport(0,0,cv.width,cv.height)}
  }
  const ro=new ResizeObserver(layout);ro.observe(el);ro.observe(stage);layout();

  /* ---- state ---- */
  const S={state:'idle',kick:0,kickSince:9,sub:.2,mid:.2,build:0,snare:0,snSeed:0,hat:0,hatSeed:0,drop:0,rot:[.3,0,0],vs:0,vPrev:0,listenUntil:0,happy:-9,pop:-9,spool:0,spoolAcc:0,blinkAt:2+Math.random()*3};
  let MICAN=null,MICREC=null,micStream=null,chunks=[],HIST=[];
  let busy=false,started=false,sndMode=0,thinkSrc=null,thinkGain=null,raf=0,last=performance.now(),t0=last,dead=false;
  const td=new Uint8Array(1024);
  function setState(s){S.state=s;const map={idle:'Online',listening:'Listening…',thinking:'Thinking…',speaking:'Talking…'};stT.textContent=map[s];st.classList.toggle('busy',s==='thinking'||s==='speaking')}
  function snareHit(a){S.snare=Math.max(S.snare,a||.8);S.snSeed++}

  function frame(now){
    if(dead)return;raf=requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
    // voice level
    let v=0;if(MICAN&&MICREC&&S.state==='listening'){MICAN.getByteTimeDomainData(td);let s=0;for(let i=0;i<td.length;i++){const x=(td[i]-128)/128;s+=x*x}v=clamp(Math.sqrt(s/td.length)*7)}else if(S.state==='speaking'&&audio()&&ANALYSER){ANALYSER.getByteTimeDomainData(td);let s=0;for(let i=0;i<td.length;i++){const x=(td[i]-128)/128;s+=x*x}v=clamp(Math.sqrt(s/td.length)*5.2);if(S.fake)v=clamp(.42+.34*Math.sin(t*15.7)*Math.sin(t*4.3)+.26*Math.sin(t*27.1))}
    S.vs=Math.max(v,S.vs*Math.exp(-dt*9));
    if(v>.72&&S.vPrev<=.72){S.hatSeed++;S.hat=1}S.vPrev=v;S.hat*=Math.exp(-dt*10);
    const target=Math.pow(S.vs,1.3)*.85;
    if(target>S.kick+.05)S.kickSince=0;else S.kickSince+=dt;
    S.kick=Math.max(target,S.kick*Math.exp(-dt*11));
    if(S.state==='listening'&&now>S.listenUntil&&!MICREC)setState('idle');
    const sp=S.state==='speaking',th=S.state==='thinking',li=S.state==='listening';
    S.sub+=((sp?.55:th?.35:li?.3:.18)+.08*Math.sin(t*1.7)-S.sub)*(1-Math.exp(-dt*5));
    S.mid+=((sp?.55:th?.75:.2)-S.mid)*(1-Math.exp(-dt*4));
    S.build+=((th?.55:0)-S.build)*(1-Math.exp(-dt*5));
    S.snare*=Math.exp(-dt*6);S.drop*=Math.exp(-dt*1.4);
    S.spool+=((th?1:sp?.4:.08)-S.spool)*(1-Math.exp(-dt*(th?2:1.2)));
    const spd=.22+.4*S.sub+1.3*S.build+1.6*S.drop;
    S.rot[0]+=dt*spd*.3;S.rot[1]+=dt*spd*(1+S.kick*1.5);S.rot[2]+=dt*spd*.18;
    // bg
    drawFx(fg,fx.width,fx.height,t,dt,S.build*.6+S.drop+S.kick*.3);
    turbos.forEach((s,i)=>{s.style.transform=`rotate(${(i?-1:1)*(t*40+S.spoolAcc)}deg)`});
    S.spoolAcc+=dt*S.spool*900;
    // gl
    if(gl){
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,t);
      gl.uniform1f(U.uKick,S.kick);gl.uniform1f(U.uKickSince,Math.min(S.kickSince,9));gl.uniform1f(U.uSnare,S.snare);gl.uniform1f(U.uSnareSeed,S.snSeed);
      gl.uniform1f(U.uHat,S.hat);gl.uniform1f(U.uHatSeed,S.hatSeed);gl.uniform1f(U.uSub,S.sub);gl.uniform1f(U.uMid,S.mid);
      gl.uniform1f(U.uDrop,S.drop);gl.uniform1f(U.uBuild,S.build);gl.uniform3f(U.uRot,...S.rot);
      gl.uniform3f(U.uBody,...L.body);gl.uniform3f(U.uRim,...L.rim);gl.uniform3f(U.uHot,...L.hot);gl.uniform3f(U.uFloor,...L.floor);gl.uniform3f(U.uGlow,...L.glow);
      gl.uniform4f(U.uStyle,...(STYLE[L.style]||STYLE.glossy));gl.uniform1f(U.uTint,L.tint==null?.7:L.tint);gl.uniform1f(U.uMatte,L.matte?1:0);gl.uniform1f(U.uShape,SH?0:({bone:1,anchor:2})[L.shape]||0);gl.uniform3f(U.uC1,...lin(L.c1||SH&&SH.c1||'#ffffff'));gl.uniform3f(U.uC2,...lin(L.c2||SH&&SH.c2||'#888888'));gl.uniform3f(U.uC3,...(SH&&SH.c3?lin(SH.c3):[.018,.016,.016]));S.sw=[.05*Math.sin(t*.7),.22*Math.sin(t*.45),.04*Math.sin(t*.9)];gl.uniform3f(U.uSway,...S.sw);gl.uniform1f(U.uSize,L.size||1);gl.uniform1f(U.uChr,L.chr||0);gl.uniform1f(U.uMood,L.mood?(L.fade?2:1):0);gl.uniform1f(U.uInk,TAT?1:0);gl.uniform1f(U.uStar,/embers/.test(L.particles)?0:1);gl.uniform1i(U.uTat,0);{const M=L.mood||[[0,0,0],[0,0,0],[0,0,0]];gl.uniform3f(U.uMoodA,...M[0]);gl.uniform3f(U.uMoodB,...M[1]);gl.uniform3f(U.uMoodC,...M[2])}
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    eyes(t,now);
  }
  /* ---- wardrobe ---- */
  const wr=blob.querySelector('.wr');let worn='',wg={};
  function dress(){const W=window.BIZWEAR,w=L.wear,k=W&&w?[w.hat,w.face,w.low].join():'';if(k===worn)return;worn=k;wg={};wr.innerHTML=W&&W.any(w)?`<defs>${W.defs()}</defs>`+['low','face','hat'].map(x=>w[x]?`<g data-w="${x}">${W.art(x,w[x])}</g>`:'').join(''):'';wr.querySelectorAll('[data-w]').forEach(g=>wg[g.dataset.w]=g)}
  function wearAt(x,y,k,t){if(!worn)return;const pulse=1+.05*(S.sub-.2)+.09*S.kick+.08*S.drop,tilt=Math.sin(t*1.1)*1.6;
    if(wg.face)wg.face.setAttribute('transform',`translate(${x} ${y}) scale(${k*(1+.06*S.kick)})`);
    if(wg.low)wg.low.setAttribute('transform',`translate(${x} ${y+S.vs*7*k}) scale(${k} ${k*(1+.1*S.vs)})`);
    if(wg.hat){const [up,z]=BIZWEAR.sit(L.shape||'round'),f=SH&&SH.eyes?1:1;wg.hat.setAttribute('transform',`translate(${x+(x-310)*.12} ${y-up*pulse*f-S.kick*14}) rotate(${tilt+S.kick*4}) scale(${z})`)}}
  const E=cfg.eyes;const eL=blob.querySelector('.eL'),eR=blob.querySelector('.eR'),aL=blob.querySelector('.aoL'),aR=blob.querySelector('.aoR');
  function setEye(e,a,cx,cy,w,h){const r=Math.min(E.r*(w/E.w),w/2,h/2);for(const n of [e,a]){n.setAttribute('x',cx-w/2);n.setAttribute('y',cy-h/2);n.setAttribute('width',w);n.setAttribute('height',h);n.setAttribute('rx',r)}const k=(E.tilt||0)*(e===eL?1:-1);e.setAttribute('transform',`rotate(${k} ${cx} ${cy})`);a.setAttribute('transform',`translate(0 5) rotate(${k} ${cx} ${cy})`);if(e._c!==E.col){e._c=E.col;e.setAttribute('fill',E.col||'#000')}}
  function eyes(t,now){
    let s=1+.025*Math.sin(t*1.6),sx=1,sy=1;const cool=E.mood==='cool';
    s*=1+(cool?.1:.16)*S.kick;
    if(S.state==='listening')s*=cool?1.05:1.1;
    sy*=1-(cool?.06:.12)*S.build;sx*=1+(cool?.04:0)*S.build;
    const hp=clamp((t-S.happy)/.25)*(1-clamp((t-S.happy-1)/.4));if(hp>0){sy*=1-(cool?.25:.32)*hp;sx*=1+.08*hp}
    const pa=t-S.pop;if(pa>=0&&pa<.35)s*=1+.2*Math.sin(Math.PI*pa/.35);
    if(t>S.blinkAt){const a=(t-S.blinkAt)/.16;if(a>1)S.blinkAt=t+2.5+Math.random()*4;else sy*=Math.max(.08,Math.abs(Math.cos(a*Math.PI)))}
    const surf=1+.08*S.sub+.12*S.kick+.1*S.drop,w=E.w*s*sx,h=E.h*s*sy,gap=E.gap*surf,cy=310+E.y*surf+Math.sin(t*1.1)*2,wob=Math.sin(t*1.3)*2;
    if(SH&&SH.eyes||(L.size||1)!==1){const f=SH&&SH.eyes||[0,0,1,.9],z=L.size||1,[a,b,c]=S.sw||[0,0,0],cx=Math.cos(a),sx2=Math.sin(a),cyy=Math.cos(b),syy=Math.sin(b),cz=Math.cos(c),sz=Math.sin(c);
      const q=[f[0]*z,f[1]*z,f[3]*z],d=(u)=>u[0]*q[0]+u[1]*q[1]+u[2]*q[2],rot=!!SH;const P=rot?[d([cyy*cz,cyy*sz,-syy]),d([sx2*syy*cz-cx*sz,sx2*syy*sz+cx*cz,sx2*cyy]),d([cx*syy*cz+sx2*sz,cx*syy*sz-sx2*cz,cx*cyy])]:q;
      const cam=4.5-.25*S.sub-.3*S.build,k=899/(cam-P[2]),ex=310+P[0]*k,k2=f[2]*z*3.6/(cam-P[2]),ey=310-P[1]*k+E.y*k2*.5,br=1+.1*S.kick;
      setEye(eL,aL,ex-E.gap*k2*br,ey,w*k2,h*k2);setEye(eR,aR,ex+E.gap*k2*br,ey,w*k2,h*k2);wearAt(ex,ey,k2,t);return}
    setEye(eL,aL,310-gap+wob*.3,cy+wob*.2,w,h);setEye(eR,aR,310+gap+wob*.3,cy-wob*.2,w,h);wearAt(310+wob*.3,310-12+Math.sin(t*1.1)*2,1,t);
  }
  dress();raf=requestAnimationFrame(frame);

  /* ---- chat ---- */
  function scroll(){msgs.scrollTop=msgs.scrollHeight}
  function addUser(text){const d=document.createElement('div');d.className='bb-m u';d.textContent=text;msgs.appendChild(d);scroll()}
  function addDots(){const d=document.createElement('div');d.className='bb-m b bb-dots';d.innerHTML='<span></span><span></span><span></span>';msgs.appendChild(d);scroll();return d}
  function addBot(text,acts){
    const d=document.createElement('div');d.className='bb-m b';
    d.innerHTML=text.split(/(\s+)/).map(w=>/\s+/.test(w)?w:`<span class="w">${esc(w)}</span>`).join('');
    if(acts&&acts.length){const a=document.createElement('div');a.className='bb-acts';
      a.innerHTML=acts.map(x=>`<a class="bb-act" href="${esc(x.href)}" ${/^https?:/.test(x.href)?'target="_blank" rel="noopener"':''}>${esc(x.label)}</a>`).join('');
      a.style.display='none';d.appendChild(a);
      a.querySelectorAll('a').forEach(l=>{if(l.getAttribute('href').startsWith('#'))l.addEventListener('click',e=>{const x=document.querySelector(l.getAttribute('href'));if(x){e.preventDefault();x.scrollIntoView({behavior:'smooth'})}})});
    }
    msgs.appendChild(d);scroll();return d;
  }
  function reveal(d,dur){
    const ws=[...d.querySelectorAll('.w')];const step=Math.max(40,dur*920/Math.max(1,ws.length));
    ws.forEach((w,i)=>setTimeout(()=>{w.classList.add('on');if(i%4===0)scroll()},i*step));
    setTimeout(()=>{const a=d.querySelector('.bb-acts');if(a){a.style.display='flex';scroll()}},ws.length*step+100);
  }
  function startThink(){
    if(sndMode!==0)return;const url=`${base}sfx/${cfg.thinkId||cfg.sfxId||cfg.audioId||cfg.id}_think.mp3`;
    load(url).then(b=>{if(S.state!=='thinking')return;const c=audio();thinkSrc=c.createBufferSource();thinkSrc.buffer=b;thinkSrc.loop=true;thinkGain=c.createGain();thinkGain.gain.setValueAtTime(0,c.currentTime);thinkGain.gain.linearRampToValueAtTime(.8,c.currentTime+.25);thinkSrc.connect(thinkGain);thinkGain.connect(SFX);thinkSrc.start()}).catch(()=>{});
  }
  function stopThink(){if(thinkSrc){const c=ACTX;try{thinkGain.gain.cancelScheduledValues(c.currentTime);thinkGain.gain.setValueAtTime(thinkGain.gain.value,c.currentTime);thinkGain.gain.linearRampToValueAtTime(0,c.currentTime+.18);thinkSrc.stop(c.currentTime+.2)}catch(e){}thinkSrc=null}}
  function signOff(){
    if(sndMode!==0||cfg.noEnd)return;const url=`${base}sfx/${cfg.sfxId||cfg.audioId||cfg.id}_end${Math.floor(Math.random()*3)}.mp3`;
    load(url).then(b=>{const c=audio(),s=c.createBufferSource();s.buffer=b;s.connect(SFX);s.start();snareHit(.6)}).catch(()=>{});
  }
  let vsrc=null,cut=null;
  function shush(){stopThink();try{vsrc&&vsrc.stop()}catch(e){}vsrc=null;if(cut){cut(1);cut=null}}
  async function say(key,text,acts,thinkMs,bufIn){
    busy=true;const halt=new Promise(r=>cut=r);
    const url=cfg.clip?cfg.clip(key):`${base}audio/${cfg.audioId||cfg.id}/${key}.mp3`;const bufP=bufIn!==undefined?Promise.resolve(bufIn):cfg.speak?Promise.reject(0):load(url);bufP.catch(()=>{});
    let dots=null;
    if(thinkMs){setState('thinking');startThink();dots=addDots();await new Promise(r=>setTimeout(r,thinkMs))}
    let buf=null;try{buf=await bufP}catch(e){if(cfg.speak&&LIVE.ready()){try{buf=await LIVE.voice(cfg,text);if(buf instanceof ArrayBuffer)buf=await decode(buf)}catch(x){buf=null}if(dead)return}else if((cfg.clip||cfg.speak)&&LIVE.device)buf=LIVE.device(cfg,text)}
    stopThink();if(dots)dots.remove();
    const d=addBot(displayText(text),acts);setState('speaking');S.happy=(performance.now()-t0)/1000;
    let dur=Math.max(1.5,text.split(' ').length*.32);
    let ext=null;
    if(buf&&buf.play){if(sndMode<2){S.fake=true;vsrc=buf.stop?buf:null;ext=Promise.resolve(buf.play()).catch(()=>{})}}
    else if(buf&&sndMode<2){const c=audio(),s=c.createBufferSource();s.buffer=buf;s.connect(VOICE);s.start();vsrc=s;dur=buf.duration}
    reveal(d,dur);
    const nap=ms=>new Promise(r=>setTimeout(r,ms));
    const was=await Promise.race([halt,ext?Promise.all([nap(dur*500),Promise.race([ext,nap(dur*2200+5000)])]):nap(dur*1000+120)]);
    S.fake=false;if(dead)return;
    setState('idle');busy=false;cut=null;if(was===1)d.querySelectorAll('.w').forEach(w=>w.classList.add('on'));else signOff();
  }
  /* ---- moves ---- */
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,C='translate(-50%,-50%) ',MOVES={
    bounce:[['',0],['translateY(-14%) scale(.94,1.08)',.125],['scale(1.1,.88)',.25],['translateY(-14%) rotate(8deg) scale(.94,1.08)',.375],['scale(1.1,.88)',.5],['translateY(-14%) rotate(-8deg) scale(.94,1.08)',.625],['scale(1.1,.88)',.75],['translateY(-18%) scale(.92,1.1)',.875],['',1]],
    spin:[['',0],['rotate(-18deg)',.12],['rotate(360deg) scale(1.06)',.45],['rotate(350deg)',.5],['rotate(360deg)',.55],['rotate(378deg)',.62],['rotate(0deg) scale(1.06)',.95],['',1]],
    headbang:[...Array(8)].flatMap((_,i)=>[['rotate(0)',i/8],['translateY(7%) rotate('+(i%2?-5:5)+'deg) scale(1.05,.9)',(i+.5)/8]]).concat([['',1]]),
    wiggle:[['',0],...[...Array(10)].map((_,i)=>[`translateX(${i%2?-7:7}%) rotate(${i%2?-11:11}deg)`,(i+1)/11]),['',1]],
    slide:[['',0],['translateX(-20%) rotate(-8deg) scale(1.04,.96)',.2],['translateX(-20%) rotate(6deg)',.3],['translateX(20%) rotate(8deg) scale(1.04,.96)',.6],['translateX(20%) rotate(-6deg)',.7],['',1]],
    flip:[['',0],['scale(1.12,.8)',.14],['translateY(-22%) rotate(-180deg) scale(.9)',.45],['rotate(-360deg) scale(1.12,.84)',.75],['rotate(-360deg) scale(.96,1.05)',.87],['rotate(-360deg)',1]]},
    SMALL={hop:[['',0],['scale(1.05,.92)',.2],['translateY(-6%) scale(.97,1.05)',.5],['scale(1.04,.94)',.82],['',1]],lean:[['',0],['rotate(-7deg) translateX(-2%)',.35],['rotate(-7deg) translateX(-2%)',.65],['',1]],shimmy:[['',0],['rotate(4deg)',.2],['rotate(-4deg)',.4],['rotate(3deg)',.6],['rotate(-2deg)',.8],['',1]]},
    IN={drop:[['translateY(-120%)',0],['translateY(0) scale(1.14,.8)',.55],['scale(.94,1.07)',.75],['',1]],pop:[['scale(0)',0],['scale(1.16)',.6],['scale(.95)',.8],['',1]],roll:[['translateX(-110%) rotate(-360deg)',0],['translateX(5%) rotate(14deg)',.8],['',1]],spinin:[['scale(.1) rotate(-540deg)',0],['scale(1.1) rotate(12deg)',.82],['',1]]};
  const play=(m,ms)=>calm||!blob.animate?null:blob.animate(m.map(([t,o])=>({transform:C+t,offset:o,easing:'ease-in-out'})),{duration:ms});
  let grooving=0;
  /* four bars of wobble, made on the spot */
  function beat(){if(sndMode!==0)return;const c=audio();if(!c||!SFX)return;const t=c.currentTime+.04,b=60/140,g=c.createGain();g.gain.value=.5;g.connect(SFX);const len=8*b;
    for(let i=0;i<8;i++){const at=t+i*b;if(i%2===0||i===5){const o=c.createOscillator(),k=c.createGain();o.frequency.setValueAtTime(150,at);o.frequency.exponentialRampToValueAtTime(42,at+.13);k.gain.setValueAtTime(1,at);k.gain.exponentialRampToValueAtTime(.001,at+.24);o.connect(k);k.connect(g);o.start(at);o.stop(at+.26)}
      if(i%4===2||i%4===3&&i>4){}if(i===2||i===6){const n=c.createBuffer(1,c.sampleRate*.2,c.sampleRate),d=n.getChannelData(0);for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*Math.pow(1-j/d.length,2.4);const s=c.createBufferSource(),f=c.createBiquadFilter();f.type='highpass';f.frequency.value=900;s.buffer=n;s.connect(f);f.connect(g);s.start(at)}
      for(const h of [0,.5]){const n=c.createBuffer(1,c.sampleRate*.04,c.sampleRate),d=n.getChannelData(0);for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*(1-j/d.length)*.35;const s=c.createBufferSource(),f=c.createBiquadFilter();f.type='highpass';f.frequency.value=7000;s.buffer=n;s.connect(f);f.connect(g);s.start(at+h*b)}}
    const o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),v=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o2.type='square';f.type='lowpass';f.Q.value=9;f.frequency.value=700;lg.gain.value=560;l.frequency.setValueAtTime(140/60*2,t);l.frequency.setValueAtTime(140/60*3,t+2*b);l.frequency.setValueAtTime(140/60*4,t+4*b);l.frequency.setValueAtTime(140/60*1.5,t+6*b);l.connect(lg);lg.connect(f.frequency);[[0,55],[3,65.4],[4,49],[6,55]].forEach(([i,hz])=>{o.frequency.setValueAtTime(hz,t+i*b);o2.frequency.setValueAtTime(hz*1.007,t+i*b)});v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.34,t+.03);v.gain.setValueAtTime(.34,t+len-.12);v.gain.linearRampToValueAtTime(0,t+len);o.connect(f);o2.connect(f);f.connect(v);v.connect(g);[o,o2,l].forEach(x=>{x.start(t);x.stop(t+len+.05)})}
  function dance(k){if(grooving||dead)return;grooving=1;const n=Object.keys(MOVES);const m=MOVES[k]?k:n[Math.floor(Math.random()*n.length)],two=n.filter(x=>x!==m)[Math.floor(Math.random()*(n.length-1))];beat();const b=60000/140;let i=0;const iv=setInterval(()=>{if(dead||++i>8){clearInterval(iv);grooving=0;return}S.kick=1;S.kickSince=0;snareHit(i%2?.35:.95);S.hatSeed++;S.hat=1},b);S.drop=.9;play(MOVES[m],b*4);setTimeout(()=>{if(!dead)play(MOVES[two],b*4)},b*4);S.happy=(performance.now()-t0)/1000+.5}
  /* the business's own song */
  let singing=null;
  async function sing(){if(singing){shush();return}if(busy||!cfg.song||sndMode===2)return;start(true);busy=true;const halt=new Promise(r=>cut=r);singing={};setState('thinking');let b=null;try{b=await Promise.race([load(cfg.song),halt.then(()=>null)])}catch(e){}
    if(!b||dead){singing=null;busy=false;cut=null;setState('idle');if(!b&&!dead)LIVE.note("The song didn't load. Try again.");return}
    const c=audio(),s=c.createBufferSource();s.buffer=b;s.connect(VOICE);s.start();vsrc=s;setState('speaking');songChip(true);const n=Object.keys(MOVES);let i=0;const step=()=>play(MOVES[n[(Math.random()*n.length)|0]],1650);step();const iv=setInterval(()=>{if(dead)return clearInterval(iv);if(++i%2)step()},1100);
    await Promise.race([halt,new Promise(r=>setTimeout(r,b.duration*1000+150))]);clearInterval(iv);try{s.stop()}catch(e){}singing=null;if(dead)return;busy=false;cut=null;vsrc=null;setState('idle');songChip(false)}
  function songChip(on){const x=chips.querySelector('[data-id="_song"]');if(x)x.textContent=on?'Stop the music':'Play your song'}
  const antic=setInterval(()=>{if(dead)return clearInterval(antic);if(!raf||busy||grooving||document.hidden||S.state!=='idle'||Math.random()<.5)return;const k=Object.keys(SMALL);play(SMALL[k[Math.floor(Math.random()*k.length)]],900)},9000);
  const enter=()=>{const k=Object.keys(IN);play(IN[k[Math.floor(Math.random()*k.length)]],950)};
  function react(t){if(/\b(dance|boogie|bust a move|shake it|get down|twerk)\b/i.test(t))return dance();if(/\b(backflip|flip|do a trick)\b/i.test(t))return dance('flip');if(/\b(headbang|rock out|dubstep|drop the bass)\b/i.test(t))return dance('headbang');if(/\b(thank|thanks|love you|awesome|you rock|good job)\b/i.test(t))play(SMALL.hop,700)}
  function match(q){
    q=' '+q.toLowerCase().replace(/[^a-z0-9&' ]/g,' ').replace(/\s+/g,' ')+' ';
    let best=null,bs=0;
    for(const it of cfg.intents){let s=0;for(const k of it.kw){if(q.includes(k))s+=1+k.length/8}if(s>bs){bs=s;best=it}}
    return best;
  }
  function decode(ab){return new Promise((res,rej)=>{const p=audio().decodeAudioData(ab,res,rej);if(p&&p.then)p.then(res,rej)})}
  function b64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
  function recorded(text,id){const it=id?cfg.intents.find(x=>x.id===id):match(text);HIST.push({role:'user',content:text},{role:'assistant',content:it?it.a:cfg.fallback});return it?[it.id,it.a,it.act]:['fallback',cfg.fallback,null]}
  async function liveAsk(text){
    busy=true;addUser(text);snareHit(.7);setState('thinking');startThink();const dots=addDots();let out=null;const h0=match(text);if(h0){HIST.push({role:'user',content:text},{role:'assistant',content:h0.a});dots.remove();stopThink();if(dead)return;say(h0.id,h0.a,h0.act||null,650);return}
    try{const got=await LIVE.chat(cfg,text,HIST.slice(-10)),reply=got&&got.text||got;if(!reply||!reply.trim)throw 0;HIST.push({role:'user',content:text},{role:'assistant',content:reply});let v=null;try{v=await LIVE.voice(cfg,reply)}catch(e){}if(v instanceof ArrayBuffer)v=await decode(v).catch(()=>null);const hint=match(text);out=[null,reply,got.acts||hint&&hint.act||null,0,v]}
    catch(e){const r=recorded(text);out=[r[0],r[1],r[2],0]}
    dots.remove();if(dead)return;say(...out);
  }
  async function micStart(){
    if(MICREC)return;if(busy){LIVE.note(cfg.name+' is still talking. One sec!');return}start(true);
    const H=LIVE.hear&&LIVE.hear();if(H){const pl=input.placeholder;try{const stopIt=H.start({words:w=>{input.value=w;S.vs=Math.max(S.vs,.5)},done:(w,err)=>{MICREC=null;mic.classList.remove('rec');input.placeholder=pl;input.value='';setState('idle');if(dead)return;if(w)ask(w);else LIVE.note(err==='not-allowed'||err==='service-not-allowed'?'Microphone blocked. Allow mic access, or type it.':"Didn't catch that. Try again.")}});MICREC={state:'recording',stop:stopIt};input.placeholder='Listening…';setState('listening');mic.classList.add('rec')}catch(e){LIVE.note("The mic won't start here. Try typing it.")}return}
    try{micStream=micStream||await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){LIVE.note('Microphone blocked. Allow mic access in the browser.');return}
    const c=audio();if(!MICAN){const src=c.createMediaStreamSource(micStream);MICAN=c.createAnalyser();MICAN.fftSize=1024;src.connect(MICAN)}
    chunks=[];MICREC=new MediaRecorder(micStream);MICREC.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};MICREC.onstop=sendAudio;MICREC.start();
    setState('listening');mic.classList.add('rec');
  }
  function wav16(f){const b=new ArrayBuffer(44+f.length*2),v=new DataView(b);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
    w(0,'RIFF');v.setUint32(4,36+f.length*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,f.length*2,true);
    for(let i=0;i<f.length;i++){const x=Math.max(-1,Math.min(1,f[i]));v.setInt16(44+i*2,x<0?x*32768:x*32767,true)}return b}
  function micStop(){if(MICREC&&MICREC.state==='recording')MICREC.stop()}
  async function sendAudio(){
    MICREC=null;mic.classList.remove('rec');const blob=new Blob(chunks,{type:(chunks[0]&&chunks[0].type)||'audio/webm'});
    if(blob.size<1500){setState('idle');return}
    setState('thinking');const fd=new FormData();
    try{const buf=await decode(await blob.arrayBuffer());const n=Math.max(1,Math.ceil(buf.duration*16000));const off=new OfflineAudioContext(1,n,16000);const src=off.createBufferSource();src.buffer=buf;src.connect(off.destination);src.start();const rb=await off.startRendering();fd.append('audio',new Blob([wav16(rb.getChannelData(0))],{type:'audio/wav'}),'speech.wav')}
    catch(e){setState('idle');LIVE.note("Couldn't read the mic recording.");return}
    try{const txt=await LIVE.listen(fd.get('audio'),cfg);setState('idle');if(txt&&txt.trim())ask(txt.trim());else LIVE.note("Didn't catch that. Try again.")}
    catch(e){setState('idle');LIVE.note("Didn't catch that. Try typing it.")}
  }
  function ask(text,id){
    if(id==='_song'){sing();return}if(singing){shush();setTimeout(()=>ask(text,id),80);return}if(id==='_dance'){start(true);dance();return}if(cfg.song&&!id&&/\b(play|sing|hear)\b.*\b(song|jingle|music|theme)\b/i.test(text)&&!busy){addUser(text);sing();return}if(!text.trim())return;if(busy){LIVE.note(cfg.name+' is still talking. One sec!');return}start(true);react(text);
    if(!id&&LIVE.ready()){liveAsk(text);return}
    addUser(text);snareHit(.7);
    const r=recorded(text,id);say(r[0],r[1],r[2],650+Math.random()*600);
  }
  function start(silent){
    if(started)return;started=true;audio();$('.bb-start').remove();
    if(!silent){enter();S.drop=.8;S.pop=(performance.now()-t0)/1000;say('intro',cfg.intro,null,0)}
    else{const d=addBot(cfg.intro);d.querySelectorAll('.w').forEach(w=>w.classList.add('on'))}
  }
  /* ---- tap the picture and it fills the screen ---- */
  let home=null,over=null;const fills=()=>el.getBoundingClientRect().width>=innerWidth*.9&&el.getBoundingClientRect().height>=innerHeight*.86,can=()=>!opt.stageOnly&&opt.full!==false&&!over&&!el.classList.contains('solo-x')&&!fills();
  const keyX=e=>{if(e.key==='Escape')shrink()};
  function grow(){if(over||opt.stageOnly&&!opt.gone)return;over=document.createElement('div');over.className='bb-all';over.setAttribute('role','dialog');over.setAttribute('aria-modal','true');over.setAttribute('aria-label',cfg.name);home=el.parentNode;home.style.minHeight=home.style.minHeight;el.classList.remove('solo');document.body.appendChild(over);over.appendChild(el);document.documentElement.style.overflow='hidden';addEventListener('keydown',keyX);layout();$('.bb-x').focus({preventScroll:true});opt.grew&&opt.grew(true)}
  function shrink(){if(!over)return;removeEventListener('keydown',keyX);document.documentElement.style.overflow='';shush();over.remove();over=null;if(opt.gone){opt.gone();return}home.appendChild(el);if(wasSolo)el.classList.add('solo');layout();opt.grew&&opt.grew(false)}
  let wasSolo=!!opt.stageOnly;
  $('.bb-x').addEventListener('click',shrink);$('.bb-up').addEventListener('click',e=>{e.stopPropagation();audio();grow();if(!started)start(false)});if(opt.stageOnly||opt.full===false)$('.bb-up').style.display='none';else setTimeout(()=>{if(!dead&&!over&&fills())$('.bb-up').style.display='none'},300);
  stage.addEventListener('click',e=>{if(e.target.closest('button,a')||!can())return;audio();grow();if(!started)start(false)});
  $('.bb-start').addEventListener('click',()=>{if(can())grow();start(false)});
  const mic=$('.bb-mic');
  const micShow=()=>{mic.style.display=LIVE.mic()?'':'none'};micShow();window.addEventListener('bizbot-live',micShow);
  mic.addEventListener('click',()=>{MICREC?micStop():micStart()});
  chips.addEventListener('click',e=>{const b=e.target.closest('.bb-chip');if(b)ask(b.textContent,b.dataset.id)});
  form.addEventListener('submit',e=>{e.preventDefault();const v=input.value;input.value='';ask(v)});
  input.addEventListener('input',()=>{if(!busy){setState('listening');S.listenUntil=performance.now()+1400}});
  snd.addEventListener('click',()=>{sndMode=(sndMode+1)%3;snd.textContent=['All on','Voice only','Muted'][sndMode];if(sndMode)stopThink();if(MASTER)MASTER.gain.value=sndMode===2?0:1});
  function update(){ // cfg was changed in place: repaint without losing the conversation
    const n=shapeOf(L.shape);if(n!==SH){SH=n;build();S.drop=.5;S.pop=(performance.now()-t0)/1000}
    const k=L.particles+L.accent+L.accent2;if(k!==fxKey){fxKey=k;drawFx=Particles(L.particles,L)}
    dress();paint();layout();$('.bb-nm').textContent=cfg.name;$('.bb-biz').textContent=cfg.business+' assistant';input.placeholder=`Ask ${cfg.name} anything…`;const b=$('.bb-start span');if(b)b.textContent=`▶ Tap to meet ${cfg.name.replace(/^Your /,'your ')}`;
  }
  return {update,sing,async line(key,text){shush();await new Promise(r=>setTimeout(r,40));if(dead)return;audio();if(!started){started=true;const b=$('.bb-start');if(b)b.remove()}return say(key,text,null,0)},mood(x){if(!busy)setState(x);if(x==='listening')S.listenUntil=performance.now()+6e4},dance,grow,shrink,get big(){return !!over},solo(on){wasSolo=on;if(!over)el.classList.toggle('solo',on);layout()},get started(){return started},get el(){return el},hello(){shush();setTimeout(()=>{if(dead)return;audio();if(!started){started=true;const b=$('.bb-start');if(b)b.remove()}msgs.innerHTML='';HIST=[];S.drop=.8;enter();say('intro',cfg.intro,null,0)},30)},shush,sound(){audio();signOff()},destroy(){if(over){removeEventListener('keydown',keyX);document.documentElement.style.overflow='';over.remove();over=null}clearInterval(antic);try{MICREC&&MICREC.stop()}catch(e){}shush();window.removeEventListener('bizbot-live',micShow);try{micStream&&micStream.getTracks().forEach(t=>t.stop())}catch(e){}dead=true;cancelAnimationFrame(raf);ro.disconnect();stopThink();if(gl){const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()}root.innerHTML=''},start,sleep(){cancelAnimationFrame(raf);raf=0},wake(){if(!raf&&!dead){last=performance.now();raf=requestAnimationFrame(frame)}layout()},ask(id){const it=cfg.intents.find(x=>x.id===id),c=(cfg.chips.find(x=>x[1]===id)||[])[0];if(it)ask(c||id,id)},get busy(){return busy}};
}
/* a bot, full screen, from nothing */
function open(cfg,o){o=o||{};const d=document.createElement('div');d.style.cssText='position:fixed;left:-9999px;top:0;width:800px;height:600px';document.body.appendChild(d);const b=mount(d,cfg,{base:o.base||'',full:false,gone(){b.destroy();d.remove();o.close&&o.close()}});audio();b.grow();b.start(false);return b}
/* a still picture of a bot, for buttons and lists */
let camQ=Promise.resolve();const PIX={};
function photo(cfg,px){const k=JSON.stringify([cfg.look,cfg.eyes,px]);if(PIX[k])return PIX[k];return PIX[k]=camQ=camQ.catch(()=>{}).then(()=>new Promise((res,rej)=>{const d=document.createElement('div');d.style.cssText=`position:fixed;left:-9999px;top:0;width:${px||200}px;height:${px||200}px`;document.body.appendChild(d);let b;try{b=mount(d,{...cfg,look:{...cfg.look,particles:'none',logo:null,extra:null}},{stageOnly:true})}catch(e){d.remove();return rej(e)}let n=0;const go=()=>{if(++n<(cfg.look.tattoo?50:5))return requestAnimationFrame(go);const cv=d.querySelector('.bb-blob canvas');if(!cv.getContext('webgl2')){b.destroy();d.remove();return rej(new Error('no gl'))}const r=d.querySelector('.bb-blob').getBoundingClientRect(),o=d.getBoundingClientRect(),c=document.createElement('canvas'),z=2;c.width=c.height=(px||200)*z;const g=c.getContext('2d');g.scale(z,z);const x=r.left-o.left,y=r.top-o.top;g.drawImage(cv,x,y,r.width,r.height);const sv=d.querySelector('.bb-blob svg').cloneNode(true);sv.setAttribute('xmlns','http://www.w3.org/2000/svg');sv.setAttribute('width',620);sv.setAttribute('height',920);sv.setAttribute('viewBox','0 -300 620 920');const im=new Image();const done=()=>{b.destroy();d.remove();try{res(c.toDataURL('image/webp',.86))}catch(e){rej(e)}};im.onload=()=>{g.drawImage(im,x,y-r.height*300/620,r.width,r.height*920/620);done()};im.onerror=done;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(sv))};requestAnimationFrame(go)}))}
window.BizBot={mount,open,photo,audio,pause(){if(ACTX&&ACTX.state==='running')ACTX.suspend()},resume(){if(ACTX)ACTX.resume()}};
})();
