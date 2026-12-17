import{d as e,i as t,t as n}from"./storage-BCg4Z-y6.js";import{t as r}from"./runtime-CoS2tAyP.js";import{n as i}from"./three.module-DCn7pTq9.js";import{B as a,E as o,Gn as s,Hn as c,I as l,P as u,St as d,Un as f,Vn as p,X as m,Y as h,_ as g,_n as _,_t as ee,a as te,an as v,at as y,bn as b,dn as x,f as S,h as ne,it as C,o as w,p as T,r as E,rt as D,tt as O,wn as k,xt as A,yn as re,yt as j}from"./paper-t6TRSCet.js";function ie(e){let t=new C(new k(118,32,20),new b({side:1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      void main(){
        vec3 d=normalize(ray);
        float h=max(0.,d.y);
        vec3 ink=mix(vec3(.106,.184,.271),vec3(.043,.086,.149),smoothstep(0.,.43,h));
        ink+=vec3(.16,.06,.054)*exp(-abs(h-.067)*24.);
        float r=distance(d,normalize(vec3(.117,.185,-1.)));
        ink+=vec3(.71,.64,.49)*(1.-smoothstep(.029,.031,r)+.19*exp(-r*10.));
        gl_FragColor=vec4(ink,1.);
      }`}));e.add(t);let n=w(1225),r=new Float32Array(6300);for(let e=0;e<r.length;e++)r[e]=n();let i=new T;i.setAttribute(`position`,new S(r,3));let a={time:{value:0},pixels:{value:1}},o=new A(i,new b({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time,pixels;
      varying float strength;
      void main(){
        float seed=position.z;
        vec3 size=vec3(37.,24.,39.);
        vec3 p=position*size;
        p.y-=time*(.37+.71*position.x);
        p.x+=.23*time+.32*sin(time*.81+seed*69.);
        p.z+=.26*cos(time*.42+seed*47.);
        p=mod(p-cameraPosition+size*.5,size)-size*.5;
        float fade=1.-smoothstep(.37,.5,max(max(abs(p.x/size.x),abs(p.y/size.y)),abs(p.z/size.z)));
        vec4 v=viewMatrix*vec4(p+cameraPosition,1.);
        strength=fade*(.43+.48*seed)*smoothstep(.4,1.8,-v.z)*smoothstep(0.,.32,p.y+cameraPosition.y);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(pixels*(.007+.014*seed)/max(.5,-v.z),1.,12.);
      }`,fragmentShader:`
      varying float strength;
      void main(){
        float a=1.-smoothstep(.12,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(.88,.93,.99,a*strength);
      }`}));return o.frustumCulled=!1,e.add(o),{sky:t,snow:o,uniforms:a}}var M=[[-6.64,1.92,1.62],[-4.28,2.84,2.05],[-1.91,3.87,2.54],[.51,4.95,2.94],[2.95,6.05,3.33],[5.46,7.07,3.78]],N=-.22,P=-8.36,F=-2.22,I=`
varying vec3 world;
varying vec4 reflection;
uniform mat4 mirrorVP;
void main(){
  vec4 p = modelMatrix*vec4(position,1.);
  world=p.xyz;
  reflection=mirrorVP*p;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,ae=`
uniform sampler2D grain, mirror;
uniform float time, overhead, origin, glow, stroke;
uniform vec2 lamp;
uniform vec4 waves[6];
uniform vec2 lights[6];
varying vec3 world;
varying vec4 reflection;

vec2 field(vec2 p){return texture2D(grain,p/256.).rg-.5;}
float sq(float x){ return x*x; }
float bell(float x){return 1./(1.+x*x);}
float star(vec2 p){
  float angle = atan(p.x,-p.y) - ${t.toFixed(4)};
  float a = abs(mod(angle+.62831853,1.25663706)-.62831853);
  vec2 q = length(p)*vec2(cos(a),sin(a));
  vec2 edge=vec2(.42*cos(.62831853)-1.,.42*sin(.62831853));
  vec2 v=q-vec2(1.,0.);
  float d=length(v-edge*clamp(dot(v,edge)/dot(edge,edge),0.,1.));
  return 1.-smoothstep(-.034,.045,d*sign(v.x*edge.y-v.y*edge.x));
}
void main(){
  vec2 p=world.xz;
  float t=time;
  float dist=length(cameraPosition-world);
  vec2 n=field(p*vec2(.83,2.7)+vec2(.06,-.29)*t);
  vec2 m=field(p*vec2(3.6,13.)+n*1.4+vec2(-.24,.52)*t);
  vec2 r=field(p*vec2(12.,45.)+2.*m+vec2(.43,-1.3)*t);
  vec2 f=n*.56+m*.32+r*.12;
  float glints=smoothstep(.12,.39,m.x*.54+r.y*.65+n.y*.25);
  vec3 water=mix(vec3(.041,.091,.158),vec3(.096,.202,.279),.52+f.x);
  water += vec3(.062,.097,.116)*glints;
  if(overhead<.995){
    vec2 uv=reflection.xy/reflection.w*.5+.5;
    uv+=vec2(f.x*.028,(f.y+r.y*.34)*.077)*(1.-overhead);
    vec3 reflected=texture2D(mirror,clamp(uv,.001,.999)).rgb;
    reflected=sqrt(max(reflected,vec3(0.)));
    water=mix(water,reflected,(.59+.22*m.x)*(1.-overhead));
  }

  vec2 q=p-vec2(0.,origin);
  float x=abs(q.x);
  vec3 amber=vec3(1.,.67,.284);
  vec3 rose=vec3(1.,.40,.245);
  float shards=smoothstep(-.19,.25,r.x*.55+m.y*.52+n.x*.36);
  float foam=0.;
  vec3 fire=vec3(0.);
  float aa=min(.12,.5*fwidth(q.y));
  for(int i=0;i<6;i++){
    vec4 b=waves[i]; // world z, span, fall, propagation
    float u=x/b.y;
    float k=min(1.,u);
    float curve=b.z*(.28*k+1.36*k*k-.64*k*k*k);
    float dz=p.y+(p.y< -14.?28.:0.)-lights[i].y;
    float dx=x-lights[i].x;
    float err=p.y-b.x-curve;
    if(abs(err)<1.5 && u<1.1 && b.w>0.){
      float flicker=sin(2.7*q.x+float(i)+t*.67);
      float d=err + f.y*.38 + m.y*.085 + .034*flicker;
      float reach=(1.-smoothstep(b.w-.065,b.w+.055,u))*(1.-smoothstep(.97,1.08,u));
      float width=.052+.044*k+.041*n.x+aa;
      float core=bell(d/width);
      float echo=bell((d-.24-.17*k-.105*n.y)/(.039+aa));
      float wash=bell(d/(.29+.12*k));
      foam+=reach*(core*(.26+1.04*shards)+echo*(.07+.58*glints)+
                    wash*(.082+.19*glints))*(.9+.1*flicker);
    }
    if(abs(dx)<1.55 && abs(dz)<3.8){
      float a=dx+.32*f.x+.14*m.x;
      float h=dz-.46+.18*f.y;
      float streak=bell(a/.175)*bell(h/1.07)*(.18+shards*.95+glints);
      float halo=bell(dx/.57)*bell(dz/.84);
      vec3 light=mod(float(i)+step(0.,q.x),3.)<.5 ? rose : amber;
      fire+=light*(streak+.28*halo)*(.94+.06*sin(t*1.7+float(i)));
    }
  }
  water+=fire+mix(amber,vec3(1.,.85,.54),shards)*foam;
  float trail=p.y-lamp.y-3.90;
  float center=q.x+.19*f.x+.06*m.x;
  float wake=bell(center/(.07+aa+.02*n.y))*(.35+shards*.76)
             +bell(center/.38)*(.09+.13*glints);
  wake*=smoothstep(-.1,.8,trail)*(1.-smoothstep(10.4,11.68,min(q.y,trail*.65)+.25*m.y));
  water+=vec3(.70,.82,.91)*wake;
  float tip=abs(center)-.45-max(0.,trail)*.61;
  water+=amber*bell((tip+.2*f.y)/.08)*(.25+shards)*stroke*
       smoothstep(-.7,.2,trail)*(1.-smoothstep(1.,4.,trail));
  vec2 l=p-lamp;
  vec2 starP=(l+vec2(.06*f.x,.72+.09*f.y))/ (1.03+.025*sin(1.9*t));
  float sparkle=star(starP)*overhead;
  float lantern=bell((l.x+.24*f.x)/.15)*bell((l.y-.52)/.88)*(.49+shards)
      + .32*bell(length(l)/.89);
  water+=amber*lantern*glow + vec3(1.,.82,.45)*sparkle*(.74+shards*.38);
  float haze=1.-exp(-sq(dist*.033));
  water=mix(water,vec3(.106,.184,.271),haze*(1.-overhead));
  gl_FragColor=vec4(water,1.);
}`;function oe(e){let t=w(127),n=new Uint8Array(131072);for(let e=0;e<n.length;e++)n[e]=t()*256;let r=new o(n,256,256,v);r.wrapS=r.wrapT=x,r.magFilter=h,r.minFilter=m,r.generateMipmaps=!0,r.needsUpdate=!0;let i=new s(384,640),a=new ee,l=new D,u=M.map(([e,t,n])=>new f(e,t,n,0)),d={grain:{value:r},mirror:{value:i.texture},mirrorVP:{value:l},time:{value:0},origin:{value:0},overhead:{value:0},glow:{value:1},stroke:{value:0},lamp:{value:new p},waves:{value:u},lights:{value:M.map(([e,t,n])=>new p(t,e+n))}},g=new C(new j(110,230),new b({uniforms:d,vertexShader:I,fragmentShader:ae}));g.rotation.x=-Math.PI/2,g.renderOrder=1,g.position.z=-9,e.add(g);let _=new c;return{uniforms:d,waves:u,reflect(t,n){d.overhead.value>=.995||(a.copy(n),a.position.y*=-1,n.getWorldDirection(_),_.y*=-1,a.up.set(0,-1,0),a.lookAt(_.add(a.position)),a.updateMatrixWorld(),l.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),g.visible=!1,t.setRenderTarget(i),t.render(e,a),t.setRenderTarget(null),g.visible=!0)},resize(e,t){let n=Math.min(1,680/Math.max(e,t));i.setSize(Math.round(e*n),Math.round(t*n))},dispose(){i.dispose()}}}var L=Math.PI*2,R=class{constructor(){e(this,`vertices`,[]),e(this,`colors`,[]),e(this,`inks`,new Map)}tri(e,t,n,r,i=1){let a=this.inks.get(e);a||(a=new g(e),this.inks.set(e,a)),this.vertices.push(...t,...n,...r);for(let e=0;e<3;e++)this.colors.push(a.r*i,a.g*i,a.b*i)}quad(e,t,n,r,i,a=1){this.tri(e,t,n,r,a),this.tri(e,t,r,i,a)}box(e,t,n,r,i,a,o,s=0){let c=(e,c,l)=>[t+e*i*.5*Math.cos(s)-c*a*.5*Math.sin(s),n+c*a*.5*Math.cos(s)+e*i*.5*Math.sin(s),r+l*o*.5],l=c(-1,-1,1),u=c(1,-1,1),d=c(1,1,1),f=c(-1,1,1),p=c(-1,-1,-1),m=c(1,-1,-1),h=c(1,1,-1),g=c(-1,1,-1);this.quad(e,l,u,d,f,.88),this.quad(e,p,m,h,g,.67),this.quad(e,l,f,g,p,.76),this.quad(e,u,d,h,m,.9),this.quad(e,f,d,h,g),this.quad(e,l,u,m,p,.37)}lathe(e,t,n,r,i=12){let a=(e,[r,a])=>[t+a*Math.sin(L*e/i),r,n+a*Math.cos(L*e/i)];for(let t=1;t<r.length;t++)for(let n=0;n<i;n++){let o=r[t-1],s=r[t];this.quad(e,a(n,o),a(n+1,o),a(n+1,s),a(n,s),.82+.18*Math.cos(L*n/i))}}mesh(e){let t=new T;t.setAttribute(`position`,new u(this.vertices,3)),t.setAttribute(`color`,new u(this.colors,3));let n=new C(t,new y({vertexColors:!0,side:2}));return e.add(n),n}};function z(e,t,n,r,i,a=!1){e.lathe(a?`#ff8856`:`#ffc36a`,t,r,[[n-1.27*i,.48*i],[n-.89*i,.89*i],[n,i],[n+.89*i,.89*i],[n+1.27*i,.48*i]]);for(let a of[-1,1])e.lathe(`#522e25`,t,r,[[n+1.16*a*i,.63*i],[n+1.38*a*i,.63*i],[n+1.39*a*i,0]]),e.lathe(`#ffe697`,t,r,[[n+a*i*.75,i*.95],[n+a*i*.83,i*.95]]);e.box(`#b75439`,t,n-i*1.92,r,.18*i,1.15*i,.18*i)}function B(e,t,n){let r=new T;r.setAttribute(`position`,new u(t.flat(),3));let i=new d({map:E(),color:0xffab51,size:n,transparent:!0,opacity:.57,depthWrite:!1,blending:2,fog:!1}),a=new A(r,i);return e.add(a),a}function V(e,t){let n=document.createElement(`canvas`);n.width=720,n.height=246;let r=n.getContext(`2d`);r.fillStyle=`#29303b`,r.fillRect(0,0,n.width,n.height),r.strokeStyle=`#af9870`,r.lineWidth=5,r.strokeRect(10,10,700,226),r.textAlign=`center`,r.fillStyle=`#f6d49b`,r.font=`bold 124px "Kaiti SC",STKaiti,KaiTi,serif`,r.fillText([...e].join(` `),360,137,636),r.font=`47px "Songti SC",STSong,"Hiragino Mincho ProN",SimSun,serif`,r.fillStyle=`#d0bb93`,r.fillText([...t].join(` `),360,205,630);let i=new ne(n);return i.colorSpace=_,i.anisotropy=4,new C(new j(2.34,.8),new y({map:i}))}function H(e,t,n,r,i,a){let o=e=>3.07*Math.sqrt(Math.max(0,1-(e/4.55)**2)),s=e=>4.09-.04*e*e;for(let e=0;e<44;e++){let r=-8.8+.4*e,i=r+.4,a=o(r),c=o(i),l=s(r),u=s(i),d=(e,a,o,s,c,l)=>{t.quad(l,[r,a,n+e],[i,o,n+e],[i,c,n+e],[r,s,n+e])};for(let i of[-1,1])d(i,a,c,l,u,`#465266`),d(i*1.012,a,c,a+.27,c+.27,[`#647182`,`#57697d`,`#596477`][e%3]),d(i*1.03,l-.16,u-.16,l,u,`#263547`),d(i*1.04,l,u,l+.065,u+.065,`#a0b2c2`),d(i*1.02,l+.37,u+.37,l+.47,u+.47,`#566477`),d(i*1.03,l+.47,u+.47,l+.51,u+.51,`#b0becc`),e%2==0&&(t.box(`#5c6978`,r,l+.25,n+i,.13,.64,.16),t.box(`#bbc9d4`,r,l+.59,n+i,.17,.063,.2));t.quad(`#172336`,[r,a,n-1],[i,c,n-1],[i,c,n+1],[r,a,n+1]),t.quad(`#778b9e`,[r,l,n-1],[i,u,n-1],[i,u,n+1],[r,l,n+1])}if(n>0){let a=V(r,i);a.position.set(0,3.68,n+1.12),e.add(a),t.box(`#766754`,0,3.68,n+1.06,2.44,.89,.09)}for(let e of[-1,1])for(let r of[-1,1]){let i=e*2.31;z(t,i,2.53,n+1.25*r,.205,n<0),t.box(`#533e35`,i,2.99,n+1.24*r,.028,.52,.028),a.push([i,2.53,n+1.44*r]),t.box(`#3a475a`,e*5.4,.4,n+r*.84,1.36,.94,.8),t.box(`#8a9baf`,e*5.4,.92,n+r*.84,1.42,.12,.85)}}function U(e,t,n,r,i,a,o,s){let c=s()<.5?`#738392`:`#89929b`,l=t-o*r/2,u=`#243043`;e.box(c,t,a/2+.42,n,r,a,i),e.box(`#263448`,t,.56,n,r+.09,.43,i+.08);let d=a+.42,f=d+Math.min(.97,r*.32);for(let o of[-1,1]){let s=t+o*(r/2+.32),p=n-i/2-.18,m=n+i/2+.18,h=(n,r,i)=>{e.quad(r,[t,f+n,p],[t,f+n,m],[s,d+n,m],[s,d+n,p],i)};h(0,`#172639`,1),h(.096,`#a8b9c8`,o<0?.74:.51),e.box(u,s,d-.025,n,.15,.22,i+.39),e.box(`#c3d0d6`,s,d+.103,n,.17,.047,i+.4);for(let n=0;n<i*3;n++){let r=p+n*.325;e.quad(`#637890`,[t,f+.1,r],[t,f+.1,r+.023],[s,d+.1,r+.023],[s,d+.1,r])}let g=n+o*i/2;if(e.tri(c,[t-r/2,d,g],[t+r/2,d,g],[t,f,g]),a>3.6)for(let n=-2;n<=2;n++){let i=f+.28-Math.abs(n)*.31;e.box(c,t+n*r*.2,(i+d)/2,g,r*.21,i-d,.18),e.box(u,t+n*r*.2,i,g,r*.23,.135,.26),e.box(`#b9c9d2`,t+n*r*.2,i+.091,g,r*.23,.05,.27)}e.box(u,l,d/2,g,.11,d,.14)}e.box(`#263548`,t,f+.12,n,.15,.19,i+.67),e.box(`#a5b4c1`,t,f+.234,n,.12,.05,i+.71);for(let c=0;c<(a>3.6?2:1);c++){let a=1.61+c*1.7;for(let c of[-1,1]){let d=n+c*i*.24,f=i*.32;e.box(u,l,a,d,.075,1.18,f+.12);let p=s()>.31?s()>.5?`#f2b866`:`#c88850`:`#344259`;e.box(p,l-.055*o,a,d,.05,.97,f);for(let t=-1;t<=1;t++)e.box(u,l-.09*o,a,d+t*.25*f,.03,1,.036);e.box(u,l-.09*o,a+.16,d,.04,.057,f),e.box(u,l-.09*o,a-.33,d,.04,.046,f),e.box(u,t+c*r*.22,a,n+i/2,r*.27,1.08,.06),e.box(p,t+c*r*.22,a,n+i/2+.04,r*.23,.9,.05),e.box(u,t+c*r*.22,a,n+i/2+.08,.065,.91,.04)}e.box(u,l,a+.67,n,.14,.1,i)}}function W(e){let t=e<-14?e+28:e;return t<-8?Math.min(7.6,3.08+(-8-t)*.84):Math.min(7.88,Math.max(3.08,2.85+(t+5)*.357))}function se(e,t,n){let r=new R,i=w(2512),a=[];for(let i of[14,-14])H(e,r,i,t,n,a);for(let e of[-1,1]){for(let t=-87;t<49;t+=1){let n=t,i=t+1,a=W(n),o=W(i),s=e*a,c=e*o,l=e*42;r.quad(`#8a9eb0`,[s,.51,n],[l,.51,n],[l,.51,i],[c,.51,i]);let u=e*(a+.22),d=e*(o+.22);r.quad(`#a6b6c5`,[s,.516,n],[u,.516,n],[d,.516,i],[c,.516,i]),r.quad(`#34445a`,[s,-.2,n],[s,.51,n],[c,.51,i],[c,-.2,i]),r.quad(`#536176`,[s,.16,n],[s,.33,n],[c,.33,i],[c,.16,i])}for(let t=-78;t<42;){let n=3.05+i()*2.2,a=t+n*.5,o=2.65+i()*1.7,s=Math.max(W(t),W(t+n));Math.abs(Math.abs(a)-14)>1.45+n/2&&U(r,e*(s+o*.5+.46),a,o,n,i()>.54?4.32:2.49,e,i),a>-60&&(U(r,e*(s+7.65),a,4.75,n,i()>.5?4.5:2.65,e,i),U(r,e*(s+13.3),a,5.65,n,3.7+i()*1.75,e,i),U(r,e*(s+20),a,6.9,n,3.9+i()*2.35,e,i)),t+=n+.18}for(let t of[0,-28])M.forEach(([n,i,o],s)=>{let c=t+n+o,l=e*i,u=Math.max(.46,W(c)-i+.35);r.box(`#503d35`,l+e*(u/2+.34),.35,c,u,.13,.68);for(let t of[-1,1])r.box(`#382f2d`,l+e*.38,.32,c+t*.25,.09,.85,.09);r.box(`#453436`,l+e*.45,1.06,c,.078,1.65,.078),r.box(`#684b37`,l+e*.2,1.81,c,.68,.06,.081),r.box(`#b8c4c8`,l+e*.2,1.85,c,.69,.034,.09),r.box(`#83614a`,l,1.635,c,.022,.36,.022),z(r,l,1.17,c,.183,(s+ +(e>0))%3==0),a.push([l,1.37,c+.14])})}r.mesh(e),B(e,a,1.85)}function ce(e){let t=new a;e.add(t);let n=new R;function r(e,t,n){return[t*(.72*(1-.78*e**4))*(.75+.25*n),-.09+.51*n+.23*e**4,2.04*e]}for(let e=0;e<24;e++){let t=e/12-1,i=(e+1)/12-1;for(let e of[-1,1]){for(let a=0;a<4;a++){let o=a/4;n.quad([`#231e22`,`#422e29`,`#5b3930`,`#271f21`][a],r(t,e,o),r(i,e,o),r(i,e,o+.25),r(t,e,o+.25))}n.quad(`#c08b57`,r(t,e,1),r(i,e,1),r(i,e*.9,1.02),r(t,e*.9,1.02))}n.quad(e%2?`#72503a`:`#805a3e`,r(t,-1,.67),r(i,-1,.67),r(i,1,.67),r(t,1,.67))}for(let e of[-1,1])n.quad(`#442f26`,r(e,-1,0),r(e,1,0),r(e,1,1),r(e,-1,1)),n.box(`#47332a`,0,.44,1.44,1.02,.074,.28),n.box(`#4f312b`,e*.28,.32,.57,.52,.095,.58),n.box(e<0?`#c18b65`:`#d4ac78`,e*.28,.39,.57,.51,.108,.55),n.box(`#edc18b`,e*.28,.45,.57,.44,.018,.48);let i=(e,t,n)=>{let r=e*Math.PI/18;return[n*Math.cos(r),.435+1.24*n*Math.sin(r),t]};for(let e=0;e<18;e++){let t=e<7?`#222b33`:e<12?`#364150`:`#17232f`;n.quad(t,i(e,-.99,.705),i(e+1,-.99,.705),i(e+1,.38,.705),i(e,.38,.705));for(let t of[-1,-.57,-.07,.36])n.quad(`#947352`,i(e,t,.72),i(e+1,t,.72),i(e+1,t+.044,.72),i(e,t+.044,.72))}n.lathe(`#90412d`,0,1.09,[[.26,.094],[.32,.168],[.48,.14],[.49,0]]),n.lathe(`#f27641`,0,1.09,[[.495,0],[.496,.102]]);for(let e of[-1,0,1])n.box(`#4d3026`,e*.05,.502,1.09,.015,.01,.187);n.box(`#473831`,N,1.19,-1.66,.054,1.51,.054),n.box(`#9d774a`,N,1.926,-1.94,.06,.052,.68),n.box(`#c39454`,N,1.828,F,.02,.167,.02),z(n,N,1.5,F,.179),n.mesh(t);let o=B(t,[[N,1.56,F+.15]],1.66),s=new R;s.box(`#9d704a`,0,0,.39,.07,.072,1.83),s.box(`#683f2d`,0,0,1.47,.21,.045,.68),s.box(`#a98352`,0,.022,1.48,.054,.025,.59);let c=s.mesh(t);return c.position.set(.52,.48,1.17),{hull:t,oar:c,glow:o}}var G=e=>O.smoothstep(e,0,1),K=O.lerp,le=`
.d-river{position:absolute;inset:0;font-family:"Songti SC",STSong,"Hiragino Mincho ProN",SimSun,serif;color:#f7e9d2;isolation:isolate}
.d-river canvas{position:absolute;inset:0}
.d-river::before{content:"";position:absolute;z-index:1;inset:0;pointer-events:none;background:linear-gradient(transparent 67%,#08152742 78%,#071322bc);opacity:var(--shade,1)}
.d-question,.d-reply{position:absolute;left:50%;transform:translateX(-50%);width:min(94%,460px);bottom:max(9%,calc(var(--safe-bottom) + 32px));z-index:2;white-space:pre-line;text-align:center;text-shadow:0 2px 10px #030911,0 0 24px #02091c;font-size:clamp(16px,4.3vw,19px);line-height:1.9;letter-spacing:.15em}
.d-question p{margin:0 0 22px}
.d-question .gift-pill{margin:0 6px;min-height:46px;transition:none;font-family:inherit;background:#0a152bb0;border-color:#ebc3817a}
.d-question .gift-pill:first-of-type{background:#5e402cba;border-color:#e2b16d99;color:#ffe2ac}
.d-reply{pointer-events:none;opacity:0;bottom:max(8%,calc(var(--safe-bottom) + 22px));font-size:16px}
.d-coin,.d-lift{position:absolute;z-index:2;padding:0;transform:translate(-50%,-50%);cursor:pointer;width:58px;height:58px;border:0;background:none;border-radius:50%}
.d-coin i{display:block;position:absolute;left:20px;top:20px;width:18px;height:18px;border-radius:50%;background:radial-gradient(ellipse at 36% 24%,#f5d89e,#c79048 57%,#7b4d2c);border:1px solid #efd28e;box-shadow:inset 0 0 0 2px #9a632c,0 0 15px #ffc060ad,0 1px 3px #361c0c}
.d-coin i::before{content:"";position:absolute;inset:5px;background:#523728;border:1px solid #ffe1a6}
.d-coin i+i{left:31px;top:16px;transform:rotate(17deg)}
.d-coin:focus-visible,.d-lift:focus-visible{outline:1px solid #f9d9a1}
@media(max-width:355px){.d-question .gift-pill{padding:10px 14px;margin:0 4px}}
`;r(`d`,function(e){let{root:t,content:r,signal:a,reducedMotion:o}=e;e.setTheme(`dark`);let s=document.createElement(`style`);s.textContent=le,document.head.append(s);let u=document.createElement(`div`);u.className=`d-river`,t.append(u);let d=new i({antialias:!0,alpha:!1}),f=d.domElement;u.append(f);let p=!1;f.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),p=!0},{signal:a}),f.addEventListener(`webglcontextrestored`,()=>{p=!1},{signal:a});let m=new re,h=new l(1781573,.037);m.fog=h,m.background=new g(726566);let _=new ee(O.radToDeg(2*Math.atan(.5)),1,.08,155),v=ie(m),y=oe(m),b=ce(m);se(m,r.bridgeName,e.motto);let x=y.uniforms,S=document.createElement(`div`);S.className=`d-question`;let ne=document.createElement(`p`);ne.textContent=r.boatmanAsk,S.append(ne);let C=document.createElement(`div`);C.className=`d-reply`,C.setAttribute(`aria-live`,`polite`),S.inert=!0,u.append(S,C);function w(e,t,n,r){let i=document.createElement(`button`);return i.type=`button`,i.className=t,i.setAttribute(`aria-label`,n),i.addEventListener(`click`,r,{signal:a}),e.append(i),i}let T=`choose`,E=0,D=1,k=1,A=!1,j=0,I=17.85,ae=I,L=0,R=3,z=9,B=0,V=0,H=0,U=!1,W=-1,ue=0,q=0,J=0,de=!1,et=`向上提起船头灯`;function Y(n){T=n,E=0,t.dataset.phase=n,e.setHint(n===`paddle`?`在水面轻轻划动`:n===`lantern`?et:``)}Y(`choose`);function tt(t){T===`choose`&&(A=t,R=t?4:3,j=t?-28:0,x.origin.value=j,ae=I,S.inert=!0,e.cue(`touch`),Y(`paddle`))}for(let e of[!0,!1]){let t=e?r.longChoice:r.shortChoice;w(S,`gift-pill`,t,()=>tt(e)).textContent=t}function nt(){T===`lantern`&&(X.hidden=!0,n(`d`),e.cue(`reveal`),Y(`rising`))}let X=w(u,`d-lift`,et,nt);X.hidden=!0;function rt(e){return A?e===1?r.longReveal1:r.longReveal2:e===1?r.shortReveal1:r.shortReveal2}function it(){T!==`done`||U||V>=2||(V++,H=0,e.cue(`click`),C.textContent=rt(V),Z.setAttribute(`aria-label`,rt(2)),Z.lastElementChild?.remove(),Z.disabled=V===2)}let Z=w(u,`d-coin`,r.title,it);Z.append(document.createElement(`i`),document.createElement(`i`)),Z.hidden=!0;let at=[,,,,,,].fill(-1),ot=[,,,,,,].fill(0);function st(){if(T!==`paddle`||L>=R)return;z=0,L++;let t=Math.round(L*6/R);for(let e=6-t;e<6;e++)at[e]<0&&(at[e]=E,ot[e]=I);e.cue(`water`),L===R&&e.setHint(``)}u.addEventListener(`pointerdown`,e=>{if(!(!e.isPrimary||W!==-1||e.clientX<20||e.clientX>D-20)&&!(T!==`lantern`&&(T!==`paddle`||e.clientY<k*.43))){W=e.pointerId,ue=e.clientX,q=e.clientY,J=0,de=!1;try{e.target===X?X.setPointerCapture(W):u.setPointerCapture(W)}catch{}}},{signal:a}),u.addEventListener(`pointermove`,e=>{e.pointerId===W&&(T===`lantern`?q-e.clientY>32&&nt():T===`paddle`&&(J+=Math.hypot(e.clientX-ue,e.clientY-q),ue=e.clientX,q=e.clientY,J>(de?88:20)&&(J=0,de=!0,st())))},{signal:a});function ct(e){e.pointerId===W&&(W=-1,e.type===`pointerup`&&!de&&(T===`paddle`?st():T===`lantern`&&(e.target===X||q-e.clientY>32)&&nt()))}for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])u.addEventListener(e,ct,{signal:a});function lt(e){let t=A?[ae,6,-8,-21,j+P]:[ae,13.72,2.6,P],n=A?[1.78,1.94,1.9,2.35]:[1.1,2.1,2.65],r=Math.floor(B);if(r<L){let i=!A&&r===1?.84:0;B=Math.min(r+1,B+e/(n[r]+i));let a=Math.max(0,B-r-i/(n[r]+i))*(1+i/n[r]),o=!A&&r===2?1-(1-G(a))**1.65:G(a);I=K(t[r],t[r+1],o),B===r+1&&r+1<L&&(z=0)}S.style.opacity=String(1-G(E/.47)),E>.5&&S.isConnected&&S.remove(),B>=R&&(I=j+P,Y(`lantern`),X.hidden=!1)}let Q=new c,$=new c;function ut(e,t,n){e.style.left=O.clamp(t,50,D-50)+`px`,e.style.top=n+`px`}function dt(t){U||(H+=t,E>=1.2&&V<2&&(Z.hidden=!1,Z.style.opacity=String(G((E-1.2)/.48)*(.84+.14*Math.sin(E*3))),ut(Z,($.x+1)*D*.5+49,(1-$.y)*k*.5+Math.sin(E*2)*2)),V===1&&H>4.6&&it(),V===2&&(Z.style.opacity=String(1-G(H/.36))),V>0&&(C.style.opacity=String(G(H/.25)*(V===2?1-G((H-2.4)/.35):1))),(V===0&&E>=6.2||V===2&&H>=2.9)&&(U=!0,Z.remove(),C.remove(),e.finish({ending:A?r.ending:r.shortEnding,delayMs:4200})))}return{resize(e,t,n){D=e,k=t,_.aspect=e/t,_.zoom=Math.min(1,_.aspect/.437),_.updateProjectionMatrix();let r=Math.min(n,Math.sqrt(185e4/(e*t)));d.setPixelRatio(r),d.setSize(e,t,!1),v.uniforms.pixels.value=t*r,y.resize(e,t)},update(t,n){if(E+=t,z+=t,T===`choose`){I=K(17.85,15.63,G(E/4.8));let e=G((E-.28)/.86);S.style.opacity=String(e),e>.45&&S.inert&&(S.inert=!1)}else T===`paddle`&&lt(t);let r=T===`rising`?G(E/4.2):+(T===`done`);T===`rising`&&E>=4.2&&(e.cue(`star`),Y(`done`));let i=o?n*.4:n,a=o?.35:1,s=Math.min(z/1.24,1),c=Math.sin(s*Math.PI);b.hull.position.set(.035*Math.sin(i*.67)*a,.019*Math.sin(1.53*i)*a,I),b.hull.rotation.z=.019*Math.sin(i*1.18)*a,b.hull.rotation.x=(.008*Math.cos(i*1.67)+c*.017)*a,b.oar.rotation.order=`YXZ`,b.oar.rotation.y=.46+.08*Math.sin(i*.72)+.47*c,b.oar.rotation.x=.3+.05*Math.cos(i*1.19)+.145*Math.sin(s*2*Math.PI);let l=T===`lantern`?1+.35*Math.sin(3.08*E):0;b.glow.material.size=1.82+l+r*.8,b.glow.material.opacity=.57+l*.26,Q.set(N,1.5,F),b.hull.localToWorld(Q),x.lamp.value.set(Q.x,Q.z),x.time.value=i,x.glow.value=1+l*.47+r*.45,x.stroke.value=c,x.overhead.value=G((r-.31)/.69);for(let e=0;e<6;e++){let[t,n,r]=M[e],i=at[e]>=0,a=T===`paddle`?E-at[e]:5,o=i?G(a/1.48):0,s=j+t,c=i?Math.max(0,I+1.72-s):0,l=Math.max(0,ot[e]-I),u=c+Math.min(l*.59,.65+e*.76)*G(c/5),d=1/(1+.21*u);y.waves[e].set(s+u,n*(.34+.66*d),r*(.43+.57*d),o)}let f=Math.atan2(1.41,6.23);_.position.set(1.41*(1-r),K(1.99,38,r),K(I+6.23,j,r)),_.rotation.order=`YXZ`;let g=f*(1-r),ee=_.position.x*Math.sin(g)+(_.position.z-I)*Math.cos(g),te=Math.atan2(_.position.y-.44,ee),ne=K(-.121,Math.atan2(-P,37.56),r);_.rotation.set(-(te+ne),g,0),_.updateMatrixWorld(),$.copy(Q).project(_),T===`lantern`&&ut(X,($.x+1)*D*.5,(1-$.y)*k*.5),T===`done`&&dt(t),h.density=K(.037,.008,r),v.uniforms.time.value=i,v.sky.position.copy(_.position),u.style.setProperty(`--shade`,String(T===`choose`||T===`done`?1:.53)),p||(v.snow.visible=!1,y.reflect(d,_),v.snow.visible=!0,d.render(m,_))},dispose(){y.dispose(),te(m),d.dispose(),u.remove(),s.remove(),delete t.dataset.phase}}});