// Spaces365 interactive hero: four night scenes, every light clickable, real 3D fixtures.
// mountHero(element, options) draws it and returns a function that removes it again.
import * as T from 'three';
import './spaces365Hero.css';

export function mountHero(root,{assetBase='/spaces365-hero/',bookHref='/book-demo',overviewHref='https://www.youtube.com/@viscommerce6098',onBook,onOverview,scene,syncHash=false,onScene}={}){
const off=new AbortController();let dead=false;
root.classList.add('vc-hero');
root.innerHTML=`<div id="vc-hero">
  <div id="vc-stage"></div>
  <div class="vc-shade" id="vc-shade"></div>
<div id="vc-spots"></div>
  <section id="vc-copy">
    <h1>Your luminaires, lit in your customer’s space.</h1>
    <div>
      <p id="vc-text">Click any light. Switch it, dim it, change its color. This is how buyers approve before anything is built.</p>
      <div class="vc-cta">
        <a class="vc-btn" href="${bookHref}" data-a="book">Book a 30-min briefing</a>
        <a class="vc-btn vc-ghost" href="${overviewHref}" data-a="overview">Watch the overview</a>
      </div>
    </div>
  </section>
<div id="vc-moods" role="group" aria-label="Lighting mood"></div>
  <aside id="vc-panel" aria-label="Light controls">
    <header><h2 id="vc-pn"></h2><button class="vc-sw" id="vc-sw" role="switch" aria-checked="true" aria-label="On or off"></button></header>
    <p id="vc-pd"></p>
    <div id="vc-fin" role="group" aria-label="Finish"></div>
    <label for="vc-dim">Brightness<output id="vc-dimo"></output></label><input id="vc-dim" type="range" min="1" max="100">
    <label for="vc-cct">Color temperature<output id="vc-ccto"></output></label><input id="vc-cct" type="range" min="2700" max="5000" step="100">
    <div class="vc-row"><button id="vc-next">Next light</button><button id="vc-back">Full view</button></div>
  </aside>
  <div id="vc-hint" role="status"></div>
  <div id="vc-tabs" role="tablist" aria-label="Market"></div>
</div>`;
root.addEventListener('click',e=>{const a=e.target.closest('[data-a]'),f=a&&(a.dataset.a==='book'?onBook:onOverview);if(f&&!e.metaKey&&!e.ctrlKey){e.preventDefault();f(e)}},{signal:off.signal});
const $=i=>root.querySelector('#vc-'+i),hero=$('hero'),stage=$('stage');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- scenes ----------
 size: photo pixels, vp: vanishing point, f: focal length in px, tex: light maps, m: 1 when there is an 8th light (ambient then sits in the depth map, green)
 at: hotspot, v: zoom view [centre x, centre y, width], hit: click area [x,y,rx,ry], t: seconds into the intro */
const SCENES={
residential:{low:1,size:[1792,896],vp:[880,554],f:1000,home:[896,940],m:0,tex:['room','l1','l2','l3','depth'],par:[.055,.36],pool:[900,120,330,105],glass:[613,1262],fix:[.12,0,-6],
 text:'Click any light. Switch it, dim it, change its color. This is how buyers approve before anything is built.',
 lights:[
 {id:'ch', n:'Three-ring chandelier',d:'Ambient light. Drag to rotate it in 3D.',at:[905,424],v:[905,262,780],hit:[900,240,190,180],t:2.75},
 {id:'cove',n:'Cove lighting',d:'Indirect light washing the ceiling tray.',at:[1180,258],v:[1230,190,860],hit:[1300,235,130,60],t:1.2},
 {id:'acc',n:'Accent spots',d:'Narrow beams grazing the travertine wall.',at:[268,262],v:[245,330,760],hit:[230,360,130,170],t:1.65},
 {id:'cab',n:'Cabinet lighting',d:'Slim strips under every shelf.',at:[470,440],v:[470,450,640],hit:[472,460,40,200],t:.85},
 {id:'con',n:'Floating console glow',d:'Low-level light under the console.',at:[335,652],v:[270,680,720],hit:[180,700,220,60],t:.5},
 {id:'tab',n:'Table lamp',d:'Opal dome, soft light at seat height.',at:[1514,562],v:[1470,610,620],hit:[1514,590,70,75],t:2.05},
 {id:'arc',n:'Arc task lamp',d:'Focused light for reading on the sofa.',at:[1175,452],v:[1185,520,660],hit:[1175,455,60,45],t:2.3}],
 moods:[['Evening',[1,1,1,1,1,1,1],2700],['Reading',[.25,.4,.5,.7,.7,1,1],2700],['Movie',[0,.38,0,.65,1,.4,0],2700],['All off',[0,0,0,0,0,0,0],0]]},
commercial:{low:1,size:[2088,1044],vp:[1097,546],f:1100,home:[1060,1120],m:1,tex:['com','c1','c2','c3','c-depth'],par:[.06,.30],pool:[1130,150,300,110],glass:[0,0],fix:[.19,0,-6],
 text:'Click any light. Owners, designers and engineers all see the same office, lit with your fixtures.',
 lights:[
 {id:'ch', n:'Three-tier ring chandelier',d:'Statement light over the lobby. Drag to rotate it in 3D.',at:[1132,440],v:[1132,290,820],hit:[1132,270,200,150],t:3},
 {id:'cove',n:'Cove lighting',d:'Indirect light washing the ceiling trays.',at:[1395,288],v:[1330,230,900],hit:[1420,250,110,60],t:1.1},
 {id:'trk',n:'Track spotlights',d:'Adjustable heads aimed at the artwork.',at:[443,284],v:[450,420,760],hit:[450,400,230,150],t:1.55},
 {id:'down',n:'Downlights and slots',d:'Recessed points and ceiling lines for general light.',at:[966,368],v:[1010,400,760],hit:[980,350,110,40],t:.8},
 {id:'lin',n:'Linear pendants',d:'Direct light, evenly spread over the desks.',at:[1755,428],v:[1690,500,860],hit:[1755,426,200,28],t:2},
 {id:'task',n:'Desk task lamps',d:'Personal light at every workstation.',at:[1508,612],v:[1560,640,640],hit:[1500,640,75,60],t:2.35},
 {id:'lamp',n:'Lounge globe lamp',d:'Soft glow at seat height for the waiting area.',at:[148,570],v:[250,600,620],hit:[148,570,60,60],t:2.65},
 {id:'plant',n:'Planter strip',d:'Low-level line that guides people in.',at:[892,712],v:[880,680,640],hit:[880,690,90,60],t:.5}],
 moods:[['Evening',[1,1,1,1,1,1,1,1],2700],['Focus',[.5,.6,.4,.9,1,1,.5,.6],4000],['After hours',[0,.4,.75,0,0,.0,.8,1],2700],['All off',[0,0,0,0,0,0,0,0],0]]},
street:{low:1,size:[1600,900],vp:[930,481],f:1400,home:[866,560],m:0,tex:['str','s1','s2','s3','s-depth'],par:[0,.07],pin:22.5,sway:6,pool:[0,0,1,1],glass:[0,0],fix:[0,0,0],fog:1,drag:'Drag to turn the street light',
 fin:[['Silver','#b4b9be',.38],['Black','#17181a',.5],['Bronze','#5b4230',.42]],
 text:'Click any light. City teams and residents see the same street, at night, before a single pole goes up.',
 lights:[
 {id:'ch', n:'LED street lights',d:'Eight poles, both sides of the road. Drag to turn the nearest one in 3D.',at:[395,250],v:[330,300,560],hit:[330,260,130,60],t:2.9},
 {id:'por',n:'Porch lights',d:'Wall lanterns and soffit light at every front door.',at:[1383,585],v:[1430,590,540],hit:[1480,620,130,70],t:1.2},
 {id:'win',n:'Window glow',d:'Warm rooms behind the glass.',at:[1366,446],v:[1430,440,520],hit:[1370,445,55,45],t:.8},
 {id:'pat',n:'Path bollards',d:'Low, glare-free light along both walkways.',at:[1235,668],v:[1200,690,560],hit:[1235,690,60,50],t:1.65},
 {id:'tre',n:'Tree uplights',d:'Ground spots that lift the canopy.',at:[80,560],v:[230,500,640],hit:[90,460,90,200],t:2},
 {id:'fac',n:'Facade downlights',d:'Soffit spots that graze brick and siding.',at:[1478,420],v:[1440,440,520],hit:[1540,450,60,60],t:2.35},
 {id:'car',n:'Vehicle lights',d:'Switch them off to judge the street lighting alone.',at:[832,672],v:[790,660,520],hit:[790,650,130,60],t:.5}],
 moods:[['Evening',[1,1,1,1,1,1,1],2700],['4000K roadway',[1,.8,.8,.8,.5,.4,1],[4000,2700,2700,3000,2700,2700,2700]],['Late night',[.45,.6,.12,.8,.25,0,0],2700],['All off',[0,0,0,0,0,0,0],0]]},
backyard:{low:1,size:[1600,850],vp:[1189,444],f:1100,home:[790,985],m:1,tex:['yard','b1','b2','b3','b-depth'],par:[.03,.24],pin:6,pool:[0,0,1,1],glass:[0,0],fix:[-4.43,-1.35,-5.96],drag:'Drag to turn the bollard',
 fin:[['Black','#1a1a1b',.5],['Bronze','#5b4230',.42],['Silver','#b4b9be',.36]],
 text:'Click any light. Homeowners and landscape architects see the whole evening before the first trench is dug.',
 lights:[
 {id:'ch', n:'Path bollards',d:'Low light for safe steps. Drag to turn the nearest one in 3D.',at:[370,541],v:[400,590,520],hit:[372,610,45,95],t:1.1},
 {id:'str',n:'Roofline LED strip',d:'One continuous line that draws the curve of the canopy.',at:[742,231],v:[740,250,760],hit:[790,245,170,40],t:2.6},
 {id:'dl',n:'Canopy downlights',d:'Recessed in the timber, aimed at the dining table.',at:[557,214],v:[690,380,620],hit:[690,470,110,60],t:2.2},
 {id:'wal',n:'Up and down wall lights',d:'Two beams that bring out the split-face stone.',at:[458,354],v:[450,350,460],hit:[452,350,50,110],t:1.8},
 {id:'int',n:'Interior glow',d:'The rooms behind the sliding glass.',at:[640,390],v:[600,400,560],hit:[640,390,80,80],t:.8},
 {id:'tre',n:'Tree uplights',d:'Ground spots that lift each canopy and mirror in the water.',at:[1330,360],v:[1220,390,680],hit:[1330,370,90,110],t:2.9},
 {id:'pool',n:'Pool and waterfall',d:'Underwater floods and a lit sheer descent.',at:[1000,600],v:[1090,590,720],hit:[1200,640,330,110],t:.4},
 {id:'gar',n:'Garden spots',d:'Small spikes hidden in the ornamental grasses.',at:[205,560],v:[270,560,620],hit:[180,570,150,80],t:1.45}],
 moods:[['Evening',[1,1,1,1,1,1,1,1],2700],['Dinner',[.5,.85,1,.7,.7,.45,.45,.35],2700],['Night swim',[.45,.4,0,.25,.2,.6,1,.2],2700],['All off',[0,0,0,0,0,0,0,0],0]]}};
const FIN0=[['Gold','#e2b85c',.27],['Black','#1b1a1a',.42],['Nickel','#b9b6b0',.2]];
const NAMES=['Residential','Commercial','Street','Backyard'];
let FIN,SC,LIGHTS,MOODS,st,W,H,VX,VY,F,key_='residential';
function use(k){key_=k;SC=SCENES[k];LIGHTS=SC.lights;FIN=SC.fin||FIN0;MOODS=SC.moods;[W,H]=SC.size;[VX,VY]=SC.vp;F=SC.f;
  st={};LIGHTS.forEach(l=>st[l.id]={on:true,dim:1,k:2700,cur:0,ck:2700,boot:l.t*1000})}
use(SCENES[scene]?scene:SCENES[location.hash.slice(1)]?location.hash.slice(1):'residential');

/* ---------- UI ---------- */
function dress(){
hero.classList.toggle('vc-low',!!SC.low);
$('spots').innerHTML=LIGHTS.map((l,i)=>`<button data-i="${i}" aria-label="${l.n}"><i></i><span>${l.n}</span></button>`).join('');
$('moods').innerHTML=MOODS.map((m,i)=>`<button data-m="${i}" aria-pressed="${!i}">${m[0]}</button>`).join('');
$('tabs').innerHTML=NAMES.map(t=>{const k=t.toLowerCase();return`<button role="tab" data-k="${k}" aria-selected="${k===key_}">${t}${SCENES[k]?'':'<small>Next</small>'}</button>`}).join('');
$('text').textContent=SC.text;
$('fin').innerHTML=FIN.map((f,i)=>`<button data-f="${i}" aria-pressed="${!i}" style="--c:${f[1]}"><i></i>${f[0]}</button>`).join('');
}
dress();
hero.classList.add('vc-booting');
let focus=-1,hintT;
const hint=(t,ms=2600)=>{$('hint').textContent=t;$('hint').classList.add('vc-on');clearTimeout(hintT);hintT=setTimeout(()=>$('hint').classList.remove('vc-on'),ms)};
function paint(){
  LIGHTS.forEach((l,i)=>$('spots').children[i].dataset.on=st[l.id].on?1:0);
  if(focus<0)return;const l=LIGHTS[focus],s=st[l.id];
  $('pn').textContent=l.n;$('pd').textContent=l.d;$('sw').setAttribute('aria-checked',s.on);
  $('dim').value=Math.round(s.dim*100);$('dimo').textContent=s.on?Math.round(s.dim*100)+'%':'Off';
  $('cct').value=s.k;$('ccto').textContent=s.k+' K';$('fin').style.display=l.id==='ch'?'':'none';
}
const unmood=()=>[...$('moods').children].forEach(b=>b.setAttribute('aria-pressed',false));
function go(i){focus=i;hero.classList.toggle('vc-zoomed',i>=0);cv?.classList.toggle('vc-drag',i===0);spinT=0;paint();aim();if(i===0)hint(SC.drag||'Drag to rotate the chandelier')}
$('spots').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
$('moods').onclick=e=>{const b=e.target.closest('button');if(!b)return;const m=MOODS[b.dataset.m];
  LIGHTS.forEach((l,i)=>{const s=st[l.id];s.on=m[1][i]>0;if(s.on)s.dim=m[1][i];if(m[2])s.k=m[2][i]||m[2]});
  unmood();b.setAttribute('aria-pressed',true);paint();kick()};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k===key_)go(-1);else if(SCENES[b.dataset.k])change(b.dataset.k);else hint(b.firstChild.textContent+' scene is coming next.')};
$('sw').onclick=()=>{const s=st[LIGHTS[focus].id];s.on=!s.on;unmood();paint();kick()};
$('dim').oninput=e=>{const s=st[LIGHTS[focus].id];s.dim=e.target.value/100;s.on=true;unmood();paint();kick()};
$('cct').oninput=e=>{st[LIGHTS[focus].id].k=+e.target.value;unmood();paint();kick()};
$('next').onclick=()=>go((focus+1)%LIGHTS.length);$('back').onclick=()=>go(-1);
addEventListener('keydown',e=>{if(e.key==='Escape'&&focus>=0)go(-1)},{signal:off.signal});
$('fin').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('fin').children].forEach(x=>x.setAttribute('aria-pressed',x===b));
  const f=FIN[b.dataset.f];metal.color.set(f[1]);metal.roughness=f[2];kick()};

/* ---------- renderer ---------- */
let R,cv;try{R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});cv=R.domElement;stage.append(cv)}catch(e){stage.innerHTML=`<img src="${assetBase}room-lo.webp" alt="Living room at dusk">`;stage.classList.add('vc-on');hero.classList.remove('vc-booting');return()=>{off.abort();root.replaceChildren()}}
R.autoClear=false;let dpr=Math.min(devicePixelRatio||1,2);
const load=(u,srgb)=>new T.TextureLoader().loadAsync(assetBase+u).then(t=>{t.colorSpace=T.NoColorSpace;t.generateMipmaps=!!srgb;t.minFilter=srgb?T.LinearMipmapLinearFilter:T.LinearFilter;t.anisotropy=4;return t});
const kelvin=k=>{k/=100;const r=k<=66?255:329.7*(k-60)**-.1332,g=99.47*Math.log(k)-161.12,b=k>=66?255:138.52*Math.log(k-10)-305.04;return[r,g,b].map(v=>(Math.min(255,Math.max(0,v))/255)**2.2)};
const K0=kelvin(2700),tint=(k,amt=.52)=>{const c=kelvin(k),r=c.map((v,i)=>(v/K0[i])**amt),y=.2126*r[0]+.7152*r[1]+.0722*r[2];return new T.Vector3(...r.map(v=>v/y))};

const tri=new T.BufferGeometry();tri.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));tri.setAttribute('uv',new T.BufferAttribute(new Float32Array([0,0,2,0,0,2]),2));
const VS='varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}';
const flat=new T.Camera(),full=(fs,u,o={})=>{const m=new T.Mesh(tri,new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,...o}));m.frustumCulled=false;const s=new T.Scene();s.add(m);s.m=m.material;return s};
const RT=()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false});
const g0=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}),g1=RT(),g2=RT(),g3=RT();

const uR={base:{},l1:{},l2:{},l3:{},depth:{},rings:{value:g1.texture},rect:{value:new T.Vector4()},cam:{value:new T.Vector2()},
  size:{value:new T.Vector2()},vp:{value:new T.Vector2()},par:{value:new T.Vector3()},pool:{value:new T.Vector4()},glass:{value:new T.Vector3()},pin:{value:.1667},
  lv:{value:Array.from({length:8},()=>new T.Vector3())},glowC:{value:new T.Vector3()}};
const room=full(`precision highp float;varying vec2 q;uniform sampler2D base,l1,l2,l3,depth,rings;uniform vec4 rect;uniform vec2 cam;uniform vec3 lv[8],glowC,par,glass;uniform vec2 size,vp;uniform vec4 pool;uniform float pin;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
void main(){
  vec2 p=mix(rect.xy,rect.zw,vec2(q.x,1.-q.y));            // photo pixels, y down
  vec2 s=size,u=p;
  for(int i=0;i<3;i++){float z=texture2D(depth,vec2(u.x/s.x,1.-u.y/s.y)).r;u=p+cam*(par.x+par.y*z-pin)*par.z;}
  vec2 t=vec2(u.x/s.x,1.-u.y/s.y);
  vec3 b=lin(texture2D(base,t).rgb),a=texture2D(l1,t).rgb,c=texture2D(l2,t).rgb,d=texture2D(l3,t).rgb;
  vec3 L=a.r*lv[0]+a.g*lv[1]+a.b*lv[2]+c.r*lv[3]+c.g*lv[4]+c.b*lv[5]+d.r*lv[6];
  float am=mix(d.g,pow(texture2D(depth,t).g,2.),glass.z);L+=d.g*lv[7]*glass.z;
  float room=clamp(dot(lv[0]+lv[1]+lv[2],vec3(.111)),0.,1.);
  vec3 amb=mix(mix(vec3(.62,.86,1.5),vec3(1.),room),vec3(1.),d.b);
  vec3 o=b*(L+am*amb);
  vec2 e=(u-pool.xy)/pool.zw;o+=b*lv[0]*a.r*.55*exp(-dot(e,e));        // pool of light above the rings
  if(u.x<glass.y&&u.x>glass.x){vec2 r=vp+(p-vp)*2.333;   // rings mirrored in the window glass
    vec2 k=(r-rect.xy)/(rect.zw-rect.xy);if(k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.)o+=texture2D(rings,vec2(k.x,1.-k.y)).rgb*.075*d.b;}
  o=mix(o,1.-exp(-o*1.6),smoothstep(.75,1.6,max(o.r,max(o.g,o.b))));
  float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  gl_FragColor=vec4(pow(max(o,0.),vec3(1./2.2))+(n-.5)/255.,1.);
}`,uR);
const uB={t:{},d:{value:new T.Vector2()}};
const blur=full(`precision highp float;varying vec2 q;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-8;i<=8;i++){float x=float(i)/3.4,g=exp(-.5*x*x);c+=texture2D(t,q+d*float(i)).rgb*g;w+=g;}gl_FragColor=vec4(c/w,1.);}`,uB);
const uG={a:{value:g1.texture},b:{value:g3.texture},c:{value:new T.Vector3()}};
const glow=full(`precision highp float;varying vec2 q;uniform sampler2D a,b;uniform vec3 c;void main(){vec3 g=(texture2D(a,q).rgb*.34+texture2D(b,q).rgb*.62)*c;gl_FragColor=vec4(pow(g,vec3(.72)),1.);}`,uG,{transparent:true,blending:T.CustomBlending,blendSrc:T.OneMinusDstColorFactor,blendDst:T.OneFactor});

/* ---------- the chandelier: real geometry in room metres, eye level at y = 0 ---------- */
const S3=new T.Scene(),FIX={residential:new T.Group(),commercial:new T.Group(),street:new T.Group(),backyard:new T.Group()},cam=new T.PerspectiveCamera();cam.matrixAutoUpdate=false;
const metal=new T.MeshStandardMaterial({color:FIN0[0][1],metalness:1,roughness:FIN0[0][2],side:T.DoubleSide});
const wire=new T.MeshStandardMaterial({color:'#b98a52',metalness:.9,roughness:.4});
const uL={lv:{value:0},c:{value:new T.Vector3(1,1,1)},room:{value:0}};
const lens=new T.ShaderMaterial({uniforms:uL,side:T.DoubleSide,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:`varying vec3 n,v;uniform float lv,room;uniform vec3 c;void main(){float f=abs(dot(normalize(n),normalize(v)));float up=normalize(n).y*.5+.5;
 vec3 off=vec3(.30,.27,.24)*(.10+.5*room)*(.55+.45*f)+vec3(.02,.03,.05)*up;vec3 on=mix(vec3(1.,.72,.38),vec3(1.,.955,.86),smoothstep(.05,.62,f))*c;
 float m=smoothstep(0.,.5,lv);vec3 o=mix(off,min(on,1.)*(.45+.55*lv),m);gl_FragColor=vec4(pow(o,vec3(1./2.2)),1.);}`});
const white=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',uniforms:{c:{value:new T.Vector3()}},fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}'});
let fix=FIX.residential;
const V=(x,y)=>new T.Vector2(x,y);
const line=(a,b,r)=>{const d=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),wire);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());fix.add(m)};
{
  const CY=2.72;
  const bh=.05;
  const can=new T.Mesh(new T.LatheGeometry([V(0,-.075),V(.31,-.075),V(.335,-.066),V(.34,-.05),V(.34,0)],96),metal);can.position.y=CY;fix.add(can);
  let tail;const chrome=new T.MeshStandardMaterial({color:'#e8e2d8',metalness:1,roughness:.15});
  [[1.08,1.88,-.06,-.27,.02,0],[.74,1.46,-.2,.3,-.06,1.05],[.39,1.05,-.3,-.4,.04,.5]].forEach(([r,y,rx,rz,dx,ph])=>{
    const g=new T.Group();g.position.set(dx,y,0);g.rotation.set(rx,0,rz);
    // gold inner band with returned lips, opal half-round diffuser outside
    g.add(new T.Mesh(new T.LatheGeometry([V(r+.006,-bh),V(r-.012,-bh),V(r-.018,-bh+.006),V(r-.018,bh-.006),V(r-.012,bh),V(r+.006,bh)],200),metal));
    const pts=[];for(let i=0;i<=16;i++){const a=-Math.PI/2+Math.PI*i/16;pts.push(V(r+.004+.036*Math.cos(a),(bh-.002)*Math.sin(a)))}
    const l=new T.Mesh(new T.LatheGeometry(pts,200),lens);g.add(l);
    fix.add(g);g.updateMatrixWorld(true);tail=g.matrixWorld.clone();
    for(let i=0;i<(r<.5?2:3);i++){const a=ph+i*(r<.5?Math.PI:2.0944),e=new T.Vector3(Math.cos(a)*(r-.008),bh,Math.sin(a)*(r-.008)).applyMatrix4(g.matrixWorld),q=.13+.1*(r>.7?1:.4),s=new T.Vector3(Math.cos(a+(r<.8?.35:0))*q,CY-.075,Math.sin(a+(r<.8?.35:0))*q);line(s,e,.0042);
      const c=new T.Mesh(new T.CylinderGeometry(.013,.016,.02,16),chrome);c.position.copy(s);fix.add(c)}
  });
  const low=new T.Vector3(Math.cos(1.9)*.38,-.045,Math.sin(1.9)*.38).applyMatrix4(tail),mid=new T.Vector3(.01,1.45,0);line(new T.Vector3(0,CY-.075,0),mid,.006);line(mid,low,.0045);
}
fix=FIX.commercial;
{ // three level rings: metal hoop outside, opal light facing in and down
  const CY=1.95,bh=.052;
  const can=new T.Mesh(new T.LatheGeometry([V(0,-.09),V(.235,-.09),V(.25,-.08),V(.25,0)],96),metal);can.position.y=CY;fix.add(can);
  [[1.02,1.5,0],[.74,1.14,.6],[.47,.8,1.2]].forEach(([r,y,ph],n)=>{
    const hoop=new T.Mesh(new T.LatheGeometry([V(r-.012,-bh+.006),V(r+.014,-bh),V(r+.02,-bh+.006),V(r+.02,bh-.006),V(r+.014,bh),V(r-.05,bh),V(r-.052,bh-.006)],200),metal);hoop.position.y=y;fix.add(hoop);
    const pts=[];for(let i=0;i<=14;i++){const a=-Math.PI/2-Math.PI*i/14*.98;pts.push(V(r-.03+.03*Math.cos(a)*1.1+(i<3?.016*(1-i/3):0),(bh-.008)*Math.sin(a)-.004))}
    const l=new T.Mesh(new T.LatheGeometry(pts,200),lens);l.position.y=y;fix.add(l);
    for(let i=0;i<4;i++){const a=ph+.4+i*Math.PI/2,q=.2-n*.055;line(new T.Vector3(Math.cos(a)*q,CY-.09,Math.sin(a)*q),new T.Vector3(Math.cos(a)*(r-.015),y+bh,Math.sin(a)*(r-.015)),.0042)}
  });
}
// street: eight LED poles and ten bollards, metres, eye 4.4 m above the road
const lens2=lens.clone(),white2=white.clone();lens2.uniforms.room.value=.1;
const uC={lv:{value:0},c:{value:new T.Vector3()},off:{value:0}};
const haze=new T.ShaderMaterial({uniforms:uC,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneMinusDstColorFactor,blendDst:T.OneFactor,vertexShader:VS.replace('vec4(position.xy,0.,1.)','projectionMatrix*modelViewMatrix*vec4(position,1.)'),
 fragmentShader:'varying vec2 q;uniform float lv;uniform vec3 c;void main(){float y=1.-q.y,x=(q.x-.5)*2.,w=.05+.62*y;float a=exp(-x*x/(w*w)*1.6)*exp(-y*3.4)*smoothstep(1.,.6,y)*smoothstep(0.,.02,y);gl_FragColor=vec4(pow(c*a*lv*.2,vec3(.8)),1.);}'});
const NEAR=new T.Group();
{
  const G=-4.4,arc=new T.CatmullRomCurve3([[0,7.75],[.5,8.02],[1.3,8.3],[2.2,8.42],[2.75,8.44]].map(p=>new T.Vector3(p[0],p[1],0)));
  const geo={pole:new T.CylinderGeometry(.065,.115,7.95,28),base:new T.LatheGeometry([V(0,.34),V(.13,.34),V(.17,.28),V(.19,.05),V(.24,.04),V(.24,0)],28),arm:new T.TubeGeometry(arc,40,.042,14),
    brace:new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0,7.2,0),new T.Vector3(.7,7.75,0),new T.Vector3(1.5,8.33,0)]),24,.028,10),cap:new T.SphereGeometry(.075,20,12)};
  const sh=new T.Shape();sh.moveTo(-.1,-.07);sh.bezierCurveTo(.1,-.17,.3,-.2,.62,-.19);sh.bezierCurveTo(.93,-.18,.98,-.09,.98,0);sh.bezierCurveTo(.98,.09,.93,.18,.62,.19);sh.bezierCurveTo(.3,.2,.1,.17,-.1,.07);sh.closePath();
  geo.head=new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelThickness:.035,bevelSize:.03,bevelSegments:4,curveSegments:24});geo.head.rotateX(Math.PI/2);
  geo.lens=new T.BoxGeometry(.56,.035,.27);geo.fin=new T.BoxGeometry(.3,.05,.012);
  const pole=(x,z,dir,near)=>{const g=near?NEAR:new T.Group();const add=(q,m,X=0,Y=0,Z=0)=>{const o=new T.Mesh(q,m);o.position.set(X,Y,Z);g.add(o);return o};
    add(geo.pole,metal,0,3.97);add(geo.base,metal);add(geo.arm,metal);add(geo.brace,metal);add(geo.cap,metal,0,7.95);
    add(geo.head,metal,2.7,8.47);add(geo.lens,lens,3.22,8.37);for(let i=0;i<5;i++)add(geo.fin,metal,3.1,8.5,-.1+i*.05);
    const h=add(new T.PlaneGeometry(10,8.6),haze,3.22,8.36-4.3);h.userData.haze=true;if(near)h.renderOrder=1;
    g.position.set(x,G,-z);g.rotation.y=dir<0?Math.PI:0;g.userData.r=g.rotation.y;FIX.street.add(g)};
  [22.5,42,61.5,81].forEach((z,i)=>{pole(-11.75,z,1,!i);pole(3.3,z,-1)});
  const post=new T.CylinderGeometry(.075,.085,.72,24),ring=new T.CylinderGeometry(.07,.07,.11,24),top=new T.CylinderGeometry(.085,.085,.05,24);
  [[6.1,20],[6.1,28],[6.1,36],[6.1,44],[6.1,54],[-14.3,23],[-14.3,30],[-14.3,40],[-14.3,50],[-14.3,62]].forEach(([x,z])=>[[post,metal,.36],[ring,lens2,.775],[top,metal,.855]].forEach(([q,m,y])=>{const o=new T.Mesh(q,m);o.position.set(x,G+y,-z);FIX.street.add(o)}));
}
// backyard: square bollard, black body, frosted light chamber
{
  const g=FIX.backyard,add=(q,m,y)=>{const o=new T.Mesh(q,m);o.position.y=y;g.add(o);return o};
  const sq=(w,h,b=.008)=>{const a=w/2-b,k=new T.Shape();k.moveTo(-a,-a);k.lineTo(a,-a);k.lineTo(a,a);k.lineTo(-a,a);k.closePath();const e=new T.ExtrudeGeometry(k,{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:3});e.rotateX(-Math.PI/2);e.translate(0,b,0);return e};
  add(sq(.25,.02,.006),metal,0);add(sq(.2,.75),metal,.018);add(sq(.2,.032,.006),metal,.91);
  add(sq(.168,.145,.004),lens,.767);for(const[x,z]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const o=add(new T.BoxGeometry(.014,.15,.014),metal,.84);o.position.x=x*.088;o.position.z=z*.088}
  for(let i=0;i<3;i++)add(new T.BoxGeometry(.176,.005,.176),metal,.8+i*.037);
  const o=add(new T.CylinderGeometry(.016,.016,.006,24),wire,.69);o.rotation.x=Math.PI/2;o.position.z=.101;g.scale.set(.74,1,.74);
}
const sun=new T.DirectionalLight('#9db8ff',0);sun.position.set(-4,6,8);S3.add(sun);
const fog=new T.Fog('#2c3040',30,170);
for(const k in FIX)S3.add(FIX[k]);
const key=new T.PointLight('#ffd9a0',0,0,1.4);key.position.set(.12,1.4,-5.2);S3.add(key);

/* ---------- view ---------- */
let cw=1,chh=1,view=null,from=null,to=null,vt=1,spin=0,spinT=0,mx=0,my=0,px=0,py=0,raf=0,last=0,born=0,ready=false,slow=0;
function homeView(){const a=cw/chh,m=14;let w=Math.min(W-2*m,(H-2*m)*a),h=w/a;if(h>H-2*m){h=H-2*m;w=h*a}
  const narrow=a<1.2;return[SC.home[narrow?1:0],Math.max(m+h/2,a>2?h/2+m+(key_==='residential'?0:30):H/2),w]}
function fit(v){const a=cw/chh,m=14;let w=Math.min(v[2],W-2*m,(H-2*m)*a),h=w/a;return[Math.min(W-m-w/2,Math.max(m+w/2,v[0])),Math.min(H-m-h/2,Math.max(m+h/2,v[1])),w]}
function aim(){if(!view){view=fit(homeView());return}
  let v=homeView();if(focus>=0){const l=LIGHTS[focus].v;const a=cw/chh;v=[...l];if(a<1.2)v[2]=Math.min(l[2],520*Math.max(a,.7));else v[0]+=l[2]*.13}
  from=[...view];to=fit(v);vt=calm?1:0;if(calm)view=to;kick()}
function size(){cw=stage.clientWidth||1;chh=stage.clientHeight||1;R.setPixelRatio(dpr);R.setSize(cw,chh,false);
  const q=Math.max(.5,Math.min(1,900/(cw*dpr))),w=Math.max(8,cw*dpr*q|0),h=Math.max(8,chh*dpr*q|0);g0.setSize(w,h);g1.setSize(w>>1,h>>1);g2.setSize(w>>1,h>>1);g3.setSize(w>>2,h>>2);
  view=null;vt=1;aim();if(focus>=0){aim();view=to;vt=1}kick()}
const kick=()=>{if(!raf&&ready&&!dead)raf=requestAnimationFrame(tick)};

function tick(now){
  raf=0;const dt=Math.min(.05,(now-last)/1000||.016);let busy=false;
  if(now-last<120&&last){slow=slow*.92+(now-last)*.08;if(slow>30&&dpr>.8){dpr=Math.max(.8,dpr*.8);slow=14;size()}}last=now;
  if(vt<1&&to){vt=Math.min(1,vt+dt/1.15);const e=vt<.5?4*vt**3:1-((-2*vt+2)**3)/2;const lw=Math.exp(Math.log(from[2])+(Math.log(to[2])-Math.log(from[2]))*e);
    const k=Math.abs(to[2]-from[2])>1?(lw-from[2])/(to[2]-from[2]):e;view=[from[0]+(to[0]-from[0])*k,from[1]+(to[1]-from[1])*k,lw];busy=true}
  const f=1-Math.exp(-dt*6),near=(a,b,e)=>Math.abs(a-b)>e;
  px+=(mx-px)*f;py+=(my-py)*f;if(near(px,mx,.002)||near(py,my,.002))busy=true;
  spin+=(spinT-spin)*(1-Math.exp(-dt*(focus===0?9:2.2)));if(near(spin,spinT,.001))busy=true;
  LIGHTS.forEach((l,i)=>{const s=st[l.id],g=(s.on?s.dim:0)*(now-born>s.boot?1:0);s.cur+=(g-s.cur)*(1-Math.exp(-dt*(now-born<5200?3.2:7)));s.ck+=(s.k-s.ck)*(1-Math.exp(-dt*9));
    if(near(s.cur,g,.002)||near(s.ck,s.k,4)||now-born<s.boot)busy=true;const p=s.cur**1.6;uR.lv.value[i].copy(tint(s.ck)).multiplyScalar(p)});
  draw();if(busy)kick();
}
function draw(){
  const a=cw/chh,w=view[2],h=w/a,x0=view[0]-w/2,y0=view[1]-h/2,amp=(focus>=0?.035:.055)*(SC.sway||1),pin=SC.pin||6,cx=px*amp,cy=py*amp*.45;
  uR.rect.value.set(x0,y0,x0+w,y0+h);uR.cam.value.set(cx,-cy);
  const n=.1,k=n/F;cam.projectionMatrix.makePerspective((x0-VX)*k,(x0+w-VX)*k,(VY-y0)*k,(VY-y0-h)*k,n,200);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  // eye moves, view stays pinned on the chandelier plane, exactly as the photo warp does
  const e=cam.projectionMatrix.elements;cam.matrixWorld.makeTranslation(cx,cy,0);cam.matrixWorldInverse.copy(cam.matrixWorld).invert();e[8]-=e[0]*cx/pin;e[9]-=e[5]*cy/pin;
  if(key_==='street')NEAR.rotation.y=spin;else fix.rotation.y=spin+px*.05;
  const c=st.ch,lv=c.cur**1.3,tc=tint(c.ck,.27),rm=st.cove?st.cove.cur*.5+c.cur*.35+(st.acc||st.down).cur*.15:.25+.45*c.cur;
  uL.lv.value=c.cur;uL.c.value.copy(tc);uL.room.value=rm;fix.visible=true;S3.environmentIntensity=.12+1.5*rm;key.intensity=3.2*lv;key.color.setRGB(tc.x,.82*tc.y,.55*tc.z);
  const far=!!SC.fog;S3.fog=far?fog:null;sun.intensity=far?.9:key_==='backyard'?2.4:0;if(far){key.intensity=0;S3.environmentIntensity=.7+1.6*c.cur;const p=st.pat;uC.lv.value=lv;uC.c.value.set(1,.78,.48).multiply(tc);
    lens2.uniforms.lv.value=p.cur;lens2.uniforms.c.value.copy(tint(p.ck,.27));white2.uniforms.c.value.set(1,.78,.48).multiply(tint(p.ck,.27)).multiplyScalar(p.cur**1.3*.8)}
  white.uniforms.c.value.set(1,.78,.48).multiply(tc).multiplyScalar(lv);
  const glows=[];fix.traverse(m=>{if(!m.isMesh)return;const a=m.material===lens,b=m.material===lens2;if(a||b){glows.push(m);m.userData.m=m.material;m.material=a?white:white2}else m.visible=false});
  R.setRenderTarget(g0);R.setClearColor(0,1);R.clear();R.render(S3,cam);
  fix.traverse(m=>{if(m.isMesh)m.visible=true});glows.forEach(m=>m.material=m.userData.m);
  const pass=(src,dst,dx,dy)=>{uB.t.value=src.texture;uB.d.value.set(dx,dy);R.setRenderTarget(dst);R.render(blur,flat)};
  const z=1/w; // blur radius follows the zoom
  pass(g0,g2,z*1.5,0);pass(g2,g1,0,z*1.5*a);
  pass(g1,g2,z*9,0);pass(g2,g3,0,z*9*a);
  R.setRenderTarget(null);uG.c.value.setScalar(.85);
  R.clear();R.render(room,flat);R.render(S3,cam);R.render(glow,flat);
  LIGHTS.forEach((l,i)=>{const X=(l.at[0]-x0)/w*cw,Y=(l.at[1]-y0)/h*chh,b=$('spots').children[i],v=X>16&&X<cw-16&&Y>70&&Y<chh-20;b.style.transform=`translate(${X}px,${Y}px)`;b.style.visibility=v?'':'hidden'});
}

/* ---------- pointer ---------- */
let drag=null;
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!calm){const r=stage.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5)*2;my=((e.clientY-r.top)/r.height-.5)*2;kick()}});
const at=e=>{const r=cv.getBoundingClientRect(),w=view[2],h=w*chh/cw;return[view[0]-w/2+(e.clientX-r.left)/r.width*w,view[1]-h/2+(e.clientY-r.top)/r.height*h]};
const pick=e=>{const[x,y]=at(e);return LIGHTS.findIndex(l=>((x-l.hit[0])/l.hit[2])**2+((y-l.hit[1])/l.hit[3])**2<1)};
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,s:spinT,m:0,v:view?[...view]:null};if(focus<=0)cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(drag&&focus===0){const d=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(d));spinT=drag.s+d*.009;kick()}else if(drag&&focus<0&&drag.v&&Math.abs(e.clientX-drag.x)>5){vt=1;view=fit([drag.v[0]-(e.clientX-drag.x)*drag.v[2]/cw,drag.v[1],drag.v[2]]);kick()}else if(focus<0)cv.style.cursor=pick(e)>=0?'pointer':'';if(focus===0)cv.style.cursor=''});
cv.addEventListener('pointerup',e=>{const d=drag;drag=null;if(!d||d.m>5||Math.abs(e.clientX-d.x)>5)return;if(focus<0){const i=pick(e);if(i>=0)go(i)}else if(focus!==0)go(-1)});
cv.addEventListener('pointercancel',()=>drag=null);

/* ---------- start and scene change ---------- */
const cache={},hi={};
const fetchScene=k=>cache[k]??=Promise.all(SCENES[k].tex.map((n,i)=>load(i?n+'.jpg':n+'-lo.webp',!i))).then(t=>{
  if(dead)return t;const e=t[0].clone();e.colorSpace=T.SRGBColorSpace;e.mapping=T.EquirectangularReflectionMapping;e.needsUpdate=true;const p=new T.PMREMGenerator(R);t.env=p.fromEquirectangular(e).texture;p.dispose();e.dispose();return t});
const sharpen=k=>{if(hi[k])return;hi[k]=true;load(SCENES[k].tex[0]+'.webp',1).then(t=>{if(dead)return t.dispose();R.initTexture(t);cache[k].then(c=>{c[0]=t;if(k===key_){uR.base.value=t;kick()}})}).catch(()=>hi[k]=false)};
let bootT;
async function enter(k){
  const t=await fetchScene(k);if(dead||k!==key_)return;
  [uR.base.value,uR.l1.value,uR.l2.value,uR.l3.value,uR.depth.value]=t;S3.environment=t.env;
  uR.size.value.set(W,H);uR.vp.value.set(VX,VY);uR.par.value.set(...SC.par,F);uR.pool.value.set(...SC.pool);uR.glass.value.set(...SC.glass,SC.m);uR.lv.value[7].set(0,0,0);
  for(const n in FIX)FIX[n].visible=n===k;fix=FIX[k];metal.color.set(FIN[0][1]);metal.roughness=FIN[0][2];uR.pin.value=1/(SC.pin||6);fix.position.set(...SC.fix);
  if(calm)for(const n in st){st[n].cur=1;st[n].boot=0}
  spin=calm?0:SC.fog?-.7:-1.5;spinT=0;ready=true;view=null;size();born=last=performance.now();stage.classList.add('vc-on');paint();kick();
  clearTimeout(bootT);bootT=setTimeout(()=>{hero.classList.remove('vc-booting');if(cw/chh<1.2&&focus<0)hint('Swipe the scene to look around',3200)},calm?0:3700);
  sharpen(k);setTimeout(()=>dead||Object.keys(SCENES).forEach(fetchScene),2500);
}
async function change(k){ // lights go down in one room and come up in the next
  if(focus>=0)go(-1);hero.classList.add('vc-booting');for(const n in st)st[n].on=false;paint();kick();
  fetchScene(k);stage.classList.remove('vc-on');if(stage.getBoundingClientRect().top<-40)hero.scrollIntoView({behavior:calm?'auto':'smooth'});if(syncHash)history.replaceState(history.state,'','#'+k);onScene?.(k);
  await new Promise(r=>setTimeout(r,calm?0:750));if(dead)return;use(k);dress();await enter(k);
}
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(SCENES[k]&&k!==key_)change(k)},{signal:off.signal});
const ro=new ResizeObserver(()=>{if(ready&&!dead)size()});
enter(key_).then(()=>dead||ro.observe(stage)).catch(e=>console.error('Spaces365 hero: assets did not load from',assetBase,e));
document.addEventListener('visibilitychange',()=>{last=0;kick()},{signal:off.signal});
return()=>{dead=true;off.abort();ro.disconnect();cancelAnimationFrame(raf);clearTimeout(bootT);clearTimeout(hintT);R.dispose();R.forceContextLoss();root.replaceChildren()};
}
