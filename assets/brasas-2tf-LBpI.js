import{W as Pt,N as Ht,S as ht,C as A,P as Wt,a as K,L as vt,H as Gt,b as pt,V as Lt,c as g,d as M,A as Et,e as Ie,I as ft,f as q,D as mt,M as Ne,O as Ut,R as _t,g as Kt,h as dt,i as qt}from"./three.module-B7uNrGW4.js";function Xt(D,{aoLigar:Oe,ajustes:Ae}={}){const e={exposure:.85,shadowTint:"#ff5a3c",highTint:"#ffcf8f",gradeAmount:.2,blackPoint:.012,vignette:.55,bloom:1.25,bloomWide:.7,heatHaze:.6,hearthColor:"#ff9c4a",hearth:1.3,hearthGlow:.45,fireX:.12,fireWidth:.42,flicker:.35,smoke:1.2,smokeSpeed:1,emberDeep:"#b8260c",emberMid:"#ff6c1c",emberHot:"#ffbf5c",emberWhite:"#fff1d6",cooling:1,sparkCount:650,bgCount:240,fgCount:22,burstCount:150,seed:21,rise:2.3,life:6.5,swirl:1,swirlSpeed:1,lean:.06,sparkGlow:4.2,sizeMin:.022,sizeMax:.055,trail:.1,sparkFlicker:.55,burstEvery:5.5,burstSpeed:13,burstGlow:1.4,focusDist:20,bokeh:.065,maxCoc:2.4,bokehDim:2.2,fgGlow:.14,bgGlow:.2,rimStrength:.9,aperture:.45,catEye:.6,fringe:.5,breathRadius:3,breathGlow:1.1,breathHeat:.16,breathResponse:.8,breathSparks:18,draftLean:.35,draftEase:.6,pull:.86,pullRadius:6,pullMax:6,pullEase:.6,pulseStrength:.6,pulseRise:.4,pulseDecay:1.1,settleSpeed:.42,appearDur:2,parallax:.9,parallaxEase:.04,camDrift:.35,fov:38};Object.assign(e,{exposure:.95,shadowTint:"#7a0a0a",highTint:"#ff8a5a",gradeAmount:.2,blackPoint:.012,vignette:.55,bloom:1.25,bloomWide:.7,heatHaze:.6,hearthColor:"#d8301a",hearth:2,hearthGlow:.8,fireX:0,fireWidth:.95,flicker:.2,smoke:.8,smokeSpeed:1,emberDeep:"#6a0804",emberMid:"#c8200a",emberHot:"#ff6a2a",emberWhite:"#ffc8a0",cooling:1,sparkCount:540,bgCount:240,fgCount:22,burstCount:150,seed:21,rise:1.6,life:8,swirl:.6,swirlSpeed:1,lean:.06,sparkGlow:4.2,sizeMin:.022,sizeMax:.055,trail:.1,sparkFlicker:.55,burstEvery:5.5,burstSpeed:13,burstGlow:1.4,focusDist:20,bokeh:.065,maxCoc:2.4,bokehDim:2.2,fgGlow:.14,bgGlow:.2,rimStrength:.9,aperture:.45,catEye:.6,fringe:.5,breathRadius:3,breathGlow:1.1,breathHeat:.16,breathResponse:.8,breathSparks:6,draftLean:.35,draftEase:.6,pull:.86,pullRadius:6,pullMax:6,pullEase:.6,pulseStrength:.6,pulseRise:.4,pulseDecay:1.1,settleSpeed:.42,appearDur:2,parallax:.9,parallaxEase:.04,camDrift:.15,fov:58},Ae||{}),Ae&&Object.assign(e,Ae);const Y=20,je=1.5,Z=document.createElement("canvas");Z.setAttribute("aria-hidden","true"),D.appendChild(Z);const $=()=>Math.max(2,D.clientWidth),pe=()=>Math.max(2,D.clientHeight),w=new Pt({canvas:Z,antialias:!1,powerPreference:"high-performance"});w.setPixelRatio(Math.min(window.devicePixelRatio,je)),w.setSize($(),pe()),w.toneMapping=Ht,w.autoClear=!0;const V=new ht;V.background=new A(0,0,0);const d=new Wt(e.fov,$()/pe(),.1,200);d.position.set(0,0,Y),d.lookAt(0,0,0);const T={type:Gt,minFilter:vt,magFilter:vt,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1},fe=new K(4,4,T),J=new K(4,4,T),Re=new K(4,4,T),ee=new K(4,4,T),Qe=new K(4,4,T),te=new K(4,4,T),Ce=new K(4,4,T),a={uTime:{value:0},uReveal:{value:0},uPulse:{value:0},uDeep:{value:new A},uMid:{value:new A},uHot:{value:new A},uWhite:{value:new A},uCool:{value:1},uFire:{value:new M},uRise:{value:1},uLife:{value:1},uSwirl:{value:1},uSwirlSp:{value:1},uLean:{value:0},uGlow:{value:1},uSizeMin:{value:.03},uSizeMax:{value:.08},uShutter:{value:.1},uFlick:{value:.5},uFocus:{value:20},uBokeh:{value:.06},uMaxCoc:{value:2},uBokehDim:{value:2},uCamDist:{value:Y},uFgK:{value:1},uBgK:{value:1},uRim:{value:1},uAperture:{value:.6},uCatEye:{value:.6},uFringe:{value:.5},uBurstSpeed:{value:12},uBurstGlow:{value:1},uSlotT:{value:new M(-99,-99,-99)},uSlotX:{value:new M},uSlotS:{value:new M},uSlotV:{value:new M(1,1,1)},uBreath:{value:new M},uBreathR:{value:3},uBreathK:{value:1},uBreathHeat:{value:.15},uWind:{value:new g},uPull:{value:new Lt(0,0,0,4)},uPullMax:{value:1.5}},m={uRes:{value:new g(1,1)},uAspect:{value:1},uTime:{value:0},uHearth:{value:new A},uDeep:{value:new A},uHearthK:{value:1},uGlowK:{value:1},uSmoke:{value:1},uSmokeSp:{value:1},uFireX:{value:.5},uFireW:{value:.4},uLight:{value:1},uReveal:{value:0},uBreathS:{value:new M},uWindS:{value:0}},xt=`
  float h11(float p){ vec3 p3 = fract(vec3(p) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }`,gt=`
  precision highp float;
  uniform vec2 uRes; uniform float uAspect, uTime, uHearthK, uGlowK, uSmoke, uSmokeSp, uFireX, uFireW, uLight, uReveal;
  uniform vec3 uHearth, uDeep, uBreathS; uniform float uWindS;
  float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7); a *= 0.5; } return v; }
  float fbm6(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { v += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7); a *= 0.5; } return v / 0.984; }
  void main(){
    vec2 sc = gl_FragCoord.xy / uRes;
    vec2 q = vec2((sc.x - 0.5 - uWindS * sc.y * sc.y) * uAspect, sc.y);   // the column leans with the draught, more higher up
    float t = uTime * uSmokeSp;
    // the column rises — faster and more stretched low down, where it is hottest
    vec2 p = vec2(q.x * 1.5, q.y * 1.1 - t * 0.07);
    vec2 w = vec2(fbm(p * 0.8 + vec2(0.0, -t * 0.03)), fbm(p * 0.8 + vec2(5.2, 1.3 + t * 0.02)));
    float d = fbm6(p * 1.6 + (w - 0.5) * 2.2 + vec2(t * 0.02, -t * 0.05));
    float d2 = fbm6(p * 1.6 + (w - 0.5) * 2.2 + vec2(t * 0.02, -t * 0.05) + vec2(0.0, -0.09));   // one step toward the fire
    float body = smoothstep(0.44, 0.78, d); body *= body;
    // the light: from the fire below, concentrated over it, redder as it climbs through the smoke
    float fx = (sc.x - uWindS * sc.y * sc.y - (0.5 + uFireX * 0.5)) * uAspect / max(uFireW * uAspect, 0.05);
    float over = 0.25 + 0.75 * exp(-fx * fx * 0.9);
    float fall = exp(-sc.y * 2.9);
    vec3 lightCol = mix(uHearth, uDeep, smoothstep(0.1, 0.9, sc.y) * 0.75);
    float faceLit = clamp(0.55 + (d - d2) * 6.0, 0.15, 1.3);   // sides facing down to the fire are brighter
    vec3 col = lightCol * body * faceLit * fall * over * 0.55 * uHearthK * uSmoke * uLight;
    // the bare glow of the fire, along the bottom edge — dark smoke crosses in front of it
    float glow = exp(-sc.y * 6.5) * over;
    col += uHearth * glow * 0.55 * uGlowK * uLight * (1.0 - body * 0.55 * min(uSmoke, 1.5));
    // the breath: where air reaches the fire the light under the smoke warms a little (soft, wide)
    vec2 db = (sc - uBreathS.xy) * vec2(uAspect, 1.0);
    col *= 1.0 + uBreathS.z * 0.35 * exp(-dot(db, db) * 9.0) * (0.4 + 0.6 * exp(-sc.y * 1.5));
    gl_FragColor = vec4(col * uReveal, 1.0);
  }`,yt=`
  precision highp float;
  attribute vec4 aA;      // x0 (fire-relative), y0, z, kind (0 spark, 1 bg, 2 fg, 3..5 burst slots)
  attribute vec4 aB;      // randoms
  attribute vec4 aC;      // lifted sparks only (kind 6, CPU-simulated): x, y (focal plane), intensity, temperature
  attribute vec4 aD;      // lifted sparks only: position one shutter ago (x, y)
  uniform float uTime, uReveal, uPulse, uCool, uRise, uLife, uSwirl, uSwirlSp, uLean, uGlow, uSizeMin, uSizeMax, uShutter, uFlick,
                uFocus, uBokeh, uMaxCoc, uBokehDim, uCamDist, uFgK, uBgK, uBurstSpeed, uBurstGlow, uBreathR, uBreathK, uBreathHeat, uPullMax;
  uniform vec3 uFire, uSlotT, uSlotX, uSlotS, uSlotV, uBreath, uDeep, uMid, uHot, uWhite;
  uniform vec2 uWind; uniform vec4 uPull;
  varying vec2 vQ; varying float vHalf, vR, vSharp, vBright; varying vec3 vCol; varying vec2 vNdc;
  ${xt}
  vec2 swirlAt(vec2 p, float t, float ph, float k){
    return k * vec2(sin(p.y * 0.42 - t * 0.55 * uSwirlSp + ph) + 0.5 * sin(p.y * 1.13 + t * 0.83 * uSwirlSp + ph * 2.0) + 0.3 * sin(p.x * 0.7 + p.y * 0.3 + t * 0.4 + ph),
                    0.35 * cos(p.x * 0.51 + t * 0.47 * uSwirlSp + ph * 1.3));
  }
  // an ember of the stream: born in the fire, buoyant, slowing as it cools, swirled by the heat
  vec3 streamPos(float t, float tl, float P){
    float a = tl / P;
    float v = uRise * mix(0.6, 1.45, aB.z);
    float h = v * P * (1.0 - exp(-1.8 * a)) / (1.0 - exp(-1.8));
    vec3 p = vec3(uFire.x + aA.x * uFire.z, uFire.y + aA.y + h, 0.0);
    vec2 s = swirlAt(p.xy, t, aB.w * 6.2831, uSwirl * (0.12 + h * 0.07));
    p.xy += s; p.x += uLean * h * h * 0.15 + sin(t * 0.13 + p.y * 0.07) * 0.04 * h;
    return p;
  }
  // a spark thrown by a pop: launched fast in a fan, dragged by the air, lifted by the heat
  // vs < 1: a settling log — a gentle lift that the heat carries on (buoyant climb instead of a throw)
  vec3 burstPos(float tau, float ox, vec4 r, float vs){
    vec3 dir = normalize(vec3((r.x - 0.5) * mix(0.7, 1.3, vs), 1.0 + r.y * 0.5, 0.0));
    float sp = uBurstSpeed * vs * mix(0.25, 1.0, r.w);
    float drag = 1.5;
    vec3 p = vec3(ox, uFire.y + 0.6, 0.0) + dir * sp * (1.0 - exp(-drag * tau)) / drag;
    p.y += 0.8 * vs * tau * tau + (1.0 - vs) * mix(1.4, 2.4, r.z) * tau;
    p.xy += swirlAt(p.xy, uTime, r.z * 6.2831, uSwirl * 0.25 * tau);
    return p;
  }
  // task 26/27: the draw toward the cursor — a draft, not a magnet. Each spark is moved a share (< 1) of the way across to
  // the cursor's column, more and more as it climbs toward the cursor's height (its trail slants toward the hand), and
  // let go above it, so the sparks stream in, rise past the hand and fan out again. Close to the cursor the draft curls
  // (an eddy: each spark turns one way or the other around it), so they swirl past instead of piling onto a point. A
  // share < 1 of a gaussian never folds the stream. The shutter's two ends are both moved: the trails curve with it.
  // Stateless: the strength and the point are eased on the CPU (dt-based).
  vec2 pullAt(vec2 p, float k, float spin){
    vec2 dv = uPull.xy - p; float R = uPull.w;
    float rampIn = exp(-max(dv.y, 0.0) / (R * 2.2)), rampOut = exp(min(dv.y, 0.0) / (R * 0.75));
    float gx = exp(-dv.x * dv.x / (R * R * 4.5));
    float fx = uPull.z * k * rampIn * rampOut * gx;
    // the updraft under the hand: a lift toward it close by
    float fy = uPull.z * k * 0.3 * exp(-dot(dv, dv) / (R * R * 0.5));
    vec2 o = vec2(dv.x * fx, dv.y * fy);
    // the eddy round the hand: turn the spark's offset from the cursor by up to ~50°, one way or the other
    vec2 q = p + o - uPull.xy; float th = spin * uPull.z * k * 0.95 * exp(-dot(q, q) / (R * R * 0.18));
    float cs = cos(th), sn = sin(th); o += vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y) - q;
    float L = length(o);
    return L > uPullMax ? o * (uPullMax / L) : o;
  }
  vec3 toWorld(vec3 p, float z){
    // the plume is laid out on the focal plane; deeper / nearer layers keep its screen composition
    float S = (uCamDist - z) / uCamDist;
    // the draught leans the plume: a bend that grows with height, a little stronger near the cursor
    float hg = clamp((p.y - uFire.y) / 16.0, 0.0, 1.2);
    vec2 tb = p.xy - uBreath.xy;
    float near = exp(-dot(tb, tb) / (uBreathR * uBreathR * 2.0));
    p.xy += uWind * vec2(1.0, 0.3) * hg * hg * (0.75 + 0.6 * near);
    return vec3(p.xy * S, z + p.z);
  }
  void main(){
    float kind = aA.w;
    float t = uTime;
    vec3 pA, pB; float T, I, intrinsic;
    if (kind > 5.5) {
      // a spark the breath lifted off the coals (simulated on the CPU, fades in and out there)
      pA = vec3(aC.xy, 0.0); pB = vec3(aD.xy, 0.0);
      T = aC.w; I = aC.z;
      intrinsic = mix(uSizeMin, uSizeMax, aB.z) * 0.9;
    } else if (kind < 2.5) {
      float P = uLife * mix(0.6, 1.4, aB.x);
      float tl = fract(t / P + aB.y) * P;
      float a = tl / P;
      pA = streamPos(t, tl, P);
      float tb = min(uShutter, tl);
      pB = streamPos(t - tb, tl - tb, P);
      T = (mix(0.78, 1.0, aB.w) + step(0.9, aB.w) * 0.25) * exp(-a * uCool * mix(0.75, 1.3, aB.x));
      I = smoothstep(0.0, 0.05, a) * (1.0 - smoothstep(0.7, 1.0, a));
      intrinsic = mix(uSizeMin, uSizeMax, aB.z * aB.z);
    } else {
      float slot = kind - 3.0;
      float t0 = slot < 0.5 ? uSlotT.x : (slot < 1.5 ? uSlotT.y : uSlotT.z);
      float ox = slot < 0.5 ? uSlotX.x : (slot < 1.5 ? uSlotX.y : uSlotX.z);
      float sd = slot < 0.5 ? uSlotS.x : (slot < 1.5 ? uSlotS.y : uSlotS.z);
      vec4 r = fract(aB + vec4(h11(sd * 13.1), h11(sd * 7.7 + 3.0), h11(sd * 5.3 + 9.0), h11(sd * 3.9 + 1.0)));
      float vs = slot < 0.5 ? uSlotV.x : (slot < 1.5 ? uSlotV.y : uSlotV.z);
      float soft = 1.0 / vs;                    // a settling log: slower, longer, more staggered
      float tau0 = t - t0 - r.y * 0.4 * soft;   // a pop is a crackle, not one shot: launches stagger over ~0.4 s
      float tau = max(tau0, 0.0);
      float life = mix(0.9, 2.2, r.z) * mix(1.0, soft, 0.85);
      pA = burstPos(tau, ox, r, vs);
      pB = burstPos(max(tau - uShutter, 0.0), ox, r, vs);
      float a = tau / life;
      T = exp(-a * 0.9);
      I = smoothstep(0.0, 0.12 * soft, tau0) * (1.0 - smoothstep(0.6, 1.0, a)) * uBurstGlow * mix(1.0, 0.6, 1.0 - vs);
      intrinsic = mix(uSizeMin, uSizeMax, r.w) * 0.85;
    }
    // the draw toward the cursor (task 26): the sharp stream fully, the out-of-focus layers a little less; the lifted sparks
    // already feel it as a force on the CPU
    if (uPull.z > 0.001 && kind < 5.5) { float pk = (kind > 0.5 && kind < 2.5) ? 0.7 : 1.0, sp = aB.y > 0.5 ? 1.0 : -1.0; pA.xy += pullAt(pA.xy, pk, sp); pB.xy += pullAt(pB.xy, pk, sp); }
    // the breath: oxygen reaches the embers near the cursor — they burn brighter and a little hotter
    vec2 ob = pA.xy - uBreath.xy;
    float ox2 = uBreath.z * exp(-dot(ob, ob) / (uBreathR * uBreathR));
    if (kind < 5.5) T = min(T + ox2 * uBreathHeat * (0.4 + T), 1.08);
    vec3 wA = toWorld(pA, aA.z), wB = toWorld(pB, aA.z);
    vec4 mA = modelViewMatrix * vec4(wA, 1.0), mB = modelViewMatrix * vec4(wB, 1.0);
    float dist = -mA.z;
    float coc = clamp(abs(dist - uFocus) * uBokeh, 0.0, uMaxCoc);
    float R = intrinsic + coc;
    vec2 d = mA.xy - mB.xy; float L = length(d);
    vec2 dir = L > 1e-5 ? d / L : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    vSharp = 1.0 - smoothstep(0.02, 0.16, coc);
    float half_ = L * 0.5 * mix(0.2, 1.0, vSharp);   // a defocused disc keeps only a hint of its streak
    d = dir * half_ * 2.0;
    vec2 ctr = mA.xy - dir * half_;
    vec2 loc = vec2(position.x * (half_ + R), position.y * R);
    vec3 mv = vec3(ctr + dir * loc.x + nrm * loc.y, mA.z);
    gl_Position = projectionMatrix * vec4(mv, 1.0);
    vQ = loc; vHalf = half_; vR = R;
    // colour: the blackbody ramp by temperature
    vec3 col = mix(uDeep, uMid, smoothstep(0.12, 0.5, T));
    col = mix(col, uHot, smoothstep(0.5, 0.78, T));
    col = mix(col, uWhite, smoothstep(0.82, 1.0, T));
    // a defocused disc's colour stays in the ember range (a dim gold disc over red reads olive)
    vCol = mix(col, mix(uDeep, uMid, smoothstep(0.12, 0.6, T)), smoothstep(0.3, 0.8, 1.0 - vSharp));
    // brightness: hot embers are much brighter (~T^3); a sharp spark tumbles (flicker) and spreads its energy along its trail;
    // a defocused one spreads it over the disc — set by its layer, dimmed by the disc's size
    float heat = I * T * T * T;
    float flick = 1.0 - uFlick + uFlick * (0.5 + 0.5 * sin(t * mix(7.0, 19.0, aB.x) + aB.y * 40.0));
    float trailDim = 1.0 / (1.0 + half_ / max(R, 1e-3) * 0.12);
    float sharpB = uGlow * flick * trailDim;
    float layer = kind > 1.5 && kind < 2.5 ? uFgK : (kind > 0.5 && kind < 1.5 ? uBgK : 1.0);
    float blurB = layer / (1.0 + coc * coc * uBokehDim);
    vec4 clipC = projectionMatrix * mA; vNdc = clipC.xy / clipC.w;
    // task 27b: no bright knot at the cursor — within ~0.7 units (~40 px) a spark burns dimmer the closer it passes
    { vec2 kq = pA.xy - uPull.xy; heat *= 1.0 - 0.75 * min(1.0, uPull.z * 1.2) * exp(-dot(kq, kq) / 0.35); }
    vBright = heat * mix(blurB, sharpB, smoothstep(0.55, 1.0, vSharp)) * uReveal * (1.0 + uPulse * 0.35) * (1.0 + ox2 * uBreathK * mix(0.35, 1.0, smoothstep(0.55, 1.0, vSharp)) * (kind < 5.5 ? 1.0 : 0.0));   // a bokeh disc warms less than a sharp spark
  }`,wt=`
  precision highp float;
  uniform float uRim, uAperture, uCatEye, uFringe;
  varying vec2 vQ; varying float vHalf, vR, vSharp, vBright; varying vec3 vCol; varying vec2 vNdc;
  void main(){
    // a stadium: the disc swept along the motion trail
    float along = vQ.x;
    vec2 p = vec2(sign(along) * max(abs(along) - vHalf, 0.0), vQ.y) / vR;
    float r0 = length(p);
    if (r0 > 1.0) discard;
    float blur = 1.0 - vSharp;
    // the trail fades toward its tail (the head is where the ember is now)
    float tail = vHalf > 1e-4 ? mix(0.18, 1.0, smoothstep(-vHalf - vR, vHalf, along)) : 1.0;
    // seven-blade iris, softened toward round
    float a = atan(p.y, p.x) + 0.35;
    float seg = 6.2831853 / 7.0;
    float rp = cos(seg * 0.5) / cos(mod(a, seg) - seg * 0.5);
    float r = mix(r0, r0 / rp, uAperture * blur);
    vec2 q = p + vNdc * 0.55 * length(vNdc) * uCatEye;
    float cat = 1.0 - smoothstep(0.92, 1.0, length(q)) * blur;
    float disc = smoothstep(1.0, 0.55, r);
    float rim = smoothstep(0.5, 0.94, r) * (1.0 - smoothstep(0.94, 1.0, r));
    float onion = 1.0 + 0.06 * sin(r * 26.0) * smoothstep(0.1, 0.8, r);
    float bokeh = (disc * 0.6 * onion + rim * uRim) * (1.0 - smoothstep(0.96, 1.0, r));
    // the in-focus spark: a hot core, a soft halo
    float core = exp(-r0 * r0 * 9.0) + 0.18 * exp(-r0 * 3.5);
    float sh = smoothstep(0.55, 1.0, vSharp);
    float shape = mix(bokeh, core, sh) * cat * tail;
    vec3 col = vCol;
    // the core of a sharp spark burns whiter than its halo
    col = mix(col, vec3(1.0, 0.93, 0.8) * max(max(col.r, col.g), col.b), sh * exp(-r0 * r0 * 30.0) * 0.6);
    vec3 fr = mix(vec3(1.0), vec3(1.15, 0.85, 1.2), smoothstep(0.88, 1.0, r)) * mix(vec3(1.0), vec3(0.92, 1.1, 0.9), smoothstep(0.6, 0.8, r) * (1.0 - smoothstep(0.8, 0.9, r)));
    col *= mix(vec3(1.0), fr, uFringe * blur);
    gl_FragColor = vec4(col * shape * vBright, 1.0);
  }`,bt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",St=`
  precision highp float; varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel;
  void main(){ vec2 o = uTexel; gl_FragColor = vec4((texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb
    + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb + texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb) * 0.25, 1.0); }`,Mt=`
  precision highp float; varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uDir;
  void main(){
    vec3 c = texture2D(tSrc, vUv).rgb * 0.2270270270;
    c += (texture2D(tSrc, vUv + uDir * 1.3846153846).rgb + texture2D(tSrc, vUv - uDir * 1.3846153846).rgb) * 0.3162162162;
    c += (texture2D(tSrc, vUv + uDir * 3.2307692308).rgb + texture2D(tSrc, vUv - uDir * 3.2307692308).rgb) * 0.0702702703;
    gl_FragColor = vec4(c, 1.0); }`,kt=`
  precision highp float; varying vec2 vUv;
  uniform sampler2D tScene, tSmoke, tB4, tB8;
  uniform float uExposure, uBloom, uBloomWide, uGrade, uBlack, uVig, uAspect, uHaze, uTime;
  uniform vec3 uShadowT, uHighT;
  vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  void main(){
    vec2 uv = vUv;
    // hot air shimmers just above the fire
    float hz = uHaze * exp(-uv.y * 7.0);
    vec2 huv = uv + vec2(sin(uv.y * 90.0 - uTime * 5.0 + sin(uv.x * 23.0 + uTime) * 2.0), cos(uv.x * 70.0 + uTime * 3.7)) * 0.0011 * hz;
    vec3 c = texture2D(tScene, huv).rgb + texture2D(tSmoke, huv).rgb;
    c += texture2D(tB4, uv).rgb * uBloom * (1.0 - uBloomWide * 0.5) * 0.5 + texture2D(tB8, uv).rgb * uBloom * uBloomWide * 0.8;
    vec2 v = (uv - 0.5) * vec2(uAspect, 1.0);
    c *= mix(1.0, smoothstep(1.25, 0.15, length(v * vec2(0.85, 1.05))), uVig);
    c = aces(c * uExposure);
    float L = dot(c, vec3(0.2126, 0.7152, 0.0722));
    vec3 sT = uShadowT / max(dot(uShadowT, vec3(0.2126, 0.7152, 0.0722)), 1e-3);
    vec3 hT = uHighT / max(dot(uHighT, vec3(0.2126, 0.7152, 0.0722)), 1e-3);
    vec3 tint = mix(sT, hT, smoothstep(0.05, 0.65, L));
    c = mix(c, c * tint, uGrade * (1.0 - smoothstep(0.85, 1.0, L)));
    c = max(c, 0.0);
    c = max(c - uBlack, 0.0) / (1.0 - uBlack);
    c = toSRGB(clamp(c, 0.0, 1.0));
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    c += (ign - 0.5) / 255.0;
    gl_FragColor = vec4(c, 1.0);
  }`;let F=null,me=e.seed;const x=()=>(me=me*1103515245+12345&2147483647,me/2147483647),ze=()=>(x()+x()+x()+x()-2)/1.15,Ye=new pt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Et,uniforms:a,vertexShader:yt,fragmentShader:wt});function Bt(){F&&(V.remove(F),F.geometry.dispose(),F=null),me=e.seed;const t=Math.round(e.sparkCount),o=Math.round(e.bgCount),v=Math.round(e.fgCount),u=Math.round(e.burstCount),l=t+o+v+u*3,p=new Float32Array(l*4),n=new Float32Array(l*4);let s=0;const f=(h,S,he,z)=>{p[s*4]=h,p[s*4+1]=S,p[s*4+2]=he,p[s*4+3]=z,n[s*4]=x(),n[s*4+1]=x(),n[s*4+2]=x(),n[s*4+3]=x(),s++};for(let h=0;h<t;h++)f(ze(),-x()*1.2,(x()-.5)*1.2,0);for(let h=0;h<o;h++)f(ze()*1.4,-x()*2,-6-x()*28,1);for(let h=0;h<v;h++)f(ze()*1.8,-x()*2,9+x()*5.5,2);for(let h=0;h<3;h++)for(let S=0;S<u;S++)f(0,0,(x()-.5)*2,3+h);const Q=new Ie(2,2),c=new ft;c.index=Q.index,c.setAttribute("position",Q.attributes.position),c.setAttribute("aA",new q(p,4)),c.setAttribute("aB",new q(n,4));const C=new q(new Float32Array(l*4),4);c.setAttribute("aC",C),c.setAttribute("aD",C),c.instanceCount=l,F=new Ne(c,Ye),F.frustumCulled=!1,V.add(F)}Bt();const P=128,De=[],ae=new Float32Array(P*4),Te=new Float32Array(P*4),Ze=(()=>{const t=new Float32Array(P*4),o=new Float32Array(P*4);let v=977;const u=()=>(v=v*1103515245+12345&2147483647,v/2147483647);for(let s=0;s<P;s++)t[s*4+2]=(u()-.5)*.8,t[s*4+3]=6,o[s*4]=u(),o[s*4+1]=u(),o[s*4+2]=u(),o[s*4+3]=u(),De.push({x:0,y:0,vx:0,vy:0,age:0,life:1,ph:u()*6.283,t0:1,on:!1,spin:1});const l=new Ie(2,2),p=new ft;p.index=l.index,p.setAttribute("position",l.attributes.position),p.setAttribute("aA",new q(t,4)),p.setAttribute("aB",new q(o,4)),p.setAttribute("aC",new q(ae,4).setUsage(mt)),p.setAttribute("aD",new q(Te,4).setUsage(mt)),p.instanceCount=P;const n=new Ne(p,Ye);return n.frustumCulled=!1,V.add(n),n})();let oe=0;function Fe(t,o,v,u,l,p){const n=a.uFire.value,s=(v-n.x)/Math.max(n.z*1.3,.5),f=Math.min(1,Math.max(0,(u-n.y)/16)),Q=.3+.7*Math.exp(-s*s*.7)*(1-.6*f),c=a.uPull.value,C=c.x,h=c.y,S=Math.min(1,c.z/Math.max(.05,e.pull)),he=Math.max(l,S);for(S>.02&&!Fe.on&&(oe+=Math.min(8,e.breathSparks*.4)),Fe.on=S>.02,oe+=e.breathSparks*he*(.5+.5*Q)*t;oe>=1;){oe-=1;const i=De.find(y=>!y.on);if(!i){oe=0;break}const r=Math.max(n.x-n.z*.9,Math.min(n.x+n.z*.9,C))+(Math.random()+Math.random()-1)*1;i.on=!0,i.age=0,i.life=3.6+Math.random()*2.2,i.x=r,i.y=n.y+1.8+Math.random()*1.4;{const y=C-i.x,ke=Math.max(1.5,h-i.y),Xe=Math.hypot(y,ke),Be=7.5+Math.random()*3,U=(Math.random()-.5)*.35,_=y/Xe,B=ke/Xe;i.vx=(_*Math.cos(U)-B*Math.sin(U))*Be,i.vy=Math.max(2,(_*Math.sin(U)+B*Math.cos(U))*Be)}i.t0=.86+Math.random()*.16,i.spin=Math.random()<.5?-1:1}const z=e.trail,ve=Math.max(1,c.w);for(let i=0;i<P;i++){const r=De[i];if(r.on)if(r.age+=t,r.age/r.life>=1)r.on=!1;else{const Be=.9*Math.min(1,r.age*.6);if(r.vy+=.75*t,r.vx+=(Math.sin(r.y*.55+o*.7+r.ph)*Be+p.x*.5)*t,c.z>.001){const _=C-r.x,B=h-r.y,Tt=Math.exp(-Math.max(B,0)/(ve*1.6))*Math.exp(Math.min(B,0)/(ve*.5));let it=Math.max(-9,Math.min(9,_*3))*Tt*c.z,nt=1.4*c.z*Math.exp(-Math.max(B,0)/(ve*1.5))*(B>0?1:0);const Ft=_*_+B*B,ct=3.2*c.z*Math.exp(-Ft/(ve*ve*.16));it+=-B*ct*(r.spin||1)*.5,nt+=_*ct*(r.spin||1)*.5,r.vx+=it*t,r.vy+=nt*t}const U=Math.exp(-.85*t);r.vx*=U,r.vy*=U,r.x+=r.vx*t,r.y+=r.vy*t}const y=r.age/r.life,ke=r.on?(y<.18?y/.18*(y/.18)*(3-2*y/.18):1)*(y>.55?1-((y-.55)/.45)**2*(3-2*(y-.55)/.45):1):0;ae[i*4]=r.x,ae[i*4+1]=r.y,ae[i*4+2]=ke*.85,ae[i*4+3]=r.t0*Math.exp(-y*.8),Te[i*4]=r.x-r.vx*z,Te[i*4+1]=r.y-r.vy*z}Ze.geometry.attributes.aC.needsUpdate=!0,Ze.geometry.attributes.aD.needsUpdate=!0}const At=new Ut(-1,1,1,-1,0,1),$e=new ht,Pe=new Ne(new Ie(2,2),null);Pe.frustumCulled=!1,$e.add(Pe);const de=(t,o)=>new pt({vertexShader:bt,fragmentShader:t,uniforms:o,depthTest:!1,depthWrite:!1}),Rt=de(gt,m),He=de(St,{tSrc:{value:null},uTexel:{value:new g}}),X=de(Mt,{tSrc:{value:null},uDir:{value:new g}}),b={tScene:{value:fe.texture},tSmoke:{value:J.texture},tB4:{value:ee.texture},tB8:{value:te.texture},uExposure:{value:1},uBloom:{value:1},uBloomWide:{value:.5},uGrade:{value:.5},uBlack:{value:.01},uVig:{value:.5},uAspect:{value:1},uHaze:{value:.5},uTime:{value:0},uShadowT:{value:new A},uHighT:{value:new A}},Ct=de(kt,b);function re(t,o){Pe.material=t,w.setRenderTarget(o),w.render($e,At)}function We(t,o){He.uniforms.tSrc.value=t.texture,He.uniforms.uTexel.value.set(1/t.width,1/t.height),re(He,o)}function Ge(t,o){X.uniforms.tSrc.value=t.texture,X.uniforms.uDir.value.set(1/t.width,0),re(X,o),X.uniforms.tSrc.value=o.texture,X.uniforms.uDir.value.set(0,1/o.height),re(X,t)}const H=new g,I=new g,N=new g,O=new _t,Le=new Kt(new M(0,0,1),0),R=new M,Ee=new g,le=new g,ue=new M,W=new M,G=new g,xe=new g;let Ue=0,ge=0;const Je=new g,ye=new g,L=new g;let _e=0,E=0,j=!1,Ke=0,k=!1,se=0,we=0,qe=0,ie=null;const et=t=>{const o=D.getBoundingClientRect();H.set((t.clientX-o.left)/$()*2-1,-((t.clientY-o.top)/pe())*2+1),k=!0},tt=()=>{k=!1};window.addEventListener("pointermove",et,{passive:!0}),document.documentElement.addEventListener("pointerleave",tt,{passive:!0}),Z.addEventListener("pointerdown",t=>{we+=e.pulseStrength;const o=(t.clientX-D.getBoundingClientRect().left)/$()*2-1;O.setFromCamera(new g(o,0),d);const v=O.ray.intersectPlane(Le,R)?R.x:0;ot(1+qe,v,e.settleSpeed),qe=1-qe});let at=1.6;function be(){return Y*Math.tan(dt.degToRad(d.fov/2))*d.aspect}function zt(){return Y*Math.tan(dt.degToRad(d.fov/2))}function ot(t,o,v=1){const u=a.uTime.value,l=["x","y","z"][t];a.uSlotT.value[l]=u,a.uSlotX.value[l]=o,a.uSlotS.value[l]=Math.random()*100,a.uSlotV.value[l]=Math.max(.15,Math.min(1,v)),we+=.35*e.pulseStrength}function Dt(){d.fov=e.fov,d.updateProjectionMatrix(),a.uDeep.value.set(e.emberDeep),a.uMid.value.set(e.emberMid),a.uHot.value.set(e.emberHot),a.uWhite.value.set(e.emberWhite),a.uCool.value=e.cooling,a.uFire.value.set(e.fireX*be(),-zt()-2.2,e.fireWidth*be()),a.uRise.value=e.rise,a.uLife.value=e.life,a.uSwirl.value=e.swirl,a.uSwirlSp.value=e.swirlSpeed,a.uLean.value=e.lean,a.uGlow.value=e.sparkGlow,a.uSizeMin.value=e.sizeMin,a.uSizeMax.value=e.sizeMax,a.uShutter.value=e.trail,a.uFlick.value=e.sparkFlicker,a.uFocus.value=e.focusDist,a.uBokeh.value=e.bokeh,a.uMaxCoc.value=e.maxCoc,a.uBokehDim.value=e.bokehDim,a.uFgK.value=e.fgGlow,a.uBgK.value=e.bgGlow,a.uRim.value=e.rimStrength,a.uAperture.value=e.aperture,a.uCatEye.value=e.catEye,a.uFringe.value=e.fringe,a.uBurstSpeed.value=e.burstSpeed,a.uBurstGlow.value=e.burstGlow,a.uBreathR.value=e.breathRadius,a.uBreathK.value=e.breathGlow,a.uBreathHeat.value=e.breathHeat,m.uHearth.value.set(e.hearthColor),m.uDeep.value.set(e.emberDeep),m.uHearthK.value=e.hearth,m.uGlowK.value=e.hearthGlow,m.uSmoke.value=e.smoke,m.uSmokeSp.value=e.smokeSpeed,m.uFireX.value=e.fireX,m.uFireW.value=e.fireWidth,b.uExposure.value=e.exposure,b.uBloom.value=e.bloom,b.uBloomWide.value=e.bloomWide,b.uGrade.value=e.gradeAmount,b.uBlack.value=e.blackPoint,b.uVig.value=e.vignette,b.uHaze.value=e.heatHaze,b.uShadowT.value.set(e.shadowTint),b.uHighT.value.set(e.highTint)}function rt(){const t=$(),o=pe(),v=Math.min(window.devicePixelRatio,je);w.setPixelRatio(v),w.setSize(t,o),d.aspect=t/o,d.updateProjectionMatrix();const u=Math.max(4,Math.round(t*v)),l=Math.max(4,Math.round(o*v));fe.setSize(u,l),J.setSize(Math.ceil(u/2),Math.ceil(l/2)),Re.setSize(Math.ceil(u/2),Math.ceil(l/2)),ee.setSize(Math.ceil(u/4),Math.ceil(l/4)),Qe.setSize(Math.ceil(u/4),Math.ceil(l/4)),te.setSize(Math.ceil(u/8),Math.ceil(l/8)),Ce.setSize(Math.ceil(u/8),Math.ceil(l/8)),m.uRes.value.set(J.width,J.height),m.uAspect.value=t/o,b.uAspect.value=t/o,Dt()}const lt=new ResizeObserver(rt);lt.observe(D),rt(),ie=new qt;let Ve=1,Se=!0,ne=!0,ce=0;function Me(){if(!Se||!ne){ce=0;return}ce=requestAnimationFrame(Me);const t=Math.min(ie.getDelta(),1/30),o=ie.elapsedTime;a.uTime.value=o,m.uTime.value=o,b.uTime.value=o;const v=Math.min(1,a.uReveal.value+t/Math.max(.1,e.appearDur));a.uReveal.value=v,m.uReveal.value=Math.min(1,v*1.3),o>at&&(ot(0,(e.fireX+(Math.random()-.5)*e.fireWidth*1.4)*be()),at=o+e.burstEvery*(.55+Math.random()*.9));{const f=we*(1-Math.exp(-t/Math.max(.05,e.pulseRise)));we-=f,se+=f}se=Math.max(0,se-e.pulseDecay*se*t),a.uPulse.value+=(se-a.uPulse.value)*(1-Math.exp(-t*8));const u=1+e.flicker*(.45*Math.sin(o*1.7)*Math.sin(o*.63+1.1)+.3*Math.sin(o*4.1+Math.sin(o*1.3))*.6);Ve+=(u+a.uPulse.value*.7+E*.06-Ve)*(1-Math.exp(-t*9)),m.uLight.value=Ve;{const f=1-Math.exp(-t*3);k&&(!j&&E<.02&&(Ee.copy(H),le.copy(H)),Ee.lerp(H,f),le.lerp(Ee,f)),O.setFromCamera(le,d),O.ray.intersectPlane(Le,R)&&ue.copy(R),L.set(0,0),k?(O.setFromCamera(H,d),O.ray.intersectPlane(Le,R)&&(j&&t>0&&L.set((R.x-W.x)/t,(R.y-W.y)/t),W.copy(R),j=!0)):j=!1;const Q=Math.min(L.length(),30);Ke+=(Q-Ke)*(1-Math.exp(-t*2.5)),L.multiplyScalar(e.draftLean*.1),L.length()>1.6&&L.setLength(1.6);const c=1-Math.exp(-t/Math.max(.05,e.draftEase));Je.lerp(L,c),ye.lerp(Je,c);const C=k?.6+.4*Math.min(1,Ke/8):0,h=1-Math.exp(-t/Math.max(.05,e.breathResponse*.5));_e+=(C-_e)*h,E+=(_e-E)*h,a.uBreath.value.set(ue.x,ue.y,E),a.uWind.value.copy(ye);{const S=1-Math.exp(-t/Math.max(.05,e.pullEase*.5));if(k&&j&&ge<.01&&(G.set(W.x,W.y),xe.copy(G)),k&&j){const z=1-Math.exp(-t*4);G.x+=(W.x-G.x)*z,G.y+=(W.y-G.y)*z,xe.lerp(G,z)}const he=k?Math.max(0,Math.min(.92,e.pull)):0;Ue+=(he-Ue)*S,ge+=(Ue-ge)*S,a.uPull.value.set(xe.x,xe.y,ge,e.pullRadius),a.uPullMax.value=e.pullMax}m.uBreathS.value.set(le.x*.5+.5,le.y*.5+.5,E),m.uWindS.value=ye.x/(2*be()),Fe(t,o,ue.x,ue.y,E,ye)}const l=k?H.x:0,p=k?H.y:0;{const f=1-Math.exp(-t*1.2*e.parallaxEase/.04);N.x+=(l-N.x)*f,N.y+=(p-N.y)*f,I.x+=(N.x-I.x)*f,I.y+=(N.y-I.y)*f}const n=Math.sin(o*.11)*e.camDrift,s=Math.cos(o*.08)*e.camDrift*.6;d.position.set(I.x*e.parallax+n,I.y*e.parallax+s,Y),d.lookAt(0,0,0),re(Rt,J),w.setRenderTarget(fe),w.render(V,d),We(fe,Re),We(Re,ee),Ge(ee,Qe),We(ee,te),Ge(te,Ce),Ge(te,Ce),re(Ct,null)}Me(),Oe&&Oe();const ut=new IntersectionObserver(([t])=>{ne=t.isIntersecting,ne&&Se&&!ce&&(ie.getDelta(),Me())});ut.observe(D);const st=()=>{ne=!document.hidden,ne&&Se&&!ce&&(ie.getDelta(),Me())};return document.addEventListener("visibilitychange",st),()=>{Se=!1,cancelAnimationFrame(ce),lt.disconnect(),ut.disconnect(),window.removeEventListener("pointermove",et),document.documentElement.removeEventListener("pointerleave",tt),document.removeEventListener("visibilitychange",st),V.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}),w.dispose(),w.forceContextLoss(),Z.remove()}}export{Xt as montarBrasas};
