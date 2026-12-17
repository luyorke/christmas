import{l as e,o as t,r as n,s as r,u as i}from"./storage-BCg4Z-y6.js";var a=[{id:`c`,nx:.5,ny:.345,labelSide:`top`,winOffsetY:0},{id:`b`,nx:.29,ny:.475,labelSide:`left`,winOffsetY:-2},{id:`f`,nx:.71,ny:.48,labelSide:`right`,winOffsetY:-2},{id:`d`,nx:.23,ny:.625,labelSide:`bottom`,winOffsetY:2},{id:`a`,nx:.77,ny:.62,labelSide:`bottom`,winOffsetY:-8},{id:`h`,nx:.5,ny:.765,labelSide:`bottom`,winOffsetY:-2}],o=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3.8L13 5.5v13l-4.7-4H4.5z" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><path d="M16.2 9.2a4.1 4.1 0 0 1 0 5.6M18.6 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,s=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3.8L13 5.5v13l-4.7-4H4.5z" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><path d="m16.5 9.5 4.2 5m0-5-4.2 5" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/></svg>`;(function(){{let e=document.createElement(`style`);e.textContent=`
    .page-map { background: #0c1520; }
    .map-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    .map-header {
      position: absolute;
      top: 0; left: 0; right: 0;
      padding: max(42px, calc(var(--safe-top) + 30px)) 28px 0;
      text-align: center;
      pointer-events: none;
      z-index: 6;
    }
    .map-motto {
      margin: 0 0 10px;
      font-size: 11px;
      letter-spacing: 0.36em;
      text-indent: 0.36em;
      color: rgba(232, 182, 168, 0.72);
    }
    .map-title {
      margin: 0;
      font-family: var(--font-literary);
      font-size: clamp(21px, 5.4vw, 27px);
      font-weight: 400;
      letter-spacing: 0.2em;
      text-indent: 0.2em;
      color: rgba(247, 240, 228, 0.95);
      text-shadow: 0 2px 18px rgba(0, 0, 0, 0.45);
    }
    .map-sub {
      margin: 12px auto 0;
      max-width: 300px;
      font-size: 13px;
      line-height: 1.85;
      letter-spacing: 0.12em;
      white-space: pre-line;
      color: rgba(214, 222, 232, 0.68);
    }
    .map-sound {
      position: absolute;
      top: max(14px, calc(var(--safe-top) + 8px));
      right: max(16px, calc(var(--safe-right) + 12px));
      z-index: 12;
    }
    .map-nodes {
      position: absolute;
      inset: 0;
      z-index: 8;
      pointer-events: none;
    }
    .map-node {
      position: absolute;
      pointer-events: auto;
      transform: translate(-50%, -50%);
      width: 96px;
      height: 92px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      color: rgba(242, 236, 226, 0.88);
      cursor: pointer;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .map-node:active { transform: translate(-50%, -50%) scale(0.95); }
    .map-node:hover .map-label-title { color: #f6dfaf; }
    .map-label {
      position: absolute;
      white-space: nowrap;
      text-align: center;
      pointer-events: auto;
      padding: 4px 6px;
      text-shadow: 0 1px 10px rgba(6, 12, 20, 0.92), 0 0 18px rgba(6, 12, 20, 0.72);
    }
    .map-label[data-side="top"] { bottom: calc(50% + 32px); left: 50%; transform: translateX(-50%); }
    .map-label[data-side="bottom"] { top: calc(50% + 32px); left: 50%; transform: translateX(-50%); }
    .map-label[data-side="left"] { right: calc(50% + 34px); top: 50%; transform: translateY(-50%); text-align: right; }
    .map-label[data-side="right"] { left: calc(50% + 34px); top: 50%; transform: translateY(-50%); text-align: left; }
    @media (max-width: 560px) {
      .map-label[data-side="left"],
      .map-label[data-side="right"] {
        right: auto; left: 50%; top: calc(50% + 30px); bottom: auto;
        transform: translateX(-50%); text-align: center;
      }
    }
    .map-label-place {
      display: block;
      font-size: 10.5px;
      letter-spacing: 0.22em;
      color: rgba(196, 209, 222, 0.66);
      margin-bottom: 2px;
    }
    .map-label-title {
      display: block;
      font-size: 13.5px;
      letter-spacing: 0.14em;
      color: rgba(246, 238, 224, 0.92);
      transition: color 0.3s ease;
    }
    .map-node.is-done .map-label-place { color: rgba(242, 204, 138, 0.94); }
    .map-node.is-done .map-label-place::before { content: '✦ '; font-size: 9px; color: #f6d896; }
    .map-footer {
      position: absolute;
      left: 0; right: 0;
      bottom: max(18px, calc(var(--safe-bottom) + 12px));
      text-align: center;
      pointer-events: none;
      z-index: 6;
      font-size: 11px;
      letter-spacing: 0.24em;
      color: rgba(208, 218, 228, 0.48);
    }
    .map-footer.is-all {
      color: rgba(242, 204, 152, 0.82);
    }
    .map-finale-btn {
      position: absolute;
      left: 50%;
      bottom: max(50px, calc(var(--safe-bottom) + 42px));
      transform: translateX(-50%);
      z-index: 12;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 11px 24px;
      min-height: 44px;
      border-radius: 999px;
      border: 1px solid rgba(246, 212, 154, 0.62);
      background: linear-gradient(135deg, rgba(28, 36, 56, 0.84), rgba(56, 30, 42, 0.84));
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #f9e8c8;
      font-family: var(--font-literary);
      font-size: 13.5px;
      letter-spacing: 0.22em;
      text-indent: 0.22em;
      text-decoration: none;
      white-space: nowrap;
      box-shadow: 0 0 28px rgba(232, 168, 138, 0.28), 0 10px 26px rgba(0, 0, 0, 0.45);
      animation: mapFinalePulse 2.8s ease-in-out infinite;
      transition: transform 0.2s ease, border-color 0.3s ease;
    }
    .map-finale-btn[hidden] { display: none; }
    .map-finale-btn:active { transform: translateX(-50%) scale(0.95); }
    .map-finale-star {
      width: 14px;
      height: 14px;
      flex: 0 0 auto;
    }
    @keyframes mapFinalePulse {
      0%, 100% { box-shadow: 0 0 22px rgba(232, 168, 138, 0.22), 0 10px 24px rgba(0, 0, 0, 0.42); }
      50% { box-shadow: 0 0 38px rgba(246, 206, 146, 0.44), 0 10px 26px rgba(0, 0, 0, 0.45); }
    }
  `,document.head.appendChild(e)}let c=document.getElementById(`app`);if(!c)return;let l=e();document.title=l.map.title,document.body.dataset.theme=`dark`;let u=n(),d=new URLSearchParams(window.location.search).get(`unlock`)===`1`,f=()=>d||a.every(e=>!!u.completed[e.id]),p=document.createElement(`canvas`);p.className=`map-canvas`,c.appendChild(p);let m=p.getContext(`2d`),h=document.createElement(`header`);h.className=`map-header`,h.innerHTML=`
    <p class="map-motto"></p>
    <h1 class="map-title"></h1>
    <p class="map-sub"></p>
  `,h.querySelector(`.map-motto`).textContent=l.motto,h.querySelector(`.map-title`).textContent=l.map.title,h.querySelector(`.map-sub`).textContent=l.map.subtitle,c.appendChild(h);let g=document.createElement(`button`);g.className=`icon-btn map-sound`,g.type=`button`,g.setAttribute(`aria-label`,`声音开关`),c.appendChild(g);let _=e=>{g.innerHTML=e?s:o,g.setAttribute(`aria-pressed`,e?`true`:`false`)},v=new i(`map`,l.music,l.motif,_);_(v.isMuted()),g.addEventListener(`click`,e=>{e.stopPropagation(),v.toggleMute()}),window.addEventListener(`pointerdown`,()=>v.unlock(),{passive:!0}),window.addEventListener(`touchend`,()=>v.unlock(),{passive:!0});let y=document.createElement(`nav`);y.className=`map-nodes`,y.setAttribute(`aria-label`,`雪夜小街`),c.appendChild(y);let b=new Map,x=null;for(let e of a){let t=r.find(t=>t.id===e.id),n=l.scenes[e.id].title||t.title,i=document.createElement(`a`);i.className=`map-node`,i.href=t.href,i.setAttribute(`aria-label`,`${t.place}：${n}`),i.innerHTML=`
      <span class="map-label" data-side="${e.labelSide}">
        <span class="map-label-place"></span>
        <span class="map-label-title"></span>
      </span>
    `,i.querySelector(`.map-label-place`).textContent=t.place,i.querySelector(`.map-label-title`).textContent=n,i.addEventListener(`pointerenter`,()=>{x=e.id}),i.addEventListener(`pointerleave`,()=>{x===e.id&&(x=null)}),i.addEventListener(`click`,()=>{v.cue(`touch`,.7)}),y.appendChild(i),b.set(e.id,i)}let S=document.createElement(`a`);S.className=`map-finale-btn`,S.href=`./g.html`,S.hidden=!0,S.innerHTML=`<svg class="map-finale-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.1 2.2 13.9 8.2 20.5 8.8 15.9 13.6 17.3 20.0 11.4 17.2 5.8 20.7 6.6 14.2 1.5 10.0 8.0 8.6Z" fill="#f6d896"/></svg><span>去看第七场雪</span>`,S.addEventListener(`click`,()=>v.cue(`star`,.8)),c.appendChild(S);let C=document.createElement(`footer`);C.className=`map-footer`,c.appendChild(C);let w=()=>{u=n();let e=0;for(let t of a){let n=b.get(t.id),r=d||!!u.completed[t.id];r&&e++,n.classList.toggle(`is-visited`,!!u.visited[t.id]),n.classList.toggle(`is-done`,r)}let t=f();S.hidden=!t,C.classList.toggle(`is-all`,t);let r=l.signature.text?` · ${l.signature.text}`:``;C.textContent=t?`${l.map.allLitNote}${r}`:e>0?`已点亮 ${e} / ${a.length} 扇窗 · 挑一扇暗着的窗，推门进去`:`挑一扇窗，推门进去`};w();let T=Array.from({length:58},(e,t)=>{let n=Math.sin(t*127.1+311.7)*43758.5453,r=n-Math.floor(n),i=Math.sin(t*269.5+183.3)*43758.5453;return{x:r,y:(i-Math.floor(i))*.42,r:.6+t%4*.35,phase:t*1.17}}),E=Array.from({length:82},(e,t)=>{let n=e=>{let t=Math.sin(e*91.7)*19583.3;return t-Math.floor(t)};return{x:n(t*3+1),y:n(t*3+2),r:.9+n(t*3+3)*2.1,vy:.012+n(t*5+1)*.022,vx:-.004+n(t*7+2)*.009,wobble:n(t*11+4)*Math.PI*2,alpha:.22+n(t*13+7)*.5}}),D=1,O=1,k=1,A=0,j=0,M=1,N=1,P=(e,t)=>[A+e*M,j+t*N],F=()=>{D=Math.max(1,window.innerWidth),O=Math.max(1,window.innerHeight),k=Math.min(window.devicePixelRatio||1,2),p.width=Math.round(D*k),p.height=Math.round(O*k),m.setTransform(k,0,0,k,0,0),M=Math.min(D,Math.max(380,O*.52)),N=O,A=(D-M)*.5,j=0;for(let e of a){let[t,n]=P(e.nx,e.ny),r=b.get(e.id);r.style.left=`${t}px`,r.style.top=`${n}px`}};F(),window.addEventListener(`resize`,F),window.visualViewport?.addEventListener(`resize`,F);let I=(e,t,n,r,i)=>{let a=m.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,r.replace(`A`,i.toFixed(3))),a.addColorStop(.45,r.replace(`A`,(i*.35).toFixed(3))),a.addColorStop(1,r.replace(`A`,`0`)),m.fillStyle=a,m.beginPath(),m.arc(e,t,n,0,Math.PI*2),m.fill()},L=(e,t,n,r,i,a)=>{let o=Math.max(.86,Math.min(1.18,M/410));m.save(),m.translate(t,n),m.scale(o,o);let s=i?e===`b`?`rgba(228, 202, 154, A)`:e===`f`?`rgba(236, 172, 144, A)`:e===`h`?`rgba(228, 148, 136, A)`:`rgba(248, 196, 114, A)`:`rgba(154, 180, 210, A)`,c=i?58:26+r*16,l=i?.48*a:(.06+r*.14)*a;if(I(0,e===`a`?-8:0,c,s,l),e===`c`)m.fillStyle=`#1b1d26`,m.fillRect(-20,-6,40,28),m.beginPath(),m.moveTo(-25,-5),m.lineTo(0,-24),m.lineTo(25,-5),m.closePath(),m.fillStyle=`#26242c`,m.fill(),m.strokeStyle=`rgba(232, 238, 244, 0.85)`,m.lineWidth=3,m.lineCap=`round`,m.beginPath(),m.moveTo(-25,-5),m.lineTo(0,-24),m.lineTo(25,-5),m.stroke(),m.fillStyle=`#20222a`,m.fillRect(10,-22,6,11),m.fillStyle=i?`rgba(246, 190, 102, 0.98)`:`rgba(174, 186, 198, ${(.14+r*.28).toFixed(2)})`,m.fillRect(-13,1,26,15),m.strokeStyle=`#2a201a`,m.lineWidth=1.2,m.beginPath(),m.moveTo(0,1),m.lineTo(0,16),m.moveTo(-13,8),m.lineTo(13,8),m.stroke(),m.fillStyle=i?`#f8dfa4`:`rgba(176, 188, 200, 0.42)`,m.beginPath(),m.arc(21,1,2.2,0,Math.PI*2),m.fill();else if(e===`b`)m.fillStyle=`#383f48`,m.fillRect(-22,-16,44,36),m.fillStyle=`rgba(208, 206, 196, 0.24)`,m.fillRect(-22,-16,44,3),m.strokeStyle=`rgba(228, 232, 236, 0.82)`,m.lineWidth=2.6,m.beginPath(),m.moveTo(-23,-16),m.lineTo(23,-16),m.stroke(),m.fillStyle=i?`rgba(234, 224, 198, 0.96)`:`rgba(166, 180, 194, ${(.13+r*.24).toFixed(2)})`,m.fillRect(-11,-9,22,23),m.strokeStyle=`rgba(92, 64, 36, 0.55)`,m.lineWidth=1.1,m.beginPath(),m.moveTo(-4,-9),m.lineTo(-4,6),m.moveTo(0,-9),m.lineTo(0,10),m.moveTo(4,-9),m.lineTo(4,4),m.stroke();else if(e===`f`){m.fillStyle=`#2b1b24`,m.fillRect(-21,-8,42,30),m.beginPath(),m.moveTo(-24,-7),m.quadraticCurveTo(0,-28,24,-7),m.closePath(),m.fillStyle=`#402533`,m.fill(),m.strokeStyle=`rgba(232, 236, 242, 0.8)`,m.lineWidth=2.4,m.beginPath(),m.moveTo(-24,-7),m.quadraticCurveTo(0,-28,24,-7),m.stroke(),m.fillStyle=i?`rgba(242, 178, 136, 0.96)`:`rgba(168, 166, 180, ${(.13+r*.24).toFixed(2)})`,m.beginPath(),m.arc(0,3,10,Math.PI,0),m.lineTo(10,18),m.lineTo(-10,18),m.closePath(),m.fill(),m.fillStyle=`rgba(224, 186, 118, 0.85)`;for(let e=-2;e<=2;e++)m.beginPath(),m.arc(e*6,-10,1.1,0,Math.PI*2),m.fill()}else if(e===`d`){m.strokeStyle=`#3a4654`,m.lineWidth=2.2,m.beginPath(),m.moveTo(-24,6),m.lineTo(-4,6),m.moveTo(-18,6),m.lineTo(-18,16),m.moveTo(-9,6),m.lineTo(-9,16),m.stroke();let e=Math.sin(a*12)*.6;m.save(),m.translate(6,8+e),m.fillStyle=`#18212c`,m.beginPath(),m.moveTo(-18,4),m.quadraticCurveTo(0,12,20,2),m.lineTo(14,-2),m.lineTo(-13,0),m.closePath(),m.fill(),m.fillStyle=`#24303e`,m.beginPath(),m.arc(0,1,9,Math.PI,0),m.fill(),m.strokeStyle=`rgba(180,152,110,0.7)`,m.lineWidth=1,m.beginPath(),m.moveTo(16,1),m.lineTo(19,-9),m.stroke(),m.fillStyle=i?`rgba(252, 206, 118, 0.98)`:`rgba(164, 182, 204, ${(.28+r*.26).toFixed(2)})`,m.beginPath(),m.arc(19,-8,i?3.8:2.3,0,Math.PI*2),m.fill(),m.restore()}else e===`a`?(m.fillStyle=`#1c242c`,m.fillRect(-16,-18,32,42),m.beginPath(),m.moveTo(-21,-17),m.lineTo(0,-32),m.lineTo(21,-17),m.closePath(),m.fillStyle=`#29343e`,m.fill(),m.strokeStyle=`rgba(232, 238, 244, 0.84)`,m.lineWidth=2.6,m.beginPath(),m.moveTo(-21,-17),m.lineTo(0,-32),m.lineTo(21,-17),m.stroke(),m.fillStyle=i?`rgba(246, 216, 152, 0.98)`:`rgba(166, 180, 194, ${(.13+r*.24).toFixed(2)})`,m.fillRect(-7,-12,14,13),m.strokeStyle=`#232b32`,m.lineWidth=1.1,m.beginPath(),m.moveTo(0,-12),m.lineTo(0,1),m.moveTo(-7,-5.5),m.lineTo(7,-5.5),m.stroke(),m.fillStyle=`#12181e`,m.fillRect(-4,10,8,14)):(m.fillStyle=`#1c151a`,m.fillRect(-18,-10,36,28),m.beginPath(),m.moveTo(-25,-8),m.quadraticCurveTo(0,-25,25,-8),m.closePath(),m.fillStyle=`#2c2026`,m.fill(),m.strokeStyle=`rgba(232, 236, 242, 0.82)`,m.lineWidth=2.4,m.beginPath(),m.moveTo(-25,-8),m.quadraticCurveTo(0,-25,25,-8),m.stroke(),m.fillStyle=i?`rgba(242, 172, 146, 0.98)`:`rgba(170, 168, 182, ${(.13+r*.24).toFixed(2)})`,m.beginPath(),m.arc(0,3,9.5,0,Math.PI*2),m.fill(),m.strokeStyle=`rgba(72, 32, 32, 0.5)`,m.lineWidth=.9,m.beginPath(),m.moveTo(-3.5,-6),m.lineTo(-3.5,12),m.moveTo(0,-6.5),m.lineTo(0,12.5),m.moveTo(3.5,-6),m.lineTo(3.5,12),m.stroke());m.restore()},R=0,z=performance.now(),B=0,V=e=>{if(R=window.requestAnimationFrame(V),document.hidden)return;let n=Math.min(.05,(e-z)/1e3);z=e,B+=n;let r=m.createLinearGradient(0,0,0,O);r.addColorStop(0,`#0a121c`),r.addColorStop(.32,`#132030`),r.addColorStop(.56,`#1a2736`),r.addColorStop(1,`#0d1622`),m.fillStyle=r,m.fillRect(0,0,D,O);let[i,o]=P(.5,.36);I(i,o,Math.max(M*.68,280),`rgba(198, 122, 114, A)`,.13);for(let e of T){let t=.18+.42*(.5+.5*Math.sin(B*1.4+e.phase));m.fillStyle=`rgba(238, 236, 226, ${t.toFixed(2)})`,m.beginPath(),m.arc(e.x*D,e.y*O,e.r,0,Math.PI*2),m.fill()}m.fillStyle=`rgba(30, 44, 59, 0.72)`,m.beginPath(),m.moveTo(0,O*.4),m.quadraticCurveTo(D*.25,O*.31,D*.52,O*.36),m.quadraticCurveTo(D*.78,O*.41,D,O*.33),m.lineTo(D,O),m.lineTo(0,O),m.closePath(),m.fill();let s=m.createLinearGradient(0,O*.32,0,O);s.addColorStop(0,`#182432`),s.addColorStop(.55,`#1b2938`),s.addColorStop(1,`#121c27`),m.fillStyle=s,m.beginPath(),m.moveTo(0,O*.42),m.bezierCurveTo(D*.32,O*.32,D*.68,O*.33,D,O*.43),m.lineTo(D,O),m.lineTo(0,O),m.closePath(),m.fill();let c=e=>{let t=a.find(t=>t.id===e);return P(t.nx,t.ny)},l=c(`c`),p=c(`b`),h=c(`f`),g=c(`d`),_=c(`a`),v=c(`h`);m.save(),m.strokeStyle=`rgba(204, 214, 224, 0.12)`,m.lineWidth=Math.max(10,M*.032),m.lineCap=`round`,m.lineJoin=`round`,m.beginPath(),m.moveTo(l[0],l[1]+20),m.quadraticCurveTo(p[0]+18,p[1]-12,p[0]+4,p[1]+22),m.quadraticCurveTo(A+M*.5,h[1]+4,h[0]-4,h[1]+24),m.quadraticCurveTo(_[0]+6,_[1]-12,_[0]-6,_[1]+24),m.stroke(),m.strokeStyle=`rgba(232, 198, 146, 0.16)`,m.lineWidth=1.2,m.setLineDash([4,9]),m.stroke(),m.restore();let y=O*.65,b=O*.695,S=m.createLinearGradient(0,y-26,0,b+46);S.addColorStop(0,`#09131e`),S.addColorStop(.5,`#0e1f30`),S.addColorStop(1,`#08111b`),m.fillStyle=S,m.beginPath(),m.moveTo(0,y-22),m.bezierCurveTo(D*.34,y-38,D*.64,b-10,D,b-30),m.lineTo(D,b+24),m.bezierCurveTo(D*.64,b+44,D*.34,y+24,0,y+34),m.closePath(),m.fill(),m.strokeStyle=`rgba(208, 220, 232, 0.22)`,m.lineWidth=1.6,m.beginPath(),m.moveTo(0,y-22),m.bezierCurveTo(D*.34,y-38,D*.64,b-10,D,b-30),m.stroke(),m.strokeStyle=`rgba(180, 204, 228, 0.13)`,m.lineWidth=1;for(let e=0;e<14;e++){let t=((e*.083+B*.008)%1.08-.04)*D,n=y+(b-y)*(t/D)+Math.sin(e*2.1+B)*10,r=14+e%4*11;m.beginPath(),m.moveTo(t-r*.5,n),m.lineTo(t+r*.5,n),m.stroke()}let C=d||!!u.completed.d;for(let e=0;e<5;e++){let t=Math.sin(B*2.2+e*1.4)*4;m.fillStyle=C?`rgba(250, 204, 120, ${(.34-e*.055).toFixed(3)})`:`rgba(164, 188, 214, ${(.1-e*.016).toFixed(3)})`,m.fillRect(g[0]+18+t-(6-e),g[1]+20+e*5,12-e*1.8,1.5)}let w=A+M*.53,k=(y+b)*.5-2;if(m.save(),m.translate(w,k),m.fillStyle=`#24313f`,m.beginPath(),m.moveTo(-36,12),m.quadraticCurveTo(0,-18,36,14),m.lineTo(36,22),m.quadraticCurveTo(0,-2,-36,20),m.closePath(),m.fill(),m.strokeStyle=`rgba(222, 230, 238, 0.55)`,m.lineWidth=2,m.beginPath(),m.moveTo(-36,12),m.quadraticCurveTo(0,-18,36,14),m.stroke(),m.restore(),f()){let e=.36+.16*Math.sin(B*1.3);m.save(),m.strokeStyle=`rgba(238, 194, 152, ${e.toFixed(3)})`,m.lineWidth=1.15,m.beginPath(),m.moveTo(l[0],l[1]+2),m.lineTo(p[0],p[1]),m.lineTo(h[0],h[1]),m.closePath(),m.moveTo(p[0]+6,p[1]+2),m.lineTo(g[0]+10,g[1]+2),m.lineTo(_[0],_[1]-6),m.lineTo(h[0]-6,h[1]+2),m.moveTo((g[0]+_[0])*.5,(g[1]+_[1])*.5),m.lineTo(v[0],v[1]-2),m.stroke(),t(m,l[0],l[1]-80,7.8,3.2),m.fillStyle=`rgba(248, 224, 174, ${(.76+.2*Math.sin(B*2)).toFixed(3)})`,m.fill(),m.restore()}for(let e of a){let[t,n]=P(e.nx,e.ny),r=d||!!u.completed[e.id],i=!!u.visited[e.id],a=x===e.id,o=r?1:i?.22:.04,s=a?.28:0,c=.92+.08*Math.sin(B*1.9+e.nx*7+e.ny*5);L(e.id,t,n,Math.min(1.25,o+s),r,c)}for(let e of E)e.y+=e.vy*n,e.x+=(e.vx+Math.sin(B*.9+e.wobble)*.004)*n,e.y>1.04&&(e.y=-.04,e.x=(e.x+.37)%1),e.x<-.04&&(e.x=1.04),e.x>1.04&&(e.x=-.04),m.fillStyle=`rgba(242, 246, 250, ${e.alpha.toFixed(2)})`,m.beginPath(),m.arc(e.x*D,e.y*O,e.r,0,Math.PI*2),m.fill()},H=!1,U=()=>{R||(z=performance.now(),R=window.requestAnimationFrame(V))},W=()=>{R&&(window.cancelAnimationFrame(R),R=0)};U();let G=()=>{document.hidden?(H=!0,W()):(w(),H=!1,U())};document.addEventListener(`visibilitychange`,G),window.addEventListener(`storage`,w),window.addEventListener(`pageshow`,e=>{v.syncMuteFromStorage(),w(),(e.persisted||H)&&(H=!1,F(),U())}),window.addEventListener(`pagehide`,e=>{e.persisted?(H=!0,W()):(W(),document.removeEventListener(`visibilitychange`,G),window.removeEventListener(`storage`,w),window.removeEventListener(`resize`,F),window.visualViewport?.removeEventListener(`resize`,F),v.dispose())})})();