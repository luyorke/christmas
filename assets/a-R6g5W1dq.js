import{a as e,i as t}from"./storage-BCg4Z-y6.js";import{t as n}from"./runtime-CoS2tAyP.js";import{n as r}from"./three.module-DCn7pTq9.js";import{B as i,C as a,Cn as o,En as s,Hn as c,I as l,P as u,St as d,Tn as f,_ as p,_n as ee,_t as te,a as ne,at as m,bn as re,bt as ie,c as ae,f as h,h as oe,it as g,kn as se,n as ce,o as le,p as ue,r as de,t as et,tt,ut as nt,wn as rt,xt as it,yn as at,yt as ot}from"./paper-t6TRSCet.js";var _=84,v=12,y=26;function b(e,t){let n=ce(384,512,`#efe6d2`,e),r=n.getContext(`2d`),i=le(e+91);r.strokeStyle=`rgba(41, 45, 41, 0.14)`,r.lineWidth=1.2,r.strokeRect(24,34,316,444);let a=Array.from(`今夜有雪纸背校样一页微光冬日长灯影慢读落墨留白星尘`);r.fillStyle=`rgba(41, 45, 41, 0.34)`,r.font=`15px "Songti SC", "STSong", "SimSun", serif`,r.textAlign=`center`;for(let e=0;e<5;e++){if(i()<.22)continue;let t=68+e*52,n=8+Math.floor(i()*8),o=82+Math.floor(i()*3)*20;for(let e=0;e<n;e++){let n=a[Math.floor(i()*a.length)];r.fillText(n,t,o+e*24)}}if(t){let e=195+i()*85,t=120+i()*250;r.strokeStyle=`rgba(161, 66, 52, 0.72)`,r.lineWidth=2.2,r.beginPath(),r.arc(e,t,11,0,Math.PI*2),r.stroke()}r.strokeStyle=`rgba(116, 94, 68, 0.16)`,r.lineWidth=1.8,r.beginPath(),r.moveTo(0,26),r.lineTo(360,490),r.moveTo(0,190),r.lineTo(330,512),r.stroke();let o=r.createLinearGradient(354,0,384,0);o.addColorStop(0,`rgba(230, 191, 120, 0)`),o.addColorStop(.65,`rgba(224, 182, 108, 0.52)`),o.addColorStop(1,`rgba(246, 218, 158, 0.92)`),r.fillStyle=o,r.fillRect(354,0,30,512);let s=new oe(n);return s.colorSpace=ee,s.needsUpdate=!0,s}function st(){let e=le(20261225),t=_*351,n=_*624*3,r=new Float32Array(t*3),i=new Float32Array(t*2),a=new Float32Array(t*4),s=new Float32Array(t),l=new Uint32Array(n),u=[.76,.94,1.08,.87,1.01],d=0,f=0;for(let t=0;t<_;t++){let n=t/_,o=t>=_/2?.04+(t-_/2)*.008:Math.PI-.04-t*.008,c=(e()-.5)*.028,p=n*Math.PI*2+c,ee=(Math.abs(n-.5)*1.45+t%3*.06)%.42,te=u[t%u.length]*(.97+e()*.06),ne=t%4,m=d;for(let e=0;e<=y;e++){let n=e/y;for(let e=0;e<=v;e++){let c=e/v;r[d*3]=c,r[d*3+1]=n,r[d*3+2]=t/_,i[d*2]=c,i[d*2+1]=n,a[d*4]=p,a[d*4+1]=o,a[d*4+2]=ee,a[d*4+3]=te,s[d]=ne,d++}}for(let e=0;e<y;e++)for(let t=0;t<v;t++){let n=m+e*13+t,r=n+1,i=n+13,a=i+1;l[f++]=n,l[f++]=r,l[f++]=a,l[f++]=n,l[f++]=a,l[f++]=i}}let p=new ue;return p.setAttribute(`position`,new h(r,3)),p.setAttribute(`uv`,new h(i,2)),p.setAttribute(`aPageInfo`,new h(a,4)),p.setAttribute(`aTexLayer`,new h(s,1)),p.setIndex(new h(l,1)),p.boundingSphere=new o(new c(0,.2,0),5),p}var ct=`
  attribute vec4 aPageInfo;
  attribute float aTexLayer;

  uniform float uFold;
  uniform float uTime;

  varying vec2 vUv;
  varying float vEdge;
  varying float vFold;
  varying float vTexLayer;
  varying float vAngle;
  varying vec3 vWorldPos;
  varying vec3 vNormalApprox;

  float easeOutCubic(float x) {
    float c = 1.0 - clamp(x, 0.0, 1.0);
    return 1.0 - c * c * c;
  }

  float easeInOutCubic(float x) {
    x = clamp(x, 0.0, 1.0);
    return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
  }

  // Crisp 4-tier stepped folded-book conifer canopy radius (aspect ~0.70, unmistakable evergreen)
  float canopyRadius(float v) {
    float t1 = (1.0 - smoothstep(0.0, 0.27, v)) * smoothstep(-0.02, 0.03, v) * 0.62;
    float t2 = (1.0 - smoothstep(0.24, 0.51, v)) * smoothstep(0.21, 0.27, v) * 0.52;
    float t3 = (1.0 - smoothstep(0.48, 0.74, v)) * smoothstep(0.45, 0.51, v) * 0.42;
    float t4 = (1.0 - smoothstep(0.71, 0.96, v)) * smoothstep(0.68, 0.74, v) * 0.28;
    float core = pow(max(0.0, 1.0 - v), 1.12) * 1.18;
    return max(0.03, core + max(max(t1, t2), max(t3, t4)));
  }

  vec3 evalPoint(float u, float v, float pFrac, float foldLocal, float fanAngle, float tierScale) {
    float H = 5.18;
    float yFlat = (v - 0.5) * 4.4;
    float rFlat = u * 1.56;
    float zFlatCurl = sin(u * 3.14159) * 0.16 * (1.0 - foldLocal);

    // Folded origami wing state with stepped crisp ledges
    float rTree = u * canopyRadius(v) * tierScale;
    float heightScale = 0.95 + 0.08 * (tierScale - 0.76);
    float yTree = -2.42 + v * H * heightScale;
    // Gentle outward bough flare, clamped cleanly to 0 at v=0 so pages never pierce the base disc
    float tierSaw = fract(v * 4.0);
    float droop = -pow(u, 1.7) * 0.18 * smoothstep(0.0, 0.14, v) * (1.0 - v * 0.62) * foldLocal;
    // Subtle crisp double-fold origami pleat
    float crease = (abs(u - 0.54) * -0.15 + 0.085) * (0.45 + 0.55 * (1.0 - v)) * sin(v * 12.56 + pFrac * 6.28) * 0.34;
    float cup = sin(u * 3.14159 * 0.85) * 0.105 * (1.0 - v * 0.52) * (0.55 + 0.45 * tierSaw);

    float r = mix(rFlat, rTree, foldLocal) + 0.055; // spine thickness offset
    float y = mix(yFlat, yTree, foldLocal) + droop;
    float sway = sin(uTime * 0.95 + fanAngle * 2.0 + v * 3.0) * 0.012 * u * foldLocal;
    float perp = zFlatCurl + (crease + cup + sway) * foldLocal;

    float ca = cos(fanAngle);
    float sa = sin(fanAngle);
    return vec3(ca * r - sa * perp, y, sa * r + ca * perp);
  }

  void main() {
    float u = position.x;
    float v = position.y;
    float pFrac = position.z;

    float targetAngle = aPageInfo.x;
    float startAngle = aPageInfo.y;
    float delay = aPageInfo.z;
    float tierScale = aPageInfo.w;

    float localT = clamp((uFold - delay * 0.62) / max(0.28, 1.0 - delay * 0.62), 0.0, 1.0);
    float fanEase = easeInOutCubic(localT);
    float foldEase = easeOutCubic(clamp(localT * 1.15, 0.0, 1.0));

    float fanAngle = mix(startAngle, targetAngle, fanEase);
    vec3 p0 = evalPoint(u, v, pFrac, foldEase, fanAngle, tierScale);
    float u2 = u > 0.96 ? u - 0.03 : u + 0.03;
    float v2 = v > 0.96 ? v - 0.03 : v + 0.03;
    vec3 du = (evalPoint(u2, v, pFrac, foldEase, fanAngle, tierScale) - p0) * (u > 0.96 ? -1.0 : 1.0);
    vec3 dv = (evalPoint(u, v2, pFrac, foldEase, fanAngle, tierScale) - p0) * (v > 0.96 ? -1.0 : 1.0);
    vec3 cr = cross(du, dv);
    vec3 n = length(cr) > 1e-5 ? normalize(cr) : vec3(0.0, 0.0, 1.0);

    vec4 wp = modelMatrix * vec4(p0, 1.0);
    vWorldPos = wp.xyz;
    vNormalApprox = normalize(mat3(modelMatrix) * n);
    vUv = uv;
    vEdge = u;
    vFold = foldEase;
    vTexLayer = aTexLayer;
    vAngle = targetAngle;

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,lt=`
  uniform sampler2D uTex0;
  uniform sampler2D uTex1;
  uniform sampler2D uTex2;
  uniform sampler2D uTex3;
  uniform vec3 uKeyLightPos;
  uniform float uEdgeSweep;
  uniform float uNightMix;
  uniform float uTime;

  varying vec2 vUv;
  varying float vEdge;
  varying float vFold;
  varying float vTexLayer;
  varying float vAngle;
  varying vec3 vWorldPos;
  varying vec3 vNormalApprox;

  vec3 samplePage(vec2 uv, float layer) {
    if (layer < 0.5) return texture2D(uTex0, uv).rgb;
    if (layer < 1.5) return texture2D(uTex1, uv).rgb;
    if (layer < 2.5) return texture2D(uTex2, uv).rgb;
    return texture2D(uTex3, uv).rgb;
  }

  void main() {
    vec3 albedo = samplePage(vUv, vTexLayer);
    vec3 N = normalize(vNormalApprox);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uKeyLightPos - vWorldPos);
    vec3 coreL = normalize(vec3(0.0, vWorldPos.y * 0.35, 0.0) - vWorldPos);

    // Preserve warm cotton albedo while letting valleys catch cool night-cyan ambient
    float ndl = max(dot(N, L), 0.0);
    float wrap = max(0.0, (dot(N, L) + 0.42) / 1.42);
    float valleyAO = mix(0.20, 1.0, smoothstep(0.0, 0.76, vEdge));

    vec3 warmKey = vec3(1.0, 0.90, 0.74);
    vec3 nightCyanAmb = vec3(0.09, 0.20, 0.24);
    vec3 deskAmb = vec3(0.32, 0.29, 0.26);
    vec3 amb = mix(deskAmb, nightCyanAmb, uNightMix);

    // Subsurface backlit transmission from central warm candle spine & key light
    float back = max(dot(-N, L), 0.0);
    float coreGlow = exp(-vEdge * 2.15) * (0.45 + 0.55 * vFold);
    float paperThin = 0.68 + 0.32 * sin(vUv.y * 28.0 + vUv.x * 14.0);
    vec3 warmTrans = vec3(1.0, 0.74, 0.42) * (pow(back, 1.45) * 0.42 + coreGlow * 0.92) * paperThin;
    // Whisper of rosy evening glow (霞) tucked inside the backlit fold
    vec3 roseWhisper = vec3(0.88, 0.44, 0.38) * coreGlow * 0.22;

    // Subtle crisp tier-edge highlight where each origami step catches overhead starlight
    float tierD = fract(vUv.y * 4.0) - 0.08;
    float tierRim = exp(-(tierD * tierD) * 180.0) * vEdge * vFold;

    vec3 col = albedo * (amb * (0.60 + 0.40 * valleyAO) + warmKey * (wrap * 0.58 + ndl * 0.30) * valleyAO);
    col += (warmTrans + roseWhisper) * mix(0.35, 1.0, vFold);
    col += vec3(0.96, 0.84, 0.62) * tierRim * 0.26;

    // Champagne-gold gilded fore-edge glint (narrow, architectural, clamped Fresnel avoids NaN)
    float edgeMask = smoothstep(0.91, 0.995, vEdge);
    float sweepDiff = abs(sin((vAngle - uEdgeSweep) * 0.5));
    float sweepBand = exp(-sweepDiff * sweepDiff * 14.0);
    float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.4);
    float foil = edgeMask * (0.38 + 0.95 * sweepBand + 0.75 * fresnel);
    vec3 goldFoil = vec3(0.95, 0.80, 0.50);
    col = mix(col, goldFoil, clamp(edgeMask * 0.55, 0.0, 0.65));
    col += goldFoil * foil * (0.45 + 0.2 * sin(uTime * 1.4 + vAngle * 3.0)) * vFold;

    // Gentle soft top tip illumination from the star
    float tipLight = smoothstep(0.78, 1.0, vUv.y) * (1.0 - vEdge * 0.5) * vFold;
    col += vec3(0.98, 0.89, 0.70) * tipLight * 0.18;

    gl_FragColor = vec4(col, 1.0);
  }
`;n(`a`,function(n){let o=function(e){let t=document.createElement(`style`);return t.id=e,t.textContent=`
    .a-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .a-desk-veil {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background:
        radial-gradient(circle at 50% 42%, rgba(235, 194, 146, 0.14), rgba(20, 29, 34, 0.42) 56%, rgba(8, 17, 19, 0.92) 100%),
        linear-gradient(180deg, #1b2429 0%, #111b20 100%);
      transition: opacity 1.8s cubic-bezier(0.22, 1, 0.36, 1);
      z-index: 1;
    }
    .a-desk-veil.is-night {
      opacity: 0;
    }
    .a-book-stage {
      position: absolute;
      inset: 0;
      z-index: 4;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(66px, calc(var(--safe-top) + 52px)) 22px max(78px, calc(var(--safe-bottom) + 64px));
      transition: opacity 0.95s cubic-bezier(0.22, 1, 0.36, 1), transform 1.15s cubic-bezier(0.32, 0, 0.24, 1);
    }
    .a-book-stage.is-folding {
      opacity: 0;
      transform: scaleX(0.18) scaleY(0.92) translateY(-10px);
      pointer-events: none;
    }
    .a-book-stage.is-gone {
      display: none;
    }

    /* Closed slate-blue cloth proof cover */
    .a-cover {
      position: relative;
      width: min(300px, 78vw);
      aspect-ratio: 0.7;
      max-height: 62dvh;
      border-radius: 3px 6px 6px 3px;
      background-color: #485961;
      background-size: 160px 160px;
      box-shadow:
        -10px 0 0 #37454c,
        -12px 4px 16px rgba(0, 0, 0, 0.45),
        4px 0 0 #dfd4be,
        7px 0 0 #cbbda3,
        0 28px 64px rgba(0, 0, 0, 0.56),
        inset 0 1px 0 rgba(255, 252, 245, 0.14);
      cursor: pointer;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease;
    }
    .a-cover:active {
      transform: scale(0.985) rotate(-0.4deg);
    }
    .a-cover.is-hidden {
      opacity: 0;
      transform: translateX(-28px) scale(0.96);
      pointer-events: none;
    }
    /* Subtle bound cloth spine ridge (honest modern private proof binding) */
    .a-cover::before {
      content: "";
      position: absolute;
      left: 16px;
      top: 0;
      bottom: 0;
      width: 1px;
      background: rgba(16, 22, 26, 0.34);
      box-shadow: 1px 0 0 rgba(255, 250, 240, 0.1);
    }
    .a-cover::after {
      content: "";
      position: absolute;
      left: 22px;
      top: 0;
      bottom: 0;
      width: 1px;
      background: rgba(16, 22, 26, 0.18);
    }
    /* Peek of red ribbon bookmark */
    .a-cover-ribbon {
      position: absolute;
      bottom: -22px;
      right: 54px;
      width: 11px;
      height: 26px;
      background: linear-gradient(180deg, #9b3a2e, #b14a3b);
      clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%);
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
    }
    .a-cover-label {
      position: absolute;
      top: 14%;
      right: 14%;
      width: 56px;
      min-height: 44%;
      padding: 18px 8px 14px;
      background: #efe6d2;
      color: #292d29;
      border: 1px solid rgba(41, 45, 41, 0.24);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18), inset 0 0 0 2px #efe6d2, inset 0 0 0 3px rgba(41, 45, 41, 0.18);
      display: flex;
      align-items: center;
      justify-content: center;
      writing-mode: vertical-rl;
      font-family: var(--font-literary);
      font-size: 20px;
      letter-spacing: 0.36em;
      text-indent: 0.36em;
    }
    .a-cover-meta {
      position: absolute;
      top: 15%;
      left: 44px;
      writing-mode: vertical-rl;
      font-family: var(--font-literary);
      font-size: 12px;
      line-height: 2.1;
      letter-spacing: 0.24em;
      color: rgba(239, 230, 210, 0.78);
    }
    .a-cover-motto {
      position: absolute;
      bottom: 19%;
      left: 42px;
      font-size: 9.5px;
      letter-spacing: 0.24em;
      color: rgba(234, 210, 192, 0.52);
    }
    .a-cover-pencil {
      position: absolute;
      bottom: 9.5%;
      right: 12%;
      font-family: var(--font-hand);
      font-size: 12px;
      line-height: 1.65;
      letter-spacing: 0.08em;
      color: rgba(239, 230, 210, 0.66);
      white-space: pre-line;
      text-align: right;
      transform: rotate(-3deg);
    }
    .a-cover-clasp {
      position: absolute;
      right: -7px;
      top: 50%;
      transform: translateY(-50%);
      width: 18px;
      height: 44px;
      border-radius: 3px;
      background: linear-gradient(90deg, #b8955c, #dec089);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
      animation: aPulseSoft 2.4s ease-in-out infinite;
    }

    /* Open cotton-paper proof sheet */
    .a-sheet-wrap {
      position: relative;
      width: min(352px, 88vw);
      aspect-ratio: 0.72;
      max-height: 68dvh;
      opacity: 0;
      transform: scale(0.95) translateY(10px);
      pointer-events: none;
      transition: opacity 0.7s ease, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .a-sheet-wrap.is-visible {
      opacity: 1;
      transform: scale(1) translateY(0);
      pointer-events: auto;
    }
    .a-sheet-wrap::before {
      content: "";
      position: absolute;
      inset: 5px -4px -5px 6px;
      background: #dfd2b8;
      border-radius: 2px;
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.52);
    }
    .a-sheet {
      position: relative;
      width: 100%;
      height: 100%;
      background-color: #efe6d2;
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center;
      border-radius: 2px 3px 3px 2px;
      overflow: hidden;
      box-shadow:
        inset 16px 0 26px rgba(62, 50, 36, 0.14),
        inset -1px 0 0 rgba(120, 98, 72, 0.25),
        inset 0 0 0 1px rgba(255, 252, 245, 0.55);
      color: #292d29;
    }
    /* Delicate single-line typographic proof frame */
    .a-sheet-frame {
      position: absolute;
      inset: 20px 18px 22px 24px;
      border: 1px solid rgba(41, 45, 41, 0.14);
      pointer-events: none;
    }
    /* Subtle spine fold crease */
    .a-spine-line {
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 2px;
      transform: translateX(-50%);
      background: linear-gradient(180deg, transparent, rgba(122, 96, 66, 0.12) 20%, rgba(122, 96, 66, 0.18) 50%, rgba(122, 96, 66, 0.12) 80%, transparent);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.9s ease, background 0.9s ease;
    }
    .a-sheet.show-crease .a-spine-line {
      opacity: 1;
      background: linear-gradient(180deg, transparent, rgba(226, 174, 102, 0.55) 22%, rgba(246, 206, 134, 0.85) 50%, rgba(226, 174, 102, 0.55) 78%, transparent);
    }

    /* Warm dim wash on sheet when backlight is active (paper stays warm, not muddy) */
    .a-sheet-shade {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle 145px at var(--lx, 50%) var(--ly, 50%), rgba(255, 232, 186, 0.18) 0%, rgba(214, 152, 118, 0.12) 38%, rgba(44, 34, 24, 0.42) 100%);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.85s ease;
      z-index: 3;
    }
    .a-sheet.is-backlit .a-sheet-shade {
      opacity: 1;
    }

    /* Front printed proofing text */
    .a-front-layer {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 36px 54px 34px 36px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: opacity 0.7s ease;
    }
    .a-sheet.is-backlit .a-front-layer {
      opacity: 0.13;
    }
    .a-running-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      font-size: 10px;
      letter-spacing: 0.18em;
      white-space: nowrap;
      color: rgba(41, 45, 41, 0.46);
    }
    .a-main-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      margin: auto 0;
    }
    .a-proof-line {
      font-family: var(--font-literary);
      font-size: clamp(18px, 4.7vw, 24px);
      letter-spacing: 0.13em;
      text-indent: 0.13em;
      white-space: nowrap;
      color: #292d29;
      display: inline-flex;
      align-items: center;
      cursor: pointer;
      padding: 12px 6px;
      position: relative;
    }
    .a-target-char {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 2px;
      margin: 0 1px;
      text-indent: 0;
    }
    .a-cinnabar-ring {
      position: absolute;
      inset: -6px -7px;
      border-radius: 50%;
      border: 1.5px solid #a14234;
      opacity: 0;
      transform: scale(0.86);
      transition: opacity 0.55s ease, transform 0.55s ease;
      pointer-events: none;
    }
    .a-sheet.is-edit .a-cinnabar-ring {
      opacity: 0.9;
      transform: scale(1);
      animation: aRingPulse 2.1s ease-in-out infinite;
    }
    .a-target-char.is-deleted {
      color: rgba(41, 45, 41, 0.42);
    }
    .a-target-char.is-deleted .a-cinnabar-ring {
      animation: none;
      opacity: 0.95;
    }
    .a-strike-svg {
      position: absolute;
      inset: -8px;
      width: calc(100% + 16px);
      height: calc(100% + 16px);
      pointer-events: none;
      opacity: 0;
    }
    .a-target-char.is-deleted .a-strike-svg {
      opacity: 1;
    }
    .a-strike-path {
      stroke: #a14234;
      stroke-width: 2.1;
      stroke-linecap: round;
      stroke-dasharray: 64;
      stroke-dashoffset: 64;
      transition: stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .a-target-char.is-deleted .a-strike-path {
      stroke-dashoffset: 0;
    }
    .a-edit-notes {
      min-height: 64px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .a-edit-note {
      margin: 0;
      font-family: var(--font-hand);
      font-size: 16.5px;
      letter-spacing: 0.1em;
      color: #a14234;
      opacity: 0;
      transform: translateY(6px) rotate(-0.8deg);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .a-edit-note.is-show {
      opacity: 1;
      transform: translateY(0) rotate(-0.8deg);
    }
    .a-sheet-foot {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      font-size: 10.5px;
      letter-spacing: 0.24em;
      color: rgba(41, 45, 41, 0.42);
    }
    .a-foot-pencil {
      font-family: var(--font-hand);
      font-size: 12px;
      line-height: 1.55;
      color: rgba(72, 89, 97, 0.72);
      white-space: pre-line;
      transform: rotate(-2deg);
    }

    /* Reverse-side crossed-out draft layer revealed by the warm lamp */
    .a-back-layer {
      position: absolute;
      inset: 0;
      z-index: 4;
      padding: 62px 34px 52px 42px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 16px;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.5s ease;
      -webkit-mask-image: radial-gradient(circle 132px at var(--lx, 50%) var(--ly, 50%), rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.78) 48%, rgba(0,0,0,0) 100%);
      mask-image: radial-gradient(circle 132px at var(--lx, 50%) var(--ly, 50%), rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.78) 48%, rgba(0,0,0,0) 100%);
    }
    .a-sheet.is-backlit .a-back-layer {
      opacity: 1;
    }
    .a-back-glow {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 2;
      opacity: 0;
      background:
        radial-gradient(circle 128px at var(--lx, 50%) var(--ly, 50%), rgba(255, 224, 158, 0.62) 0%, rgba(232, 162, 134, 0.24) 48%, transparent 100%);
      mix-blend-mode: soft-light;
      transition: opacity 0.55s ease;
    }
    .a-sheet.is-backlit .a-back-glow {
      opacity: 1;
    }
    .a-draft-line {
      margin: 0;
      font-family: var(--font-hand);
      font-size: 16px;
      letter-spacing: 0.1em;
      color: rgba(58, 44, 34, 0.66);
      text-decoration: line-through;
      text-decoration-color: rgba(161, 66, 52, 0.68);
      text-decoration-thickness: 1.5px;
      transform: rotate(-1.2deg);
    }
    .a-draft-line:nth-child(2) { transform: rotate(0.9deg) translateX(8px); }
    .a-draft-line:nth-child(3) { transform: rotate(-0.6deg) translateX(-4px); }
    .a-draft-final {
      margin: 18px 0 0;
      font-family: var(--font-hand);
      font-size: 24px;
      letter-spacing: 0.14em;
      color: #6f271e;
      transform: rotate(-2.8deg) translateX(6px);
      text-shadow: 0 0 12px rgba(255, 218, 152, 0.55);
    }
    .a-handwriting-img {
      max-width: 86%;
      max-height: 110px;
      object-fit: contain;
      mix-blend-mode: multiply;
      margin-top: 10px;
      transform: rotate(-2deg);
    }

    /* Draggable warm lamp handle */
    .a-lamp-orb {
      position: absolute;
      left: var(--lx, 78%);
      top: var(--ly, 24%);
      width: 48px;
      height: 48px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      z-index: 6;
      pointer-events: none;
      opacity: 0;
      background: radial-gradient(circle, rgba(255, 248, 224, 0.96) 0%, rgba(246, 198, 118, 0.72) 34%, rgba(226, 142, 114, 0.18) 68%, transparent 100%);
      box-shadow: 0 0 28px rgba(246, 196, 114, 0.65);
      transition: opacity 0.6s ease;
    }
    .a-sheet.is-backlit .a-lamp-orb {
      opacity: 1;
    }

    /* Uncut deckled right edge (毛边) */
    .a-uncut-strip {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 44px;
      z-index: 5;
      background: linear-gradient(90deg, rgba(168, 146, 112, 0.18), rgba(239, 230, 210, 0.96) 18%, #e8dcc4 100%);
      border-left: 1.5px dashed rgba(132, 106, 76, 0.56);
      box-shadow: -4px 0 12px rgba(42, 34, 24, 0.1);
      cursor: ns-resize;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease;
    }
    .a-uncut-strip.is-cut {
      transform: translateX(68px) rotate(4deg);
      opacity: 0;
      pointer-events: none;
    }
    .a-uncut-label {
      writing-mode: vertical-rl;
      font-size: 11px;
      letter-spacing: 0.36em;
      color: rgba(112, 88, 62, 0.7);
      pointer-events: none;
    }
    .a-knife-glint {
      position: absolute;
      left: -6px;
      top: var(--cut-y, 14%);
      width: 12px;
      height: 28px;
      border-radius: 6px;
      background: linear-gradient(180deg, #f3dcab, #a88248);
      box-shadow: 0 2px 10px rgba(168, 130, 72, 0.55);
      pointer-events: none;
    }
    .a-cut-progress {
      position: absolute;
      left: -1.5px;
      top: 0;
      width: 2px;
      height: var(--cut-p, 0%);
      background: #a14234;
      pointer-events: none;
    }

    /* Vermilion seal button to trigger folding into 3D tree */
    .a-fold-btn {
      position: absolute;
      left: 50%;
      bottom: max(68px, calc(var(--safe-bottom) + 56px));
      transform: translateX(-50%) translateY(12px);
      z-index: 12;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 22px;
      min-height: 44px;
      border-radius: 999px;
      border: 1px solid rgba(226, 178, 118, 0.48);
      background: rgba(161, 66, 52, 0.88);
      color: #f9efe0;
      font-family: var(--font-literary);
      font-size: 14px;
      letter-spacing: 0.2em;
      text-indent: 0.2em;
      cursor: pointer;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.42);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .a-fold-btn.is-show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
      pointer-events: auto;
    }
    .a-fold-btn:active {
      transform: translateX(-50%) scale(0.95);
    }

    /* Colophon & bookmark buttons in finished tree state */
    .a-colophon {
      position: absolute;
      left: 24px;
      top: max(76px, calc(var(--safe-top) + 64px));
      z-index: 10;
      font-family: var(--font-literary);
      font-size: 11px;
      line-height: 1.9;
      letter-spacing: 0.22em;
      white-space: pre-line;
      color: rgba(235, 222, 198, 0.54);
      pointer-events: none;
      opacity: 0;
      transition: opacity 1.1s ease;
    }
    .a-colophon.is-show {
      opacity: 1;
    }
    .stage.is-wallpaper .a-colophon {
      opacity: 0;
    }
    .a-bookmark-btn {
      position: absolute;
      right: max(18px, calc(var(--safe-right) + 12px));
      bottom: max(142px, calc(var(--safe-bottom) + 132px));
      z-index: 12;
      writing-mode: vertical-rl;
      padding: 12px 9px 18px;
      min-width: 38px;
      min-height: 76px;
      border: 1px solid rgba(236, 200, 144, 0.42);
      border-radius: 2px;
      background: linear-gradient(180deg, rgba(161, 66, 52, 0.88), rgba(124, 46, 36, 0.92));
      color: #f6ead6;
      font-family: var(--font-literary);
      font-size: 12px;
      letter-spacing: 0.34em;
      text-indent: 0.34em;
      clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 88%, 0 100%);
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42);
      opacity: 0;
      pointer-events: none;
      transform: translateY(10px);
      transition: opacity 0.85s ease, transform 0.85s ease;
    }
    .a-bookmark-btn.is-show {
      opacity: 0.92;
      pointer-events: auto;
      transform: translateY(0);
    }
    .stage.is-wallpaper .a-bookmark-btn {
      opacity: 0;
      pointer-events: none;
    }

    @keyframes aPulseSoft {
      0%, 100% { filter: brightness(0.95); }
      50% { filter: brightness(1.18); }
    }
    @keyframes aRingPulse {
      0%, 100% { transform: scale(0.98); opacity: 0.72; }
      50% { transform: scale(1.1); opacity: 1; }
    }
  `,document.head.appendChild(t),t}(`scene-a-styles`),{root:_,content:v,signal:y}=n;n.setTheme(`dark`);let x=`cover`,S=e=>{x=e,_.dataset.phase=e};S(`cover`);let ut=[],C=(e,t)=>{let n=window.setTimeout(()=>{y.aborted||e()},t);ut.push(n)},w=document.createElement(`canvas`);w.className=`a-canvas`,_.appendChild(w);let T=new r({canvas:w,antialias:!0,powerPreference:`high-performance`});T.setClearColor(726808,1),T.toneMapping=4,T.toneMappingExposure=1.05;let E=new at;E.fog=new l(726808,.028);let D=new te(38,1,.1,60);D.position.set(0,.55,13.8),D.lookAt(0,.05,0);let dt=new ae(2637894,.8);E.add(dt);let en=new ie(0xffd9a0,18,22,1.6);en.position.set(3.2,4.2,5.5),E.add(en);let tn=new ie(0xffb468,0,9,1.8);tn.position.set(0,-.3,0),E.add(tn);let O=new i;O.visible=!1,E.add(O);let nn=et(256,256,`#485961`,404),rn=new oe(nn);rn.colorSpace=ee;let an=new g(new a(.068,.088,5.25,16),new nt({map:rn,roughness:.88,metalness:.04}));an.position.y=.15,O.add(an);let on=new g(new a(2.06,2.16,.11,56),new nt({map:rn,roughness:.78,metalness:.08}));on.position.y=-2.49,O.add(on);let sn=new g(new se(2.08,.018,10,64),new nt({color:0xe0be80,emissive:6045206,emissiveIntensity:.35,roughness:.36,metalness:.72}));sn.rotation.x=Math.PI/2,sn.position.y=-2.44,O.add(sn);let k=de(128,`rgba(255, 228, 178, 0.95)`,`rgba(218, 152, 98, 0.30)`),A=new g(new ot(7.6,7.6),new m({map:k,transparent:!0,opacity:0,depthWrite:!1,blending:2}));A.rotation.x=-Math.PI/2,A.position.y=-2.56,E.add(A);let cn=[b(101,!0),b(202,!1),b(303,!0),b(404,!1)],ln=st(),j=new re({vertexShader:ct,fragmentShader:lt,side:2,uniforms:{uTex0:{value:cn[0]},uTex1:{value:cn[1]},uTex2:{value:cn[2]},uTex3:{value:cn[3]},uKeyLightPos:{value:new c(3,3.8,5.2)},uFold:{value:0},uEdgeSweep:{value:-2},uNightMix:{value:0},uTime:{value:0}}}),un=new g(ln,j);O.add(un);let dn=de(96,`rgba(255, 210, 176, 1)`,`rgba(186, 68, 50, 0.48)`),er=[[.5,1.38,0],[.24,1.05,.08],[.72,2.15,.15],[.48,2.95,.22],[.1,3.75,.29],[.76,4.65,.36],[.26,5.45,.43],[.52,1.62,.5],[.08,.62,.56],[.34,4.18,.62],[.64,5.88,.68],[.16,2.48,.74],[.82,.95,.8],[.38,5.05,.85],[.6,3.45,.9],[.18,1.82,.95]],tr=e=>{let t=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},n=(1-t(0,.27,e))*t(-.02,.03,e)*.62,r=(1-t(.24,.51,e))*t(.21,.27,e)*.52,i=(1-t(.48,.74,e))*t(.45,.51,e)*.42,a=(1-t(.71,.96,e))*t(.68,.74,e)*.28;return Math.max(.03,Math.max(0,1-e)**1.12*1.18+Math.max(n,r,i,a))},nr=er.map(([e,t,n],r)=>{let i=tr(e)*1.12+.14,a=-2.42+e*5.22,o=new c(Math.cos(t)*i,a,Math.sin(t)*i),l=r===0||r%3==0,u=new g(new rt(r===0?.088:l?.062:.056,14,14),new m({color:r===0?0xf27152:l?0xde6448:0xffe0a6,transparent:!0,opacity:0}));u.position.copy(r===0?new c(.25,.2,1.85):o),O.add(u);let d=new f(new s({map:l?dn:k,transparent:!0,opacity:0,depthWrite:!1,blending:2})),p=r===0?1.12:l?.72:.62;return d.scale.set(p,p,1),d.position.copy(u.position),O.add(d),{sprite:d,dot:u,targetPos:o,delay:n,phase:r*1.3}}),M=new i;M.position.set(0,3.08,0),M.rotation.z=-t,E.add(M);let rr=e(.42,.18,0),ir=[],ar=[],or=new p(`#fff2cf`),sr=new p(`#e8c27a`),cr=new p(`#be8f48`);for(let e=0;e<10;e++){let[t,n]=rr[e],[r,i]=rr[(e+1)%10],a=e%2==0?or:e%4==1?sr:cr;ir.push(0,0,.14,t,-n,0,r,-i,0),ir.push(0,0,-.14,r,-i,0,t,-n,0);for(let e=0;e<6;e++)ar.push(a.r,a.g,a.b)}let N=new ue;N.setAttribute(`position`,new u(ir,3)),N.setAttribute(`color`,new u(ar,3)),N.computeVertexNormals();let lr=new m({vertexColors:!0,transparent:!0,opacity:0,side:2}),ur=new g(N,lr);M.add(ur);let dr=new m({color:0xd8b270,transparent:!0,opacity:0}),ei=new g(new a(.014,.014,.42,8),dr);ei.position.set(0,-.32,0),M.add(ei);let ti=new f(new s({map:k,transparent:!0,opacity:0,depthWrite:!1,blending:2}));ti.scale.set(2.35,2.35,1),M.add(ti);let P=new Float32Array(285),F=new Float32Array(190),I=le(9912);for(let e=0;e<95;e++)P[e*3]=(I()-.5)*14,P[e*3+1]=I()*11-3.5,P[e*3+2]=(I()-.5)*10-1,F[e*2]=.24+I()*.36,F[e*2+1]=I()*Math.PI*2;let L=new ue;L.setAttribute(`position`,new h(P,3));let ni=new d({map:k,color:0xeef3f6,size:.14,transparent:!0,opacity:0,depthWrite:!1}),ri=new it(L,ni);E.add(ri);let ii=document.createElement(`div`);ii.className=`a-desk-veil`,_.appendChild(ii);let R=document.createElement(`div`);R.className=`a-book-stage`,_.appendChild(R);let ai=nn.toDataURL(`image/png`),oi=ce(420,560,`#efe6d2`,1225).toDataURL(`image/png`),z=document.createElement(`div`);z.className=`a-cover`,z.style.backgroundImage=`url(${ai})`,z.setAttribute(`role`,`button`),z.setAttribute(`aria-label`,`翻开冬夜校样`),z.innerHTML=`
    <div class="a-cover-label"></div>
    <div class="a-cover-meta"></div>
    <div class="a-cover-motto"></div>
    <div class="a-cover-pencil"></div>
    <div class="a-cover-clasp" aria-hidden="true"></div>
    <div class="a-cover-ribbon" aria-hidden="true"></div>
  `,z.querySelector(`.a-cover-label`).textContent=v.title,z.querySelector(`.a-cover-meta`).textContent=`${v.edition}
${v.reviewerPrefix}${n.recipient}`,z.querySelector(`.a-cover-motto`).textContent=n.motto,z.querySelector(`.a-cover-pencil`).textContent=v.marginNote,R.appendChild(z);let B=document.createElement(`div`);B.className=`a-sheet-wrap`,B.style.position=`absolute`,B.innerHTML=`
    <div class="a-sheet" style="--lx: 76%; --ly: 26%;">
      <div class="a-sheet-frame"></div>
      <div class="a-spine-line"></div>
      <div class="a-front-layer">
        <div class="a-running-head">
          <span class="a-rh-left"></span>
          <span class="a-rh-right"></span>
        </div>
        <div class="a-main-col">
          <div class="a-proof-line" role="button" aria-label="校改此句">
            <span class="a-before"></span>
            <span class="a-target-char">
              <span class="a-char-text"></span>
              <span class="a-cinnabar-ring"></span>
              <svg class="a-strike-svg" viewBox="0 0 40 40" aria-hidden="true">
                <path class="a-strike-path" d="M 8 31 C 16 24, 24 16, 33 9" fill="none" />
              </svg>
            </span>
            <span class="a-after"></span>
          </div>
          <div class="a-edit-notes">
            <p class="a-edit-note a-note-1"></p>
            <p class="a-edit-note a-note-2"></p>
          </div>
        </div>
        <div class="a-sheet-foot">
          <span class="a-foot-pencil"></span>
          <span>〇一</span>
        </div>
      </div>
      <div class="a-back-glow"></div>
      <div class="a-sheet-shade"></div>
      <div class="a-back-layer"></div>
      <div class="a-lamp-orb"></div>
      <div class="a-uncut-strip" role="button" aria-label="划开毛边书页">
        <div class="a-cut-progress"></div>
        <div class="a-knife-glint"></div>
        <span class="a-uncut-label">毛边</span>
      </div>
    </div>
  `;let V=B.querySelector(`.a-sheet`);V.style.backgroundImage=`url(${oi})`,B.querySelector(`.a-rh-left`).textContent=v.title,B.querySelector(`.a-rh-right`).textContent=n.motto,B.querySelector(`.a-before`).textContent=v.originalBefore,B.querySelector(`.a-char-text`).textContent=v.deletedChar,B.querySelector(`.a-after`).textContent=v.originalAfter,B.querySelector(`.a-note-1`).textContent=v.editNote1,B.querySelector(`.a-note-2`).textContent=v.editNote2,B.querySelector(`.a-foot-pencil`).textContent=v.marginNote;let H=B.querySelector(`.a-back-layer`);for(let e of v.backDrafts){let t=document.createElement(`p`);t.className=`a-draft-line`,t.textContent=e,H.appendChild(t)}let U;if(v.handwritingImage){let e=document.createElement(`img`);e.className=`a-handwriting-img`,e.src=v.handwritingImage,e.alt=v.backFinal,U=e,e.addEventListener(`error`,()=>{e.remove();let t=document.createElement(`p`);t.className=`a-draft-final`,t.textContent=v.backFinal,H.appendChild(t),U=t}),H.appendChild(e)}else{let e=document.createElement(`p`);e.className=`a-draft-final`,e.textContent=v.backFinal,H.appendChild(e),U=e}R.appendChild(B);let W=document.createElement(`button`);W.className=`a-fold-btn`,W.type=`button`,W.textContent=`沿折痕合起`,_.appendChild(W);let G=document.createElement(`div`);G.className=`a-colophon`,G.textContent=v.colophon,_.appendChild(G);let K=document.createElement(`button`);K.className=`a-bookmark-btn`,K.type=`button`,K.textContent=v.bookmarkTitle||`夹页`,_.appendChild(K),n.setHint(`轻触书扣，翻开校样`),z.addEventListener(`click`,()=>{x===`cover`&&(n.cue(`slide`),z.classList.add(`is-hidden`),B.classList.add(`is-visible`),S(`cut`),n.setHint(`顺着右边毛边，向下划开`))},{signal:y});let q=B.querySelector(`.a-uncut-strip`),J=null,si=0,Y=0,ci=()=>{x===`cut`&&(Y=1,q.style.setProperty(`--cut-p`,`100%`),q.classList.add(`is-cut`),n.cue(`tear`),S(`edit`),C(()=>{V.classList.add(`is-edit`),n.setHint(`轻点圈起的「${v.deletedChar}」字`)},360))};q.addEventListener(`pointerdown`,e=>{if(x===`cut`){e.stopPropagation(),J=e.pointerId,si=e.clientY;try{q.setPointerCapture(e.pointerId)}catch{}}},{signal:y}),q.addEventListener(`pointermove`,e=>{if(x!==`cut`||e.pointerId!==J)return;let t=q.getBoundingClientRect(),n=Math.max(0,Math.min(1,(e.clientY-t.top)/Math.max(1,t.height)));Math.abs(e.clientY-si)>8&&(Y=Math.max(Y,n),q.style.setProperty(`--cut-p`,`${Math.round(Y*100)}%`),q.style.setProperty(`--cut-y`,`${Math.max(10,Math.min(88,Math.round(n*100)))}%`),Y>=.62&&ci())},{signal:y}),q.addEventListener(`pointerup`,e=>{if(e.pointerId!==J)return;let t=Math.abs(e.clientY-si);J=null,x===`cut`&&(t<10||Y>.4)&&ci()},{signal:y}),q.addEventListener(`pointercancel`,()=>{J=null},{signal:y});let li=B.querySelector(`.a-proof-line`),ui=B.querySelector(`.a-target-char`),di=B.querySelector(`.a-note-1`),ea=B.querySelector(`.a-note-2`),ta=0;li.addEventListener(`click`,()=>{x===`edit`&&((ta+=1)===1?(ui.classList.add(`is-deleted`),di.classList.add(`is-show`),n.cue(`stamp`,.55),n.setHint(`再轻点一下`)):ta===2&&(ea.classList.add(`is-show`),n.cue(`touch`,.75),n.setHint(``),C(()=>{S(`backlight`),V.classList.add(`is-backlit`),ii.classList.add(`is-night`),n.setHint(`在纸上慢慢拖动暖灯，照见纸背`)},780)))},{signal:y});let X=76,na=26,ra=76,ia=26,aa=!1,oa=0,sa=!1,ca=!1,la=()=>{if(ca)return;let e=V.getBoundingClientRect(),t=U.getBoundingClientRect();if(e.width<10||t.width<2)return;let r=e.left+X/100*e.width,i=e.top+na/100*e.height,a=t.left+t.width*.5,o=t.top+t.height*.5;Math.hypot(r-a,i-o)<88&&(sa=!0,ca=!0,V.classList.add(`show-crease`),C(()=>{x===`backlight`&&(W.classList.add(`is-show`),n.setHint(`每一页都藏着一道折痕`))},1300))},ua=(e,t)=>{let n=V.getBoundingClientRect();ra=Math.max(4,Math.min(96,(e-n.left)/Math.max(1,n.width)*100)),ia=Math.max(4,Math.min(96,(t-n.top)/Math.max(1,n.height)*100)),la()};V.addEventListener(`pointerdown`,e=>{if(x===`backlight`){aa=!0;try{V.setPointerCapture(e.pointerId)}catch{}ua(e.clientX,e.clientY)}},{signal:y}),V.addEventListener(`pointermove`,e=>{x===`backlight`&&aa&&ua(e.clientX,e.clientY)},{signal:y});let da=()=>{aa=!1};V.addEventListener(`pointerup`,da,{signal:y}),V.addEventListener(`pointercancel`,da,{signal:y});let Z=0,eo=!1,to=.25,Q=.25,no=0,$=null,ro=0,io=!0;W.addEventListener(`click`,()=>{x===`backlight`&&(S(`folding`),W.classList.remove(`is-show`),n.setHint(``),n.cue(`stamp`,.9),C(()=>n.cue(`reveal`,1),320),R.classList.add(`is-folding`),O.visible=!0,Z=0,C(()=>{R.classList.add(`is-gone`)},1050))},{signal:y}),K.addEventListener(`click`,e=>{e.stopPropagation(),n.cue(`slide`,.6),n.openReader({title:v.bookmarkTitle,body:v.bookmarkBody,image:v.bookmarkPhoto||void 0,note:v.colophon.replace(`
`,`　`)})},{signal:y}),w.addEventListener(`pointerdown`,e=>{if(!(x!==`done`&&Z<3.6)){$=e.pointerId,ro=e.clientX,io=!1;try{w.setPointerCapture(e.pointerId)}catch{}}},{signal:y}),w.addEventListener(`pointermove`,e=>{if(e.pointerId!==$)return;let t=e.clientX-ro;ro=e.clientX,Q+=t*.0085,no=t*.04},{signal:y});let ao=e=>{e.pointerId===$&&($=null,C(()=>{$===null&&(io=!0)},2600))};w.addEventListener(`pointerup`,ao,{signal:y}),w.addEventListener(`pointercancel`,ao,{signal:y}),w.addEventListener(`webglcontextlost`,e=>{e.preventDefault()},{signal:y});let oo=430,so=932;return{resize(e,t,n){oo=e,so=t,T.setPixelRatio(Math.min(n,2)),T.setSize(e,t,!1);let r=e/Math.max(1,t);D.aspect=r;let i=tt.degToRad(D.fov),a=Math.max(12.8,5.2/(2*Math.tan(i*.5)*Math.min(r,.9)));D.position.z=a,D.updateProjectionMatrix()},update(e,t){let r=1-Math.exp(-8*e);if(x===`backlight`){if(oa+=e,!aa&&!sa&&oa>4.2){let e=V.getBoundingClientRect(),t=U.getBoundingClientRect();e.width>10&&t.width>2&&(ra=(t.left+t.width*.5-e.left)/e.width*100,ia=(t.top+t.height*.5-e.top)/e.height*100)}X+=(ra-X)*r,na+=(ia-na)*r,V.style.setProperty(`--lx`,`${X.toFixed(1)}%`),V.style.setProperty(`--ly`,`${na.toFixed(1)}%`),la()}if(x===`folding`||x===`done`){let r=n.reducedMotion?2.4:1;Z+=e*r;let i=Math.min(1,Math.max(0,(Z-.35)/3.35)),a=Math.min(1,Z/1.4);j.uniforms.uFold.value=i,j.uniforms.uNightMix.value=a,j.uniforms.uTime.value=t,Z<4.9?j.uniforms.uEdgeSweep.value=-1.6+Math.max(0,Z-2.6)*3.1:j.uniforms.uEdgeSweep.value=t*.38,tn.intensity=10.5*i*(.94+.06*Math.sin(t*2.1)),A.material.opacity=.42*i;for(let e=0;e<nr.length;e++){let n=nr[e],r=1-(1-Math.min(1,Math.max(0,(Z-(2.2+n.delay*1.45))/.65)))**3,i=.85+.15*Math.sin(t*2.2+n.phase);if(e===0){let e=new c(.25,.25,1.85).lerp(n.targetPos,r);n.dot.position.copy(e),n.sprite.position.copy(e)}n.dot.material.opacity=r*.95,n.sprite.material.opacity=r*.62*i}let o=Math.min(1,Math.max(0,(Z-4)/.85)),s=1-(1-o)**3,l=.92+.08*Math.sin(t*2.1);lr.opacity=s,dr.opacity=s*.85,M.scale.setScalar((.5+.5*s)*l),M.position.y=2.92+.24*s,M.rotation.y=n.reducedMotion?0:Math.sin(t*.65)*.16,ti.material.opacity=s*.62*l,o>.35&&!eo&&(eo=!0,n.cue(`star`));let u=Math.min(1,Math.max(0,(Z-4.25)/1.8));if(ni.opacity=u*.62,u>0){let n=L.attributes.position.array;for(let r=0;r<95;r++)n[r*3+1]-=F[r*2]*e,n[r*3]+=Math.sin(t*.8+F[r*2+1])*.08*e,n[r*3+1]<-3.8&&(n[r*3+1]=6.8);L.attributes.position.needsUpdate=!0}x===`folding`?(Q=.25+(1-(1-Math.min(1,Z/4.8))**2.2)*6.08,Z>=5.05&&(S(`done`),G.classList.add(`is-show`),K.classList.add(`is-show`),n.cue(`finish`,.85),n.finish({delayMs:4200}))):io&&!n.reducedMotion?Q+=e*.14:$===null&&(Q+=no*e,no*=Math.exp(-4.5*e)),to+=(Q-to)*(1-Math.exp(-7*e)),O.rotation.y=to;let d=tt.lerp(.55,.35,Math.min(1,Z/4.5));D.position.y=d+(n.reducedMotion?0:Math.sin(t*.45)*.05),D.lookAt(0,so>oo?.12:.2,0),T.render(E,D)}else T.clear()},dispose(){ut.forEach(e=>window.clearTimeout(e)),o.remove(),ne(E),T.dispose()}}});