import{a as e,i as t,o as n}from"./storage-BCg4Z-y6.js";import{t as r}from"./runtime-CoS2tAyP.js";import{n as i,t as a}from"./three.module-DCn7pTq9.js";import{A as o,B as s,C as c,Gn as l,H as u,Hn as d,I as f,Mn as p,Nn as m,On as h,P as g,U as _,V as v,Vn as y,W as b,_ as x,_n as S,_t as C,a as w,at as T,bn as E,bt as ee,cn as D,ct as O,d as k,dn as A,gt as te,h as j,ht as M,i as N,it as P,kn as ne,n as re,o as F,p as ie,sn as ae,tt as I,u as oe,ut as L,v as se,wn as R,xt as ce,y as z,yn as B,yt as V}from"./paper-t6TRSCet.js";var H={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},U=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},W=new te(-1,1,1,-1,0,1),le=new class extends ie{constructor(){super(),this.setAttribute(`position`,new g([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new g([0,2,0,0,2,0],2))}},G=class{constructor(e){this._mesh=new P(le,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,W)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ue=class extends U{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof E?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=p.clone(e.uniforms),this.material=new E({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new G(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},K=class extends U{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},de=class extends U{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},et=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new y);this._width=n.width,this._height=n.height,t=new l(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:v}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ue(H),this.copyPass.material.blending=0,this.timer=new h}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}K!==void 0&&(r instanceof K?n=!0:r instanceof de&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new y);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},tt=class extends U{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new x}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},q={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new x(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},nt=class e extends U{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new y(256,256):new y(e.x,e.y),this.clearColor=new x(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new l(i,a,{type:v,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new l(i,a,{type:v,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new l(i,a,{type:v,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=q;this.highPassUniforms=p.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new E({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new y(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=p.clone(H.uniforms),this.blendMaterial=new E({uniforms:this.copyUniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new x,this._oldClearAlpha=1,this._basic=new T,this._fsQuad=new G(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new y(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new E({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new y(.5,.5)},direction:{value:new y(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new E({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};nt.BlurDirectionX=new y(1,0),nt.BlurDirectionY=new y(0,1);var rt={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},it=class extends U{constructor(){super(),this.isOutputPass=!0,this.uniforms=p.clone(rt.uniforms),this.material=new ae({name:rt.name,uniforms:this.uniforms,vertexShader:rt.vertexShader,fragmentShader:rt.fragmentShader}),this._fsQuad=new G(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},J=2*Math.PI,at=8.13,Y=(e,t,n)=>new d(Math.sin(e)*t,n,Math.cos(e)*t),X=`
  uniform float uTime, uFront, uWave, uSpread, uStar, uFlash, uBurst, uFlight, uShake;
  uniform vec2 uResolution;
  uniform vec3 uMode;
  float sq(float x) { return x*x; }
  float lit(float y) { return smoothstep(-.32,.24,uFront-y); }
  float wave(float y) {
    return exp(-sq((uWave-y)*2.55)) + exp(-sq((uFront-y)*2.7));
  }
  float hash(vec2 p) {
    vec3 q = fract(p.xyx*vec3(.1031,.1030,.0973));
    q += dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float valueNoise(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
`;function Z(e,t={}){let n=new ie;n.setAttribute(`position`,new g(e,3));for(let[r,i]of Object.entries(t))n.setAttribute(r,new g(i,i.length*3/e.length));return n}function Q(e,t,n,r,i=`
    void main() {
      vec2 q=gl_PointCoord*2.-1.;
      float r=dot(q,q);
      gl_FragColor=vec4(vGlow*(exp(-r*10.)+.115*exp(-r*3.))*(1.-smoothstep(.68,1.,r)),1.);
    }`,a={}){let o=new E({uniforms:{...t,...a},transparent:!0,depthWrite:!1,blending:2,vertexShader:X+`
      varying vec3 vGlow;
      float pixels(float size, float depth) {
        return size*uResolution.y*.5*projectionMatrix[1][1]/max(.1,depth);
      }`+r,fragmentShader:X+`varying vec3 vGlow;
`+i}),s=new ce(n,o);return s.frustumCulled=!1,e.add(s),s}function ot(e){let t=new B,n=F(2701);t.add(new P(new R(12,32,20),new E({side:1,vertexShader:`
      varying vec3 dir;
      void main(){ dir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`
      varying vec3 dir;
      void main(){
        vec3 d=normalize(dir);
        vec3 c=mix(vec3(.24,.32,.49),vec3(.019,.048,.113),smoothstep(-.44,.04,d.y));
        c+=vec3(.95,.17,.185)*exp(-abs(d.y+.035)*19.);
        c+=vec3(.08,.8,.69)*exp(-abs(d.y-.53-.14*sin(6.*d.x))*12.);
        c+=vec3(4.,6.,10.)*pow(max(0.,dot(normalize(vec3(-.8,1.,.55)),d)),28.);
        gl_FragColor=vec4(c,1.);
      }`})));let r=new b(new R(1,10,8),new T,56),i=new M;for(let e=0;e<r.count;e++){i.position.copy(Y(n()*J,5,n()*7-2.7));let t=.055+n()*.19;i.scale.set(t,e%7==0?1.35:t,t),i.updateMatrix(),r.setMatrixAt(e,i.matrix),r.setColorAt(e,new x(e%5?`#ffb351`:`#ff919c`).multiplyScalar(16+n()*23))}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),t.add(r);let o=new a(e);try{return o.fromScene(t,0,.1,20)}finally{o.dispose(),r.dispose(),w(t)}}function st(e){let t=new i({antialias:!1,powerPreference:`high-performance`}),n=t.domElement;e.appendChild(n),t.toneMapping=4,t.toneMappingExposure=1;let r=new B,a=new C(39,1,.13,155),s={uTime:{value:0},uResolution:{value:new y(1,1)},uMode:{value:new d(1,0,0)},uFront:{value:-2},uWave:{value:-2},uSpread:{value:0},uStar:{value:0},uFlash:{value:0},uBurst:{value:0},uFlight:{value:0},uShake:{value:10}};r.fog=new f(793395,.02);let c=t.extensions.has(`EXT_color_buffer_float`)||t.extensions.has(`EXT_color_buffer_half_float`),p=c?ot(t):null;r.environment=p?.texture??null,r.environmentIntensity=.8;let h=new o(0xc8e1ff,1.7);h.position.set(5,9,-4);let g=new ee(0xffac55,0,9.5,1.7);g.position.set(-.3,3.2,3.1),r.add(h,g,new u(0xc9deff,6316185,c?.65:1.35));let _=new et(t,new l(64,64,{type:c?v:m})),x=new nt(new y(64,64),c?.36:.24,.38,c?1.05:.82);if(!c)for(let e of[x.renderTargetBright,...x.renderTargetsHorizontal,...x.renderTargetsVertical])e.texture.type=m;let S=new it;_.addPass(new tt(r,a)),_.addPass(x),_.addPass(S);let T=!1;function E(e){e.preventDefault(),T=!0}function D(){p?.dispose(),p=c?ot(t):null,r.environment=p?.texture??null,T=!1}return n.addEventListener(`webglcontextlost`,E),n.addEventListener(`webglcontextrestored`,D),{scene:r,camera:a,canvas:n,u:s,get lost(){return T},resize(e,n,r){let i=Math.min(r,1.75,Math.sqrt(17e5/(e*n)));t.setPixelRatio(i),t.setSize(e,n,!1),t.getDrawingBufferSize(s.uResolution.value),_.setPixelRatio(1),_.setSize(s.uResolution.value.x,s.uResolution.value.y),a.aspect=e/n,a.updateProjectionMatrix()},render(e){g.intensity=2.6*I.smoothstep(s.uFront.value,0,2.7)+s.uFlash.value*2.1,_.render(e)},dispose(){n.removeEventListener(`webglcontextlost`,E),n.removeEventListener(`webglcontextrestored`,D),r.traverse(e=>{e instanceof b&&e.dispose()}),w(r),p?.dispose(),x.materialHighPassFilter.dispose(),x.dispose(),S.dispose(),_.dispose(),t.dispose(),n.remove()}}}function ct(e){return .14+2.36*Math.max(0,(7.88-e)/7.08)**.91}var lt=new d(0,0,1);function ut(){let e=[],t=[],n=F(501);for(let n=0;n<3;n++){let r=n*J/3;e.push(0,0,-.15,Math.cos(r)*.43,Math.sin(r)*.29,.51,0,.11,1),t.push(.31,.74,1)}for(let r=0;r<9;r++)for(let i of[-1,1]){let a=r*.086,o=r%3==0?.99:n()*.65-.4,s=(.56-.38*a)*(.74+n()*.42),c=i*s*(1-o*.5);e.push(0,0,a-.09,c,o*s,a+.22+n()*.16,i*.067,.03,a+.19),t.push(.33,.85+n()*.38,.57)}return Z(e,{shade:t})}function dt(){let e=new _(1,1),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.125*Math.sin(7*n+4*r)*Math.cos(6*i);t.setXYZ(e,n*a,r*a-.15*i*i,i*a)}return e}function en(e,t){let n=F(241225),r=new j(N(256,512,`#46291c`,`#180f0a`));r.colorSpace=S,r.wrapT=A,r.repeat.y=5;let i=new L({map:r,roughness:.97}),a=new P(new c(.04,.26,7.98,15),i);a.position.y=3.92,e.add(a);let{foliage:o,snow:s}={foliage:new E({uniforms:t,side:2,vertexShader:X+`
      attribute float shade;
      varying vec3 tint;
      void main() {
        vec4 p=instanceMatrix*vec4(position,1.);
        float edge=clamp(length(p.xz)/max(.31,2.86-.34*p.y),.12,1.);
        float fire=lit(p.y)*(.23+.18*sin(p.y*9.+p.x*3.5+p.z*4.));
        tint=instanceColor*shade*(.32+edge*.81)*vec3(.72,1.,1.21)
          + vec3(.095,.038,.004)*(fire+.45*wave(p.y))*shade;
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:`varying vec3 tint; void main(){ gl_FragColor=vec4(tint,1.); }`}),snow:new E({uniforms:t,vertexShader:X+`
      varying vec3 n, p;
      varying float occlusion;
      void main(){
        mat3 m=mat3(instanceMatrix);
        n=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
        p=(instanceMatrix*vec4(position,1.)).xyz;
        occlusion=instanceColor.r;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:X+`
      varying vec3 n,p;
      varying float occlusion;
      void main(){
        vec3 N=normalize(n);
        float up=smoothstep(-.56,.8,N.y);
        float moon=max(dot(N,vec3(.525,.755,-.39)),0.);
        float grain=hash(floor(gl_FragCoord.xy))-.5;
        float warm=.22+.78*sq(sin(4.5*p.y+3.*p.z-2.1*p.x));
        float rim=pow(1.-clamp(dot(N,normalize(cameraPosition-p)),0.,1.),3.);
        vec3 c=vec3(.019,.035,.078)+vec3(.17,.26,.41)*up
          + vec3(.36,.43,.52)*moon*moon+rim*vec3(.064,.095,.137);
        c*=occlusion*(1.+grain*.105);
        c+=vec3(.36,.155,.039)*(lit(p.y)*warm+wave(p.y))*(1.-.68*up);
        c+=uMode.y*vec3(.083,.014,.023)*up;
        gl_FragColor=vec4(c,1.);
      }`})},l=new L({color:0xe3aa58,roughness:.26,metalness:.8}),u=new L({color:0xbedff4,metalness:.66,roughness:.13,flatShading:!0});function d(t,n,r){let i=new b(t,n,r);return i.count=0,e.add(i),i}let f=d(ut(),o,7500),p=d(dt(),s,2200),m=d(new c(.72,1,1,5).rotateX(Math.PI/2),i,800),h=d(new R(1,16,12),function(e){let t=new L({metalness:.94,roughness:.149,envMapIntensity:1.05});return t.customProgramCacheKey=()=>`g-ornament-glass`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=`varying float branchY;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
branchY=instanceMatrix[3].y;`),t.fragmentShader=X+`varying float branchY;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`
        outgoingLight *= mix(vec3(.095,.17,.32),vec3(1.),lit(branchY)) + .75*wave(branchY);
        outgoingLight += diffuseColor.rgb*(.038+.12*lit(branchY)+.4*wave(branchY));
        #include <opaque_fragment>`)},t}(t),200),g=d(new c(.72,1,1,8),l,200),_=d(new c(.005,.005,1,4),l,200),v=d(new z(1,1,5).rotateX(Math.PI),u,150),y=new M;function C(e,t,n,r,i,a,o){y.position.copy(t),y.scale.set(r,i,a),n?y.quaternion.setFromUnitVectors(lt,n):y.quaternion.identity(),y.updateMatrix(),e.setMatrixAt(e.count,y.matrix),o&&e.setColorAt(e.count,o),e.count++}let w=[`#fbcd76`,`#aa1027`,`#f2e6cc`,`#d78c4a`,`#951126`,`#f29c85`,`#198279`,`#ffdb89`];function T(e,t){let r=.082+n()*.097,i=e.clone();i.y-=r*.5,C(_,i,null,1,r,1),i.y-=r*.5,C(g,i,null,t*.34,t*.37,t*.34),i.y-=t*1.04,C(h,i,null,t,t,t,new x(w[Math.floor(n()*w.length)]))}let ee=new x(`#062018`),D=new x(`#134633`);for(let[e,t]of[14,13,12,12,11,10,9,8,7,7,6,5].entries()){let r=e/11,i=1-r*.54,a=e*2.398+n()*.29;for(let o=0;o<t;o++){let s=a+(o+n()*.28)*J/t,c=.91+6.56*r+(n()-.5)*.34*i,l=ct(c)*(.8+n()*.18),u=(.62+n()*.29)*(1-.95*r),d=(n()-.5)*.28,h=e=>Y(s+d*e,e*l,c+u*(1-e*(1.87-.87*e))+.149*i*e**9),g=h(0);for(let e=1;e<=5;e++){let t=h(e/5),n=t.clone().sub(g),r=(.068-.01*e)*i;C(m,g.clone().lerp(t,.5),n.clone().normalize(),r,r,n.length()*1.09),g=t}for(let t=0;t<14;t++){let r=.12+.86*(t+n()*.55)/14,a=h(r),o=t%2?1:-1,c=s+d*r+o*(.44+n()*.8),l=(.62-.29*r)*i*(.86+n()*.38),u=Y(c,1,n()*.59-.49+.25*r).normalize(),m=a.clone().addScaledVector(u,l);for(let e=0;e<4;e++){let t=e*.23,o=a.clone().lerp(m,t);o.y-=Math.sin(t*Math.PI)*.085*i;let s=Y(c+(e%2?1:-1)*(.22+n()*.63),1,u.y+n()*.61-.36+.18*t).normalize(),l=(.38+n()*.26)*i*(1-.25*r),d=ee.clone().lerp(D,Math.min(1,r*.72+n()*.35));C(f,o,s,l*1.12,l*1.26,l,d)}if(n()<.81){let e=a.clone().lerp(m,.54);e.y+=.088*i;let t=i*(.78+n()*.48),o=.37+r*.49+n()*.14;C(p,e,u,t*.197,t*(.105+n()*.077),l*.76,new x(o,o,o)),n()<.28&&(m.y+=.096*i,C(p,m,u,t*.11,t*.086,t*.158,new x(o,o,o)),m.y-=.096*i)}if(t===10&&e<6&&T(m,(.082+.044*n())*i),t===11&&n()<.74){let e=(.19+n()*.4)*i;m.y-=e*.46,C(v,m,null,.031*i,e,.031*i)}}T(h(1),(.098+.091*n())*(1-.46*r))}}for(let e=0;e<330;e++){let t=3.54+n()*3.94,r=e*2.4,i=ct(t),a=Y(r,.04+n()*i*.31,t),o=Y(r,1,.37+n()*1.47).normalize();C(f,a,o,.33,.38,.29+i*.22,ee.clone().lerp(D,n()*.7)),e%5==0&&C(p,a.addScaledVector(o,.25),o,.093,.066,.17,new x(.49,.49,.49))}for(let e=0;e<42;e++){let t=e*2.4,n=Y(t,.02,7.28+e*.01);C(f,n,Y(t,1,1+e*.053).normalize(),.243,.21,.34,D),e%4==0&&C(p,Y(t,.081,n.y+.15),Y(t,1,1.5).normalize(),.086,.067,.16,new x(.8,.8,.8))}for(let e of[f,p,m,h,g,_,v])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.frustumCulled=!1}function tn(e,t){let n=F(801),r=[],i=[],a=[],o=[`#fff2d4`,`#ffbe62`,`#f6d890`,`#ffbd67`,`#fff2d4`,`#ff9aa0`,`#ffd591`,`#ffbe62`];for(let e=0;e<2380;e++){let t=e>=1380,s=Math.floor(e/345),c=(e%345+n()*.36)/345,l=(1-Math.sqrt(1-.975*c))/.842,u=l*J*3.26+s*J/4,d=((l*29.35+s*.23)%1-.5)*2,f=(.125-.07*l)*(Math.cosh(1.45*d)-2.25),p=.993+6.82*l+f+(n()-.5)*.07,m=ct(p)*(.953+.046*Math.cos(u*9)+.039*Math.sin(u*5.3))+.038;r.push(...Y(u,m,p).toArray()),i.push(...new x(o[Math.floor(n()*o.length)]).toArray()),a.push(n(),n(),n(),+!!t)}Q(e,t,Z(r,{bulb:i,seed:a}),`
    attribute vec3 bulb;
    attribute vec4 seed;
    varying float spike;
    void main(){
      float s=smoothstep(0.,1.,uSpread);
      float phase=seed.x*6.2832;
      float portrait=1.-smoothstep(.5,1.2,uResolution.x/uResolution.y);
      float diskR=1.28+mix(5.62,3.14,portrait)*pow(seed.y,.82);
      float arm=floor(4.*seed.x)*1.5708;
      float drift=(fract(4.*seed.x)-.5)*(.44+seed.w*.84);
      float a=arm+1.37*diskR+drift+uTime*(.084+.23/diskR)+s*4.1;
      float thickness=(seed.z-.5)*(.69+1.32*seed.w);
      vec3 nebula=vec3(sin(a)*diskR,4.38+thickness+(.43+.32*portrait)*diskR*sin(a+.77)
        +.44*cos(arm)+.36*sin(uTime*.44+phase),cos(a)*diskR);
      float angle=4.7*s*(1.-s)*(1.7+seed.y);
      vec3 start=position;
      start.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*start.xz;
      vec4 eye=modelViewMatrix*vec4(mix(start,nebula,s),1.);
      gl_Position=projectionMatrix*eye;
      float pulse=.5+.5*sin(uTime*(1.41+seed.z*2.8)+phase);
      float w=wave(position.y);
      float live=lit(position.y);
      float shimmer=pow(pulse,8.);
      float gain=(1.31+.89*pulse)*live+3.2*w;
      spike=(.12+shimmer*1.5)*smoothstep(.65,.98,seed.y)+.4*w;
      float size=(.133+.145*seed.y+.07*shimmer+.16*w)*(1.-s*.46);
      vec3 dye=mix(bulb,mix(vec3(1.,.38,.26),vec3(1.,.87,.51),seed.y),s*.77);
      vGlow=dye*gain*mix(1.,.25+.47*pulse,seed.w)*mix(1.,s,seed.w);
      gl_PointSize=max(1.,pixels(size,-eye.z));
      if((seed.w>.5 && s<.001) || (live+w<.001)) gl_Position=vec4(2.,2.,2.,1.);
    }`,`
    varying float spike;
    void main(){
      vec2 p=abs(gl_PointCoord*2.-1.);
      float r=dot(p,p);
      float diffraction=exp(-min(p.x,p.y)*30.)*sq(max(0.,1.-max(p.x,p.y)));
      float intensity=1.26*exp(-r*31.)+.25*exp(-r*6.7)+.032*exp(-r*2.8);
      gl_FragColor=vec4(vGlow*(intensity+spike*diffraction),1.);
    }`)}function nn(e,t){let n=[],r=[],i=[];for(let e of[-1,1])for(let t=0;t<=540;t++){let a=t/540,o=a*J*4.22-.93,s=o*2.3,c=1.04+6.64*a+.087*Math.cos(6*o)+e*.062*Math.sin(s);for(let l of[-1,1]){let u=l*(e===1?.046:.022)*(1-.45*a),d=ct(c)*(.986+.041*Math.cos(6*o))+.071+e*.055*Math.cos(s)+u*Math.sin(s),f=n.length/3;n.push(...Y(o,d,c+u*(.62+.51*Math.cos(s))).toArray()),r.push(a,l,e),l===1&&t&&i.push(f-3,f-2,f,f-3,f,f-1)}}let a=Z(n,{silk:r});a.setIndex(i),e.add(new P(a,new E({side:2,uniforms:t,vertexShader:`
      attribute vec3 silk;
      varying vec4 thread;
      void main(){
        thread=vec4(silk,position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:X+`
      varying vec4 thread;
      void main(){
        float x=thread.x;
        float glint=pow(.5+.5*cos(95.*x+thread.y*2.6-uTime*.69),6.);
        float run=pow(.5+.5*cos(18.85*x-uTime*2.55+thread.z*.36),21.);
        float hems=smoothstep(.67,.94,abs(thread.y));
        vec3 gold=mix(vec3(.69,.24,.052),vec3(1.,.69,.253),glint+hems*.42);
        vec3 c=gold*(.41+.61*glint+.48*hems+1.41*run+wave(thread.w)*2.7);
        gl_FragColor=vec4(mix(vec3(.045,.058,.083),c,lit(thread.w))*(1.-uSpread*.43),1.);
      }`})))}function rn(n,r){let i=new s;i.position.y=at,n.add(i);let a=[],o=[],c=e(.5,.224,0);for(let e=0;e<10;e++){let[t,n]=c[e],[r,i]=c[(e+1)%10],s=e%2?.081:.021;for(let c of[-1,1]){a.push(t,-n,c*s,r,-i,c*(.102-s),0,0,c*.254);let l=.52+e%2*.42+.18*Math.cos(e*2);o.push(l,.12,l,.18,l,1)}a.push(t,-n,s,r,-i,.102-s,t,-n,-s,t,-n,-s,r,-i,.102-s,r,-i,s-.102);for(let e=0;e<6;e++)o.push(1.15,.26)}let l=new P(Z(a,{facet:o}),new E({side:2,uniforms:r,vertexShader:`
      attribute vec2 facet;
      varying vec2 f;
      void main(){ f=facet; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:X+`
      varying vec2 f;
      void main(){
        vec3 gold=mix(vec3(1.,.395,.045),vec3(1.,.87,.456),f.y);
        float core=f.x*(.95+2.5*f.y*f.y+.24*sin(14.*f.x+uTime*2.));
        gl_FragColor=vec4(mix(vec3(.17,.24,.38)*f.x,gold*core*(1.+uBurst),uStar),1.);
      }`}));l.rotation.z=t,i.add(l);let u=new P(new V(3.78,3.78),new E({uniforms:r,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      varying vec2 v;
      void main(){
        v=uv*2.-1.;
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        center.xyz+=vec3(position.xy,.32);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:X+`
      varying vec2 v;
      void main(){
        vec2 a=abs(v);
        float r=length(v);
        float ray=exp(-min(a.x,a.y)*144.)*sq(max(0.,1.-r));
        float small=exp(-abs(a.x-a.y)*155.)*max(0.,.48-r);
        float glow=2.2*exp(-r*r*340.)+.22*exp(-r*r*16.)+.055*exp(-r*r*4.5);
        vec3 gold=vec3(1.,.51,.115)*glow+vec3(1.,.84,.48)*(ray*.68+small*.66);
        gl_FragColor=vec4(gold*(1.-smoothstep(.64,1.,r))*uStar*(1.+uBurst*2.7+.13*sin(3.*uTime)),1.);
      }`}));return u.renderOrder=4,i.add(u),i}function an(e,t){return tn(e,t),nn(e,t),rn(e,t)}function on(e,t){let n=new P(new R(118,64,36),new E({uniforms:t,side:1,depthWrite:!1,vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      }`,fragmentShader:X+`
      varying vec3 dir;
      // A folded sheet has a sharp lower hem and softly billowing rays that dissolve upwards.
      float veil(float x,float y,float phase){
        float t=uTime*.065+phase;
        float sway=x+y*.52*sin(2.4*x+t*.45)+.09*sin(y*9.-t*.3);
        float fold=sin(5.2*sway+t)+.52*sin(11.5*sway-.76*t)+.19*cos(22.*sway+.48*t);
        float edge=.145+.048*fold+.024*cos(2.8*x+.35*t);
        float q=sway+.038*fold+.018*sin(t+sway*19.);
        float striate=valueNoise(vec2(q*88.,t*.7))*.54 + valueNoise(vec2(q*210.,.55*t))*.24;
        float base=y-edge-.012*striate;
        float band=exp(-abs(base)*21.)*smoothstep(-.042,.012,base);
        float rays=exp(-max(0.,base)*(6.8+2.6*cos(16.*sway+t)))*smoothstep(-.008,.032,base);
        return (.36*band+rays*(.22+striate*striate*.85))*(.68+.32*sin(12.*sway-t));
      }
      void main(){
        vec3 d=normalize(dir);
        float a=atan(d.x,-d.z), y=d.y;
        float horizon=exp(-abs(y-.012)*8.5);
        vec3 c=mix(vec3(.0015,.0035,.012),vec3(.012,.034,.078),horizon);
        c+=vec3(.042,.036,.064)*exp(-abs(y-.012)*22.);
        c+=uMode.y*vec3(.13,.022,.034)*exp(-abs(y-.048)*8.5);
        vec3 jade=vec3(.018,.38,.31)*uMode.x+vec3(.52,.072,.14)*uMode.y+vec3(.14,.31,.49)*uMode.z;
        vec3 blue=vec3(.028,.19,.41)*uMode.x+vec3(.58,.24,.11)*uMode.y+vec3(.048,.16,.44)*uMode.z;
        vec3 pink=vec3(.21,.036,.18)*uMode.x+vec3(.28,.062,.38)*uMode.y+vec3(.36,.24,.13)*uMode.z;
        // Periodic warp keeps the sky continuous during a full orbit.
        float x=sin(a)+.57*(1.-cos(a));
        float sheet=veil(x+.1,y,0.);
        float echo=veil(x*1.24-.27,y+.048,4.5);
        float farBand=veil(x*.82+.64,y-.055,8.);
        float auroraFade=smoothstep(.04,.16,y)*(1.-smoothstep(.42,.82,y));
        c+=(mix(jade,blue,smoothstep(.15,.32,y))*sheet*.72+blue*echo*.42+pink*farBand*.46)
          *auroraFade*(1.+uBurst*.65);
        vec3 m=normalize(vec3(.098,.253,-1.));
        vec3 right=normalize(cross(m,vec3(0,1,0)));
        vec2 v=vec2(dot(d,right),dot(d,cross(right,m)))/.018;
        float r=length(v);
        float crescent=(1.-smoothstep(.94,1.02,r))*smoothstep(.88,.98,length(v-vec2(.39,.225)));
        c+=step(.99,dot(m,d))*(vec3(1.65,1.82,2.08)*crescent+vec3(.11,.21,.36)*exp(-.75*r)
          +vec3(.022,.042,.08)*exp(-.06*r*r));
        float grain=hash(gl_FragCoord.xy)-.5;
        gl_FragColor=vec4(c*(1.+.045*grain),1.);
      }`}));n.frustumCulled=!1,n.renderOrder=100,e.add(n);let r=F(12437),i=[],a=[];for(let e=0;e<3280;e++){let e=r()*J,t=.012+r()**1.35*.87;i.push(...Y(e,Math.sqrt(1-t*t)*105,t*105).toArray()),a.push(r(),r())}Q(e,t,Z(i,{seed:a}),`
    attribute vec2 seed;
    void main(){
      vec3 eye=mat3(viewMatrix)*position;
      gl_Position=projectionMatrix*vec4(eye,1.);
      gl_PointSize=clamp((.0019+.0046*pow(seed.y,7.))*uResolution.y,1.6,12.);
      vGlow=mix(vec3(.36,.61,1.),vec3(1.,.82,.59),seed.x)*(.47+seed.y*seed.y)
        *(.69+.31*sin(uTime*(.88+seed.x)+34.*seed.y))*smoothstep(0.,12.,position.y);
    }`)}function sn(e){for(let t=0;t<2;t++){let n=[],r=[],i=(e,n)=>{let r=1-Math.abs(Math.sin(e*(t?7:5)+t*1.7+.4)),i=1-Math.abs(Math.sin(e*(t?13:11)+2.1-t*.9)),a=1-Math.abs(Math.sin(e*(t?23:19)+.7+n*.9));return r*r*.56+i*i*.3+a*.14};for(let e=0;e<320;e++){let r=e*J/320,a=(t?5.2:9.4)+(t?5.6:8.4)*i(r,0),o=(t?54:74)+Math.cos(5*r+t)*2.8;for(let e=0;e<6;e++){let i=e/5,s=Math.sin(r*(t?11:9)+t*1.3)*.01*i,c=1-i**1.18+.14*i*(1-i)*Math.cos(r*17+t);n.push(...Y(r+s,o-i*(t?12:16),Math.max(-.8,a*c-.55)).toArray())}}for(let e=0;e<320;e++){let t=(e+1)%320;for(let n=0;n<5;n++){let i=e*6+n,a=i+1,o=t*6+n,s=o+1;r.push(i,a,s,i,s,o)}}let a=Z(n);a.setIndex(r),a.computeVertexNormals();let o=new E({side:2,uniforms:{farLayer:{value:1-t}},vertexShader:`varying vec3 v, vN; void main(){v=position; vN=normalize(normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:X+`
        varying vec3 v, vN;
        uniform float farLayer;
        void main(){
          vec3 n=normalize(vN);
          float fbm=valueNoise(v.xz*.38+v.y*.22)*.65+valueNoise(v.xz*1.45)*.35;
          float alt=smoothstep(farLayer>.5?5.2:2.8,farLayer>.5?11.8:7.2,v.y);
          float snowCap=smoothstep(.42,.86,abs(n.y)*.55+alt*.58+(fbm-.45)*.38);
          float moon=max(dot(n,normalize(vec3(.55,.65,.45))),0.);
          vec3 rock=vec3(.007,.014,.032)+vec3(.01,.018,.034)*fbm;
          vec3 snowCol=vec3(.032,.056,.102)+vec3(.038,.058,.092)*moon;
          vec3 c=mix(rock,snowCol,snowCap);
          vec3 mist=vec3(.018,.036,.068);
          c=mix(c,mist,.28*farLayer+.72*exp(-.24*max(0.,v.y)));
          gl_FragColor=vec4(c,1.);
        }`});e.add(new P(a,o))}}function cn(e,t,n){let r=new z(1,1,e,t),i=r.getAttribute(`position`);for(let e=0;e<i.count;e++){let t=i.getX(e),r=i.getY(e),a=i.getZ(e);if(Math.hypot(t,a)<1e-4)continue;let o=I.clamp(.5-r,0,1),s=Math.atan2(a,t)+n,c=1+o*(.24*Math.sin(s*5+r*4)+.14*Math.cos(s*9-1.1)+.08*Math.sin(s*13)),l=-o*o*(.09+.08*Math.sin(s*6+.7));i.setXYZ(e,t*c,r+l,a*c)}return r.computeVertexNormals(),r}function ln(e,t){let n=F(1457),r=new M,i=new b(cn(13,4,0),new O({color:1057590}),238),a=new b(cn(13,4,1.7),new O({color:2242640}),238),o=new b(new c(.06,.16,1,6),new O({color:1054756}),34);e.add(i,a,o);let s=`
    bool inFrontOfLens(vec2 p){
      vec2 eye=cameraPosition.xz;
      return dot(normalize(p),normalize(eye))>.62;
    }
`;for(let e=0;e<34;e++){let t=J*(e+.55+n()*.52)/34,s=Y(t,16.5+n()*15.5,0),c=3.4+n()*6.2;r.position.copy(s),r.position.y=c*.41,r.rotation.set(0,t,0),r.scale.set(1,c*.85,1),r.updateMatrix(),o.setMatrixAt(e,r.matrix);for(let o=0;o<7;o++){let l=c*(.26-o*.028)*(.84+n()*.32),u=(n()-.5)*.08*c,d=(n()-.5)*.08*c;r.position.set(s.x+u,c*(.18+o*.112),s.z+d),r.rotation.set((n()-.5)*.09,t+o*2.15+n()*.5,(n()-.5)*.11),r.scale.set(l,c*(.42-o*.026),l),r.updateMatrix(),i.setMatrixAt(e*7+o,r.matrix),r.position.y+=.032*c,r.rotation.y+=.65,r.scale.set(l*.94,c*(.31-o*.02),l*.94),r.updateMatrix(),a.setMatrixAt(e*7+o,r.matrix)}}let l=new b(new k(1,1,1),new O({color:1643546}),6),u=new b(new z(1,1,4),new O({color:2966365,flatShading:!0}),6),f=new b(new k(.22,.26,.12),new T({color:new x(2.2,.96,.28),fog:!1}),6),p=[],m=[.82,1.14,.92,1.08,.78,1.02],h=[-.36,.42,-.18,.29,-.44,.21],g=[.92,1.18,.84,1.08,.96,1.12],_=new d,v=new d(0,1,0);for(let e=0;e<6;e++){let t=Math.PI+[-.63,-.355,-.258,.262,.362,.71][e],n=[19.8,17.4,21.2,20.2,17.8,22][e],i=m[e],a=t+h[e],o=1.82*i,s=(1.12+e%3*.18)*i,c=1.48*i,d=Y(t,n,0);r.rotation.set(0,a,0),r.position.set(d.x,s*.5-.12,d.z),r.scale.set(o,s,c),r.updateMatrix(),l.setMatrixAt(e,r.matrix);let y=1.02*i*g[e];r.position.set(d.x,s-.12+y*.48,d.z),r.rotation.set(0,a+Math.PI/4,0),r.scale.set(o*.92,y,c*1.04),r.updateMatrix(),u.setMatrixAt(e,r.matrix),_.set((e%2?.18:-.14)*o,0,-c*.5-.03).applyAxisAngle(v,a),r.rotation.set(0,a,0),r.position.set(d.x+_.x,s*.48-.08,d.z+_.z),r.scale.setScalar(.88+e%2*.18),r.updateMatrix(),f.setMatrixAt(e,r.matrix),_.set((e%2?.18:-.14)*o,0,-c*.5-.26).applyAxisAngle(v,a),p.push(d.x+_.x,s*.48-.08,d.z+_.z)}e.add(l,u,f);for(let e of[i,a,o,l,u,f])e.instanceMatrix.needsUpdate=!0,e.frustumCulled=!1,e.material.customProgramCacheKey=()=>`g-near-sector`,e.material.onBeforeCompile=e=>{e.vertexShader=s+e.vertexShader.replace(`#include <project_vertex>`,`
        #include <project_vertex>
        if(inFrontOfLens(instanceMatrix[3].xz)) gl_Position=vec4(2.,2.,2.,1.);`)};Q(e,t,Z(p),s+`
    void main(){
      vec4 eye=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*eye;
      if(inFrontOfLens(position.xz)) gl_Position=vec4(2.,2.,2.,1.);
      gl_PointSize=pixels(1.15,-eye.z);
      vGlow=vec3(.28,.082,.014)*(.93+.07*sin(4.*position.x+uTime));
    }`)}var un=[[-1.43,1.77,.87,.64,.17,9771304],[-1.94,2.12,.55,.44,-.29,0xdacfc1],[-.83,2.38,.58,.44,-.16,8401230],[1.65,1.72,.94,.69,-.32,2109016],[2.04,2.28,.52,.39,.18,9216688],[.95,2.24,.74,.49,.21,6690082]],dn=new d(.018,.37,2.85);function er(e,t){let n=new V(124,124,160,160).rotateX(-Math.PI/2),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getZ(e),i=Math.hypot(t,n),a=(.29*Math.sin(t*.79+n*.6)+.22*Math.cos(t*.72-n*.39)+.06*Math.sin(n*2+t*.91))*I.smoothstep(i,3.4,13)*I.smoothstep(Math.hypot(t+2.21,n-5),2,4);r.setY(e,a)}let i=un.map(([e,t,n])=>new d(e,t,n));i.push(new d(dn.x,dn.z,.76));let a=new E({uniforms:{...t,shadows:{value:i}},vertexShader:`varying vec3 v; void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:X+`
      varying vec3 v;
      uniform vec3 shadows[7];
      // Two staggered tracks, each a left/right pair with heel and toe.
      float track(vec2 p,float stride,float side){
        float id=floor(p.y/stride);
        vec2 q=vec2(p.x-.095*side*cos(.83*p.y)+.104*(mod(id,2.)*2.-1.),mod(p.y,stride)-stride*.5);
        q.x+=.12*q.y;
        float toe=length((q-vec2(0.,-.034))/vec2(.082,.128));
        float heel=length((q-vec2(0.,.107))/vec2(.066,.076));
        return 1.-smoothstep(.32,1.33,min(toe,heel));
      }
      void main(){
        vec2 p=v.xz;
        vec3 eye=normalize(cameraPosition-v);
        float r=length(p);
        float grain=valueNoise(p*3.4)*.53+valueNoise(p*14.)*.23;
        vec3 n=normalize(cross(dFdx(v),dFdy(v)));
        float moon=.67+.32*dot(n,normalize(vec3(1.,1.,.6)));
        float heat=lit(.77)*exp(-.117*r*r)*(.71+.17*grain+.12*sin(6.*p.x+p.y));
        vec3 c=vec3(.118,.21,.354)*moon*(.72+.42*grain);
        c+=uMode.y*vec3(.103,.018,.029)+uMode.z*vec3(.037,.062,.077);
        c=mix(c,vec3(.991,.504,.163),heat);
        c+=vec3(.32,.145,.042)*(uFlash+uBurst)*exp(-.032*r*r);
        float shade=.86*exp(-.53*r*r);
        for(int i=0;i<7;i++){
          vec2 q=(p-shadows[i].xy)/shadows[i].z;
          shade+=.87*exp(-3.5*dot(q,q));
        }
        c*=1.-min(.91,shade);
        if(p.y>2.95 && abs(p.x)<2.15){
          float x=p.x-.22*sin(p.y*.958);
          float marks=track(vec2(x-.79,p.y),.53,1.)+track(vec2(x+.06,p.y+.16),.48,-1.);
          c*=1.-marks*.47*smoothstep(2.95,3.48,p.y);
        }
        float shore=length((p-vec2(-2.21,5.31))/vec2(1.73,1.32))+.15*(grain-.44);
        if(shore<1.09){
          // Reflect the viewing ray in the ice and intersect the virtual
          // spruce's central plane. Ripples break the light into short strokes.
          vec3 ray=reflect(-eye,vec3(0,1,0));
          float t=-dot(p,ray.xz)/max(.01,dot(ray.xz,ray.xz));
          float ripple=valueNoise(vec2(p.x*5.,p.y*71.+.28*uTime));
          float x=length(p+ray.xz*t)+.36*(ripple-.5);
          float y=t*ray.y;
          float reflected=(1.-smoothstep(.1,2.77-.24*y,x))*step(0.,t)*lit(y);
          vec3 lake=vec3(.014,.059,.119)+vec3(.029,.129,.14)*(ripple+.28)*(.6+.4*uMode.x);
          lake+=vec3(1.,.481,.104)*reflected*(.18+1.67*pow(ripple,5.));
          lake+=uMode.y*vec3(.17,.019,.058)+vec3(.17,.23,.27)*smoothstep(.81,1.04,shore);
          c=mix(c,lake,1.-smoothstep(.93,1.09,shore));
        }
        vec2 cell=p*58.;
        vec2 key=floor(cell);
        float seed=hash(key);
        float glint=max(0.,sin(94.*seed+dot(eye,vec3(47.,16.,23.))+.93*uTime));
        float pin=exp(-12.*dot(fract(cell)-.5,fract(cell)-.5))*pow(glint,22.)*step(.944,seed);
        c*=1.+(hash(gl_FragCoord.xy)-.5)*.084;
        c=mix(c,vec3(.031,.062,.117),smoothstep(5.,30.,r));
        c*=1.-.78*smoothstep(3.5,10.,r)*(1.-smoothstep(0.,.25,gl_FragCoord.y/uResolution.y));
        c+=vec3(2.57,2.85,3.)*pin*(1.-smoothstep(4.,10.,r));
        gl_FragColor=vec4(c,1.);
      }`});e.add(new P(n,a))}function tr(e,t){let r=new L({roughness:.74,metalness:.06}),i=new L({roughness:.42,metalness:.48}),a=new b(new k,r,12),o=new b(new k,i,12),s=new b(new ne(1,.19,6,18),i,12);e.add(a,o,s);let c=[],l=new M;for(let[e,[t,n,r,i,u,f]]of un.entries()){let p=new M;p.position.set(t,0,n),p.rotation.y=u,p.add(l);let m=new x(e===1||e===4?`#a0353a`:`#d6a452`);for(let t=0;t<2;t++){let n=e*2+t;l.rotation.set(0,0,0),l.position.set(0,t?i*.902:i*.435,0),l.scale.set(t?r*1.065:r,t?i*.211:i*.87,t?r*.904:r*.85),p.updateMatrixWorld(!0),a.setMatrixAt(n,l.matrixWorld),a.setColorAt(n,new x(f).multiplyScalar(t?1.1:.86)),l.scale.set(t?r*1.071:r*.135,i*1.024,t?r*.13:r*.915),l.position.y=i*.51,p.updateMatrixWorld(!0),o.setMatrixAt(n,l.matrixWorld),o.setColorAt(n,m);let c=t?1:-1;l.position.set(c*r*.122,i+r*.097,0),l.scale.set(.155*r,.061*r,.158*r),l.rotation.set(-.46,c*.34,c*.51),p.updateMatrixWorld(!0),s.setMatrixAt(n,l.matrixWorld),s.setColorAt(n,m)}c.push(new oe().setFromCenterAndSize(new d(t,i*.54,n),new d(r+.16,i+.32,r)))}for(let e of[a,o,s])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.frustumCulled=!1;let u=re(896,544,`#efe0c0`),f=u.getContext(`2d`);f.strokeStyle=`#9f6d31`,f.lineWidth=6,f.strokeRect(26,26,844,492),f.textAlign=`center`,f.fillStyle=`#a66d24`,f.beginPath(),n(f,448,142,56,25),f.fill(),f.fillStyle=`#6e1620`,f.font=`600 206px "STKaiti","KaiTi",serif`,f.fillText(t.recipient||`妹宝`,448,388,744);let p=new j(u);p.colorSpace=S,p.anisotropy=4;let m=new T({map:p,side:2,color:new x(.64,.57,.49),fog:!1}),h=new P(new V(1.22,.74),m);return h.position.copy(dn),h.rotation.x=-.168,h.rotation.z=-.041,e.add(h),c.push(new oe().setFromCenterAndSize(dn,new d(1.31,.92,.32))),c}function nr(e,t,n){return on(e,t),sn(e),ln(e,t),er(e,t),tr(e,n)}function rr(e,t){let n=F(9127),r=[],i=[];for(let e=0;e<2320;e++)r.push(n(),n(),n()),i.push(n(),n(),e<2200?e%3:3);Q(e,t,Z(r,{seed:i}),`
    attribute vec3 seed;
    varying float bokeh;
    void main(){
      float layer=seed.z;
      float t=uTime*(.39+.39*seed.y);
      float phase=seed.x*6.2832;
      float flutter=.57*sin(.69*t+phase)+.31*cos(t*.93+position.y*8.);
      bokeh=step(2.5,layer);
      float light=.56+.44*sin(phase+t*1.4);
      if(layer<2.5){
        float speed=.86+.27*layer;
        vec3 p=vec3((position.x-.5)*30.+flutter,
          mod(position.y*19.-t*speed,19.)-1.,(position.z-.5)*31.+.38*cos(phase+.5*t));
        p.x+=.48*sin(p.y*.84-phase+t*.34);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        float size=.056+.041*layer+.041*seed.x;
        gl_PointSize=clamp(pixels(size,-eye.z),1.36,24.);
        float focus=smoothstep(1.1,6.4,-eye.z)*(1.-.69*smoothstep(23.,43.,-eye.z));
        vec3 tint=mix(vec3(.48,.714,1.),vec3(1.,.714,.41),lit(p.y)*exp(-.063*dot(p.xz,p.xz)));
        vGlow=tint*(.19+.47*light)*focus;
      }else{
        vec2 ndc=vec2(position.x+.084*flutter,fract(position.y-t*.087))*2.28-1.14;
        gl_Position=vec4(ndc,-.35,1.);
        gl_PointSize=clamp((.006+.043*pow(seed.x,2.))*uResolution.y,6.,92.);
        vGlow=mix(vec3(.71,.81,1.),vec3(1.,.7,.43),.45*seed.x)*(.033+.096*light);
      }
    }`,`
    varying float bokeh;
    void main(){
      vec2 q=abs(gl_PointCoord*2.-1.);
      float r=length(q);
      float alpha=exp(-8.*r*r)+.08*exp(-3.*r*r);
      vec3 c=vGlow*alpha;
      if(bokeh>.5){
        float hex=max(dot(q,vec2(.866,.5)),q.y);
        float edge=exp(-sq((hex-.65)*8.));
        c=vGlow*(.72*exp(-3.*r*r)+.24*(1.-smoothstep(.48,.88,hex))
          +vec3(.62,.36,.12)*edge)*(1.-smoothstep(.71,.99,r));
      }
      gl_FragColor=vec4(c,1.);
    }`)}function ir(e,t){let n=[];for(let e=0;e<6;e++)for(let t of[-1,1])for(let r=0;r<94;r++)n.push(e,t,r/93);return Q(e,t,Z(n),`
    void main(){
      float id=position.x, side=position.y, lag=position.z;
      float t=uFlight-lag*.129;
      float entry=smoothstep(0.,.235,t);
      float s=clamp((t-.235)/.765,0.,1.);
      float y=.68+7.45*s;
      float a=id*1.047198+17.1*s+entry*1.56;
      float r=2.97*pow(max(0.,1.-s),.795);
      float phase=lag*13.7+id+uTime*5.;
      r+=side*.058*sin(phase)*sin(lag*3.14159);
      vec3 start=vec3((id-2.5)*2.63,.62+1.78*abs(sin(id*4.)),-10.7+2.8*cos(id));
      vec3 p=mix(start,vec3(r*sin(a),y,r*cos(a)),entry);
      p.y+=sin(entry*3.14159)*(.4+.74*abs(cos(id)))+side*.067*lag*cos(phase);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      float head=1.-step(.005,lag);
      gl_PointSize=pixels(.086+.13*sq(1.-lag)+.42*head,-eye.z);
      vec3 tint=mix(vec3(1.,.279,.212),vec3(1.,.752,.257),.5+.5*side);
      vGlow=tint*(.94+head*3.4)*sq(1.-lag)*smoothstep(0.,.067,t)*(1.-smoothstep(.982,1.02,t));
    }`)}function ar(e,t){let n=F(743),r=[];for(let e=0;e<468;e++)r.push(n(),n(),n());return Q(e,t,Z(r),`
    void main(){
      float y=.78+position.x*6.96;
      float t=max(0.,uShake-(y+.55)/10.1);
      float a=position.y*6.283;
      float r=.24+(7.86-y)*.317+t*(.42+position.z*1.14);
      vec3 p=vec3(r*sin(a+.23*t),y+t*(1.1*position.z-1.61*t),r*cos(a+.23*t));
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=pixels(.061+.079*position.z,-eye.z);
      vGlow=mix(vec3(.81,.89,1.),vec3(1.,.53,.14),position.z)
        *(1.48+.84*sin(15.*t+a))*smoothstep(0.,.083,t)*(1.-smoothstep(.36,1.38,t));
    }`)}function or(e,t){let n=F(333),r=[],i=[];for(let e=0;e<128;e++){let t=e*2.39996,a=2*n()-1,o=Math.sqrt(1-a*a)*(.62+n()*.43),s=n();for(let n=0;n<22;n++)r.push(o*Math.sin(t),a*.68+.36,o*Math.cos(t)),i.push(n/21,s,+(e===0))}let a=Z(r,{data:i}),o=Array.from({length:3},()=>{let n={value:new d},r={value:5},i={value:0},o={value:1},s=Q(e,t,a,`
      uniform vec3 origin;
      uniform float age,rose,scale;
      attribute vec3 data;
      void main(){
        float lag=data.x;
        float seed=data.y;
        vec3 gold=vec3(1.,.633,.208);
        vec3 pink=vec3(1.,.201,.193);
        vec3 dye=mix(gold,pink,clamp(rose+seed*.32-.127,0.,1.));
        vec3 p;
        float size;
        if(age<0.){
          float h=clamp(1.+age/.68-.32*lag,0.,1.);
          p=origin-vec3(.41*sin(h*3.14159),5.7*(1.-h)*(1.-.5*h),0.);
          vGlow=dye*data.z*sq(1.-lag)*smoothstep(0.,.14,h)*3.3;
          size=.19+.14*step(lag,.01);
          if(data.z<.5) { gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; return; }
        }else{
          float t=max(0.,age-lag*(.12+.43*smoothstep(0.,1.,age)));
          float fall=1.81*t*t;
          float drag=1.-exp(-1.88*t);
          p=origin+scale*(position*drag*2.95-vec3(-.097*t*t,fall,0.));
          float fade=1.-smoothstep(.61+seed*.67,1.56+seed*.87,t);
          float twinkle=pow(.5+.5*sin(28.*t+seed*69.),8.);
          float head=1.-step(.01,lag);
          float fire=(.88+1.98*head+.48*cos(7.*t+seed*52.))*(1.-lag)*fade;
          fire+=3.7*head*twinkle*smoothstep(.73,1.24,t)*fade;
          vGlow=dye*fire*smoothstep(.002,.048,t);
          size=(.074+.108*head+.082*seed)*(1.-lag*.57);
        }
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(pixels(size*scale,-eye.z),1.5,28.);
      }`,void 0,{origin:n,age:r,rose:i,scale:o});return s.visible=!1,{origin:n,age:r,rose:i,scale:o,cloud:s}}),s=0;return{shoot:function(e,t,n,r=.68){let i=o[s++%3];i.age.value=-r,i.origin.value.copy(e),i.rose.value=t,i.scale.value=n,i.cloud.visible=!0},update:function(e){let n=0;for(let t of o){if(!t.cloud.visible)continue;let r=t.age.value+=e;r>=0&&(n+=Math.exp(-r*4.6)),r>3.06&&(t.cloud.visible=!1)}t.uFlash.value=Math.min(1,n)}}}function sr(e,t){function n(n,r,i,a){let o=new P(new V(n,r),new E({uniforms:t,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
    varying vec2 v;
    void main(){
      v=uv;
      vec4 eye=modelViewMatrix*vec4(0.,0.,0.,1.);
      gl_Position=projectionMatrix*(eye+vec4(position,0.));
    }`,fragmentShader:X+`varying vec2 v;
`+a}));o.position.y=i,o.renderOrder=1,e.add(o)}n(10,8,at-4,`
    void main(){
      float h=1.-v.y;
      float x=(v.x-.5)/max(.03,h);
      float rays=.25+valueNoise(vec2(x*31.,uTime*.16))*.42;
      float edge=1.-smoothstep(.18,.49,abs(x));
      float a=edge*rays*sq(v.y)*smoothstep(.001,.21,h);
      gl_FragColor=vec4(vec3(.147,.094,.039)*a*uStar,1.);
    }`),n(28,2.2,.79,`
    void main(){
      float x=v.x*14.-uTime*.081;
      float h=v.y-.36-.13*valueNoise(vec2(x,uTime*.12));
      float haze=valueNoise(vec2(x,h*6.))+.38*valueNoise(vec2(x*2.5+uTime*.13,h*14.));
      float a=exp(-42.*h*h)*haze*(1.-smoothstep(.31,.5,abs(v.x-.5)));
      gl_FragColor=vec4(vec3(.042,.069,.093)*a,1.);
    }`)}function cr(e,t){let n=[];for(let e=0;e<84;e++)n.push(e/83,0,0);let r={value:3},i={value:0},a=Q(e,t,Z(n),`
    uniform float clock,offset;
    void main(){
      float t=clock-position.x*.39;
      vec2 q=vec2(mix(-.98,.96,t),.94-.79*t+offset);
      gl_Position=vec4(q,.99945,1.);
      float head=1.-step(.016,position.x);
      gl_PointSize=clamp((.0035+.0055*head)*uResolution.y,2.,16.);
      vGlow=vec3(.83,.86,1.)*sq(1.-position.x)*(.76+head*2.)
        *smoothstep(.08,.3,t)*(1.-smoothstep(.63,1.,t));
    }`,void 0,{clock:r,offset:i}),o=F(6453),s=7.2;return e=>{(s-=e)<=0&&(r.value=0,i.value=o()*.27-.047,s=6+o()*3),r.value+=e*.94,a.visible=r.value<1.4}}function lr(e,t){rr(e,t);let n=ir(e,t),r=ar(e,t),i=or(e,t),a=cr(e,t);sr(e,t);let o=new d(0,at,0);return{crown(){i.shoot(o,.38,.74,0)},shoot:i.shoot,update(e){n.visible=t.uFlight.value<1.16,r.visible=t.uShake.value<2.28,i.update(e),a(e)}}}var{clamp:$,smoothstep:ur,lerp:dr}=I,ei=`
  .seventh-controls {
    position:absolute; left:50%; z-index:8;
    bottom:max(118px,calc(var(--safe-bottom) + 110px),calc(max(54px, var(--safe-bottom) + 46px) + var(--g-caption, 61px) + 13px));
    display:flex; align-items:center; justify-content:center;
    gap:clamp(4px,1.65vw,11px); white-space:nowrap;
    transform:translate(-50%, 0); transition:opacity .78s ease,transform .78s ease,visibility .78s;
  }
  .seventh-controls button {
    position:relative; height:32px; padding:0 clamp(8px,2.68vw,16px);
    border:1px solid rgb(254 236 206 / .29); border-radius:40px;
    color:#fff2dd; background:linear-gradient(165deg, rgb(29 42 63 / .49),rgb(9 17 33 / .62));
    font:400 clamp(11px,3vw,13px)/1 var(--font-literary);
    letter-spacing:.095em; text-indent:.095em; cursor:pointer;
    box-shadow:inset 0 1px 0 rgb(255 255 255 / .06),0 3px 19px rgb(1 7 21 / .16);
    text-shadow:0 1px 5px #0006; backdrop-filter:blur(11px); -webkit-backdrop-filter:blur(11px);
    transition:transform .24s ease,background .46s ease;
  }
  .seventh-controls button::before {content:"";position:absolute;inset:-6px -2px}
  .seventh-controls button:active { transform:scale(.94) }
  .seventh-controls [aria-pressed=true] { background:rgb(103 61 54 / .65) }
  .seventh-controls button:focus-visible { outline:1px solid #ffe4ae; outline-offset:3px }
  .stage.is-wallpaper .seventh-controls, [data-phase=lighting] .seventh-controls {
    transform:translate(-50%, 5px); opacity:0; visibility:hidden; pointer-events:none
  }
  @media (prefers-reduced-motion:reduce) { .seventh-controls { transition-duration:.12s } }
`;r(`g`,function(e){let{root:t,content:n,reducedMotion:r}=e,i=st(t),{canvas:a,scene:o,camera:s,u:c}=i,l=new AbortController,u={signal:l.signal};t.dataset.phase=`lighting`,e.setTheme(`dark`),e.setHint(n.introHint),a.setAttribute(`aria-label`,`雪夜里的圣诞树。拖动环顾，轻点树冠、夜空或树下的礼物。`);let f=nr(o,c,e);en(o,c);let p=an(o,c),m=lr(o,c),h=document.createElement(`style`);h.textContent=ei;let g=document.createElement(`div`);g.className=`seventh-controls`,g.setAttribute(`role`,`group`),g.setAttribute(`aria-label`,`雪夜小魔法`),t.append(h,g);let _=new D,v=new y,b=new d,x=20.6,S=1,C=1,w=0,T=0,E=0,ee=0,O=1,k=1,A=0,te=0,j=!1,M=!1,N=0,P=[new d(1,0,0),new d(0,1,0),new d(0,0,1)],ne=t.parentElement?.querySelector(`.ending-caption`),re=178;function F(){ne&&ne.offsetHeight>0&&j&&g.style.setProperty(`--g-caption`,ne.offsetHeight+`px`),re=(parseFloat(getComputedStyle(g).bottom)||130)+g.offsetHeight+12}let ie=typeof ResizeObserver<`u`?new ResizeObserver(F):null;ne&&ie?.observe(ne);let ae=r?2.4:6,oe=ae*.798,L=0,se=!1,R=!1;function ce(n){L+=n;let r=L/oe;c.uFlight.value=r,c.uFront.value=r<.235?dr(-1,.68,ur(r,.13,.235)):Math.min(10,.68+(at-.68)*(r-.235)/.765),!se&&r>=.227&&(se=!0,e.cue(`reveal`)),!R&&r>=1&&(R=!0,e.cue(`star`),m.crown());let i=L-oe;c.uStar.value=ur(i,-.042,.16),c.uBurst.value=i<0?0:Math.exp(-i*3.27),!j&&te>=ae&&(j=!0,t.dataset.phase=`done`,e.setHint(``),e.finish({delayMs:5600}),F())}function z(e,t,n,r=.68){_.setFromCamera(v.set(e,t),s);let i=_.ray.at(x+6.6,new d),a=$((x+6.6)*Math.min(s.aspect,.74)*.065,.47,1.37);m.shoot(i,n,a,r)}function B(e,t){let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.addEventListener(`pointerdown`,e=>e.stopPropagation(),u),n.addEventListener(`pointerup`,e=>e.stopPropagation(),u),n.addEventListener(`click`,e=>{e.stopPropagation(),A=0,t()},u),g.appendChild(n),n}function V(e){M=e,H.textContent=M?`归回雪松`:`散作星海`,H.setAttribute(`aria-pressed`,String(M))}B(`再点亮`,function(){oe=r?1.87:3.77,L=0,se=!1,R=!1,V(!1)}),B(`放烟花`,function(){let t=$(.29/s.aspect,.26,.63);z(-t,.436,0),z(t,.29,.96,1.06),e.cue(`release`,.56)});let H=B(`散作星海`,()=>{V(!M),e.playMotif(.48)});V(!1);let U=B(n.modes[N],()=>{N=(N+1)%3,U.textContent=n.modes[N],e.playNote([587.33,739.99,880][N],{voice:`bell`,gain:.075,decay:1.7})}),W=new d;function le(t,r){let i=a.getBoundingClientRect(),o=2*(t-i.left)/i.width-1,l=1-2*(r-i.top)/i.height;_.setFromCamera(v.set(o,l),s);let{ray:u}=_;if(f.some(e=>u.intersectsBox(e)))e.cue(`touch`,.56),e.openReader({title:n.cardTitle,body:n.cardBody});else{for(let t=x-5;t<=x+5;t+=.125){if(u.at(t,W),W.y<.43||W.y>8.72)continue;let n=W.y>7.64?.56:ct(W.y)+.23;if(W.x*W.x+W.z*W.z<n*n){c.uShake.value=0,e.cue(`star`,.7);return}}u.at(x+5,W).y>.79&&(z($(o,-.87,.87),$(l,-.02,.82),Math.random()>.5?.93:.02),e.cue(`release`,.45))}}let G=new Map,ue=0,K=!1,de=new y;function et(){let[e,t]=G.values();return Math.max(4,e.distanceTo(t))}a.addEventListener(`pointerdown`,e=>{if(e.button===0){A=0;try{a.setPointerCapture(e.pointerId)}catch{}G.set(e.pointerId,new y(e.clientX,e.clientY)),G.size===1?(de.set(e.clientX,e.clientY),ue=e.timeStamp,K=!1):K=!0}},u),a.addEventListener(`pointermove`,e=>{let t=G.get(e.pointerId);if(t){if(G.size>=2){let n=et();t.set(e.clientX,e.clientY),k=$(k*n/et(),.64,1.34)}else{let n=e.clientX-t.x,r=e.clientY-t.y;t.set(e.clientX,e.clientY),t.distanceTo(de)>7&&(K=!0),K&&(T-=n/Math.min(S,C)*J*.694,ee=$(ee+r/C*.96,-.147,.39))}}},u),a.addEventListener(`pointerup`,e=>{G.delete(e.pointerId)&&(!K&&!G.size&&e.timeStamp-ue<320&&Math.hypot(e.clientX-de.x,e.clientY-de.y)<9&&!t.closest(`.is-wallpaper`)&&le(e.clientX,e.clientY),A=0)},u);function tt(e){G.delete(e.pointerId)}a.addEventListener(`pointercancel`,tt,u),a.addEventListener(`lostpointercapture`,tt,u),a.addEventListener(`wheel`,e=>{e.preventDefault(),k=$(k*Math.exp($(e.deltaY*.001,-.24,.24)),.64,1.34),A=0},{...u,passive:!1});let q=.802,nt=NaN;function rt(e){let t=(1-ur(te,0,ae))*(r?.19:1);j&&!G.size&&(A+=e,r||(T-=e*.0052*ur(A,2.8,5.2)));let n=1-Math.exp(-11*e);w=dr(w,T,n),E=dr(E,ee,n),O=dr(O,k,n);let i=w+.129*t,a=$(1-re/C,.545,.802);q=dr(q,a,1-Math.exp(-5*e));let o=$(.17-(.802-q)*.58,.065,.17),l=Math.max(9.22/(q-o),6.38/s.aspect);x=l/(2*Math.tan(I.degToRad(s.fov/2)))*O*(1-.148*t);let u=Math.round((.5-o-(8.63-3.82)/l)*C*10)/10;u!==nt&&(nt=u,s.setViewOffset(S,C,0,u,S,C)),b.set(0,3.82+.24*t,0);let d=Math.max(1.05,b.y-.31-2.04*t+x*Math.sin(E)),f=x*Math.cos(E);s.position.set(Math.sin(i)*f,d,Math.cos(i)*f),s.lookAt(b),s.updateMatrixWorld(),p.rotation.y=i+.123*Math.sin(c.uTime.value*.73)}return{resize(e,t,n){S=e,C=t,nt=NaN,i.resize(e,t,n),F(),q=$(1-re/C,.545,.802),rt(0)},update(e){if(i.lost)return;te+=e;let t=e*(r?.39:1);c.uTime.value+=t,c.uShake.value+=e*(r?.73:1),c.uWave.value=-.55+c.uShake.value*10.1,c.uSpread.value=dr(c.uSpread.value,+!!M,1-Math.exp(-1.64*e)),c.uMode.value.lerp(P[N],1-Math.exp(-2.05*e)),ce(e),rt(e),m.update(e*(r?.7:1)),i.render(e)},dispose(){l.abort(),ie?.disconnect(),G.clear(),g.remove(),h.remove(),delete t.dataset.phase,i.dispose()}}});