/* One-of-one BizBot bodies. These belong to one business each, so they never show up in the builder. */
window.BIZSPECIAL={
/* Crispy, for Crispy Clean Tattoos: a hard-edged head with liberty spikes, pointy ears and some metal in them. Material 5 is polished steel. */
crispy:{id:'crispy',c1:'#ffffff',c2:'#62cfff',eyes:[0,.045,.94,.9],glsl:`
float ring(vec3 q,float R,float r){return length(vec2(length(q.xy)-R,q.z))-r;}
vec3 spk(vec3 p,vec3 a,vec3 b,float ra){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return vec3((length(pa-ba*h)-mix(ra,.012,h))*.88,h,0.);}
vec2 shp(vec3 p){
 float pu=1.+.05*uSub+.11*uKick+.08*uDrop-.04*uBuild;
 vec3 q=p+vec3(0,.2,0);vec3 a=abs(q);vec3 m=vec3(a.x,q.yz);
 float bump=sin(q.x*5.+T*1.3)*sin(q.y*4.6-T*1.1)*sin(q.z*4.2+T)*(.02+.05*uMid)+uSnare*.05*max(0.,sin(q.x*9.+uSnareSeed)*sin(q.y*9.-uSnareSeed));
 float d=smax(length(q)-.9*pu,(dot(a,vec3(0.92,0.86,0.78))-1.16*pu)*.66,.07)-bump;
 vec3 e=vec3(m.x,m.y,m.z*1.5);d=smin(d,cone(e,vec3(.6,.26,-.06),vec3(1.2,.66,-.24),.24,.02),.1);
 float k=.05*uKick+.02*sin(T*2.);
 vec3 r=spk(q,vec3(0,.66,.36),vec3(0,1.04+k,.84+k),.16);
 vec3 r2=spk(q,vec3(0,.66,-.02),vec3(0,1.36+k,.1),.23);if(r2.x<r.x)r=r2;
 r2=spk(q,vec3(0,.5,-.4),vec3(0,1.74+k,-.6-k),.33);if(r2.x<r.x)r=r2;
 float w=clamp(.5+.5*(d-r.x)/.05,0.,1.),sy=.44*w*(.04+.96*r.y);d=smin(d,r.x,.05);
 d=smin(d,cone(m,vec3(.501,.366,-.02),vec3(1.002+k,.732+k,-.06),.19,.012),.05);
 vec2 o=vec2(d,sy);
 if(d<.3){
  float st=ring(m-vec3(.93,.4,-.02),.1,.026);st=min(st,ring(m-vec3(1.04,.5,-.05),.085,.023));st=min(st,length(m-vec3(.8,.32,.14))-.045);
  vec3 u=vec3(0.400,0.400,0.574)*pu,v=vec3(0.490,0.290,0.589)*pu;st=min(st,min(length(q-u),length(q-v))-.05);st=min(st,cap(q,u,v,.02));
  o=U(o,vec2(st,5.));}
 return o;}`}
};
