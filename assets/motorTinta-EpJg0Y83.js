const fo=c=>{let s=c>>>0;return()=>{s=s+1831565813>>>0;let i=s;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}},uo=c=>{let s=fo(c*13+5);const i=new Float64Array(8),h=new Float64Array(8);let b=0,e=1,x=!1;return{plan:k=>{const T=4+Math.floor(s()*3),w=k>=1;x=s()<.5?!x:x;const C=w?k:1,m=w?1:k;let v=.25+.5*s(),g=(.18+.16*s())*(s()<.5?-1:1),L=0;for(let S=0;S<T;S++){const P=S/(T-1);let f=(.08+.84*P+(s()-.5)*.08)*C;x&&(f=C-f),v=Math.min(.85,Math.max(.15,v+(s()-.5)*.22));const N=(v+g*Math.sin(P*Math.PI*(1.2+s()*.6)))*m;g*=-.85;const ne=w?f:N,Te=w?N:f;i[S+1]=ne,h[S+1]=Te,S>0&&(L+=Math.hypot(ne-i[S],Te-h[S]))}return i[0]=2*i[1]-i[2],h[0]=2*h[1]-h[2],i[T+1]=2*i[T]-i[T-1],h[T+1]=2*h[T]-h[T-1],b=T,e=Math.max(1400,L/(.4+.2*s())*1e3),e},sample:(k,T)=>{if(b<2)return!1;const w=Math.min(1,Math.max(0,k/e)),m=w*w*w*(10-15*w+6*w*w)*(b-1),v=Math.min(b-2,Math.floor(m)),g=m-v,L=g*g,S=L*g,P=-.5*S+L-.5*g,f=1.5*S-2.5*L+1,N=-1.5*S+2*L+.5*g,ne=.5*S-.5*L;return T[0]=P*i[v]+f*i[v+1]+N*i[v+2]+ne*i[v+3],T[1]=P*h[v]+f*h[v+1]+N*h[v+2]+ne*h[v+3],k<e},reset:k=>{s=fo(k*13+5),b=0,x=!1}}},Je={rice:{fibre:.9,fibreCell:.07,tooth:.35,toothScale:420,blotch:.6,speck:0,absorb:1.25,relief:.4,color:"#f3eee2"},cold:{fibre:.08,fibreCell:.05,tooth:.85,toothScale:160,blotch:.35,speck:0,absorb:.85,relief:.4,color:"#f5f2ea"},kraft:{fibre:.5,fibreCell:.035,tooth:.55,toothScale:300,blotch:.45,speck:.8,absorb:.7,relief:.6,color:"#c59c6e"},black:{fibre:.25,fibreCell:.05,tooth:.5,toothScale:320,blotch:.4,speck:0,absorb:1,relief:.7,color:"#141416"}},ho=540,et=1/300,Po=2600,_o=3,Uo=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,le=24,rt=`
uint pcg(uint v) {
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
float hash3(ivec2 c, float seed) {
  uvec2 u = uvec2(c + 65536);
  return float(pcg(u.x + pcg(u.y + pcg(uint(seed))))) / 4294967295.0;
}
float vnoise(vec2 p, float seed) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  ivec2 c = ivec2(i);
  float a = hash3(c, seed);
  float b = hash3(c + ivec2(1, 0), seed);
  float d = hash3(c + ivec2(0, 1), seed);
  float e = hash3(c + ivec2(1, 1), seed);
  return mix(mix(a, b, w.x), mix(d, e, w.x), w.y);
}
`,Co=`#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 fragColor;

uniform float uAspect;     // width / height
uniform float uSeed;
uniform float uFibre;      // fibre strength 0..1
uniform float uFibreCell;  // fibre cell size, frame units (height = 1)
uniform float uTooth;      // tooth strength 0..1
uniform float uToothScale; // tooth frequency, per frame height
uniform float uBlotch;     // uneven sizing 0..1
uniform float uSpeck;      // dark specks 0..1 (kraft)
${rt}
float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-9), 0.0, 1.0);
  return length(p - a - ab * t);
}

// Fibres: in each cell two short, slightly bent strands (two segments).
float fibres(vec2 p, float cell, float width, float seed) {
  vec2 g = p / cell;
  ivec2 c0 = ivec2(floor(g));
  float f = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      ivec2 c = c0 + ivec2(i, j);
      for (int k = 0; k < 2; k++) {
        float s = seed + float(k) * 17.0;
        vec2 centre = (vec2(c) + vec2(hash3(c, s), hash3(c, s + 1.0))) * cell;
        float ang = hash3(c, s + 2.0) * 6.2831853;
        float len = cell * (0.5 + 1.1 * hash3(c, s + 3.0));
        float bend = (hash3(c, s + 4.0) - 0.5) * 0.9;
        vec2 dir = vec2(cos(ang), sin(ang));
        vec2 dir2 = vec2(cos(ang + bend), sin(ang + bend));
        vec2 a = centre - dir * len * 0.5;
        vec2 b = centre + dir2 * len * 0.5;
        float d = min(segDist(p, a, centre), segDist(p, centre, b));
        float w = width * (0.6 + 0.8 * hash3(c, s + 5.0));
        f = max(f, (1.0 - smoothstep(0.0, w, d)) * (0.45 + 0.55 * hash3(c, s + 6.0)));
      }
    }
  }
  return f;
}

void main() {
  vec2 p = vUv * vec2(uAspect, 1.0);
  float sd = mod(uSeed, 997.0);
  // Tooth: three octaves of value noise, plus a broad felt mottle.
  float q = uToothScale;
  float t = vnoise(p * q, sd) * 0.5 + vnoise(p * q * 2.03, sd + 3.0) * 0.3 + vnoise(p * q * 4.1, sd + 5.0) * 0.2;
  float felt = vnoise(p * q * 0.22, sd + 9.0);
  t = mix(t, felt, 0.35);
  float fib = 0.0;
  if (uFibre > 0.001) {
    fib = max(fibres(p, uFibreCell, 0.0011, sd + 11.0), 0.7 * fibres(p, uFibreCell * 0.45, 0.0007, sd + 23.0));
  }
  float height = clamp(0.5 + uTooth * (t - 0.5) * 1.7 + uFibre * 0.32 * fib, 0.0, 1.0);
  float blotch = vnoise(p * 6.0, sd + 31.0) * 0.65 + vnoise(p * 15.0, sd + 37.0) * 0.35;
  float perm = 0.75 + 1.0 * fib * uFibre + uBlotch * (blotch - 0.5) * 0.9 + (t - 0.5) * 0.25;
  float speck = uSpeck * smoothstep(0.86, 0.97, vnoise(p * 260.0, sd + 41.0)) * step(0.6, vnoise(p * 30.0, sd + 43.0));
  fragColor = vec4(height, fib, clamp(perm, 0.15, 1.5) / 1.5, speck);
}`,Lo=`#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;
layout(location = 0) out vec4 oW;
layout(location = 1) out vec4 oS;
layout(location = 2) out vec4 oD;

#define MAX_DABS ${le}
uniform sampler2D uW;
uniform sampler2D uS;
uniform sampler2D uD;
uniform sampler2D uPaper;
uniform float uAspect;
uniform int uCount;
uniform vec4 uSeg[MAX_DABS];  // x0, y0, x1, y1 (frame units: x 0..aspect, y 0..1 up)
uniform vec4 uRad[MAX_DABS];  // r0, r1, water, pigment
uniform vec4 uMode[MAX_DABS]; // dry 0..1, softness 0..1, bristle seed, kind (0 round, 1 flat nib)
uniform vec4 uInk[MAX_DABS];  // absorbance rgb per unit amount, nib angle (radians)
${rt}
float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-12), 0.0, 1.0);
  return length(p - a - ab * t);
}

// A flat nib of half-length R along nd, swept from a to b: the parallelogram
// a ± R·nd → b ± R·nd. Signed distance (negative inside); 'along' is where
// on the nib the point falls (−1..1 — the bristles run along it).
float sdNib(vec2 p, vec2 a, vec2 b, vec2 nd, float R, out float along) {
  vec2 n = nd * R;
  float d = min(min(segDist(p, a - n, a + n), segDist(p, b - n, b + n)), min(segDist(p, a - n, b - n), segDist(p, a + n, b + n)));
  vec2 e = b - a;
  vec2 q = p - a;
  float det = e.x * n.y - e.y * n.x;
  along = clamp(dot(q, nd) / R, -1.0, 1.0);
  if (abs(det) < 1e-10) return d;
  float s = (q.x * n.y - q.y * n.x) / det;
  float w = (e.x * q.y - e.y * q.x) / det;
  along = clamp(w, -1.0, 1.0);
  return (s >= 0.0 && s <= 1.0 && abs(w) <= 1.0) ? -d : d;
}

void main() {
  vec4 W = texture(uW, vUv);
  vec4 S = texture(uS, vUv);
  vec4 D = texture(uD, vUv);
  float relief = texture(uPaper, vUv).r;
  vec2 p = vUv * vec2(uAspect, 1.0);

  for (int i = 0; i < MAX_DABS; i++) {
    if (i >= uCount) break;
    vec4 seg = uSeg[i];
    vec4 rad = uRad[i];
    vec4 mode = uMode[i];
    vec2 a = seg.xy;
    vec2 ab = seg.zw - seg.xy;
    float l2 = dot(ab, ab);
    float t = l2 > 1e-12 ? clamp(dot(p - a, ab) / l2, 0.0, 1.0) : 0.0;
    float r = max(mix(rad.x, rad.y, t), 1e-4);
    vec2 dv = p - (a + ab * t);
    float d = length(dv);
    if (d > r * 1.35) continue;
    vec2 dir = l2 > 1e-12 ? ab / sqrt(l2) : vec2(1.0, 0.0);
    vec4 ink = uInk[i];
    float soft = clamp(mode.y, 0.02, 1.0);

    float m;
    float across;
    if (mode.w > 0.5) {
      // Flat nib: thin when the stroke runs along the nib, broad across it.
      vec2 nd = vec2(cos(ink.w), sin(ink.w));
      float th = r * (0.1 + 0.06 * (vnoise(p / r * 3.0, mode.z) - 0.5));
      float sd = sdNib(p, a, seg.zw, nd, r, across) - th;
      m = 1.0 - smoothstep(-r * 0.12 * soft - 1e-4, r * 0.03, sd);
    } else {
      // Round brush. Ragged rim: the radius breathes with a little noise at the dab's scale.
      float rr = r * (1.0 + 0.16 * (vnoise(p / r * 2.2, mode.z) - 0.5));
      m = 1.0 - smoothstep(rr * (1.0 - soft), rr, d);
      across = dot(dv, vec2(-dir.y, dir.x)) / r;
    }
    if (m <= 0.0) continue;

    // Bristles: 1D noise across the stroke; a dry brush leaves gaps, and its
    // pigment only catches the tooth's peaks.
    float bristle = vnoise(vec2(across * 6.0 + mode.z, 0.0), mode.z) * 0.6 + vnoise(vec2(across * 17.0, 0.0), mode.z + 1.0) * 0.4;
    float dry = mode.x;
    float th = 0.15 + 0.35 * dry;
    // Where the bristles skip: patches along the stroke, in place on the sheet.
    float skip = smoothstep(dry * 0.3, dry * 0.3 + 0.2, vnoise(p / r * 0.8, mode.z + 5.0));
    float gaps = smoothstep(th - 0.08, th + 0.08, bristle) * mix(1.0, skip, dry);
    float tooth = smoothstep(0.25, 0.45, relief + 0.3 * (1.0 - dry));
    float wetShare = (1.0 - dry) * (1.0 - dry);

    // The brush brings the paper UP TO its own wetness and load (max, not
    // add): consecutive capsules of one stroke overlap at their joints, and
    // adding would bead the stroke there. A stroke over drier or paler ink
    // tops it up; glazes build as wet ink settles into D.
    float bristled = mix(1.0, gaps, dry);
    W.r = max(W.r, min(1.2, rad.z * m * bristled));
    // Fresh ink: the trail holds for a while before it starts to dissolve.
    W.b = max(W.b, m * step(1e-4, rad.z + rad.w));
    // Even a wet brush leaves faint streaks of its bristles along the stroke.
    float pig = rad.w * m * mix(1.0, 0.55 + 0.45 * bristle, 0.5 * (1.0 - dry));
    float addS = max(0.0, pig * wetShare * bristled - S.a);
    S += vec4(ink.rgb, 1.0) * addS;
    float addD = max(0.0, pig * smoothstep(0.1, 0.5, dry) * gaps * tooth - D.a);
    D += vec4(ink.rgb, 1.0) * addD;
  }
  oW = W;
  oS = min(S, vec4(3.0));
  oD = min(D, vec4(3.0));
}`,Bo=`#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;
layout(location = 0) out vec4 oW;
layout(location = 1) out vec4 oS;
layout(location = 2) out vec4 oD;

uniform sampler2D uW;
uniform sampler2D uS;
uniform sampler2D uD;
uniform sampler2D uPaper;
uniform vec2 uTexel;
uniform float uDt;       // seconds
uniform float uFlow;     // water mobility (already scaled to the grid)
uniform float uCarry;    // how much of the water's flux the pigment follows
uniform float uEdge;     // pigment drift towards the wet front
uniform float uMix;      // pigment mixing inside wet areas
uniform vec3 uMob;       // per-channel pigment mobility (bleed)
uniform float uEvap;     // water lost per second
uniform float uDeposit;  // settling rate
uniform float uGran;     // granulation 0..1
uniform float uLift;     // re-wetting lifts deposited pigment
uniform float uFresh;    // freshness lost per second (1 / trail hold)
uniform float uDisK;     // dissolve: share of the ink lost per second
uniform float uDisE;     // dissolve: amount lost per second (reaches zero in finite time)
uniform float uSoften;   // dissolving ink blurs into the paper (already scaled to the grid)
uniform float uRound;    // half-float rounding: 1 truncating target, 2 round-to-nearest
uniform float uFrame;    // step counter (the rounding dither's seed)
${rt}
// Half floats keep 11 significant bits. Many GPUs TRUNCATE when they store
// one, so a value nudged a little every step loses an ulp every step — the
// ink faded by itself (~4 % a second). A dither of one ulp before the store
// makes the rounding stochastic, hence unbiased.
vec4 store(vec4 v, uint salt) {
  if (uRound < 0.5) return v;
  vec4 e = floor(log2(max(abs(v), vec4(6.1035e-5))));
  uvec2 c = uvec2(gl_FragCoord.xy);
  uint h = pcg(c.x + pcg(c.y + pcg(uint(uFrame) * 3u + salt)));
  vec4 r = vec4(uvec4(h, h >> 8u, h >> 16u, h >> 24u) & 255u) / 256.0;
  if (uRound > 1.5) r -= 0.5;
  return v + sign(v) * r * exp2(e - 10.0);
}

// Lose (amount · k + e) · dt of the ink, keeping its colour; exactly zero at the end.
vec4 dissolve(vec4 v, float k, float e) {
  float a = v.a;
  if (a <= 1e-6) return vec4(0.0);
  float na = max(0.0, a - (a * k + e) * uDt);
  return v * (na / a);
}

const float H_EPS = 0.03;
const vec2 OFF[8] = vec2[8](vec2(1, 0), vec2(-1, 0), vec2(0, 1), vec2(0, -1), vec2(1, 1), vec2(-1, 1), vec2(1, -1), vec2(-1, -1));
const float WGT[8] = float[8](1.0, 1.0, 1.0, 1.0, 0.5, 0.5, 0.5, 0.5);

void main() {
  vec4 W0 = texture(uW, vUv);
  vec4 S0 = texture(uS, vUv);
  vec4 D0 = texture(uD, vUv);
  vec4 P = texture(uPaper, vUv);
  float h = W0.r;
  float perm = P.b * 1.5;
  vec4 c = S0 / max(h, H_EPS);
  vec4 mob = vec4(uMob, 1.0);

  float dh = 0.0;
  vec4 ds = vec4(0.0);
  float fresh = 0.0;
  vec4 dAvg = vec4(0.0);
  for (int k = 0; k < 8; k++) {
    vec2 uv = vUv + OFF[k] * uTexel;
    vec4 Wn = texture(uW, uv);
    vec4 Sn = texture(uS, uv);
    float hn = Wn.r;
    float kk = WGT[k] * 0.5 * (perm + Wn.g);
    // Porous-medium water flux into this cell: Δ(h²) keeps the fronts sharp.
    float hc = min(h, 1.0);
    float hnc = min(hn, 1.0);
    float f = uFlow * kk * (hnc * hnc - hc * hc);
    float wet = step(0.002, min(h, hn));
    // Pigment-only drift towards the thinner side (it piles up at the front).
    float e = uEdge * kk * (hn - h) * wet;
    float flux = f * uCarry + e;
    vec4 up = flux > 0.0 ? Sn / max(hn, H_EPS) : c;
    ds += flux * up * mob;
    ds += uMix * kk * wet * (Sn - S0);
    dh += f;
    fresh += WGT[k] * Wn.b;
    if (k < 4) dAvg += texture(uD, uv);
  }

  float h1 = clamp(h + dh * uDt - uEvap * (0.55 + 0.45 * perm) * uDt, 0.0, 1.2);
  vec4 S1 = max(S0 + ds * uDt, 0.0);

  // Settling: slow while wet, fast as the water thins, more into the valleys.
  float thin = 1.0 - smoothstep(0.0, 0.3, h1);
  float valley = 1.0 - P.r;
  float gmod = mix(1.0, 0.2 + 1.6 * valley, uGran);
  float rate = uDeposit * (0.22 + 2.6 * thin * thin) * gmod;
  vec4 dep = h1 < 0.004 ? S1 : S1 * clamp(rate * uDt, 0.0, 1.0);
  // Fresh water over dried ink lifts a little of it back into suspension.
  vec4 lift = D0 * clamp(uLift * smoothstep(0.12, 0.6, h1) * uDt, 0.0, 1.0);

  // Freshness spreads with the bloom (as far as the water goes) and runs out.
  float f1 = max(W0.b, fresh / 6.0 * 0.97 * step(0.01, h1));
  f1 = max(0.0, f1 - uFresh * uDt);
  // Then the ink dissolves: it softens into the paper and fades — first on
  // the tooth's peaks and where the sheet is most absorbent, last in the
  // valleys and the dried rims, so it soaks away unevenly, like real ink.
  float dz = 1.0 - smoothstep(0.0, 0.2, f1);
  float soak = clamp(0.5 + 0.55 * P.r + 0.6 * (perm - 0.75), 0.5, 1.5);
  vec4 D1 = D0 + dep - lift;
  D1 += (dAvg * 0.25 - D0) * clamp(uSoften * dz * uDt, 0.0, 0.25);
  vec4 S2 = S1 - dep + lift;
  float k = uDisK * dz;
  float e = uDisE * dz * soak;

  oW = store(vec4(h1, perm, f1, 1.0), 0u);
  oS = store(dissolve(clamp(S2, 0.0, 3.0), k, e), 1u);
  oD = store(dissolve(clamp(D1, 0.0, 3.0), k, e), 2u);
}`,Io=`#version 300 es
precision highp float;
out vec4 o;
void main() {
  o = vec4(1.0 + 0.75 / 1024.0);
}`,Oo=`#version 300 es
precision highp float;
uniform sampler2D uSrc;
out vec4 o;
void main() {
  o = vec4(texture(uSrc, vec2(0.5)).r > 1.0004 ? 1.0 : 0.0);
}`,No=`#version 300 es
precision highp float;
in vec2 vUv;
layout(location = 0) out vec4 oW;
layout(location = 1) out vec4 oS;
layout(location = 2) out vec4 oD;
uniform sampler2D uW;
uniform sampler2D uS;
uniform sampler2D uD;
void main() {
  oW = texture(uW, vUv);
  oS = texture(uS, vUv);
  oD = texture(uD, vUv);
}`,Xo=`#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uW;
uniform sampler2D uS;
uniform sampler2D uD;
uniform sampler2D uPaper;
uniform vec2 uPaperTexel;
uniform vec2 uSimTexel;   // one simulation cell, in uv
uniform vec3 uPaperColor;
uniform float uBody;      // 0 transparent ink (light paper) .. 1 opaque ink (dark paper)
uniform float uRelief;    // how strongly the paper's tooth is lit
uniform float uGran;      // granulation 0..1
uniform float uSheen;     // metallic ink (gold leaf, silver) 0..1
uniform float uSeed;
${rt}
const float LN100 = 4.6051702;

void main() {
  vec4 P = texture(uPaper, vUv);
  // The simulation is coarser than the screen: read it through a small warp
  // by the paper's own relief and sizing (more along the fibres), so edges
  // come out ragged and fibrous at full resolution instead of smoothly upscaled.
  vec2 warp = vec2(P.r - 0.5, P.b - 0.53) * uSimTexel * 3.0 * (1.0 + 2.0 * P.g);
  vec2 uv = vUv + warp;
  vec4 W = texture(uW, uv);
  vec4 S = texture(uS, uv);
  vec4 D = texture(uD, uv);

  // Paper: relief lit from the upper left, fibres a touch brighter, specks.
  float hx = texture(uPaper, vUv + vec2(uPaperTexel.x, 0.0)).r - texture(uPaper, vUv - vec2(uPaperTexel.x, 0.0)).r;
  float hy = texture(uPaper, vUv + vec2(0.0, uPaperTexel.y)).r - texture(uPaper, vUv - vec2(0.0, uPaperTexel.y)).r;
  float shade = (-hx * 0.7 + hy * 0.7) * uRelief;
  vec3 paper = uPaperColor * (1.0 + shade + P.g * 0.035 - P.a * 0.35 + (P.r - 0.5) * 0.04 * uRelief);
  // Wet paper reads a little darker, with a faint gloss on the lit side of the tooth.
  float wet = smoothstep(0.0, 0.45, W.r);
  paper *= 1.0 - 0.05 * wet;
  paper += wet * max(shade, 0.0) * 0.25;

  // Granulation, seen: deposited pigment heavier in the valleys.
  float gv = clamp(1.0 + uGran * (0.5 - P.r) * 2.2, 0.0, 2.5);
  vec3 ad = D.rgb * gv;
  vec3 as_ = S.rgb;
  vec3 trans = paper * exp(-(ad + as_) * LN100);

  vec3 cd = exp(-(D.rgb / max(D.a, 1e-4)) * LN100);
  vec3 cs = exp(-(S.rgb / max(S.a, 1e-4)) * LN100);
  // Metallic ink: the leaf catches the light on the tooth, with sparse glints.
  if (uSheen > 0.0) {
    float glint = step(0.992, hash3(ivec2(gl_FragCoord.xy * 0.5), uSeed + 5.0)) * (0.4 + 0.6 * P.r);
    float lit = 1.0 + uSheen * (shade * 6.0 + (P.r - 0.5) * 0.8 + glint * 0.9 - 0.12);
    cd *= lit;
    cs *= mix(1.0, lit, 0.5);
  }
  float covD = 1.0 - exp(-D.a * gv * 2.4);
  float covS = 1.0 - exp(-S.a * 2.4);
  vec3 opaque = mix(mix(paper, cd, covD), cs, covS);

  vec3 col = mix(trans, opaque, uBody);
  col += (hash3(ivec2(gl_FragCoord.xy), uSeed) - 0.5) / 255.0;
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,mo=42e5,po=75e4,vo=8,Wo=33,Go=21,qo=17.4,zo=4e3,go=.5,Ho=140,Vo=.12,$o=.25,ot=1.2,_t=Math.exp(-ot)/(1-Math.exp(-ot)),Yo=Math.log((3+_t*.5)/(_t*.5))/ot,bo=512,yt=16,jo=Math.log(100),Dt=(c,s,i=0)=>{const h=parseInt(/^#[0-9a-f]{6}$/i.test(c)?c.slice(1):"000000",16);s[i]=(h>>16&255)/255,s[i+1]=(h>>8&255)/255,s[i+2]=(h&255)/255},kt=c=>{for(let s=0;s<3;s++)c[s]=-Math.log(Math.min(1,Math.max(.01,c[s])))/jo},Ko=c=>{const s=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4;return .2126*s(c[0])+.7152*s(c[1])+.0722*s(c[2])},Qo=(c,s)=>{const[i,h,b]=[c[0],c[1],c[2]],e=Math.max(i,h,b),x=Math.min(i,h,b),l=(e+x)/2,F=e-x;let O=0;F>1e-6&&(e===i?O=((h-b)/F+6)%6:e===h?O=(b-i)/F+2:O=(i-h)/F+4),s[0]=O/6,s[1]=F<1e-6?0:F/(1-Math.abs(2*l-1)),s[2]=l},Zo=[0,8,4],Jo=(c,s,i,h)=>{const b=s*Math.min(i,1-i);for(let e=0;e<3;e++){const x=(Zo[e]+c*12)%12;h[e]=i-b*Math.max(-1,Math.min(x-3,9-x,1))}},tt=(c,s,i)=>{const h=Math.min(1,Math.max(0,(i-c)/(s-c)));return h*h*(3-2*h)},Pt=c=>{let s=c>>>0;return()=>{s=s+1831565813>>>0;let i=s;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}},er=(c,s,i,h={})=>{const b=s.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!b)return"no-webgl2";const e=b,x=!!h.reducedMotion;let l=i,F=null,O=null,k=null,T=null,w=null,C=null,m=null,v=null,g=null,L="";const S=(t,o)=>{const n=e.createShader(t);return n?(e.shaderSource(n,o),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)&&!e.isContextLost()?(console.error("[ink-wash]",e.getShaderInfoLog(n)),e.deleteShader(n),null):n):null},P=t=>{const o=S(e.VERTEX_SHADER,Uo),n=S(e.FRAGMENT_SHADER,t);if(!o||!n)return null;const r=e.createProgram();return r?(e.attachShader(r,o),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(o),e.deleteShader(n),e.getProgramParameter(r,e.LINK_STATUS)?{program:r,loc:new Map}:(e.isContextLost()||console.error("[ink-wash]",e.getProgramInfoLog(r)),null)):null},f=(t,o)=>{let n=t.loc.get(o);return n===void 0&&(n=e.getUniformLocation(t.program,o),t.loc.set(o,n)),n},N=(t,o,n)=>{const r=e.createTexture();return r?(e.bindTexture(e.TEXTURE_2D,r),n?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,o,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,o,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r):null},ne=[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2];let Te=2,Ce=0;const xo=new Float32Array(4),nt=(t,o)=>{const n=N(t,o,!0),r=N(t,o,!0),a=N(t,o,!0),d=e.createFramebuffer();if(!n||!r||!a||!d)return null;e.bindFramebuffer(e.FRAMEBUFFER,d),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,r,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT2,e.TEXTURE_2D,a,0),e.drawBuffers(ne);const u=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,null);const p={w:n,s:r,d:a,fbo:d,width:t,height:o};return u?(at(p),p):(re(p),null)},at=t=>{e.bindFramebuffer(e.FRAMEBUFFER,t.fbo);for(let o=0;o<3;o++)e.clearBufferfv(e.COLOR,o,xo);e.bindFramebuffer(e.FRAMEBUFFER,null)};function re(t){!t||e.isContextLost()||(e.deleteTexture(t.w),e.deleteTexture(t.s),e.deleteTexture(t.d),e.deleteFramebuffer(t.fbo))}const Le=(t,o)=>{const n=N(t,o,!1),r=e.createFramebuffer();if(!n||!r)return null;e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);const a=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),a?{tex:n,fbo:r,width:t,height:o}:(e.deleteTexture(n),e.deleteFramebuffer(r),null)},ae=t=>{!t||e.isContextLost()||(e.deleteTexture(t.tex),e.deleteFramebuffer(t.fbo))},Eo=()=>{const t=P(Io),o=P(Oo),n=N(1,1,!0),r=e.createFramebuffer(),a=Le(1,1);let d=2;if(t&&o&&n&&r&&a&&(e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE)){e.bindVertexArray(C),e.viewport(0,0,1,1),e.useProgram(t.program),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,a.fbo),e.useProgram(o.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),e.uniform1i(f(o,"uSrc"),0),e.drawArrays(e.TRIANGLES,0,3);const u=new Uint8Array(4);e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,u),d=u[0]>127?2:1}return e.bindFramebuffer(e.FRAMEBUFFER,null),t&&e.deleteProgram(t.program),o&&e.deleteProgram(o.program),n&&e.deleteTexture(n),r&&e.deleteFramebuffer(r),ae(a),d},Ut=()=>{if(!(e.getExtension("EXT_color_buffer_float")??e.getExtension("EXT_color_buffer_half_float")))return"no-float-targets";if(F=P(Co),O=P(Lo),k=P(Bo),T=P(No),w=P(Xo),C=e.createVertexArray(),m=v=g=null,L="",!F||!O||!k||!T||!w)return"shader-error";const o=nt(4,4);return o?(re(o),Te=Eo(),null):"no-float-targets"},Ct=()=>{for(const t of[F,O,k,T,w])t&&e.deleteProgram(t.program);e.deleteVertexArray(C)},Lt=Ut();if(Lt)return Ct(),Lt;const we=()=>e.drawArrays(e.TRIANGLES,0,3),Be=(t,o)=>{e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,o.w),e.uniform1i(f(t,"uW"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,o.s),e.uniform1i(f(t,"uS"),1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,o.d),e.uniform1i(f(t,"uD"),2)},st=(t,o)=>{e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,o.tex),e.uniform1i(f(t,"uPaper"),3)},Bt=()=>{const t=m;m=v,v=t},Mo=(t,o)=>{T&&(e.bindVertexArray(C),e.bindFramebuffer(e.FRAMEBUFFER,o.fbo),e.viewport(0,0,o.width,o.height),e.useProgram(T.program),Be(T,t),we())},It=t=>{if(!F)return;const o=Je[l.paper],n=.15+1.7*l.texture,r=F;e.bindVertexArray(C),e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.viewport(0,0,t.width,t.height),e.useProgram(r.program),e.uniform1f(f(r,"uAspect"),t.width/Math.max(1,t.height)),e.uniform1f(f(r,"uSeed"),l.seed),e.uniform1f(f(r,"uFibre"),Math.min(1.2,o.fibre*n)),e.uniform1f(f(r,"uFibreCell"),o.fibreCell),e.uniform1f(f(r,"uTooth"),Math.min(1.2,o.tooth*n)),e.uniform1f(f(r,"uToothScale"),o.toothScale),e.uniform1f(f(r,"uBlotch"),o.blotch),e.uniform1f(f(r,"uSpeck"),o.speck*Math.min(1,n)),we()};let K=1,it=1;const To=(t,o)=>{let n=Math.min(ho,o)*K,r=n*(t/Math.max(1,o));if(r*n>po){const a=Math.sqrt(po/(r*n));r*=a,n*=a}return[Math.max(16,Math.round(r)),Math.max(16,Math.round(n))]},lt=()=>{if(e.isContextLost())return;const[t,o]=To(s.width,s.height);if(m&&m.width===t&&m.height===o)return;const n=nt(t,o),r=nt(t,o);if(!n||!r){re(n),re(r);return}m&&Mo(m,n),re(m),re(v),m=n,v=r},Ot=()=>{if(e.isContextLost())return;const t=`${s.width}x${s.height}:${l.paper}:${l.seed}:${l.texture}`;g&&t===L||((!g||g.width!==s.width||g.height!==s.height)&&(ae(g),g=Le(s.width,s.height)),g&&It(g),L=t)};let z=c.getBoundingClientRect();const Ie=()=>{z=c.getBoundingClientRect();const t=Math.max(1,z.width),o=Math.max(1,z.height);let n=Math.min(window.devicePixelRatio||1,Math.min(2,Math.max(1,l.maxDpr)));t*o*n*n>mo&&(n=Math.sqrt(mo/(t*o)));const r=Math.max(1,Math.round(t*n)),a=Math.max(1,Math.round(o*n));(s.width!==r||s.height!==a)&&(s.width=r,s.height=a),it=r/a,lt(),Ot(),G=!0},E=new Float32Array(bo*yt);let X=0;const Nt=new Float32Array(le*4),Xt=new Float32Array(le*4),Wt=new Float32Array(le*4),Gt=new Float32Array(le*4),ct=new Float32Array(3),qt=new Float32Array(3),Fe=new Float32Array(3),ft=new Float32Array(3),Oe=new Float32Array(3),Ae=new Float32Array(3),ut=new Float32Array(3);let _=Pt(i.seed*7+3),ce=0,fe=0,Q=!1,ht=.05,zt=0;const ue=()=>{if(!X||!O||!m||!v||!g){X=0;return}const t=O;e.bindVertexArray(C);for(let o=0;o<X;o+=le){const n=Math.min(le,X-o);for(let r=0;r<n;r++){const a=(o+r)*yt,d=r*4;for(let u=0;u<4;u++)Nt[d+u]=E[a+u],Xt[d+u]=E[a+4+u],Wt[d+u]=E[a+8+u],Gt[d+u]=E[a+12+u]}e.bindFramebuffer(e.FRAMEBUFFER,v.fbo),e.viewport(0,0,v.width,v.height),e.useProgram(t.program),Be(t,m),st(t,g),e.uniform1f(f(t,"uAspect"),m.width/m.height),e.uniform1i(f(t,"uCount"),n),e.uniform4fv(f(t,"uSeg"),Nt),e.uniform4fv(f(t,"uRad"),Xt),e.uniform4fv(f(t,"uMode"),Wt),e.uniform4fv(f(t,"uInk"),Gt),we(),Bt()}X=0},dt=()=>(Math.max(.05,l.trail)+Yo*Math.max(.3,l.dissolve))*1e3+300,mt=(t,o,n,r,a,d,u,p,R,y,D,oe,q,U)=>{X>=bo&&ue();const M=X*yt;E[M]=t,E[M+1]=o,E[M+2]=n,E[M+3]=r,E[M+4]=a,E[M+5]=d,E[M+6]=u,E[M+7]=p,E[M+8]=R,E[M+9]=y,E[M+10]=D,E[M+11]=oe,E[M+12]=q[0],E[M+13]=q[1],E[M+14]=q[2],E[M+15]=U,X++,Q=!0;const Me=performance.now();if(u>0){const _e=Me+(1.25/Math.max(.005,ht)+.8)*1e3;_e>ce&&(ce=_e)}const Pe=Me+dt()+Math.max(0,ce-Me);Pe>fe&&(fe=Pe)};let B=!1,H=0,V=0,Ne=0,Z=0,J=0,he=1,de=0,se=1,Xe=1,Re=1,Se=0,ie=0;const pt=()=>l.size/2e3,wo=()=>l.nibAngle*Math.PI/180,vt=t=>{const o=l.palette;if(o==="single")return Fe;const n=t/Math.max(.05,l.cycle);if(o==="duo"){const d=.5-.5*Math.cos(n*Math.PI*2);for(let u=0;u<3;u++)Ae[u]=Fe[u]+(ft[u]-Fe[u])*d;return Ae}const r=Math.max(.55,Oe[1]),a=Math.min(.6,Math.max(.38,Oe[2]));return Jo((Oe[0]+n)%1,r,a,Ae),kt(Ae),Ae},Ht=(t,o,n,r,a,d,u,p)=>{const R=l,y=Math.min(.95,R.dryBrush*(tt(.35,2,J)*.85+(1-se)*.45)),D=Math.min(1.2,(.2+1*R.wetness)*(1-y)**1.5*(.5+.5*u)),oe=(.18+.95*R.pigment)*(.6+.4*se)*(.7+.3*u),q=.12+.45*R.flow*R.wetness*R.wetness*(1-y),U=R.nib==="flat";mt(t,o,n,r,U?a*1.25:a,U?d*1.25:d,D,oe,y,q,Xe,U?1:0,p,wo())},Fo=(t,o,n)=>{B=!0,H=t,V=o,Ne=n,J=0,he=1,de=0,ie=0,Xe=1+Math.floor(_()*900),Z=pt()*.18},We=(t,o,n,r=0)=>{if(!B||n-Ne>Ho&&Math.hypot(t-H,o-V)>Vo){Fo(t,o,n);return}const a=Math.hypot(t-H,o-V),d=pt();if(a<Math.max(.0012,Z*.1))return;const u=Math.max(1,n-Ne),p=l;se=Math.min(1,se+u/1e3*.7),se=Math.max(.15,se-a*(.4+.6*p.dryBrush)/(.5+1.5*p.wetness)),J+=(Math.min(8,a/(u/1e3))-J)*.35;const R=r>0?r:1-p.pressure*tt(.06,1.7,J);he+=(R-he)*.45,de+=a;const y=.18+.82*tt(0,d*5,de);let D=d*(.1+.9*he)*y;D=Z+(D-Z)*.6;const oe=vt(de);if(Ht(H,V,t,o,Z,D,he,oe),Re=(t-H)/a,Se=(o-V)/a,p.spatter>0&&J>1){const q=p.spatter*tt(1,3,J)*Math.min(1,a/(d*1.5));if(_()<q){const U=1+Math.floor(_()*3);for(let M=0;M<U;M++){const Me=D*(1.5+5*_()),Pe=D*(_()-.5)*2.4,_e=t+Re*Me-Se*Pe,lo=o+Se*Me+Re*Pe,St=D*(.07+.2*_()*_()),co=St*(1+3*_());mt(_e,lo,_e+Re*co,lo+Se*co,St,St*.6,.25*p.wetness,.9,0,.3,Xe+M,0,oe,0)}}}H=t,V=o,Ne=n,Z=D,ie=0},ye=()=>{if(!B||(B=!1,J<.35||x))return;const t=Math.min(.09,J*.03),o=3;let n=H,r=V,a=Z;const d=vt(de);for(let u=1;u<=o;u++){const p=H+Re*t*(u/o),R=V+Se*t*(u/o),y=Z*(1-u/o)*.8;Ht(n,r,p,R,a,Math.max(1e-4,y),he*.5,d),n=p,r=R,a=y}},Ao=t=>{if(!B||l.pooling<=0||(ie+=t,ie<160||ie>1400))return;const o=Math.min(1,(ie-160)/1100),n=pt(),r=Math.max(Z,n*.3),a=r+Math.max(0,n*(.55+.7*l.pooling)-r)*Math.sqrt(o),d=l;mt(H,V,H,V,a,a,(.3+.9*d.wetness)*d.pooling,(.18+.95*d.pigment)*.45,0,.6,Xe,0,vt(de),0)},Ge=t=>{if(!k||!m||!v||!g)return;const o=k,n=Je[l.paper],r=m.height/ho,a=r*r;e.bindVertexArray(C),e.bindFramebuffer(e.FRAMEBUFFER,v.fbo),e.viewport(0,0,v.width,v.height),e.useProgram(o.program),Be(o,m),st(o,g),e.uniform2f(f(o,"uTexel"),1/m.width,1/m.height),e.uniform1f(f(o,"uDt"),t),e.uniform1f(f(o,"uFlow"),(2.5+7.5*l.flow)*a),e.uniform1f(f(o,"uCarry"),.3+.6*l.edge),e.uniform1f(f(o,"uEdge"),(.04+1.1*l.edge)*a),e.uniform1f(f(o,"uMix"),(.6+3*l.flow)*a);const d=l.bleed;e.uniform3f(f(o,"uMob"),1+.65*d,1+.12*d,1-.5*d),e.uniform1f(f(o,"uEvap"),ht),e.uniform1f(f(o,"uDeposit"),1),e.uniform1f(f(o,"uGran"),l.granulation),e.uniform1f(f(o,"uLift"),.35*n.absorb);const u=ot/Math.max(.3,l.dissolve);e.uniform1f(f(o,"uFresh"),1/Math.max(.05,l.trail)),e.uniform1f(f(o,"uDisK"),u),e.uniform1f(f(o,"uDisE"),_t*u),e.uniform1f(f(o,"uSoften"),(.6+2.4*l.flow)*a*u),Ce=(Ce+1)%65536,e.uniform1f(f(o,"uRound"),Te),e.uniform1f(f(o,"uFrame"),Ce),we(),Bt()},$=()=>{!w||!m||!g||Vt(null,s.width,s.height,g)},Vt=(t,o,n,r)=>{if(!w||!m)return;const a=w,d=Je[l.paper];e.bindVertexArray(C),e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,o,n),e.useProgram(a.program),Be(a,m),st(a,r),e.uniform2f(f(a,"uPaperTexel"),1/r.width,1/r.height),e.uniform2f(f(a,"uSimTexel"),1/m.width,1/m.height),e.uniform3fv(f(a,"uPaperColor"),ut),e.uniform1f(f(a,"uBody"),zt),e.uniform1f(f(a,"uRelief"),d.relief*(.15+.8*l.texture)*(.5+.5*l.granulation)*Math.min(2,r.height/900)),e.uniform1f(f(a,"uGran"),l.granulation),e.uniform1f(f(a,"uSheen"),l.sheen),e.uniform1f(f(a,"uSeed"),7),we()},qe=()=>{m&&at(m),v&&at(v),X=0,Q=!1,ce=0,fe=0},gt=uo(i.seed),me=new Float32Array(2);let Y=!1,$t=0,bt=0,ze=0,pe=0,xt=Number.NEGATIVE_INFINITY,Yt=!1;const Ro=()=>x||l.ghost==="off"?!1:l.ghost==="intro"?!Yt&&ze<_o:!0,He=()=>Ro()?Math.max(pe,xt+Po):Number.POSITIVE_INFINITY,So=()=>{Y&&(Y=!1,ye())},yo=t=>{if(!Y){if(t<He())return;gt.plan(it),Y=!0,ee=!1,$t=t,bt=t,B=!1}let o=bt,n=!0;for(;n&&o<t;)o=Math.min(t,o+8),n=gt.sample(o-$t,me),We(me[0],me[1],o);bt=o,n||(Y=!1,ye(),ze++,pe=t+(Math.max(.05,l.trail)+.45*l.dissolve)*1e3*(.75+.5*_()))},Et=()=>{if(!m||te)return;qe();const t=uo(l.seed),o=_;_=Pt(l.seed*7+3);const n=t.plan(it),r=et*2,a=performance.now();B=!1,se=1,Ce=0;for(let p=0;p<=n+.001;p+=r*1e3)t.sample(p,me),We(me[0],me[1],a+p),ue(),Ge(r);ye(),ue();const d=$o*Math.max(.05,l.trail);for(let p=0;p<d;p+=r)Ge(r);B=!1,_=o,Q=!0;const u=performance.now();ce=u+400,fe=u+dt(),ee=!0};let ee=!1,A=0,W=0,Ve=0,$e=0,Mt=!0,Tt=document.visibilityState!=="hidden",Ye=!1,G=!0,De=!1,te=!1,j=!1,ve=16.7,je=0,Ke=0,Qe=0,ke=0,wt=0,ge=0,Ft=!1;const jt=()=>performance.now()<ce,Kt=t=>!ee&&(X>0||Y||j&&ie<1400&&l.pooling>0||Q&&t<fe+50)||t>=He()||Ft,be=()=>Mt&&Tt&&!Ye&&!te&&!De&&(!x||Ft),Do=(t,o)=>{ve+=(t-ve)*.08,je=1e3/ve,l.adaptive&&(ve>Go?(Ke++,Qe=0):ve<qo&&(Qe++,Ke=0),!(o-wt<zo)&&(Ke>45&&K>go?(K=Math.max(go,K*.8),Ke=0,ve=16.7,wt=o,lt()):Qe>600&&K<1&&(K=Math.min(1,K*1.25),Qe=0,wt=o,lt())))},At=()=>{if(Ve=0,je=0,W&&window.clearTimeout(W),W=0,!be())return;const t=He();Number.isFinite(t)&&(W=window.setTimeout(()=>{W=0,I()},Math.max(16,t-performance.now())))},Ze=t=>{if(A=0,!be()||!Kt(t)){At();return}const o=Ve?Math.min(100,t-Ve):16.7;if(Ve=t,x||ee&&t<He()){$(),A=requestAnimationFrame(Ze);return}yo(t),j&&Ao(o);const n=X>0||Y||jt();if(n){ke=0,ue(),$e+=Math.min(.1,o/1e3);let r=Math.floor($e/et);$e-=r*et,r>vo&&(r=vo,$e=0);for(let a=0;a<r;a++)Ge(et);Do(o,t)}else{if(ke+=o,ke<Wo){A=requestAnimationFrame(Ze);return}Ge(Math.min(.05,ke/1e3)),ke=0}if(Q&&t>=fe&&!n){qe(),$(),At();return}$(),A=requestAnimationFrame(Ze)},Qt=()=>{te||De||((!Q||x)&&(!Q||!ee)&&Et(),ue(),$())};function I(){A||De||te||(be()?Kt(performance.now())||G?(G=!1,W&&window.clearTimeout(W),W=0,$(),A=requestAnimationFrame(Ze)):At():G&&Mt&&Tt&&(G=!1,Qt()))}const xe=new Float32Array(2),Zt=(t,o,n)=>{const r=Math.max(1,z.height);n[0]=(t-z.left)/r,n[1]=1-(o-z.top)/r},ko=t=>t instanceof Element&&!!t.closest("[data-no-ink]"),Rt=t=>{if(x||te||Ye||t.pointerType==="touch"&&!j)return;if(ko(t.target)){j&&ye(),j=!1;return}Y&&So(),ee=!1,Yt=!0,xt=performance.now(),j||(j=!0,B=!1);const o=t.pointerType==="pen"&&t.buttons>0,n=typeof t.getCoalescedEvents=="function"?t.getCoalescedEvents():null;if(n&&n.length>1)for(let r=0;r<n.length;r++){const a=n[r];Zt(a.clientX,a.clientY,xe),We(xe[0],xe[1],a.timeStamp,o?a.pressure:0)}else Zt(t.clientX,t.clientY,xe),We(xe[0],xe[1],t.timeStamp,o?t.pressure:0);I()},Jt=t=>{t.pointerType!=="touch"||x||te||(z=c.getBoundingClientRect(),j=!0,B=!1,Rt(t))},eo=()=>{z=c.getBoundingClientRect()},Ee=t=>{t.type==="pointerup"&&t.pointerType!=="touch"||j&&(j=!1,xt=performance.now(),ye(),I())},to=()=>{z=c.getBoundingClientRect()};c.addEventListener("pointerenter",eo),c.addEventListener("pointerdown",Jt),c.addEventListener("pointermove",Rt),c.addEventListener("pointerup",Ee),c.addEventListener("pointercancel",Ee),c.addEventListener("pointerleave",Ee),window.addEventListener("scroll",to,{passive:!0,capture:!0});const oo=new ResizeObserver(()=>{Ie(),(x||Ye)&&(G=!0),I()});oo.observe(c);const ro=new IntersectionObserver(t=>{Mt=t.some(o=>o.isIntersecting),z=c.getBoundingClientRect(),I()},{rootMargin:"64px"});ro.observe(c);const no=()=>{Tt=document.visibilityState!=="hidden",I()};document.addEventListener("visibilitychange",no);const ao=()=>{Dt(l.ink,ct),Dt(l.accent,qt),Qo(ct,Oe),Fe.set(ct),kt(Fe),ft.set(qt),kt(ft),Dt(l.paperColor,ut),zt=Math.min(1,Math.max(0,(.3-Ko(ut))/.2));const t=Je[l.paper];ht=(.3+1.6*l.drying*l.drying)*t.absorb};ao();const so=t=>{t.preventDefault(),te=!0,A&&cancelAnimationFrame(A),A=0,je=0},io=()=>{te=!1,!Ut()&&(Ie(),qe(),ee=!1,Y=!1,B=!1,pe=performance.now()+300,G=!0,I())};return s.addEventListener("webglcontextlost",so),s.addEventListener("webglcontextrestored",io),Ie(),pe=performance.now()+350,I(),{setSettings:t=>{const o=l;l=t,ao(),t.maxDpr!==o.maxDpr||t.adaptive!==o.adaptive?(K=1,Ie()):(t.paper!==o.paper||t.seed!==o.seed||t.texture!==o.texture)&&Ot(),t.ghost!==o.ghost&&(ze=0),!be()&&ee&&(ge&&window.clearTimeout(ge),ge=window.setTimeout(()=>{ge=0,!(De||te||be())&&(Et(),$())},160)),G=!0,!A&&!e.isContextLost()&&$(),I()},setPaused:t=>{Ye=t,t&&A&&(cancelAnimationFrame(A),A=0),G=!0,I()},replay:()=>{qe(),ee=!1,Y=!1,B=!1,ze=0,gt.reset(l.seed),_=Pt(l.seed*7+3),pe=performance.now()+250,G=!0,be()?$():Qt(),I()},still:()=>{Et(),$(),pe=performance.now()+dt()},setRecording:t=>{Ft=t,G=!0,I()},isClean:()=>!Q,capture:t=>{if(!m||e.isContextLost())return null;ue();const o=c.getBoundingClientRect(),n=Math.min(4096,e.getParameter(e.MAX_TEXTURE_SIZE));let r=Math.max(1,Math.round(o.width*t)),a=Math.max(1,Math.round(o.height*t));const d=Math.min(1,n/Math.max(r,a));r=Math.max(1,Math.floor(r*d)),a=Math.max(1,Math.floor(a*d));const u=Le(r,a),p=Le(r,a);if(!u||!p)return ae(u),ae(p),null;It(u),Vt(p.fbo,r,a,u);const R=new Uint8Array(r*a*4);e.bindFramebuffer(e.FRAMEBUFFER,p.fbo),e.readPixels(0,0,r,a,e.RGBA,e.UNSIGNED_BYTE,R),e.bindFramebuffer(e.FRAMEBUFFER,null),ae(u),ae(p);const y=document.createElement("canvas");y.width=r,y.height=a;const D=y.getContext("2d");if(!D)return null;const oe=D.createImageData(r,a),q=r*4;for(let U=0;U<a;U++)oe.data.set(R.subarray((a-1-U)*q,(a-U)*q),U*q);return D.putImageData(oe,0,0),$(),y},stats:()=>({fps:A?Math.round(je):0,simWidth:m?.width??0,simHeight:m?.height??0,adapt:K,state:Q?jt()?"wet":"dissolving":"clean"}),dispose:()=>{De=!0,A&&cancelAnimationFrame(A),A=0,W&&window.clearTimeout(W),W=0,ge&&window.clearTimeout(ge),oo.disconnect(),ro.disconnect(),document.removeEventListener("visibilitychange",no),window.removeEventListener("scroll",to,{capture:!0}),c.removeEventListener("pointerenter",eo),c.removeEventListener("pointerdown",Jt),c.removeEventListener("pointermove",Rt),c.removeEventListener("pointerup",Ee),c.removeEventListener("pointercancel",Ee),c.removeEventListener("pointerleave",Ee),s.removeEventListener("webglcontextlost",so),s.removeEventListener("webglcontextrestored",io),!e.isContextLost()&&(re(m),re(v),ae(g),Ct())}}},tr="round",or=40,rr=35,nr=.65,ar=.7,sr=.25,ir="single",lr="#d9b45a",cr="#cf3a1f",fr=1.5,ur=.75,hr=.85,dr=.45,mr=.5,pr=.35,vr=.3,gr=.6,br=.6,xr=.2,Er=1.8,Mr=4,Tr="black",wr="#111013",Fr=.65,Ar=18,Rr="idle",Sr=2,yr=!0,Ue={nib:tr,size:or,nibAngle:rr,pressure:nr,dryBrush:ar,spatter:sr,palette:ir,ink:lr,accent:cr,cycle:fr,pigment:ur,sheen:hr,wetness:dr,flow:mr,drying:pr,pooling:vr,edge:gr,granulation:br,bleed:xr,trail:Er,dissolve:Mr,paper:Tr,paperColor:wr,texture:Fr,seed:Ar,ghost:Rr,maxDpr:Sr,adaptive:yr},Dr=c=>({...Ue,ink:c.cores?c.cores[3]:Ue.ink,accent:c.cores?c.cores[4]:Ue.accent,paperColor:c.cores?c.cores[0]:Ue.paperColor,maxDpr:c.fraco?1:Ue.maxDpr});function Ir(c,s,i){let h=null,b=null,e=null;function x(l){const F=Dr(l);if(s.style.background=F.paperColor,h&&e===!!l.parado){h.setSettings(F);return}h&&(h.dispose(),b.remove()),e=!!l.parado,b=document.createElement("canvas"),b.style.cssText="display:block;width:100%;height:100%",s.appendChild(b),h=er(c,b,F,{reducedMotion:e}),typeof h=="string"&&(b.remove(),h=null)}return x(i),{mudar:x,parar(){h&&h.dispose(),b&&b.remove(),s.style.background=""}}}export{Ir as montar};
