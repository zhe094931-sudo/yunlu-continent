import{$t as e,At as t,B as n,C as r,Ct as i,D as a,Dt as o,Et as s,F as c,Ft as l,Gt as u,H as d,Ht as f,I as p,It as m,Jt as h,L as g,Lt as ee,M as _,Mt as v,N as y,Nt as te,O as b,Ot as ne,P as re,Pt as ie,R as ae,S as oe,St as se,Ut as ce,V as x,Vt as le,Wt as ue,Xt as S,Yt as de,_ as fe,_t as pe,a as me,b as he,bt as ge,c as _e,ct as ve,d as ye,dt as C,f as be,ft as xe,gt as Se,h as Ce,ht as we,i as Te,j as Ee,jt as De,k as Oe,l as ke,lt as Ae,m as je,mt as Me,n as Ne,o as Pe,ot as Fe,p as Ie,pt as Le,qt as Re,r as ze,s as Be,st as Ve,t as He,u as Ue,ut as We,v as Ge,vt as Ke,w as qe,wt as Je,x as Ye,xt as Xe,y as Ze,z as Qe,zt as $e}from"./game-C7B3nLAd.js";var et=-150,tt=-145,w={start:[c(et)-7,et],rider:[c(tt)-3.6,tt],look:-12,pitch:-.16,camera:{want:10,distance:10,side:1.6,lift:1.6}},nt={map:`celestia`,number:`第三章`,place:`云涡都`,placeEn:`CELESTIA · CITY BENEATH THE VORTEX`,learn:`见世面`,quote:`抬头不是天，是一口缓慢旋转了四千年的锅。`,endWords:`云涡都的第一天结束了。`,endNote:`太阳落山了 · 云涡都的第一天`,endHour:20.25,unlocked:3,names:{fox:`白狐`,tower:`白塔学院`,vortex:`云涡`},landmarkNames:{tower:`白塔学院`,vortex:`云涡`},caption:{fox:`崖边，白狐的尾巴被上升的风吹得乱飘`,tower:`白塔学院，塔尖插进了云里`,vortex:`「云涡」在城的上空缓缓地转`,none:`整座城铺在脚下，一直铺到云底下`},prices:{},talk(e){let t=[[`白狐盯着那座塔，一动不动。`],[`白狐抬头看云涡，脑袋跟着转了半圈。`],[`风从崖下涌上来，白狐的毛全竖了起来。`]];return e===`fox`?t[Math.floor(Math.random()*t.length)]:[`……`]},quest(){return{title:`云涡之下`,text:`城里人说，那是天裂之战留下的伤口，也是魔力的源头。`,steps:[{text:`委托还在路上（这一章先只有地图）`,done:!1}]}},bag:()=>``,next:()=>null};function rt(e,t,n){let{person:r,part:i,cyl:a,sphere:o,C:s}=e.kit;Object.assign(s,{horse:[[.46,.29,.19],[.2,.12,.13]],mane:[[.2,.13,.1],[.08,.05,.07]],cloak:[[.36,.3,.27],[.15,.13,.16]],saddle:[[.55,.22,.14],[.26,.1,.12]]});let c=new ne,l=(e,t=0,n=0)=>(e.rotation.x=t,e.rotation.z=n,c.add(e),e);l(i(o,`horse`,0,1.38,0,.44,.5,1)),l(i(o,`horse`,0,1.42,.62,.42,.52,.46)),l(i(o,`horse`,0,1.4,-.62,.44,.5,.5)),l(a(.2,.3,1.05,`horse`,0,1.92,1.02),-.62),l(i(o,`horse`,0,2.3,1.42,.16,.19,.4),.85),l(a(.05,.11,.98,`mane`,0,2.02,.92),-.62);for(let e of[-1,1])l(i(o,`mane`,.07*e,2.52,1.33,.04,.1,.04));for(let[e,t]of[[-.22,.66],[.22,.62],[-.22,-.68],[.22,-.7]])l(a(.085,.06,1.05,`horse`,e,.55,t)),l(a(.075,.09,.12,`mane`,e,.06,t));l(a(.04,.13,.95,`mane`,0,1.2,-1.12),-.35),l(a(.47,.47,.42,`saddle`,0,1.82,.05)).scale.set(1,.4,1.1);let u=r({h:1.72,coat:`cloak`,hair:`hairBrown`,legs:`dark`});for(let e of[...u.root.children])e!==u.body&&(e.visible=!1);u.root.position.set(0,1,0),u.body.rotation.x=.08,u.arms.forEach(e=>e.rotation.x=-.55),c.add(u.root),u.body.add(a(.2,.52,1.15,`cloak`,0,-.05,-.08));for(let e of[-1,1])l(a(.08,.075,.55,`dark`,.38*e,1.72,.22),1.35,.25*e),l(a(.07,.06,.6,`dark`,.47*e,1.35,.42),.15,.2*e);let[d,f]=w.rider,[m,h]=p(d,f),[g,ee]=p(...y);c.position.set(m,n(m,h),h),c.rotation.y=Math.atan2(g-m,ee-h)-.35,t.add(c)}function it(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var[T,E]=p(...y),at=(e,t)=>{let[n,r]=[e*.6-t*.8,e*.8+t*.6];return Math.atan2(n,r)},ot=(e,t,n=0)=>c(t)-e>-26-n,st=(e,t,n)=>Math.abs(t-y[1])<6+n||Math.abs(e-y[0])<6+n||Math.abs(t-330)<3.2+n&&Qe(e,t)[0]>_[2]&&c(t)-e<0,ct=[[.97,.95,.9],[.99,.97,.93],[.95,.92,.84],[.98,.94,.87],[.93,.93,.92]],lt=[[.84,.28,.14],[.78,.22,.13],[.9,.38,.17],[.72,.2,.15],[.86,.33,.2]],ut={house:{len:11,deep:7.5},tall:{len:8.5,deep:7},cottage:{len:10,deep:7},long:{len:19,deep:8}},dt=`
out vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ft=()=>`
${We}
layout(location = 0) out vec4 outC;
in vec3 vWorld;
float edgeU(float v) { return -205.0 + 10.0 * sin(v / 41.0 + 1.0) + 6.0 * sin(v / 13.0) + 24.0 * exp(-pow((v + 150.0) / 42.0, 2.0)); }
void main() {
  vec2 p = vec2(dot(vWorld.xz, vec2(0.6, 0.8)), dot(vWorld.xz, vec2(-0.8, 0.6)));
  float d = edgeU(p.y) - p.x;
  vec2 q = p - vec2(${y[0].toFixed(1)}, ${y[1].toFixed(1)});
  float r = length(q);
  float a = atan(q.y, q.x);
  float road = 0.0;   // 1 on a street
  float big = 0.0;    // 1 on a main street or the plaza
  if (abs(p.y - ${330 .toFixed(1)}) < 3.2 && r > ${_[2].toFixed(1)} && d < -3.0) road = 1.0;
  if (d < -24.0) {
    if (r > ${82 .toFixed(1)} && r < ${150 .toFixed(1)}) { road = 1.0; big = 1.0; }
    ${_.map(e=>`if (abs(r - ${e.toFixed(1)}) < ${6 .toFixed(1)}) { road = 1.0; big = 1.0; }`).join(`
    `)}
    if (r < 1400.0 && (abs(q.y) < ${6 .toFixed(1)} || abs(q.x) < ${6 .toFixed(1)})) { road = 1.0; big = 1.0; }
    ${ae().filter(e=>e.w===2.4&&e.r<700).map(e=>`if (abs(r - ${e.r.toFixed(1)}) < ${Ee.toFixed(1)}) road = 1.0;`).join(`
    `)}
  }
  if (road < 0.5) discard;
  // flagstones laid in rings round the tower
  float row = floor(r / 1.1);
  float len = 1.0 + 0.7 * hash12(vec2(row, 7.7));
  float col = floor((a * r + hash12(vec2(row, 3.1)) * 3.0) / len);
  vec2 cell = vec2(fract((a * r + hash12(vec2(row, 3.1)) * 3.0) / len), fract(r / 1.1));
  float tone = hash12(vec2(col, row));
  vec3 stone = mix(vec3(0.8, 0.77, 0.72), vec3(0.9, 0.88, 0.83), tone);
  stone = mix(stone, vec3(0.72, 0.68, 0.62), (1.0 - big) * 0.35);
  float dist = distance(uCamPos, vWorld);
  float fw = max(fwidth(cell.x), fwidth(cell.y));
  float joint = (1.0 - smoothstep(0.0, 0.05 + fw, min(min(cell.x, 1.0 - cell.x), min(cell.y, 1.0 - cell.y)))) * (1.0 - smoothstep(30.0, 90.0, dist));
  stone *= 1.0 - 0.25 * joint;
  float shade = cloudAt(vWorld.xz);
  vec3 lit = uSunColor * 0.48 * shade * max(0.0, uSunDir.y) + uSkyColor * 0.45 + 0.08;
  outC = vec4(applyFog(stone * lit, vWorld), 1.0);
}
`,pt=`
out vec3 vWorld;
out vec3 vN;
void main() {
  mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = m * instanceMatrix;
#endif
  vec4 w = m * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(m) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,mt=`
${We}
layout(location = 0) out vec4 outC;
in vec3 vWorld;
in vec3 vN;
uniform vec2 uCentre;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec2 rel = vWorld.xz - uCentre;
  float rad = length(rel);
  float arc = atan(rel.y, rel.x) * rad;
  float dist = distance(uCamPos, vWorld);
  // the sun brought a little round to the side you see, as a painter lights a building
  // lit from the upper left as you look at it, so its right side is in a cool blue shade, as in the picture
  vec3 toCam = normalize(vec3(uCamPos.x - uCentre.x, 0.0, uCamPos.z - uCentre.y));
  vec3 left = cross(toCam, vec3(0.0, 1.0, 0.0));
  vec3 L = normalize(left * 0.85 + toCam * 0.45 + vec3(0.0, 0.55, 0.0));
  float wrap = dot(N, L) * 0.5 + 0.5;
  float lit = smoothstep(0.52, 0.6, wrap + (texture(tNoise, vWorld.xz * 0.05 + vWorld.y * 0.02).r - 0.5) * 0.06);
  vec3 col = mix(vec3(0.5, 0.62, 0.88), vec3(1.0, 0.99, 0.97), lit);
  col = mix(col, col * vec3(0.9, 0.95, 1.06), smoothstep(0.75, 1.0, wrap) * 0.0 + (1.0 - lit) * smoothstep(0.2, 0.5, wrap) * 0.25);
  if (abs(N.y) < 0.55) {
    // storeys of nine metres; bays five and a half across
    float sy = vWorld.y / 13.0;
    float fy = fract(sy);
    float bx = arc / 4.2;
    float fx = fract(bx) - 0.5;
    float px = max(fwidth(bx), fwidth(sy));
    float fine = 1.0 - smoothstep(0.12, 0.4, px);
    // an arched window in each bay
    float wy = (fy - 0.22) / 0.62;
    float arch = wy > 0.7 ? length(vec2(fx / 0.17, (wy - 0.7) / 0.3)) : abs(fx) / 0.17;
    float win = step(0.0, wy) * step(wy, 1.0) * step(arch, 1.0);
    vec3 glass = mix(vec3(0.22, 0.34, 0.6), vec3(0.4, 0.55, 0.8), smoothstep(0.0, 1.0, wy)) * (0.75 + 0.35 * lit);
    col = mix(col, glass, win * fine);
    // a cornice line at each floor, and the pilasters between the bays
    col *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.06, fy)) * fine;
    col *= 1.0 + 0.06 * step(0.42, abs(fx)) * fine;
    // a buttress rib every fifth bay, the whole height of the tier
    float rib = 1.0 - smoothstep(0.0, 0.12, abs(fract(arc / 21.0) - 0.5) * 2.0 - 0.86);
    col = mix(col, col * 1.08 + 0.03, rib * 0.6);
    // in the distance the windows run together into a soft blue
    col = mix(col, col * vec3(0.86, 0.9, 1.0), (1.0 - fine) * 0.4);
  } else {
    col *= 0.97;
  }
  // high up it is seen through more air
  col = mix(col, vec3(0.72, 0.82, 0.98), smoothstep(150.0, 900.0, vWorld.y) * 0.3);
  col *= uSkyColor * 0.35 + uSunColor * 0.26 + 0.18;
  outC = vec4(applyFog(col, vWorld), 0.4);
}
`,ht=`
in vec3 aWall;
in vec3 aRoof;
in float aPart;
out vec3 vWorld;
out vec3 vN;
out vec3 vColor;
out vec3 vOwn;
out float vPart;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(m) * normal);
  vColor = aPart > 0.5 ? aRoof : aWall;
  vPart = aPart;
  vOwn = position * vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,gt=`
${We}
layout(location = 0) out vec4 outC;
in vec3 vWorld;
in vec3 vN;
in vec3 vColor;
in vec3 vOwn;
in float vPart;
void main() {
  vec3 N = normalize(vN);
  vec3 L = normalize(uSunDir - normalize(vec3(vWorld.x - uCamPos.x, 0.0, vWorld.z - uCamPos.z)) * 0.6);
  float lit = smoothstep(0.02, 0.14, dot(N, L));
  vec3 paint = vColor;
  if (vPart < 0.5 && abs(N.y) < 0.5) {
    float along = abs(N.x) > abs(N.z) ? vOwn.z : vOwn.x;
    float sy = vOwn.y / 3.1;
    float px = max(fwidth(along / 2.4), fwidth(sy));
    float fine = 1.0 - smoothstep(0.25, 0.6, px);
    float win = step(0.3, fract(sy)) * step(fract(sy), 0.68) * step(0.32, fract(along / 2.4)) * step(fract(along / 2.4), 0.68) * step(0.6, vOwn.y);
    paint = mix(paint, vec3(0.2, 0.26, 0.4), win * fine * 0.85);
    paint = mix(paint, paint * 0.92, (1.0 - fine) * 0.5);
  } else if (vPart > 0.5) {
    paint *= 0.9 + 0.2 * hash12(floor(vWorld.xz * 0.7));
  }
  vec3 sun = uSunColor * 0.42 + uSkyColor * 0.3;
  vec3 sky = mix(uSkyColor, vec3(dot(uSkyColor, vec3(0.333))), 0.5) * vec3(0.86, 0.92, 1.0) + 0.4;
  if (vPart > 0.5) sky = mix(sky, vec3(dot(sky, vec3(0.333))) * vec3(1.1, 0.94, 0.98), 0.5);
  vec3 col = paint * mix(sky, sun, lit);
  outC = vec4(mix(col, applyFog(col, vWorld), 0.8), 0.4);
}
`;function _t(){let e=new Ke(1,1,1).toNonIndexed();e.translate(0,.5,0);let t=new ge,n=[-.58,.95,-.58],r=[.58,.95,-.58],i=[.58,.95,.58],a=[-.58,.95,.58],o=[0,1.55,-.58],c=[0,1.55,.58],l=[a,i,c,n,o,r,n,a,c,n,c,o,r,o,c,r,c,i];t.setAttribute(`position`,new s(l.flat(),3)),t.computeVertexNormals();let u=[e,t],d=[],f=[],p=[];u.forEach((e,t)=>{d.push(...e.attributes.position.array),f.push(...e.attributes.normal.array);for(let n=0;n<e.attributes.position.count;n++)p.push(t)});let m=new ge;return m.setAttribute(`position`,new s(d,3)),m.setAttribute(`normal`,new s(f,3)),m.setAttribute(`aPart`,new s(p,1)),m}function vt(){let e=it(3303),t=t=>t[Math.floor(e()*t.length)],n=[],r=[];for(let i of ae())for(let a of[-1,1]){let o=i.r<590,s=e()*Math.PI*2,c=s+Math.PI*2;for(;s<c;){let c,l,u,d=1,f;if(o)c=t([`house`,`tall`,`house`,`cottage`,`tall`,`long`,`house`]),d=.95+.1*e(),l=ut[c].len*d,u=ut[c].deep*d;else{let t=i.r<1300?1.5:i.r<2400?2.2:3.2;l=(9+8*e())*t,u=Math.min(i.step/2-i.w-1,(7+3*e())*t),f=(5+7*e()*e()+(e()<.08?10:0))*t*.8}let m=i.r+a*(i.w+.4)+u/2*a,h=(l+.5+(e()<.06?6:0))/m,ee=s+h/2;s+=h;let v=y[0]+Math.cos(ee)*m,te=y[1]+Math.sin(ee)*m;if(m<150+u/2+6||_.some(e=>Math.abs(m-e)<6+u/2+.3)&&i.w!==6||st(v,te,Math.max(l,u)/2+1)||ot(v,te,Math.max(l,u)/2))continue;let[b,ne]=p(v,te);if(g(b,ne)>.6)continue;let re=at(-Math.sin(ee),Math.cos(ee));o?n.push({shape:c,x:b,z:ne,u:v,v:te,scale:d,turn:re,len:l,deep:u,roof:t(lt),wall:t(ct)}):r.push({x:b,z:ne,turn:re,w:u,h:f,l,wall:t(ct),roof:t(lt)})}}return{near:n,far:r}}function yt(){let e=it(81),t=[],n=[],[r,i]=[c(-150)-7,-150],a=(a,o,s)=>{let[c,l]=p(a,o),u=Math.hypot(a-r,o-i)<330;(u?t:n).push([c,l,(u?1:4)+Math.floor(e()*3),s,e()*6.28])};for(let t of _)for(let n of[-1,1]){let r=t+n*4.7;for(let t=e();t<Math.PI*2;t+=15/r){let n=y[0]+Math.cos(t)*r,i=y[1]+Math.sin(t)*r;st(n,i,4)||ot(n,i,4)||a(n,i,.42+.12*e())}}for(let e=0;e<Math.PI*2;e+=12/140){let t=y[0]+Math.cos(e)*140,n=y[1]+Math.sin(e)*140;st(t,n,4)||a(t,n,.5)}for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])for(let r=158;r<700;r+=16)for(let i of[-1,1]){let o=y[0]+t*r+n*i*4.7,s=y[1]+n*r+t*i*4.7;ot(o,s,4)||_.some(e=>Math.abs(Qe(o,s)[0]-e)<9)||a(o,s,.42+.12*e())}for(let t=0;t<60;t++){let t=-420+300*e(),n=c(t)-30-220*e(),[r,i]=p(n,t);Math.hypot(r,i)>600||a(n,t,.7+.4*e())}return[...t,...n]}var bt=`
out vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
`,xt=`
${We}
layout(location = 0) out vec4 outC;
in vec3 vDir;
uniform vec3 uC, uE1, uE2;
uniform float uSpin;
uniform vec3 uHorizonCol;
void main() {
  vec3 d = normalize(vDir);
  if (d.y < -0.01) discard;
  float z = clamp(dot(d, uC), -1.0, 1.0);
  float rho = acos(z);
  float th = atan(dot(d, uE2), dot(d, uE1));
  float lr = log(rho + 0.015);
  // three arms winding in towards the eye
  float arms = 3.0;
  // the noise turns with the cloud, read on a disc so it has no seam
  float spin = uSpin * 6.2831853 / arms;
  vec2 disc = vec2(cos(th - spin), sin(th - spin)) * (1.6 + lr * 0.55);
  float n1 = texture(tNoiseHi, disc * 0.35 + 0.3).r;
  float n2 = texture(tNoiseHi, disc * 1.1 + vec2(0.17, 0.4)).g;
  float n3 = texture(tNoiseHi, disc * 3.6 + 0.61).b;
  float n4 = texture(tNoiseHi, disc * 9.0 + 0.13).a;
  float ph = arms * th / 6.2831853 - 3.4 * lr + uSpin;
  float f = fract(ph + (n1 - 0.5) * 0.55 + (n2 - 0.5) * 0.25);
  // a band of cloud, its leading edge heaped up in billows
  float edge = f + (n3 - 0.5) * 0.16 + (n4 - 0.5) * 0.06;
  float cov = smoothstep(0.0, 0.05, edge) * (1.0 - smoothstep(0.48, 0.62, edge + (n2 - 0.5) * 0.2));
  // a thinner second band between the arms
  float f2 = fract(ph + 0.5 + (n1 - 0.5) * 0.4);
  cov = max(cov, 0.75 * smoothstep(0.0, 0.05, f2) * (1.0 - smoothstep(0.08, 0.26, f2 + (n3 - 0.5) * 0.2)) * smoothstep(0.35, 0.6, n2));
  // breaks in the arms, so they read as cloud and not as a painted spiral
  cov *= smoothstep(0.28, 0.42, n1 * 0.7 + n3 * 0.3);
  // the clear eye, and the outer edge where it frays out over the horizon
  cov *= smoothstep(0.05, 0.14, rho) * (1.0 - smoothstep(1.25, 1.55, rho + (n1 - 0.5) * 0.3));
  cov *= smoothstep(0.0, 0.06, d.y);
  if (cov < 0.004) discard;
  // white on the billowed edge, cooling to grey-blue towards the trailing side, with streaks along the winding
  float shade = smoothstep(0.05, 0.5, f + (n2 - 0.5) * 0.3 + (n4 - 0.5) * 0.15);
  vec3 lit = vec3(1.0, 0.99, 0.96);
  vec3 dark = vec3(0.5, 0.6, 0.82);
  vec3 col = mix(lit, dark, shade * 0.85);
  float streak = sin((ph * 26.0 + n2 * 6.0) * 3.14159);
  col *= 1.0 - 0.06 * smoothstep(0.5, 1.0, streak) * shade;
  col = mix(col, lit, (1.0 - smoothstep(0.0, 0.1, f)) * 0.6);
  // brighter where the sun is behind you, and sunk into the haze low down
  col *= mix(vec3(1.0), uSunColor * 0.32 + uSkyColor * 0.4 + 0.2, 0.5);
  col = mix(col, uHorizonCol, (1.0 - smoothstep(0.02, 0.3, d.y)) * 0.45);
  outC = vec4(col, cov);
}
`,St=`
${We}
layout(location = 0) out vec4 outC;
in vec3 vWorld;
in vec3 vN;
void main() {
  vec3 N = normalize(vN);
  float n = texture(tNoise, vWorld.xz * 0.02 + vWorld.y * 0.03).r - 0.5;
  float light = dot(N, normalize(uSunDir + vec3(0.0, 0.6, 0.0))) * 0.5 + 0.5 + N.y * 0.25 + n * 0.3;
  vec3 col = mix(vec3(0.6, 0.7, 0.9), vec3(1.02, 1.01, 0.98), smoothstep(0.3, 0.72, light));
  col *= uSkyColor * 0.3 + uSunColor * 0.2 + 0.38;
  outC = vec4(applyFog(col, vWorld), 0.4);
}
`;function Ct(e=3){let n=new t(1,e),r=n.attributes.position,i=new S;for(let e=0;e<r.count;e++){i.fromBufferAttribute(r,e);let t=1+.18*Math.sin(i.x*5+i.y*3)*Math.sin(i.y*6-i.z*4)+.1*Math.sin(i.z*11+i.x*9);i.multiplyScalar(t),i.y<-.25&&(i.y=-.25-(i.y+.25)*.25),r.setXYZ(e,i.x,i.y,i.z)}return n.computeVertexNormals(),n}function wt(e){let t=Math.min(1,Math.max(0,(e.elevation-8)/22)),n=(e,n,r,i)=>e.setRGB(e.r+(n-e.r)*t,e.g+(r-e.g)*t,e.b+(i-e.b)*t);n(e.uniforms.uZenith.value,.012,.075,.38),n(e.uniforms.uMid.value,.04,.22,.6),n(e.uniforms.uHorizon.value,.42,.64,.9)}function Tt(e,t,{houseMaterial:n}){let r=new ne,a=new ee;{let t=new le(1500,1500,1,1);t.rotateX(-Math.PI/2),t.translate(T,.05,E);let n=new m(t,new u({glslVersion:o,uniforms:e.uniforms,vertexShader:dt,fragmentShader:ft(),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));n.frustumCulled=!1,r.add(n)}let c=new u({glslVersion:o,uniforms:{...e.uniforms,uCentre:{value:new de(T,E)}},vertexShader:pt,fragmentShader:mt,side:2}),d=[];{let e=[],t=(t,n)=>e.push(new de(t,n));t(0,-2),t(96,-2),t(96,4),t(91,4),t(91,9);let n=9,i=82;for(let e=0;e<14;e++){let r=58-e*2,a=82*(1-(e+1)*.06);t(i,n),t(i,n+r-4),t(i+3.4,n+r-3),t(i+3.4,n+r-1.4),t(i+.8,n+r),d.push([i+1.2,n+r,e]),n+=r,t(a,n),i=a}t(i,n+20),t(i+3,n+22),t(i*.75,n+26),t(i*.75,n+50),t(i*.55,n+54),t(.6,n+330),t(0,n+332);let a=new m(new te(e,128),c);a.position.set(T,0,E),a.frustumCulled=!1,r.add(a)}{let e=(()=>{let e=new i(1,1,1,12,1,!1).translate(0,.5,0),t=new se(1.25,1.6,12).translate(0,1.8,0),n=[e,new i(1.3,1.3,.12,12).translate(0,1,0),t].map(e=>e.toNonIndexed()),r=[],a=[];for(let e of n)r.push(...e.attributes.position.array),a.push(...e.attributes.normal.array);let o=new ge;return o.setAttribute(`position`,new s(r,3)),o.setAttribute(`normal`,new s(a,3)),o})(),t=[],n=it(9);for(let[e,r,i]of d){let o=Math.max(6,Math.round(2*Math.PI*e/17)),s=3.2-i*.18;for(let c=0;c<o;c++){let l=(c+i%2*.5)/o*Math.PI*2,u=16+16*n();a.position.set(T+Math.cos(l)*e,r,E+Math.sin(l)*e),a.scale.set(s,u,s),a.rotation.set(0,0,0),a.updateMatrix(),t.push(a.matrix.clone())}}for(let e=0;e<22;e++){let r=e/22*Math.PI*2+.1,i=94+8*n(),o=60+140*n()*n();a.position.set(T+Math.cos(r)*i,0,E+Math.sin(r)*i),a.scale.set(4+3*n(),o,4+3*n()),a.updateMatrix(),t.push(a.matrix.clone())}let o=new v(e,c,t.length);t.forEach((e,t)=>o.setMatrixAt(t,e)),o.frustumCulled=!1,r.add(o)}let{near:h,far:g}=vt();n.fragmentShader=n.fragmentShader.replace(`vec3(0.8, 0.88, 0.92) + 0.13;`,`vec3(0.86, 0.92, 1.0) + 0.42;`).replace(`mix(col, applyFog(col, vWorld), 0.7)`,`mix(col, applyFog(col, vWorld), 0.6)`),n.needsUpdate=!0,fe(r,n,h,()=>0);{let t=_t(),n=new Float32Array(g.length*3),i=new Float32Array(g.length*3),s=new v(t,new u({glslVersion:o,uniforms:e.uniforms,vertexShader:ht,fragmentShader:gt}),g.length);g.forEach((e,t)=>{a.position.set(e.x,-.5,e.z),a.rotation.set(0,e.turn,0),a.scale.set(e.w,e.h,e.l),a.updateMatrix(),s.setMatrixAt(t,a.matrix),n.set(e.wall,t*3),i.set(e.roof,t*3)}),t.setAttribute(`aWall`,new De(n,3)),t.setAttribute(`aRoof`,new De(i,3)),s.frustumCulled=!1,r.add(s)}let b=Be(e,[.22,.28,.34],[.1,.12,.2],.17),re=Be(e,[1,.93,.7],[.85,.74,.52],.2),ie=Be(e,[.66,.45,.27],[.36,.23,.2],.14),ae=[],oe=[],ce=[];(e=>{for(let t of _)for(let n of[-1,1]){let r=t+n*5.5;for(let t=.07*n;t<Math.PI*2;t+=30/r)e(y[0]+Math.cos(t)*r,y[1]+Math.sin(t)*r,t,n)}})((e,t,n,r)=>{if(st(e,t,3)||ot(e,t,3))return;ae.push(p(e,t));let i=y[0]+Math.cos(n+13/Qe(e,t)[0])*Qe(e,t)[0],a=y[1]+Math.sin(n+13/Qe(e,t)[0])*Qe(e,t)[0];!st(i,a,3)&&Math.floor(n*100)%2==0&&oe.push([i,a,n,r])});let x=[[new i(.06,.1,4.2,8).translate(0,2.1,0),b],[new i(.26,.17,.45,6).translate(0,4.4,0),re],[new se(.38,.28,6).translate(0,4.76,0),b]];for(let[e,t]of x){let n=new v(e,t,ae.length);ae.forEach(([e,t],r)=>{a.position.set(e,0,t),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),n.setMatrixAt(r,a.matrix)}),n.frustumCulled=!1,r.add(n)}{let e=[],t=[];for(let[n,r,i,o]of oe){let[s,c]=p(n,r),u=new l().compose(new S(s,0,c),new f().setFromAxisAngle(new S(0,1,0),at(-Math.cos(i)*o,-Math.sin(i)*o)),new S(1,1,1)),d=(e,t,n,r,i,o,s)=>{a.position.set(t,n,r),a.rotation.set(0,0,0),a.scale.set(i,o,s),a.updateMatrix(),e.push(u.clone().multiply(a.matrix))};for(let t of[-.17,0,.17])d(e,0,.48,t,2,.05,.14);d(e,0,.8,-.32,2,.3,.05);for(let e of[-.86,.86])d(t,e,.4,-.05,.08,.8,.55);ce.push([s,c,.7])}let n=new Ke(1,1,1);for(let[i,a]of[[e,ie],[t,b]]){let e=new v(n,a,i.length);i.forEach((t,n)=>e.setMatrixAt(n,t)),e.frustumCulled=!1,r.add(e)}}let ue=new ne;{let t=it(4401),n=[],r=[[130,-40,72,380,1.9,60],[-60,-300,55,260,1.4,30],[420,330,95,340,2.4,36],[600,-260,120,420,1.6,40],[-40,160,52,180,2.1,26],[900,200,150,600,1.7,40]];for(let e=0;e<16;e++){let n=-1.1+2.2*e/15,i=2700+500*t();r.push([-190+Math.cos(n)*i,-150+Math.sin(n)*i,50+60*t(),800,n+Math.PI/2,16,5])}for(let[e,i,o,s,c,l,u=1]of r)for(let r=0;r<l;r++){let r=(t()-.5)*s,l=(t()-.5)*s*.12,d=e+Math.cos(c)*r-Math.sin(c)*l,f=i+Math.sin(c)*r+Math.cos(c)*l,[m,h]=p(d,f),g=(7+14*t())*(1-Math.abs(r)/s)*u;a.position.set(m,o+g*.3+t()*8,h),a.rotation.set(0,t()*6.28,0),a.scale.set(g*1.5,g*.8,g*1.3),a.updateMatrix(),n.push(a.matrix.clone())}let i=new v(Ct(5),new u({glslVersion:o,uniforms:e.uniforms,vertexShader:pt,fragmentShader:St}),n.length);n.forEach((e,t)=>i.setMatrixAt(t,e)),i.frustumCulled=!1,ue.add(i)}ue.position.set(T,0,E),ue.children[0].position.set(-T,0,-E),r.add(ue);let[pe,me]=qe,he=-me,_e=pe,ve=-.45,ye=.3,C=[Math.cos(ve)*pe+Math.sin(ve)*he,Math.cos(ve)*me+Math.sin(ve)*_e],be=new S(C[0]*Math.cos(ye),Math.sin(ye),C[1]*Math.cos(ye)).normalize(),xe=new S(0,1,0).cross(be).normalize(),Se=new S().crossVectors(be,xe).normalize(),Ce={...e.uniforms,uC:{value:be},uE1:{value:xe},uE2:{value:Se},uSpin:{value:0},uHorizonCol:{value:new Xe(.7,.82,.96)}},we=new m(new Re(1,96,48),new u({glslVersion:o,uniforms:Ce,vertexShader:bt,fragmentShader:xt,side:1,transparent:!0,depthWrite:!1}));we.renderOrder=-9,we.frustumCulled=!1,r.add(we);let Te=0;return{group:r,houses:h,farCount:g.length,solid:ce,towerRadius:90,vortex:we,vortexAt:e=>e.clone().addScaledVector(be,3e3),update(e,n,r){Te+=e,Ce.uSpin.value=Te/150,ue.rotation.y=Te*.0012,r&&(we.position.copy(r.position),we.scale.setScalar(r.far*.4)),Ce.uHorizonCol.value.copy(t.uniforms.uHorizon.value)}}}var Et=Ne({chapter:nt}),D=p(...w.start);x(...D);var Dt=p(w.start[0]+100,w.start[1]+w.look),Ot=Math.atan2(D[0]-Dt[0],D[1]-Dt[1]),kt=(e,t)=>re(...n(e,t)),At=(e,t)=>x(e,t),jt=ze(),Mt=e=>Et.error(e?.message??e);addEventListener(`error`,e=>Mt(e.error??e.message)),addEventListener(`unhandledrejection`,e=>Mt(e.reason));var O=new URLSearchParams(location.search),Nt={},Pt=performance.now(),k=e=>{let t=performance.now();Nt[e]=Math.round(t-Pt),Pt=t},Ft=O.has(`step`),It=e=>document.getElementById(e),Lt=!1,Rt=!0,zt=e({onVisible(e){Rt=e,Lt&&er()}}),A=async(e,t)=>{zt.progress(e,t),Et.loading(e,t),await new Promise(e=>setTimeout(e))},Bt=(e,t)=>new Promise(n=>{let r=null,i=!1,a=()=>{i||(i=!0,r?.terminate(),Promise.resolve(t()).then(n))};try{r=new Worker(new URL(new URL(`bake.worker-CIRDr91z.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`celestia`}),r.onmessage=e=>{i||(i=!0,r.terminate(),n(e.data))},r.onerror=a,r.postMessage(e)}catch{a()}}),j=O.get(`quality`)??`high`,Vt=1280,Ht={extent:Vt,extentRes:Vt,centre:[0,0]},Ut=j===`low`?1024:1536,Wt=O.has(`hour`)?Number(O.get(`hour`)):12.4,Gt=Bt({job:`ground`,...Ht},()=>Fe({heightAt:b,paint:Oe,...Ht})),Kt=Bt({job:`floor`,size:Ut},()=>({pixels:Ye(Ut)}));await A(.04,`正在画天空`);var M=Ue(),qt=null,Jt=O.has(`nosound`)?null:M.load(),N=It(`view`),P;try{P=new Se({canvas:N,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:Ft})}catch{throw Et.error(`需要支持 WebGL 2 的浏览器`),Error(`no WebGL 2`)}P.setPixelRatio(Math.min(window.devicePixelRatio||1,O.has(`dpr`)?Number(O.get(`dpr`)):1.5)),P.setSize(window.innerWidth,window.innerHeight);var F=new ue,I=new $e(68,window.innerWidth/window.innerHeight,.12,4e4);I.rotation.order=`YXZ`;function Yt(){P.setSize(window.innerWidth,window.innerHeight),I.aspect=window.innerWidth/window.innerHeight,I.updateProjectionMatrix()}window.addEventListener(`resize`,Yt);var Xt=Ae(P,`./textures/`),Zt=Ie(P,{cloudSize:j===`low`?512:j===`medium`?1024:2048,cloudSteps:j===`low`?150:240,liveClouds:j!==`low`,backdropWidth:j===`high`?12288:4096}),Qt=(async()=>{let e=performance.now(),t=t=>{Nt[t]=Math.round(performance.now()-e)};await Zt.clouds.compile(),await Zt.backdrop.compile(),t(`skyShadersAt`),Zt.backdrop.paint(),await qn(),t(`mountainsAt`),Zt.light(Wt),await qn(),t(`cloudsAt`)})();k(`skyBegun`),await A(.12,`正在铺开山谷`);var $t=await Gt;k(`groundWait`);var L=Ve({heightAt:b,paint:Oe,...Ht,size:256,baked:$t,textures:await Xt,density:j===`low`?.45:j===`medium`?.7:1,height:.5,seed:3});F.add(L.group);var en=_e(L,void 0,{},{boy:!0}),tn=C.init().catch(e=>{throw Error(`物理引擎加载失败（${e?.message??e}）`)});k(`field`),L.uniforms.tFloor.value=he(P,Ut,(await Kt).pixels),k(`floorPaint`),L.uniforms.uFloor.value.set(qe[0],qe[1],Ze.u0,Ze.v0),L.uniforms.uFloorInv.value=1/Ze.size,L.uniforms.tStrokes.value=ke(P),k(`strokes`);{let e=new Uint8Array(524288),t=Vt/512,n=e=>Math.round(255*Math.min(1,Math.max(0,.5+e*2)));for(let r=0,i=0;r<512;r++){let a=-640+(r+.5)*t;for(let r=0;r<512;r++){let o=-640+(r+.5)*t;e[i++]=n((L.heightAt(o+24,a)-L.heightAt(o-24,a))/48),e[i++]=n((L.heightAt(o,a+24)-L.heightAt(o,a-24))/48)}}let r=new Je(e,512,512,ce,h);r.minFilter=r.magFilter=ie,r.unpackAlignment=1,r.needsUpdate=!0,L.uniforms.tSlope.value=r,L.uniforms.uHeroEye.value.set(D[0],L.heightAt(D[0],D[1])+1.68,D[1])}k(`floor`),await A(.3,`正在盖房子`);var R=ve(P,L,{samples:j===`low`?0:4,bloom:.1});k(`frame`);var z=be(P,L,{parts:Zt});z.uniforms.uShowBackdrop.value=0,k(`sky`);var nn=je(L,{seeded:!1});k(`farWoods`);var B=Ce(L,{cards:j===`low`?.6:j===`medium`?.8:1,extraTrees:nn.extraTrees,custom:yt()}),V=Tt(L,z,{houseMaterial:nn.houseMaterial}),rn=V.houses;k(`trees`);var an=Ge(L,Vt/2),on=V.group;F.add(z.mesh,an,B.group,nn.group,on),R.paint=O.has(`paint`)?Number(O.get(`paint`)):j===`low`?0:j===`medium`?2:3;var sn=R.paint||3;k(`build`),await A(.45,`正在种树`);var cn=r(L),ln=Pe(L.heightAt);F.add(ln.mesh),F.add(cn.group);var un=j!==`low`&&O.get(`seeds`)!==`0`?oe(L,j===`medium`?200:320):null;un&&F.add(un);var dn=O.has(`drift`)?Number(O.get(`drift`)):1,fn=[{hour:12.5,name:`正午`},{hour:15.5,name:`下午`},{hour:19,name:`黄昏`},{hour:20.3,name:`日落`}],pn=(ye-15.5)/1200,mn=0,H=0,hn=1.68,gn=Vt/2-110,_n=4.2,vn=6.3,U={x:D[0],z:D[1],y:0,vy:0,vx:0,vz:0,yaw:Ot,pitch:w.pitch,onGround:!0,walked:0,stride:0,foot:1,bob:0,dip:0};U.y=L.heightAt(U.x,U.z);var W=new Set;function yn(e){let t=-Math.sin(U.yaw),n=-Math.cos(U.yaw),r=-n,i=t,a=0,o=0;(W.has(`KeyW`)||W.has(`ArrowUp`))&&(o+=1),(W.has(`KeyS`)||W.has(`ArrowDown`))&&--o,(W.has(`KeyD`)||W.has(`ArrowRight`))&&(a+=1),(W.has(`KeyA`)||W.has(`ArrowLeft`))&&--a;let s=Math.hypot(a,o)||1,c=W.has(`ShiftLeft`)||W.has(`ShiftRight`)?vn:_n,l=(t*o+r*a)/s*c,u=(n*o+i*a)/s*c,d=U.onGround?9:2;U.vx+=(l-U.vx)*Math.min(1,e*d),U.vz+=(u-U.vz)*Math.min(1,e*d);let f=U.x,p=U.z;U.x+=U.vx*e,U.z+=U.vz*e,kt(U.x,U.z)&&(U.x=f,U.z=p,U.vx*=.5,U.vz*=.5);for(let[e,t,n]of[...cn.solid,...V.solid]){let r=U.x-e,i=U.z-t,a=Math.hypot(r,i);a<n&&a>1e-4&&(U.x=e+r/a*n,U.z=t+i/a*n)}for(let[e,t,n,r]of B.trees){if(n>3)break;let i=(n===0?1.25:.6)*r,a=U.x-e,o=U.z-t,s=Math.hypot(a,o);s<i&&s>1e-4&&(U.x=e+a/s*i,U.z=t+o/s*i)}let m=Math.hypot(U.x,U.z);m>gn&&(U.x*=gn/m,U.z*=gn/m);let h=x(U.x,U.z);U.onGround?(U.y=h,W.has(`Space`)&&(U.vy=4.4,U.onGround=!1)):(U.vy-=12.5*e,U.y+=U.vy*e,U.y<=h&&(L.bend(U.x,U.z,.55,0,0,Math.min(1,-U.vy/5)),M.step(.7),U.dip=Math.min(.1,-U.vy*.016),U.y=h,U.vy=0,U.onGround=!0)),bn(e,!0)}function bn(e,t){let n=Math.hypot(U.vx,U.vz),r=n*e;if(U.onGround&&r>0){if(U.walked+=r,U.stride+=r,U.stride>.16&&n>.05){U.stride=0;let e=U.foot*.12;L.bend(U.x-U.vz/n*e,U.z+U.vx/n*e,.27,U.vx,U.vz,.8)}U.walked>(n>5?1.2:.95)&&(U.walked=0,U.foot=-U.foot,t&&M.step(n>5?.42:.28)),U.bob+=Math.PI/.95*r}U.dip*=Math.exp(-e*9),L.setPusher(0,U.x,U.y+.2,U.z,.17)}var xn=p(w.start[0]-2.5,w.start[1]-3.2),G={fox:{x:xn[0],z:xn[1],yaw:Math.atan2(qe[0],qe[1])}};await tn;var K=new C.World({x:0,y:-9.81,z:0});{let e=1140,t=new Float32Array(1301881);for(let n=0;n<=e;n++)for(let r=0;r<=e;r++)t[r+n*1141]=x(-570+n,-570+r);K.createCollider(C.ColliderDesc.heightfield(e,e,t,{x:1140,y:1,z:1140}));for(let[e,t,n]of cn.solid)K.createCollider(C.ColliderDesc.cylinder(1,n*.75).setTranslation(e,L.heightAt(e,t),t));for(let[e,t,n,r]of B.trees){if(n>3)break;K.createCollider(C.ColliderDesc.cylinder(4,(n===0?.85:.4)*r).setTranslation(e,L.heightAt(e,t)+3,t))}for(let[e,t,n]of V.solid)K.createCollider(C.ColliderDesc.cylinder(1,n*.75).setTranslation(e,x(e,t)+1,t));{let[e,t]=p(...y);K.createCollider(C.ColliderDesc.cylinder(60,V.towerRadius).setTranslation(e,60,t))}for(let e of rn){if(Math.hypot(e.x,e.z)>560)continue;let t={x:0,y:Math.sin(e.turn/2),z:0,w:Math.cos(e.turn/2)};K.createCollider(C.ColliderDesc.cuboid(e.deep/2-.2,6,e.len/2-.2).setTranslation(e.x,5,e.z).setRotation(t))}{let[e,t]=p(...w.rider);K.createCollider(C.ColliderDesc.cylinder(1.5,1.1).setTranslation(e,x(e,t)+1.2,t))}}var q=await en;F.add(q.group);var J=new we(q.man),Y=new xe({RAPIER:C,world:K,man:q.man,animator:J,spawn:new S(U.x,U.y,U.z),yaw:U.yaw+Math.PI}),X=new Me(I);Object.assign(X,w.camera);var Sn=new Le(N,{pads:!Ft&&!O.has(`nopad`)});K.step();var Z=me(L,[G.fox.x,G.fox.z]);Z.state.yaw=G.fox.yaw,F.add(Z.group);var Cn=Te(L);rt(Cn,F,x,L);var[wn,Tn]=p(...y);Z.state.following=!0;var En=[{id:`tower`,at:()=>new S(wn,420,Tn),far:3e3,minor:.3,wide:.9},{id:`vortex`,at:()=>V.vortexAt(I.position),far:1e9,minor:.4,wide:.9}],Dn=!1,On=He({renderer:P,camera:I,sky:z,fox:Z,people:Cn,landmarks:En,sounds:M,ui:Et,chapter:nt,save:jt,setViewfinder(e){Dn=e,zn(!e),I.fov=e?40:52,I.updateProjectionMatrix()}}),kn=()=>({move:{x:0,y:0},walk:!1,sprint:!1,strafe:!1,jump:!1,look:{x:0,y:0},zoom:0,device:`keyboard`}),An=null;function jn(){let e=null,t=1/0;for(let n of Cn.list){let r=Math.hypot(U.x-n.talkAt[0],U.z-n.talkAt[1]);r<(n.reach??3.6)&&r<t&&(e={id:n.id,name:n.name},t=r)}return Math.hypot(U.x-Z.state.x,U.z-Z.state.z)<2.2&&!(t<2.5)&&(e={id:`fox`,name:`白狐`}),e}var Q=O.get(`view`)!==`first`,Mn=new S(0,1,0),Nn=new S,Pn=new S,Fn=new S,In={l:!1,r:!1},Ln=0;function Rn(e,t,n){let r=L.heightAt(e,t);Y.body.setTranslation({x:e,y:r+Y.t.radius+Y.halfHeight()+.05,z:t},!0),K.propagateModifiedBodyPositionsToColliders(),Y.feet.set(e,r,t),Y.prevFeet.copy(Y.feet),Y.visualY=r,Y.vel.set(0,0,0),Y.speed=0,Y.mode=`move`,Y.grounded=!0,Y.yaw=Y.lastYaw=n,J.lock=null,J.lockOff=null,J.enter(J.locoState({strafe:!1}),.05)}function zn(e){Q=e,q.group.visible=e,I.fov=e?52:68,I.updateProjectionMatrix(),e?(Rn(U.x,U.z,U.yaw+Math.PI),X.yaw=U.yaw+Math.PI,X.pitch=Math.min(.5,Math.max(-.3,.02-U.pitch)),X.pivot.set(0,0,0),X.distance=X.want):(U.vx=U.vz=0,L.uniforms.uWalker.value.w=0)}function Bn(e,t,n,r){let i=Math.cos($.angle),a=Math.sin($.angle),o=e*i+n*a,s=.5+.5*Math.sin((o-H*5)/9)*Math.sin(H*.37+n/23),c=$.speed*(.25+.75*s*s);return r.set(i*c,.2*Math.sin(H*2.3+e)*s,a*c)}function Vn(e){let t=Sn.read(e);Fn.copy(Y.feet);let n=Y.body.translation();Y.update(e,t,X.yaw);let r=Y.feet;(kt(r.x,r.z)&&!kt(Fn.x,Fn.z)||Math.hypot(r.x,r.z)>gn&&Math.hypot(r.x,r.z)>Math.hypot(Fn.x,Fn.z))&&(Y.body.setTranslation(n,!0),K.propagateModifiedBodyPositionsToColliders(),Y.feet.copy(Fn),Y.speed*=.5);let i=Y.visualRoot(e),a=q.man.object;a.position.copy(i),a.rotation.set(0,Y.yaw,0),a.updateMatrixWorld(!0);let o=Y.grounded&&Y.mode!==`jump`&&Y.mode!==`air`;Nn.copy(Y.vel).applyAxisAngle(Mn,-Y.yaw),J.update(e,{speed:Y.mode===`move`?Y.speed:Math.hypot(Nn.x,Nn.z),moveAngle:Y.moveAngle,grounded:Y.grounded}),J.relaxHands(Y.speed),J.uprightTrunk(e,Y.speed,o?1:.3);let s=Y.mode===`move`||Y.mode===`idleExtra`?Math.min(1,Math.max(0,1-(Y.speed-1.5)/2)):0;J.lookToward(e,I.getWorldDirection(Pn),s),J.armClearance(e),Y.mode===`move`&&!Y.strafe?J.leanInto(e,Y.turnRate,Y.speed,Y.accelF):J.leanInto(e,0,0,0),J.placeFeet(e,(e,t,n)=>Y.ground(e,t,n,1.4),i.y,+!!o),a.updateMatrixWorld(!0),Ln+=e;for(let e of[`l`,`r`]){let t=J.bones[`foot_${e}`].getWorldPosition(Pn).y-i.y;t>.2?In[e]=!0:t<.125&&In[e]&&(In[e]=!1,o&&Y.speed>.5&&Ln>.15&&(M.step(Y.speed>6?.42:Y.speed>3?.32:.22),Ln=0))}q.update(e,Bn,L.heightAt);let c=o&&!U.onGround;Object.assign(U,{x:i.x,y:i.y,z:i.z,vx:Y.vel.x,vz:Y.vel.z,onGround:o}),c&&(L.bend(U.x,U.z,.55,0,0,.7),M.step(.7)),bn(e,!1);let l=Math.hypot(z.sunDir.x,z.sunDir.z);L.uniforms.uWalker.value.set(i.x,i.z,.72,q.group.visible?Math.min(9,1.75*l/Math.max(.05,z.sunDir.y)):0),window.__tg?.view||(X.update(e,i,t.look,t.zoom,()=>null,(e,t)=>L.heightAt(e,t)+.5),I.updateMatrixWorld(),U.yaw=X.yaw-Math.PI,U.pitch=-X.pitch)}function Hn(){let e=window.__tg?.view;if(e){I.position.set(e.x,L.heightAt(e.x,e.z)+(e.y??hn),e.z),I.rotation.set(e.pitch??0,e.yaw??0,0),e.fov&&e.fov!==I.fov&&(I.fov=e.fov,I.updateProjectionMatrix()),I.updateMatrixWorld();return}if(Q)return;let t=Math.min(1,Math.hypot(U.vx,U.vz)/vn),n=U.onGround?Math.sin(U.bob)*.022*t:0;I.position.set(U.x,U.y+hn+n-U.dip,U.z),I.rotation.set(U.pitch,U.yaw,0),I.updateMatrixWorld()}var $={angle:Math.atan2(qe[1],qe[0])+.9,speed:4.5};function Un(e){z.setHour(Math.min(ye,Math.max(12,e))),wt(z),B.cast(z.sunDir),mn=z.hour}function Wn(e){Et.note(e)}function Gn(e){let t=fn[(e+fn.length)%fn.length];dn=0,Un(t.hour),Wn(t.name)}function Kn(e){$.speed=Math.min(12,Math.max(0,e)),L.setWind($.angle,$.speed)}N.addEventListener(`click`,()=>{M.start(),document.body.classList.contains(`begun`)||(document.body.classList.add(`begun`),setTimeout(()=>Wn(`升云船把你放在了崖顶。白狐望着那座塔，耳朵竖了起来`),1200)),On.click()||document.pointerLockElement!==N&&N.requestPointerLock()?.catch?.(()=>{})}),document.addEventListener(`pointerlockchange`,()=>{let e=document.pointerLockElement===N;document.body.classList.toggle(`playing`,e),e?M.start():W.clear()}),document.addEventListener(`mousemove`,e=>{document.pointerLockElement===N&&(U.yaw-=e.movementX*.0021,U.pitch=Math.min(1.45,Math.max(-1.45,U.pitch-e.movementY*.0021)))}),document.addEventListener(`keydown`,e=>{if(e.code===`KeyN`&&e.repeat,!e.repeat&&On.key(e.code,An))e.preventDefault();else{W.add(e.code),e.code===`KeyT`&&Gn(Math.max(0,fn.findIndex(e=>e.hour>z.hour+.05)));for(let t=0;t<fn.length;t++)e.code===`Digit${t+1}`&&Gn(t);e.code===`Digit0`&&(dn=1,Wn(`时间流动`)),e.code===`Comma`&&Un(z.hour-.25),e.code===`Period`&&Un(z.hour+.25),e.code===`KeyP`&&(R.paint=R.paint?0:sn),e.code===`KeyV`&&!Dn&&(zn(!Q),Wn(Q?`第三人称`:`第一人称`)),e.code===`Space`&&e.preventDefault()}}),document.addEventListener(`keyup`,e=>W.delete(e.code)),window.addEventListener(`blur`,()=>W.clear());function qn(){let e=P.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),new Promise(n=>{let r=()=>{if(e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED)return void setTimeout(r,2);e.deleteSync(t),n()};r()})}function Jn(e){Sn.override=On.blocking()?kn:null,Q?Vn(e):(Sn.read(e),yn(e)),Hn(),Dn&&(I.fov=40,I.updateProjectionMatrix()),Z.update(e,{x:U.x,z:U.z,bodyYaw:Y.yaw,speed:Math.hypot(U.vx,U.vz)},At,{watched:Dn,sinceTalk:On.g.sinceFoxTalk}),Cn.update(e,$.speed,U),An=jn(),On.update(e,An),L.update(e,I),nn.update?.(e,$.speed),V.update(e,$.speed,I),R.update(e,I),H+=e,ln.update(H),dn>0&&z.hour<20.4&&!window.__tg?.view&&(z.setHour(Math.min(ye,z.hour+e*dn*pn),!0),wt(z),Math.abs(z.hour-mn)>.04&&(B.cast(z.sunDir),mn=z.hour));let t=0;for(let[e,n,r,i]of B.trees){if(r>3)break;let a=(r===0?11.5:5.6)*i,o=Math.hypot(U.x-e,U.z-n);t=Math.max(t,1-Math.min(1,Math.max(0,(o-a*.8)/(a*2.2))))}let n=1-Math.min(1,Math.max(0,(d(U.x,U.z)-1)/8)),r=.5+.5*Math.sin(H*.23)*Math.sin(H*.37+1);M.update(e,{wind:$.speed,gust:r,tree:t,tarn:n,dusk:Math.min(1,Math.max(0,(z.hour-18.8)/1.4))}),z.update(e,I),R.exposure=z.exposure,R.render(F,I),On.afterRender()}k(`land`),await A(.5,`正在画远山`),await Qt,k(`skyWait`),await A(.64,`正在画云`),Un(Wt),Kn(O.has(`wind`)?Number(O.get(`wind`)):4.5),zn(Q),Q&&Vn(1/60),Hn(),L.update(0,I),z.update(0,I),await qn(),k(`clouds`),await A(.78,`正在调颜料`),await Promise.all([R.compile(F,I),Jt]),k(`sceneShaders`),await A(.9,`快好了`);{let[e,t]=[U.x,U.z];W.add(`KeyW`),Sn.keys.add(`KeyW`);for(let e=0;e<44;e++)Jn(1/30),await qn(),e%11==10&&await A(.9+e/44*.08,`快好了`);W.clear(),Sn.keys.clear(),Y.yaw=U.yaw+Math.PI,Object.assign(U,{x:e,z:t,vx:0,vz:0,walked:0,stride:0,bob:0,yaw:Ot,pitch:w.pitch}),Q&&zn(!0),L.reset(),Object.assign(Z.state,{x:G.fox.x,z:G.fox.z,following:!0,moving:!1,tx:void 0,tz:void 0,speed:0,yaw:G.fox.yaw}),H=0,Un(Wt),Jn(1/60),await qn()}k(`warm`);var Yn=new Je(new Uint8Array([0,0,0,255]),1,1);Yn.needsUpdate=!0;var Xn=L.uniforms.tShade.value;function Zn(e){let t=t=>e>=t;L.ground.mesh.visible=!0,L.blades.group.visible=t(2),L.flowers&&(L.flowers.group.visible=t(2)),an.visible=t(3),z.uniforms.uShowClouds.value=+!!t(3),z.uniforms.uShowBackdrop.value=0,B.group.visible=t(4),nn.group.visible=t(4),on.visible=t(4),cn.group.visible=t(4),ln.mesh.visible=t(4),un&&(un.visible=t(4)),L.uniforms.tShade.value=t(4)?Xn:Yn,q.group.visible=t(5),t(5)||(L.uniforms.uWalker.value.w=0),R.paint=t(6)?sn:0,R.inkOn=+!!t(6),R.colorGrade=+!!t(6),R.debugView=0}window.__tg={city:V,music:qt,game:On,fox:Z,people:Cn,spots:G,houses:rn,sounds:M,walker:Y,follow:X,input:Sn,wanderer:q,animator:J,setThird:zn,standAt:Rn,pickTime:Gn,timings:Nt,view:null,wind:$,THREE:pe,renderer:P,scene:F,camera:I,field:L,frame:R,sky:z,horizon:an,tarn:on,trees:B,farWoods:nn,stones:cn,swallows:ln,fluff:un,player:U,keys:W,tick:Jn,setHour:Un,setWind:Kn,fromValley:a,setStage:Zn,ready:!0};var Qn=0,$n=!1;function er(){let e=Rt&&!Ft;e!==$n&&($n=e,Qn=performance.now(),P.setAnimationLoop(e?e=>{let t=Math.min(.05,Math.max(0,(e-Qn)/1e3));Qn=e,Jn(t)}:null))}Yt(),Lt=!0,er(),Et.ready(),zt.ready(),window.__block={ready:!0,block:zt,timings:Nt};