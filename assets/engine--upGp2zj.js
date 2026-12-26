const S=`
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`,w=`
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        float offset = 1.33333333;
        vL = vUv - texelSize * offset;
        vR = vUv + texelSize * offset;
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`,P=`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = texture2D(uTexture, vUv) * 0.29411764;
        sum += texture2D(uTexture, vL) * 0.35294117;
        sum += texture2D(uTexture, vR) * 0.35294117;
        gl_FragColor = sum;
    }
`,B=`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        gl_FragColor = texture2D(uTexture, vUv);
    }
`,L=`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    uniform float value;

    void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
    }
`,U=`
    precision mediump float;

    uniform vec4 color;

    void main () {
        gl_FragColor = color;
    }
`,_=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform sampler2D uBloom;
    uniform sampler2D uSunrays;
    uniform sampler2D uDithering;
    uniform vec2 ditherScale;
    uniform vec2 texelSize;
    uniform float shading;
    uniform float bloomMix;
    uniform float sunraysMix;
    uniform float paint;
    uniform float inkDensity;

    vec3 linearToGamma (vec3 color) {
        color = max(color, vec3(0));
        return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
    }

    // getlayers: the clean grade (owner, 2026-11-21: "the presets look
    // dirty"). Raw dye is light: where it thins out it shows as a dim copy of
    // its colour — dim yellow and orange read as olive and brown — and the
    // residue of every old splat lies over the whole stage as a murky film,
    // while overlapping hues add toward grey. So: the hue is pushed away
    // from grey (VIVID), its level runs through an exposure curve so thin
    // dye is bright colour, not dark colour (EXPOSURE), and the faint film
    // below TOE fades out to the clean stage.
    const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
    const float VIVID = 1.35;
    const float EXPOSURE = 2.0;
    const float TOE0 = 0.025;
    const float TOE1 = 0.11;

    vec3 vivid (vec3 hue) {
        hue = max(mix(vec3(dot(hue, LUMA)), hue, VIVID), 0.0);
        return hue / max(max(hue.r, max(hue.g, hue.b)), 0.0001);
    }

    void main () {
        vec4 dye = texture2D(uTexture, vUv);
        vec3 c = dye.rgb;

        vec3 lc = texture2D(uTexture, vL).rgb;
        vec3 rc = texture2D(uTexture, vR).rgb;
        vec3 tc = texture2D(uTexture, vT).rgb;
        vec3 bc = texture2D(uTexture, vB).rgb;

        float dx = length(rc) - length(lc);
        float dy = length(tc) - length(bc);

        vec3 n = normalize(vec3(dx, dy, length(texelSize)));
        vec3 l = vec3(0.0, 0.0, 1.0);

        float diffuse = mix(1.0, clamp(dot(n, l) + 0.7, 0.7, 1.0), shading);
        c *= diffuse;

        vec3 bloom = texture2D(uBloom, vUv).rgb * bloomMix;

        float sunrays = mix(1.0, texture2D(uSunrays, vUv).r, sunraysMix);
        c *= sunrays;
        bloom *= sunrays;

        // getlayers: the clean grade (see vivid()).
        float level = max(c.r, max(c.g, c.b));
        c = vivid(c / max(level, 0.0001))
            * (1.0 - exp(-level * EXPOSURE))
            * smoothstep(TOE0, TOE1, level);

        // getlayers: the dither goes on after the gamma curve, at half a
        // step. Adding ±1/255 before linearToGamma would lift
        // it to about ±13/255: a grain over the whole dark stage.
        float noise = texture2D(uDithering, vUv * ditherScale).r;
        noise = noise * 2.0 - 1.0;
        bloom = linearToGamma(bloom) * bloomMix;
        c += bloom;

        // getlayers: a hue-preserving soft clip. Stirring hard piles dye up
        // past 1, and each channel then clipped to 1 — the colour burned out
        // to white. Above the knee the peak eases toward 1 and the whole
        // colour scales with it, so dense dye stays saturated.
        float peak = max(c.r, max(c.g, c.b));
        const float KNEE = 0.72;
        if (peak > KNEE) {
            float soft = KNEE + (1.0 - KNEE) * (1.0 - exp(-(peak - KNEE) / (1.0 - KNEE)));
            c *= soft / peak;
        }

        c = max(c + noise * (0.5 / 255.0) * bloomMix, 0.0);

        float a = max(c.r, max(c.g, c.b));
        vec4 glow = vec4(c, a);

        // getlayers: "paint" — the dye as opaque ink: its own colour
        // (rgb / accumulated density) with coverage 1 - e^(-density).
        float d = max(dye.a, 0.0);
        vec3 ink = clamp(dye.rgb / max(d, 0.0001), 0.0, 1.0);
        // getlayers: the clean grade for ink too — mixed ink keeps its
        // colour, and the faintest wash leaves the paper clean.
        float inkTop = max(ink.r, max(ink.g, ink.b));
        ink = vivid(ink / max(inkTop, 0.0001)) * inkTop * diffuse;
        float cover = 1.0 - exp(-d * inkDensity);
        cover *= smoothstep(0.02, 0.12, cover);
        vec4 painted = vec4(ink * cover, cover);

        gl_FragColor = mix(glow, painted, paint);
    }
`,A=`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform vec3 curve;
    uniform float threshold;

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;
        float br = max(c.r, max(c.g, c.b));
        float rq = clamp(br - curve.x, 0.0, curve.y);
        rq = curve.z * rq * rq;
        c *= max(rq, br - threshold) / max(br, 0.0001);
        gl_FragColor = vec4(c, 0.0);
    }
`,M=`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum;
    }
`,O=`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform float intensity;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum * intensity;
    }
`,C=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        vec4 c = texture2D(uTexture, vUv);
        float br = max(c.r, max(c.g, c.b));
        c.a = 1.0 - min(max(br * 20.0, 0.0), 0.8);
        gl_FragColor = c;
    }
`,I=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float weight;

    #define ITERATIONS 16

    void main () {
        float Density = 0.3;
        float Decay = 0.95;
        float Exposure = 0.7;

        vec2 coord = vUv;
        vec2 dir = vUv - 0.5;

        dir *= 1.0 / float(ITERATIONS) * Density;
        float illuminationDecay = 1.0;

        float color = texture2D(uTexture, vUv).a;

        for (int i = 0; i < ITERATIONS; i++)
        {
            coord -= dir;
            float col = texture2D(uTexture, coord).a;
            color += col * illuminationDecay * weight;
            illuminationDecay *= Decay;
        }

        gl_FragColor = vec4(color * Exposure, 0.0, 0.0, 1.0);
    }
`,z=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform float density;
    uniform vec2 point;
    uniform float radius;

    void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        float falloff = exp(-dot(p, p) / radius);
        vec3 splat = falloff * color;
        vec4 base = texture2D(uTarget, vUv);
        gl_FragColor = vec4(base.xyz + splat, base.w + falloff * density);
    }
`,N=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform vec2 dyeTexelSize;
    uniform float dt;
    uniform float dissipation;

    vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
        vec2 st = uv / tsize - 0.5;

        vec2 iuv = floor(st);
        vec2 fuv = fract(st);

        vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
        vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
        vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
        vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);

        return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
    }

    void main () {
    #ifdef MANUAL_FILTERING
        vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
        vec4 result = bilerp(uSource, coord, dyeTexelSize);
    #else
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        vec4 result = texture2D(uSource, coord);
    #endif
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
    }`,X=`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;

        vec2 C = texture2D(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }

        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
    }
`,Y=`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
    }
`,G=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float curl;
    uniform float dt;

    void main () {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;

        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;

        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity += force * dt;
        velocity = min(max(velocity, -1000.0), 1000.0);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`,k=`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float C = texture2D(uPressure, vUv).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
`,V=`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`,me=["orbit","figure8","wave","rise","bursts"],ve=["hover","drag","off"],de=["random","cycle"],pe=["light","paint"],ge=[32,64,128,256],xe=[128,256,512,1024],W=8,H=256,K=196,q=.15,j=9,$=.2,J=.35,Q=.02,Z=.15,ee=8,te=3.5,ie=.25,re=.35,se=10,oe=4e6,ne=512,ae=.5,F=o=>{let e=o.trim().replace(/^#/,"");e.length===3&&(e=e.split("").map(i=>i+i).join(""));const t=/^[0-9a-f]{6}$/i.test(e)?parseInt(e,16):0;return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}},T=(o,e,t)=>{const i=t-e;return(o-e)%i+e},x=Math.PI*2;class f{constructor(e,t,i){this.gl=e,this.program=he(e,t,i),this.uniforms=ue(e,this.program)}bind(){this.gl.useProgram(this.program)}}const he=(o,e,t)=>{const i=o.createProgram();if(!i)throw new Error("fluid: createProgram failed");if(o.attachShader(i,e),o.attachShader(i,t),o.bindAttribLocation(i,0,"aPosition"),o.linkProgram(i),!o.getProgramParameter(i,o.LINK_STATUS))throw new Error(`fluid: link failed — ${o.getProgramInfoLog(i)??""}`);return i},ue=(o,e)=>{const t={},i=o.getProgramParameter(e,o.ACTIVE_UNIFORMS);for(let r=0;r<i;r++){const s=o.getActiveUniform(e,r);s&&(t[s.name]=o.getUniformLocation(e,s.name))}return t},b=(o,e,t,i=null)=>{const r=(i??[]).map(a=>`#define ${a}
`).join("")+t,s=o.createShader(e);if(!s)throw new Error("fluid: createShader failed");if(o.shaderSource(s,r),o.compileShader(s),!o.getShaderParameter(s,o.COMPILE_STATUS))throw new Error(`fluid: shader compile failed — ${o.getShaderInfoLog(s)??""}`);return s},le=(o,e,t,i)=>{const r=o.createTexture();o.bindTexture(o.TEXTURE_2D,r),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,e,4,4,0,t,i,null);const s=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,s),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,r,0);const a=o.checkFramebufferStatus(o.FRAMEBUFFER)===o.FRAMEBUFFER_COMPLETE;return o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteFramebuffer(s),o.deleteTexture(r),a},g=(o,e,t,i)=>{if(!le(o,e,t,i))switch(e){case o.R16F:return g(o,o.RG16F,o.RG,i);case o.RG16F:return g(o,o.RGBA16F,o.RGBA,i);default:return null}return{internalFormat:e,format:t}},y=o=>{const e={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!0},t=o.getContext("webgl2",{...e,failIfMajorPerformanceCaveat:!0}),i=t??o.getContext("webgl2",e);if(!i)return"no-webgl2";const r=i.getExtension("EXT_color_buffer_float")??i.getExtension("EXT_color_buffer_half_float"),s=!!i.getExtension("OES_texture_float_linear");i.clearColor(0,0,0,1);const a=i.HALF_FLOAT,n=r?g(i,i.RGBA16F,i.RGBA,a):null,u=r?g(i,i.RG16F,i.RG,a):null,h=r?g(i,i.R16F,i.RED,a):null;return!n||!u||!h?"no-float-targets":{gl:i,ext:{formatRGBA:n,formatRG:u,formatR:h,halfFloatTexType:a,supportLinearFiltering:s,software:!t}}},ce=o=>{const t=new Uint8Array(12288);let i=625341585;for(let s=0;s<t.length;s++)i^=i<<13,i^=i>>>17,i^=i<<5,t[s]=i>>>0&255;const r=o.createTexture();if(!r)throw new Error("fluid: createTexture failed");return o.bindTexture(o.TEXTURE_2D,r),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.REPEAT),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.REPEAT),o.pixelStorei(o.UNPACK_ALIGNMENT,1),o.texImage2D(o.TEXTURE_2D,0,o.RGB,64,64,0,o.RGB,o.UNSIGNED_BYTE,t),o.pixelStorei(o.UNPACK_ALIGNMENT,4),{texture:r,width:64,height:64}},E=(o,e)=>{const t=F(o.background);return{densityDissipation:o.densityDissipation,velocityDissipation:o.velocityDissipation,pressure:o.pressure,curl:o.curl,splatRadius:o.splatRadius,bloomIntensity:o.bloomIntensity,bloomThreshold:o.bloomThreshold,bloomSoftKnee:o.bloomSoftKnee,sunraysWeight:o.sunraysWeight,shading:o.shading&&e?1:0,bloom:o.bloom&&e?1:0,sunrays:o.sunrays&&e?1:0,paint:o.blend==="paint"?1:0,stage:o.transparent?0:1,bgR:t.r,bgG:t.g,bgB:t.b}},R=o=>({id:o,texcoordX:0,texcoordY:0,prevTexcoordX:0,prevTexcoordY:0,deltaX:0,deltaY:0,down:!1,over:!1,moved:!1,color:{r:30,g:0,b:300,a:0}});class fe{constructor(e,t,i,r={}){this.bloomFramebuffers=[],this.fboSize={sim:0,dye:0},this.buffers=[],this.inFlight=[],this.pointers=[R(-1)],this.splatStack=[],this.colorUpdateTimer=0,this.paletteIndex=0,this.flushLeft=0,this.time=0,this.burstTimer=0,this.emitterColors=[],this.raf=0,this.lastUpdateTime=performance.now(),this.onScreen=!0,this.pageVisible=!0,this.externalPause=!1,this.disposed=!1,this.lost=!1,this.cleanups=[],this.update=()=>{if(this.raf=0,this.disposed||this.lost)return;if(this.gpuBehind()){this.syncLoop();return}const h=this.calcDeltaTime();this.resizeCanvas()?this.initFramebuffers():this.syncResolution(),this.ease(h),this.flush(h),this.updateColors(h),this.updateAmbient(h),this.applyInputs(),this.step(h),this.render(null);const l=this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE,0);l&&this.inFlight.push(l),this.syncLoop()},this.surface=e,this.canvas=t,this.settings=i,this.reducedMotion=!!r.reducedMotion,this.resizeCanvas();const s=y(t);if(typeof s=="string")throw new Error(s);this.gl=s.gl,this.ext=s.ext,this.initGL(),this.shown=E(i,this.ext.supportLinearFiltering),this.initFramebuffers(),this.seed(),this.bindInput(),this.intersection=new IntersectionObserver(h=>{this.onScreen=h.some(l=>l.isIntersecting),this.syncLoop()}),this.intersection.observe(e);const a=()=>{this.pageVisible=document.visibilityState!=="hidden",this.syncLoop()};document.addEventListener("visibilitychange",a),this.cleanups.push(()=>document.removeEventListener("visibilitychange",a));const n=h=>{h.preventDefault(),this.lost=!0,this.inFlight=[],this.syncLoop()},u=()=>{if(this.disposed)return;const h=y(t);typeof h!="string"&&(this.ext=h.ext,this.bloomFramebuffers.length=0,this.buffers.length=0,this.initGL(),this.initFramebuffers(!0),this.lost=!1,this.seed(),this.render(null),this.syncLoop())};t.addEventListener("webglcontextlost",n),t.addEventListener("webglcontextrestored",u),this.cleanups.push(()=>{t.removeEventListener("webglcontextlost",n),t.removeEventListener("webglcontextrestored",u)}),this.syncLoop()}initGL(){const e=this.gl,t=b(e,e.VERTEX_SHADER,S),i=b(e,e.VERTEX_SHADER,w),r=(n,u=null)=>b(e,e.FRAGMENT_SHADER,n,u);this.blurProgram=new f(e,i,r(P)),this.copyProgram=new f(e,t,r(B)),this.clearProgram=new f(e,t,r(L)),this.colorProgram=new f(e,t,r(U)),this.bloomPrefilterProgram=new f(e,t,r(A)),this.bloomBlurProgram=new f(e,t,r(M)),this.bloomFinalProgram=new f(e,t,r(O)),this.sunraysMaskProgram=new f(e,t,r(C)),this.sunraysProgram=new f(e,t,r(I)),this.splatProgram=new f(e,t,r(z)),this.advectionProgram=new f(e,t,r(N,this.ext.supportLinearFiltering?null:["MANUAL_FILTERING"])),this.divergenceProgram=new f(e,t,r(X)),this.curlProgram=new f(e,t,r(Y)),this.vorticityProgram=new f(e,t,r(G)),this.pressureProgram=new f(e,t,r(k)),this.gradientSubtractProgram=new f(e,t,r(V)),this.displayProgram=new f(e,t,r(_));const s=e.createBuffer(),a=e.createBuffer();s&&this.buffers.push(s),a&&this.buffers.push(a),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,a),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),e.STATIC_DRAW),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.enableVertexAttribArray(0),this.dither=ce(e)}setSettings(e){const t=e.palette.join()!==this.settings.palette.join();this.settings=e,t&&(this.paletteIndex=0,this.emitterColors.length=0,this.pointers.forEach(i=>i.color=this.generateColor()),this.flushLeft=re,this.raf||this.syncLoop())}splash(e=Math.floor(Math.random()*20)+5){this.splatStack.push(e),this.raf||this.syncLoop()}clear(){const e=this.gl;e.clearColor(0,0,0,0);for(const t of[this.dye.read,this.dye.write,this.velocity.read,this.velocity.write,this.pressureFbo.read,this.pressureFbo.write])e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}setPaused(e){this.externalPause=e,this.syncLoop()}capture(e){if(this.disposed||this.lost)return null;const t=this.gl,i=this.canvas.width/Math.max(1,this.canvas.height),r=Math.max(1,Math.round(i>=1?e:e*i)),s=Math.max(1,Math.round(i>=1?e/i:e)),a=this.createFBO(r,s,this.ext.formatRGBA.internalFormat,this.ext.formatRGBA.format,this.ext.halfFloatTexType,t.NEAREST);this.render(a),t.bindFramebuffer(t.FRAMEBUFFER,a.fbo);const n=new Float32Array(r*s*4);t.readPixels(0,0,r,s,t.RGBA,t.FLOAT,n),t.bindFramebuffer(t.FRAMEBUFFER,null),this.deleteFBO(a);const u=new ImageData(r,s),h=c=>Math.min(Math.max(c,0),1);let l=0;for(let c=s-1;c>=0;c--)for(let m=0;m<r;m++){const v=c*r*4+m*4,d=h(n[l+3]),p=d>0?1/d:0;u.data[v+0]=h(n[l+0]*p)*255,u.data[v+1]=h(n[l+1]*p)*255,u.data[v+2]=h(n[l+2]*p)*255,u.data[v+3]=d*255,l+=4}return u}dispose(){if(this.disposed||(this.disposed=!0,cancelAnimationFrame(this.raf),this.raf=0,this.intersection.disconnect(),this.cleanups.forEach(t=>t()),this.cleanups.length=0,this.lost))return;const e=this.gl;this.inFlight.forEach(t=>e.deleteSync(t)),this.inFlight=[],[this.dye,this.velocity,this.pressureFbo].forEach(t=>{this.deleteFBO(t.read),this.deleteFBO(t.write)}),[this.divergence,this.curlFbo,this.bloomFbo,this.sunraysFbo,this.sunraysTemp,...this.bloomFramebuffers].forEach(t=>this.deleteFBO(t)),e.deleteTexture(this.dither.texture),this.buffers.forEach(t=>e.deleteBuffer(t)),e.getExtension("WEBGL_lose_context")?.loseContext()}syncLoop(){const e=!this.disposed&&!this.lost&&!this.externalPause&&this.onScreen&&this.pageVisible;e&&!this.raf?(this.lastUpdateTime=performance.now(),this.raf=requestAnimationFrame(this.update)):!e&&this.raf&&(cancelAnimationFrame(this.raf),this.raf=0)}gpuBehind(){const e=this.gl;if(this.inFlight.length<2)return!1;const t=this.inFlight[0];return e.getSyncParameter(t,e.SYNC_STATUS)!==e.SIGNALED?!0:(e.deleteSync(t),this.inFlight.shift(),!1)}calcDeltaTime(){const e=performance.now(),t=Math.min((e-this.lastUpdateTime)/1e3,.016666);return this.lastUpdateTime=e,t}flush(e){this.flushLeft<=0||(this.flushLeft-=e,this.flushLeft<=0&&this.splatStack.push(this.reducedMotion?4:12))}ease(e){const t=E(this.settings,this.ext.supportLinearFiltering),i=1-Math.exp(-e/ie);for(const r of Object.keys(t)){const s=t[r]-this.shown[r];this.shown[r]=Math.abs(s)<1e-4?t[r]:this.shown[r]+s*i}}pixelRatio(){const e=Math.max(1,this.canvas.clientWidth),t=Math.max(1,this.canvas.clientHeight),i=Math.min(window.devicePixelRatio||1,Math.max(.5,this.settings.maxDpr)),r=Math.min(i,Math.sqrt(oe/(e*t)));return this.ext?.software?Math.min(r,ae):r}scaleByPixelRatio(e){return Math.floor(e*this.pixelRatio())}resizeCanvas(){const e=Math.max(1,this.scaleByPixelRatio(this.canvas.clientWidth)),t=Math.max(1,this.scaleByPixelRatio(this.canvas.clientHeight));return this.canvas.width!==e||this.canvas.height!==t?(this.canvas.width=e,this.canvas.height=t,!0):!1}syncResolution(){(this.fboSize.sim!==this.simRes()||this.fboSize.dye!==this.dyeRes())&&this.initFramebuffers()}simRes(){return this.settings.simResolution}dyeRes(){let e=this.settings.dyeResolution;return(window.matchMedia?.("(pointer: coarse)").matches||this.ext.software)&&(e=Math.min(e,ne)),this.ext.supportLinearFiltering||(e=Math.min(e,512)),e}getResolution(e){const t=this.gl;let i=t.drawingBufferWidth/t.drawingBufferHeight;i<1&&(i=1/i);const r=Math.round(e),s=Math.round(e*i);return t.drawingBufferWidth>t.drawingBufferHeight?{width:s,height:r}:{width:r,height:s}}initFramebuffers(e=!1){const t=this.gl,i=this.getResolution(this.simRes()),r=this.getResolution(this.dyeRes());this.fboSize={sim:this.simRes(),dye:this.dyeRes()};const s=this.ext.halfFloatTexType,a=this.ext.formatRGBA,n=this.ext.formatRG,u=this.ext.formatR,h=this.ext.supportLinearFiltering?t.LINEAR:t.NEAREST;t.disable(t.BLEND),this.dye=this.dye&&!e?this.resizeDoubleFBO(this.dye,r.width,r.height,a.internalFormat,a.format,s,h):this.createDoubleFBO(r.width,r.height,a.internalFormat,a.format,s,h),this.velocity=this.velocity&&!e?this.resizeDoubleFBO(this.velocity,i.width,i.height,n.internalFormat,n.format,s,h):this.createDoubleFBO(i.width,i.height,n.internalFormat,n.format,s,h),this.divergence&&!e&&this.deleteFBO(this.divergence),this.curlFbo&&!e&&this.deleteFBO(this.curlFbo),this.pressureFbo&&!e&&(this.deleteFBO(this.pressureFbo.read),this.deleteFBO(this.pressureFbo.write)),this.divergence=this.createFBO(i.width,i.height,u.internalFormat,u.format,s,t.NEAREST),this.curlFbo=this.createFBO(i.width,i.height,u.internalFormat,u.format,s,t.NEAREST),this.pressureFbo=this.createDoubleFBO(i.width,i.height,u.internalFormat,u.format,s,t.NEAREST),this.initBloomFramebuffers(e),this.initSunraysFramebuffers(e)}initBloomFramebuffers(e=!1){const t=this.gl,i=this.getResolution(H),r=this.ext.halfFloatTexType,s=this.ext.formatRGBA,a=this.ext.supportLinearFiltering?t.LINEAR:t.NEAREST;this.bloomFbo&&!e&&this.deleteFBO(this.bloomFbo),this.bloomFramebuffers.forEach(n=>this.deleteFBO(n)),this.bloomFbo=this.createFBO(i.width,i.height,s.internalFormat,s.format,r,a),this.bloomFramebuffers.length=0;for(let n=0;n<W;n++){const u=i.width>>n+1,h=i.height>>n+1;if(u<2||h<2)break;this.bloomFramebuffers.push(this.createFBO(u,h,s.internalFormat,s.format,r,a))}}initSunraysFramebuffers(e=!1){const t=this.gl,i=this.getResolution(K),r=this.ext.halfFloatTexType,s=this.ext.formatR,a=this.ext.supportLinearFiltering?t.LINEAR:t.NEAREST;this.sunraysFbo&&!e&&this.deleteFBO(this.sunraysFbo),this.sunraysTemp&&!e&&this.deleteFBO(this.sunraysTemp),this.sunraysFbo=this.createFBO(i.width,i.height,s.internalFormat,s.format,r,a),this.sunraysTemp=this.createFBO(i.width,i.height,s.internalFormat,s.format,r,a)}createFBO(e,t,i,r,s,a){const n=this.gl;n.activeTexture(n.TEXTURE0);const u=n.createTexture();if(!u)throw new Error("fluid: createTexture failed");n.bindTexture(n.TEXTURE_2D,u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texImage2D(n.TEXTURE_2D,0,i,e,t,0,r,s,null);const h=n.createFramebuffer();if(!h)throw new Error("fluid: createFramebuffer failed");return n.bindFramebuffer(n.FRAMEBUFFER,h),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,u,0),n.viewport(0,0,e,t),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),{texture:u,fbo:h,width:e,height:t,texelSizeX:1/e,texelSizeY:1/t,attach:l=>(n.activeTexture(n.TEXTURE0+l),n.bindTexture(n.TEXTURE_2D,u),l)}}deleteFBO(e){this.gl.deleteFramebuffer(e.fbo),this.gl.deleteTexture(e.texture)}createDoubleFBO(e,t,i,r,s,a){let n=this.createFBO(e,t,i,r,s,a),u=this.createFBO(e,t,i,r,s,a);return{width:e,height:t,texelSizeX:n.texelSizeX,texelSizeY:n.texelSizeY,get read(){return n},set read(h){n=h},get write(){return u},set write(h){u=h},swap(){const h=n;n=u,u=h}}}resizeFBO(e,t,i,r,s,a,n){const u=this.gl,h=this.createFBO(t,i,r,s,a,n);return this.copyProgram.bind(),u.uniform1i(this.copyProgram.uniforms.uTexture,e.attach(0)),this.blit(h),this.deleteFBO(e),h}resizeDoubleFBO(e,t,i,r,s,a,n){return e.width===t&&e.height===i||(e.read=this.resizeFBO(e.read,t,i,r,s,a,n),this.deleteFBO(e.write),e.write=this.createFBO(t,i,r,s,a,n),e.width=t,e.height=i,e.texelSizeX=1/t,e.texelSizeY=1/i),e}blit(e,t=!1){const i=this.gl;e==null?(i.viewport(0,0,i.drawingBufferWidth,i.drawingBufferHeight),i.bindFramebuffer(i.FRAMEBUFFER,null)):(i.viewport(0,0,e.width,e.height),i.bindFramebuffer(i.FRAMEBUFFER,e.fbo)),t&&(i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT)),i.drawElements(i.TRIANGLES,6,i.UNSIGNED_SHORT,0)}generateColor(){const e=this.settings.palette.length>0?this.settings.palette:["#ffffff"];let t;this.settings.colorMode==="cycle"?(t=e[this.paletteIndex%e.length],this.paletteIndex=(this.paletteIndex+1)%e.length):t=e[Math.floor(Math.random()*e.length)];const i=F(t),r=q*this.settings.brightness;return{r:i.r*r,g:i.g*r,b:i.b*r,a:r}}updateColors(e){if(!(this.settings.colorSpeed<=0)&&(this.colorUpdateTimer+=e*this.settings.colorSpeed,this.colorUpdateTimer>=1)){this.colorUpdateTimer=T(this.colorUpdateTimer,0,1),this.pointers.forEach(t=>{t.color=this.generateColor()});for(let t=0;t<this.emitterColors.length;t++)this.emitterColors[t]=this.generateColor()}}pathPoint(e,t,i,r){const s=t/i;switch(e){case"orbit":{const a=x*(r*.12+s);return[.5+.28*Math.cos(a),.5+.3*Math.sin(a)]}case"figure8":{const a=x*(r*.08+s);return[.5+.34*Math.sin(a),.5+.24*Math.sin(2*a)]}case"wave":return[T(r*.07+s,0,1),.5+.22*Math.sin(x*(r*.11+s))+(t-(i-1)/2)*.12];case"rise":default:return[(t+.5)/i+.05*Math.sin(x*(r*.23+s*1.7)),.04]}}updateAmbient(e){const t=this.settings;if(!(t.ambient||this.reducedMotion)||e<=0)return;const r=this.reducedMotion?Math.min(t.ambientSpeed,.3):t.ambientSpeed,s=(this.reducedMotion?Math.min(t.ambientForce,.35):t.ambientForce)*t.splatForce;this.time+=e*r;const a=Math.max(1,Math.min(4,Math.round(t.emitters)));for(;this.emitterColors.length<a;)this.emitterColors.push(this.generateColor());if(t.path==="bursts"){this.burstTimer+=e*r,this.burstTimer>=1.6&&(this.burstTimer=0,this.multipleSplats(a+1,s/t.splatForce));return}const n=1/60*r;for(let u=0;u<a;u++){const[h,l]=this.pathPoint(t.path,u,a,this.time);let c,m;if(t.path==="rise"){const[p]=this.pathPoint(t.path,u,a,this.time-n);c=h-p,m=.0035*r}else{const[p,D]=this.pathPoint(t.path,u,a,this.time-n);if(c=h-p,m=l-D,Math.abs(c)>.5)continue}const v=this.emitterColors[u],d=$;this.splat(h,l,this.correctDeltaX(c)*s,this.correctDeltaY(m)*s,{r:v.r*d,g:v.g*d,b:v.b*d,a:v.a*d})}}bindInput(){const e=this.surface,t=h=>{const l=this.canvas.getBoundingClientRect();return[this.scaleByPixelRatio(h.clientX-l.left),this.scaleByPixelRatio(h.clientY-l.top)]},i=h=>{if(h.pointerType==="mouse")return this.pointers[0];let l=this.pointers.find(c=>c.id===h.pointerId);return l||(l=R(h.pointerId),l.color=this.generateColor(),this.pointers.push(l)),l},r=()=>!this.reducedMotion&&this.settings.cursor!=="off",s=h=>{if(!r())return;const l=i(h),[c,m]=t(h);this.updatePointerDownData(l,c,m)},a=h=>{if(!r())return;const l=i(h),[c,m]=t(h),v=this.settings.cursor==="hover"&&h.pointerType==="mouse";if(v&&!l.over){l.over=!0,this.resetPointer(l,c,m);return}!v&&!l.down||this.updatePointerMoveData(l,c,m)},n=h=>{const l=h.pointerType==="mouse"?this.pointers[0]:this.pointers.find(c=>c.id===h.pointerId);l&&(l.down=!1)},u=h=>{h.pointerType==="mouse"&&(this.pointers[0].over=!1)};e.addEventListener("pointerdown",s),e.addEventListener("pointermove",a),e.addEventListener("pointerleave",u),window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n),this.cleanups.push(()=>{e.removeEventListener("pointerdown",s),e.removeEventListener("pointermove",a),e.removeEventListener("pointerleave",u),window.removeEventListener("pointerup",n),window.removeEventListener("pointercancel",n)})}resetPointer(e,t,i){e.texcoordX=t/this.canvas.width,e.texcoordY=1-i/this.canvas.height,e.prevTexcoordX=e.texcoordX,e.prevTexcoordY=e.texcoordY,e.deltaX=0,e.deltaY=0,e.moved=!1}updatePointerDownData(e,t,i){e.down=!0,this.resetPointer(e,t,i),e.color=this.generateColor()}updatePointerMoveData(e,t,i){e.prevTexcoordX=e.texcoordX,e.prevTexcoordY=e.texcoordY,e.texcoordX=t/this.canvas.width,e.texcoordY=1-i/this.canvas.height,e.deltaX=this.correctDeltaX(e.texcoordX-e.prevTexcoordX),e.deltaY=this.correctDeltaY(e.texcoordY-e.prevTexcoordY),e.moved=Math.abs(e.deltaX)>0||Math.abs(e.deltaY)>0}correctDeltaX(e){const t=this.canvas.width/this.canvas.height;return t<1?e*t:e}correctDeltaY(e){const t=this.canvas.width/this.canvas.height;return t>1?e/t:e}applyInputs(){const e=this.splatStack.pop();e!==void 0&&this.multipleSplats(e),this.pointers.forEach(t=>{t.moved&&(t.moved=!1,this.splatPointer(t))})}splatPointer(e){const t=this.settings.cursorIntensity,i=e.deltaX*this.settings.splatForce*t,r=e.deltaY*this.settings.splatForce*t,s=Math.hypot(e.deltaX,e.deltaY)/Q,a=Math.min(1,Math.max(.25,t))*J*Math.min(1,Math.max(Z,s)),n=e.color;this.splat(e.texcoordX,e.texcoordY,i,r,{r:n.r*a,g:n.g*a,b:n.b*a,a:n.a*a})}seed(){this.multipleSplats(ee,1,te/Math.max(1,this.settings.brightness))}multipleSplats(e,t=1,i=10){for(let r=0;r<e;r++){const s=this.generateColor();s.r*=i,s.g*=i,s.b*=i,s.a*=i;const a=Math.random(),n=Math.random(),u=1e3*(Math.random()-.5)*t,h=1e3*(Math.random()-.5)*t;this.splat(a,n,u,h,s)}}splat(e,t,i,r,s){const a=this.gl,n=this.splatProgram;a.disable(a.BLEND),n.bind(),a.uniform1i(n.uniforms.uTarget,this.velocity.read.attach(0)),a.uniform1f(n.uniforms.aspectRatio,this.canvas.width/this.canvas.height),a.uniform2f(n.uniforms.point,e,t),a.uniform3f(n.uniforms.color,i,r,0),a.uniform1f(n.uniforms.density,0),a.uniform1f(n.uniforms.radius,this.correctRadius(this.shown.splatRadius/100)),this.blit(this.velocity.write),this.velocity.swap(),a.uniform1i(n.uniforms.uTarget,this.dye.read.attach(0)),a.uniform3f(n.uniforms.color,s.r,s.g,s.b),a.uniform1f(n.uniforms.density,s.a),this.blit(this.dye.write),this.dye.swap()}correctRadius(e){const t=this.canvas.width/this.canvas.height;return t>1?e*t:e}step(e){const t=this.gl,i=this.velocity;t.disable(t.BLEND),this.curlProgram.bind(),t.uniform2f(this.curlProgram.uniforms.texelSize,i.texelSizeX,i.texelSizeY),t.uniform1i(this.curlProgram.uniforms.uVelocity,i.read.attach(0)),this.blit(this.curlFbo),this.vorticityProgram.bind(),t.uniform2f(this.vorticityProgram.uniforms.texelSize,i.texelSizeX,i.texelSizeY),t.uniform1i(this.vorticityProgram.uniforms.uVelocity,i.read.attach(0)),t.uniform1i(this.vorticityProgram.uniforms.uCurl,this.curlFbo.attach(1)),t.uniform1f(this.vorticityProgram.uniforms.curl,this.shown.curl),t.uniform1f(this.vorticityProgram.uniforms.dt,e),this.blit(i.write),i.swap(),this.divergenceProgram.bind(),t.uniform2f(this.divergenceProgram.uniforms.texelSize,i.texelSizeX,i.texelSizeY),t.uniform1i(this.divergenceProgram.uniforms.uVelocity,i.read.attach(0)),this.blit(this.divergence),this.clearProgram.bind(),t.uniform1i(this.clearProgram.uniforms.uTexture,this.pressureFbo.read.attach(0)),t.uniform1f(this.clearProgram.uniforms.value,this.shown.pressure),this.blit(this.pressureFbo.write),this.pressureFbo.swap(),this.pressureProgram.bind(),t.uniform2f(this.pressureProgram.uniforms.texelSize,i.texelSizeX,i.texelSizeY),t.uniform1i(this.pressureProgram.uniforms.uDivergence,this.divergence.attach(0));const r=Math.max(1,Math.round(this.settings.pressureIterations));for(let n=0;n<r;n++)t.uniform1i(this.pressureProgram.uniforms.uPressure,this.pressureFbo.read.attach(1)),this.blit(this.pressureFbo.write),this.pressureFbo.swap();this.gradientSubtractProgram.bind(),t.uniform2f(this.gradientSubtractProgram.uniforms.texelSize,i.texelSizeX,i.texelSizeY),t.uniform1i(this.gradientSubtractProgram.uniforms.uPressure,this.pressureFbo.read.attach(0)),t.uniform1i(this.gradientSubtractProgram.uniforms.uVelocity,i.read.attach(1)),this.blit(i.write),i.swap();const s=this.advectionProgram;s.bind(),t.uniform2f(s.uniforms.texelSize,i.texelSizeX,i.texelSizeY),this.ext.supportLinearFiltering||t.uniform2f(s.uniforms.dyeTexelSize,i.texelSizeX,i.texelSizeY);const a=i.read.attach(0);t.uniform1i(s.uniforms.uVelocity,a),t.uniform1i(s.uniforms.uSource,a),t.uniform1f(s.uniforms.dt,e),t.uniform1f(s.uniforms.dissipation,this.shown.velocityDissipation),this.blit(i.write),i.swap(),this.ext.supportLinearFiltering||t.uniform2f(s.uniforms.dyeTexelSize,this.dye.texelSizeX,this.dye.texelSizeY),t.uniform1i(s.uniforms.uVelocity,i.read.attach(0)),t.uniform1i(s.uniforms.uSource,this.dye.read.attach(1)),t.uniform1f(s.uniforms.dissipation,this.shown.densityDissipation+(this.flushLeft>0?se:0)),this.blit(this.dye.write),this.dye.swap()}render(e){const t=this.gl,i=this.shown;i.bloom>.001&&i.paint<.999&&this.applyBloom(this.dye.read,this.bloomFbo),i.sunrays>.001&&i.paint<.999&&(this.applySunrays(this.dye.read,this.dye.write,this.sunraysFbo),this.blur(this.sunraysFbo,this.sunraysTemp,1)),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.enable(t.BLEND),e!=null&&(t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)),i.stage>.001&&this.drawColor(e,i.bgR*i.stage,i.bgG*i.stage,i.bgB*i.stage,i.stage),this.drawDisplay(e)}drawColor(e,t,i,r,s){this.colorProgram.bind(),this.gl.uniform4f(this.colorProgram.uniforms.color,t,i,r,s),this.blit(e)}drawDisplay(e){const t=this.gl,i=e==null?t.drawingBufferWidth:e.width,r=e==null?t.drawingBufferHeight:e.height,s=this.displayProgram,a=this.shown,n=1-a.paint;s.bind(),t.uniform2f(s.uniforms.texelSize,1/i,1/r),t.uniform1i(s.uniforms.uTexture,this.dye.read.attach(0)),t.uniform1i(s.uniforms.uBloom,this.bloomFbo.attach(1)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.dither.texture),t.uniform1i(s.uniforms.uDithering,2),t.uniform2f(s.uniforms.ditherScale,i/this.dither.width,r/this.dither.height),t.uniform1i(s.uniforms.uSunrays,this.sunraysFbo.attach(3)),t.uniform1f(s.uniforms.shading,a.shading),t.uniform1f(s.uniforms.bloomMix,a.bloom>.001?a.bloom*n:0),t.uniform1f(s.uniforms.sunraysMix,a.sunrays>.001?a.sunrays*n:0),t.uniform1f(s.uniforms.paint,a.paint),t.uniform1f(s.uniforms.inkDensity,j),this.blit(e)}applyBloom(e,t){const i=this.gl;if(this.bloomFramebuffers.length<2)return;let r=t;const s=this.shown;i.disable(i.BLEND),this.bloomPrefilterProgram.bind();const a=s.bloomThreshold*s.bloomSoftKnee+1e-4,n=s.bloomThreshold-a,u=a*2,h=.25/a;i.uniform3f(this.bloomPrefilterProgram.uniforms.curve,n,u,h),i.uniform1f(this.bloomPrefilterProgram.uniforms.threshold,s.bloomThreshold),i.uniform1i(this.bloomPrefilterProgram.uniforms.uTexture,e.attach(0)),this.blit(r),this.bloomBlurProgram.bind();for(const l of this.bloomFramebuffers)i.uniform2f(this.bloomBlurProgram.uniforms.texelSize,r.texelSizeX,r.texelSizeY),i.uniform1i(this.bloomBlurProgram.uniforms.uTexture,r.attach(0)),this.blit(l),r=l;i.blendFunc(i.ONE,i.ONE),i.enable(i.BLEND);for(let l=this.bloomFramebuffers.length-2;l>=0;l--){const c=this.bloomFramebuffers[l];i.uniform2f(this.bloomBlurProgram.uniforms.texelSize,r.texelSizeX,r.texelSizeY),i.uniform1i(this.bloomBlurProgram.uniforms.uTexture,r.attach(0)),i.viewport(0,0,c.width,c.height),this.blit(c),r=c}i.disable(i.BLEND),this.bloomFinalProgram.bind(),i.uniform2f(this.bloomFinalProgram.uniforms.texelSize,r.texelSizeX,r.texelSizeY),i.uniform1i(this.bloomFinalProgram.uniforms.uTexture,r.attach(0)),i.uniform1f(this.bloomFinalProgram.uniforms.intensity,s.bloomIntensity),this.blit(t)}applySunrays(e,t,i){const r=this.gl;r.disable(r.BLEND),this.sunraysMaskProgram.bind(),r.uniform1i(this.sunraysMaskProgram.uniforms.uTexture,e.attach(0)),this.blit(t),this.sunraysProgram.bind(),r.uniform1f(this.sunraysProgram.uniforms.weight,this.shown.sunraysWeight),r.uniform1i(this.sunraysProgram.uniforms.uTexture,t.attach(0)),this.blit(i)}blur(e,t,i){const r=this.gl;this.blurProgram.bind();for(let s=0;s<i;s++)r.uniform2f(this.blurProgram.uniforms.texelSize,e.texelSizeX,0),r.uniform1i(this.blurProgram.uniforms.uTexture,e.attach(0)),this.blit(t),r.uniform2f(this.blurProgram.uniforms.texelSize,0,e.texelSizeY),r.uniform1i(this.blurProgram.uniforms.uTexture,t.attach(0)),this.blit(e)}}const be=(o,e,t,i={})=>{try{return new fe(o,e,t,i)}catch(r){return(r instanceof Error?r.message:"")==="no-webgl2"?"no-webgl2":"no-float-targets"}};export{me as AMBIENT_PATHS,pe as BLENDS,de as COLOR_MODES,ve as CURSOR_MODES,xe as DYE_RESOLUTIONS,fe as FluidEngine,ge as SIM_RESOLUTIONS,be as createFluid,F as hexToRgb01};
