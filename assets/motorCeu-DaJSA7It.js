const Do=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,_e=`
uniform vec2 uResolution;   // render-target px
uniform float uFrame;       // 1 = the narrow framing, 2 = the classic wide one
uniform vec2 uParallax;     // pointer offset for the 2D scenes, in view units
vec2 viewRes() { return uResolution / uFrame; }
vec2 viewCoord() { return gl_FragCoord.xy; }
`,ko=`#version 300 es
precision highp float;
out vec4 fragColor;
${_e}
uniform vec3 skyColor;
uniform vec3 cloudColor;
uniform vec3 cloudShadowColor;
uniform vec3 sunColor;
uniform vec3 sunlightColor;
uniform vec3 sunGlareColor;

uniform vec3 uSunDir;       // the light: the sun, or the moon at night
uniform mat3 uCamera;       // setCamera(ro, ta, 0), built on the CPU
uniform vec3 uOrigin;       // ro
uniform vec3 uDrift;        // speed * (time + start offset), integrated
uniform float uCover;       // + to the density offset (0 = default)
uniform float uDensity;     // default 0.4
uniform float uLayer;       // the cloud deck's height offset (0 = default)
uniform float uThickness;   // slab depth under the deck (large = an endless half-space)
uniform float uHaze;        // x the default 0.003 distance fog
uniform float uSteps;       // x the default 20/25/30/40 march steps
uniform float uNight;       // 0 day .. 1 night: lowers the sky's lift
uniform float uHorizon;     // horizon glow + the lower sky's lift (0 = off)
uniform float uSunDisc;     // a drawn disc takes over from the broad glow (0 = glow only)
uniform float uLining;      // silver lining — forward-scattered light on thin cloud (0 = off)
uniform float uStreaks;     // cirrus: the noise drawn out along the wind (0 = off)
uniform vec2 uWindDir;      // the drift's direction on the ground plane (unit)

float gPhase;               // forward-scattering lobe towards the light

// Volumetric clouds. It performs level of detail (LOD) for faster rendering
float hash(float p) {
  p = fract(p * 0.011);
  p *= (p + 7.5);
  p *= (p + p);
  return fract(p);
}

float noise( vec3 x ){
    // The noise function returns a value in the range -1.0f -> 1.0f
    vec3 p = floor(x);
    vec3 f = fract(x);
    f       = f*f*(3.0-2.0*f);
    float n = p.x + p.y*57.0 + 113.0*p.z;
    return mix(mix(mix( hash(n+0.0  ), hash(n+1.0  ),f.x),
                   mix( hash(n+57.0 ), hash(n+58.0 ),f.x),f.y),
               mix(mix( hash(n+113.0), hash(n+114.0),f.x),
                   mix( hash(n+170.0), hash(n+171.0),f.x),f.y),f.z);
}

// The classic clamp( 1.5 - p.y - 2.0 + 1.75*f, 0.0, 1.0 ), plus cover, a deck
// height and a slab floor. The floor billows with the same noise, so a deck
// seen from below has a lumpy underside, not a ceiling (deep slab = the classic look).
float shape( in vec3 p, float f ){
    float y = p.y - uLayer;
    float d = clamp( 1.5 - y - 2.0 + uCover + 1.75*f, 0.0, 1.0 );
    return d * clamp( (y + uThickness) * 2.0 + (f - 0.5) * 3.0, 0.0, 1.0 );
}

// Cirrus: squeeze the noise along the wind and stretch it across, so the
// cells become long wisps (identity at 0 — plain isotropic noise).
vec3 streak( in vec3 q ){
    if (uStreaks <= 0.0) return q;
    vec2 w = uWindDir;
    float a = dot(q.xz, w);
    float b = dot(q.xz, vec2(-w.y, w.x));
    a *= 1.0 - 0.88*uStreaks;
    b *= 1.0 + 0.6*uStreaks;
    return vec3(a*w.x - b*w.y, q.y*(1.0 + 1.5*uStreaks), a*w.y + b*w.x);
}

float map5( in vec3 p ){
    vec3 q = streak(p - uDrift);
    float f;
    f  = 0.50000*noise( q ); q = q*2.02;
    f += 0.25000*noise( q ); q = q*2.03;
    f += 0.12500*noise( q ); q = q*2.01;
    f += 0.06250*noise( q ); q = q*2.02;
    f += 0.03125*noise( q );
    return shape( p, f );
}
float map4( in vec3 p ){
    vec3 q = streak(p - uDrift);
    float f;
    f  = 0.50000*noise( q ); q = q*2.02;
    f += 0.25000*noise( q ); q = q*2.03;
    f += 0.12500*noise( q ); q = q*2.01;
    f += 0.06250*noise( q );
    return shape( p, f );
}
float map3( in vec3 p ){
    vec3 q = streak(p - uDrift);
    float f;
    f  = 0.50000*noise( q ); q = q*2.02;
    f += 0.25000*noise( q ); q = q*2.03;
    f += 0.12500*noise( q );
    return shape( p, f );
}
float map2( in vec3 p ){
    vec3 q = streak(p - uDrift);
    float f;
    f  = 0.50000*noise( q ); q = q*2.02;
    f += 0.25000*noise( q );
    return shape( p, f );
}

vec4 integrate( in vec4 sum, in float dif, in float den, in vec3 bgcol, in float t ){
    // lighting
    vec3 lin = cloudColor*1.4 + sunlightColor*dif;
    vec4 col = vec4( mix( vec3(1.0,0.95,0.8), cloudShadowColor, den ), den );
    col.xyz *= lin;
    // silver lining: thin cloud towards the light scatters it forward — the
    // bright rims round a sun (or moon) behind the clouds
    float thin = 1.0 - den;
    col.xyz += uLining * sunColor * gPhase * thin * (0.3 + 0.7*thin) * (0.35 + 0.65*dif);
    col.xyz = mix( col.xyz, bgcol, 1.0-exp(-0.003*uHaze*t*t) );
    // front to back blending
    col.a *= uDensity;
    col.rgb *= col.a;
    return sum + col*(1.0-sum.a);
}

// The classic march breaks when y leaves [-3, 2]; here only when the ray is leaving the
// deck for good, so a camera above (or under) the clouds still reaches them.
// The bounds are also clipped to where shape() can be non-zero at all — the
// noise f stays under 1, so nothing lies above layer + 1.25 + cover or under
// layer - thickness - 0.75 — which ends a ray through a thin deck (cumulus,
// cirrus, a ceiling) as soon as it is out, instead of marching on through
// empty sky. For the default deck the result is the same picture.
float gTop;                 // highest y a cloud can reach
float gBottom;              // lowest
#define LEAVING(pos) ((pos.y < gBottom && rd.y <= 0.0) || (pos.y > gTop && rd.y >= 0.0))
#define MARCH(STEPS,MAPLOD) for(int i=0; i<int(float(STEPS)*uSteps); i++) { vec3  pos = ro + t*rd; if( LEAVING(pos) || sum.a > 0.99 ) break; float den = MAPLOD( pos ); if( den>0.01 ) { float dif = clamp((den - MAPLOD(pos+0.3*uSunDir))/0.6, 0.0, 1.0 ); sum = integrate( sum, dif, den, bgcol, t ); } t += max(0.075,0.02*t) / uSteps; }

vec4 raymarch( in vec3 ro, in vec3 rd, in vec3 bgcol ){
    vec4 sum = vec4(0.0);

    gTop = min(2.0 + max(uLayer, 0.0), uLayer + 1.25 + max(uCover, 0.0));
    gBottom = max(-3.0 + uLayer, uLayer - uThickness - 0.75);
    // A camera outside the deck starts where its ray enters it.
    float t = 0.0;
    if (ro.y > gTop && rd.y < 0.0) t = (gTop - ro.y) / rd.y;
    else if (ro.y < gBottom && rd.y > 0.0) t = (gBottom - ro.y) / rd.y;

    MARCH(20,map5);
    MARCH(25,map4);
    MARCH(30,map3);
    MARCH(40,map2);

    return clamp( sum, 0.0, 1.0 );
}

vec4 render( in vec3 ro, in vec3 rd, in vec2 p ){
    // background sky
    float sun = clamp( dot(uSunDir,rd), 0.0, 1.0 );
    // two Henyey-Greenstein lobes (g 0.85 and 0.4), tamed to stay in range
    float mu = dot(uSunDir, rd);
    float h1 = 0.2775 / pow(1.7225 - 1.7*mu, 1.5);
    float h2 = 0.84 / pow(1.16 - 0.8*mu, 1.5);
    gPhase = min(0.06*h1 + 0.12*h2, 2.2);
    float day = 1.0 - uNight;
    vec3 col = skyColor - rd.y*0.2*vec3(1.0,0.5,1.0)*(0.3 + 0.7*day) + 0.15*0.5*(0.15 + 0.85*day);
    // The broad glow stands in for a sun; with a disc (and its halo, drawn in
    // the composite) it steps back, so the disc isn't lost in a white-out
    float glow = 1.0 - 0.55*clamp(uSunDisc, 0.0, 1.0);
    col += 0.2*sunColor*pow( sun, 8.0 )*glow;
    // horizon glow, warmest towards the light
    col += uHorizon*sunGlareColor*pow( 1.0 - clamp(abs(rd.y), 0.0, 1.0), 6.0 )*(0.35 + 0.65*sun*sun);
    // the lower sky lifts towards the horizon — paler and lighter, as air
    // scatters more light low down; faint at night
    float low = pow( 1.0 - clamp(rd.y, 0.0, 1.0), 4.0 );
    col = mix( col, mix(skyColor, vec3(1.0), 0.6) + 0.06, clamp(uHorizon, 0.0, 1.0)*0.7*low*(0.2 + 0.8*day) );
    // (the sun / moon disc and its halo are drawn crisp, at full size, in
    // the composite pass — behind the clouds' coverage)

    // clouds
    vec4 res = raymarch( ro, rd, col );
    col = col*(1.0-res.w) + res.xyz;

    // sun glare
    col += 0.2*sunGlareColor*pow( sun, 3.0 )*glow;

    return vec4( col, res.w );
}

void main(){
    vec2 R = viewRes();
    vec2 p = (-R + 2.0*viewCoord())/ R.y;
    vec3 rd = uCamera * normalize( vec3(p.xy,1.5) );
    fragColor = render( uOrigin, rd, p );
}
`,Po=`#version 300 es
precision highp float;
out vec4 fragColor;
${_e}
uniform sampler2D iTex;
uniform vec3 skyColor;
uniform vec3 cloudColor;    // the tool's cloud-shadow slot
uniform vec3 lightColor;    // the tool's sunlight slot
uniform vec3 sunColor;
uniform vec3 sunGlareColor;
uniform vec3 uSunDir;
uniform mat3 uCamera;
uniform vec2 uFlow;         // p.xz += time*0.5*speed, integrated + turned by the wind
uniform float uSway;        // sin(time*0.25*speed)*0.25, integrated
uniform float uCover;       // 0 = default
uniform float uDensity;     // default 0.4
uniform float uLayer;       // 0 = default
uniform float uTilt;        // 0 = the horizon at 0.65
uniform float uNight;
uniform float uSunDisc;     // a drawn disc takes over from the broad glow (0 = glow only)
uniform float uHorizon;     // the lower sky's lift towards the horizon (0 = off)

// The base tap: texture(iTex, fract((s*p.zw + ceil(s*p.x)) / 200.0)).y / (s += s) * 4.0.
// Read at an explicit mip — the screen footprint of the continuous part
// (p.zw moves 0.05·t/R.y per pixel, ×s, ×256 texels) — because the implicit
// derivatives jump at every fract() wrap and ceil() step and dropped those
// pixels to the coarsest mip: a speckled mesh in thin cloud.
// \`lod\` is the first octave's; each octave doubles s: +1.
float tap(vec4 p, inout float s, float lod){
  return textureLod(iTex, (s*p.zw + ceil(s*p.x)) / 200.0, lod).y / (s += s) * 4.0;
}
// Interleaved gradient noise: an even per-pixel step jitter.
// A sin(dot(coord, coord)) jitter rings into a moiré mesh at a reduced
// render scale; same amplitude (± half a step), no structure.
float ign(vec2 c){ return fract(52.9829189 * fract(dot(c, vec2(0.06711056, 0.00583715)))); }

void main(){
    vec2 coord = viewCoord() + uParallax * uResolution.y;
    vec2 R = viewRes();
    vec4 p, d = vec4(0.8, 0, coord / R.y - 0.65 - vec2(0.0, uTilt));
    float day = 1.0 - uNight;
    // sky gradient; a horizon lift also eases how dark the zenith gets, so
    // the sky reads as a gradient down to a bright horizon, not a black
    // cap over it (0 = off)
    vec3 out1 = skyColor - d.w * (0.3 + 0.7*day) * (1.0 - 0.55*clamp(uHorizon, 0.0, 1.0));
    // the sun in this scene's frame: x forward, z right, w up
    vec3 rd = uCamera * normalize(vec3(d.z, d.w, 0.8));
    float sun = clamp(dot(uSunDir, rd), 0.0, 1.0);
    float glow = 1.0 - 0.55*clamp(uSunDisc, 0.0, 1.0);
    out1 += 0.2*sunColor*pow(sun, 8.0)*glow;
    // the lower sky lifts towards the horizon — paler and lighter;
    // d.w is 0 on the horizon line, faint at night
    float low = exp(-max(d.w, 0.0) * 3.0);
    out1 = mix(out1, mix(skyColor, vec3(1.0), 0.6) + 0.06, clamp(uHorizon, 0.0, 1.0)*0.75*low*(0.2 + 0.8*day));
    vec3 sky = out1;
    float foot = log2(0.05 * 256.0 / (200.0 * R.y)); // + log2(t·s): the mip
    float s, f, t = 200.0 + (2.0*ign(gl_FragCoord.xy) - 1.0);
    const float MAX_ITER = 100.0;
    for (float i = 1.0; i <= MAX_ITER; i += 1.0) {
      t -= 2.0; if (t < 0.0) { break; } // march step
      p = 0.05 * t * d;
      p.xz += uFlow; // movement through space
      p.x += uSway;
      s = 2.0;
      f = p.w + 1.0 - uLayer - uCover;
      float lod = foot + log2(t) + 1.0; // s = 2
      f -= tap(p, s, lod); f -= tap(p, s, lod + 1.0); f -= tap(p, s, lod + 2.0); f -= tap(p, s, lod + 3.0);
      if (f < 0.0) {
        vec3 cloudColorShading = mix(lightColor, cloudColor, -f);
        out1 = mix(out1, cloudColorShading, -f * uDensity);
      }
    }
    // coverage before the glare, so the glow round the sun isn't read as cloud
    float cover = clamp(length(out1 - sky) * 2.5, 0.0, 1.0);
    out1 += 0.2*sunGlareColor*pow(sun, 3.0)*glow;
    fragColor = vec4(out1, cover);
}
`,Fo=`#version 300 es
precision highp float;
out vec4 fragColor;
${_e}
uniform float blurFactor;
uniform vec3 baseColor;
uniform vec3 lowlightColor;
uniform vec3 midtoneColor;
uniform vec3 highlightColor;
uniform float zoom;
uniform vec2 uFlow;         // dir * time, integrated
uniform float uWind;        // turns the field, so the flow turns with it

float random (in vec2 _st) {
  return fract(sin(dot(_st.xy,
                     vec2(0.129898,0.78233)))*
        437.585453123);
}

// 2D value noise, smoothstep-interpolated
float noise (in vec2 _st) {
  vec2 i = floor(_st);
  vec2 f = fract(_st);

  // Four corners in 2D of a tile
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(a, b, u.x) +
          (c - a)* u.y * (1.0 - u.x) +
          (d - b) * u.x * u.y;
}

#define NUM_OCTAVES 6

float fbm ( in vec2 _st) {
  float v = 0.0;
  float a = blurFactor;
  vec2 shift = vec2(100.0);
  // Rotate to reduce axial bias
  mat2 rot = mat2(cos(0.5), sin(0.5),
                  -sin(0.5), cos(0.50));
  for (int i = 0; i < NUM_OCTAVES; ++i) {
      v += a * noise(_st);
      _st = rot * _st * 2.0 + shift;
      a *= (1. - blurFactor);
  }
  return v;
}

void main() {
  vec2 R = viewRes();
  vec2 st = (viewCoord() + uParallax * uResolution.y) / R.xy*3.;
  st.x *= 0.7 * R.x / R.y ; // Still keep it more landscape than square
  st *= zoom;
  float cw = cos(uWind), sw = sin(uWind);
  st = mat2(cw, sw, -sw, cw) * st;

  vec3 color = vec3(0.0);

  vec2 q = vec2(0.);
  q.x = fbm( st + 0.00*uFlow.x);
  q.y = fbm( st + vec2(1.0));

  vec2 r = vec2(0.);
  r.x = fbm( st + 1.0*q + vec2(1.7,9.2)+ uFlow.x );
  r.y = fbm( st + 1.0*q + vec2(8.3,2.8)+ uFlow.y);

  float f = fbm(st+r);

  color = mix(baseColor,
              lowlightColor,
              clamp((f*f)*4.0,0.0,1.0));

  color = mix(color,
              midtoneColor,
              clamp(length(q),0.0,1.0));

  color = mix(color,
              highlightColor,
              clamp(length(r.x),0.0,1.0));

  vec3 finalColor = mix(baseColor, color, f*f*f+.6*f*f+.5*f);
  fragColor = vec4(finalColor, 1.0);
}
`,zo=`#version 300 es
precision highp float;
out vec4 fragColor;
uniform sampler2D uSceneA;
uniform sampler2D uSceneB;
uniform float uMix;         // 0 = A, 1 = B
uniform float uSoftA;       // 1 = smooth that scene's per-pixel step jitter (CLOUDS2)
uniform float uSoftB;
uniform vec2 uResolution;   // output px
uniform float uFrame;
uniform mat3 uCamera;
uniform float uStars;       // stars x night
uniform int uRayMode;       // 0 = no sky rays (fog), 1 = CLOUDS' camera, 2 = CLOUDS2's
uniform float uTilt;        // CLOUDS2's horizon shift
uniform vec2 uParallax;     // CLOUDS2's pointer offset
uniform float uGrain;
uniform float uTime;
uniform vec3 uSunDir;       // the light: the sun, or the moon at night
uniform float uSunCos;      // cos of the disc's angular radius
uniform vec3 uSunColor;
uniform vec3 uGlareColor;
uniform float uDisc;        // disc strength (0 = no disc)
uniform float uHalo;        // the bloom round the disc
uniform float uNight;       // 0 = the sun .. 1 = the moon
uniform float uMoonPhase;   // 0 = full .. 1 = a thin crescent

float h21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float h31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float stars(vec3 rd) {
  float acc = 0.0;
  for (int layer = 0; layer < 3; layer++) {
    float scale = layer == 0 ? 90.0 : layer == 1 ? 190.0 : 330.0;
    vec3 p = rd * scale;
    vec3 c = floor(p);
    vec3 f = fract(p) - 0.5;
    float h = h31(c + float(layer) * 17.0);
    if (h > (layer == 0 ? 0.968 : layer == 1 ? 0.952 : 0.93)) {
      vec3 o = vec3(h31(c + 3.1), h31(c + 7.7), h31(c + 11.3)) - 0.5;
      float d = length(f - o * 0.6);
      float size = layer == 0 ? 0.17 : layer == 1 ? 0.11 : 0.08;
      float tw = 0.65 + 0.35 * sin(uTime * (1.0 + h * 3.0) + h * 40.0);
      acc += smoothstep(size, 0.0, d) * tw * (layer == 0 ? 1.0 : layer == 1 ? 0.6 : 0.35) * (0.4 + 0.6 * fract(h * 91.0));
    }
  }
  return acc;
}

// Value noise + fbm for the moon's maria and highlands.
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.5;
  }
  return v;
}

// The moon on its unit disc: rgb = its light, a = how much of the sky it hides.
vec4 moon(vec2 uv, float aa) {
  float r = length(uv);
  float edge = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
  if (edge <= 0.0) return vec4(0.0);
  vec3 n = vec3(uv, sqrt(max(0.0, 1.0 - r * r)));
  // Surface features on the sphere, foreshortened towards the limb.
  vec2 s = n.xy / (0.55 + 0.45 * n.z);
  float m = fbm(s * 1.35 + vec2(4.2, 1.7));
  float maria = smoothstep(0.47, 0.62, m);
  float high = fbm(s * 4.0 + 9.3);
  float rays = smoothstep(0.62, 0.86, vnoise(s * 4.5 + 3.0)) * (1.0 - maria);
  float albedo = mix(1.0, 0.52, maria) * (0.84 + 0.22 * high) + 0.1 * rays;
  // Phase: the sun lights it from below-right, past the terminator only earthshine.
  float a = uMoonPhase * 2.7;
  vec3 L = normalize(vec3(sin(a) * 0.92, -sin(a) * 0.38, cos(a)));
  float lit = smoothstep(-0.06, 0.1, dot(n, L));
  // Nearly flat to the limb (Lommel-Seeliger), a touch of darkening at it.
  float limb = 0.74 + 0.26 * pow(n.z, 0.6);
  vec3 tint = mix(vec3(1.0, 0.97, 0.9), uSunColor, 0.22);
  vec3 lightCol = tint * albedo * (lit * limb * 0.88 + 0.03 * (1.0 - lit));
  return vec4(lightCol, edge);
}

// CLOUDS2's step jitter is per scene pixel; a 3×3 tent (four bilinear taps
// half a texel off) melts it into the soft cloud instead of a visible hatch.
vec4 sceneTap(sampler2D tex, vec2 uv, float soft) {
  if (soft < 0.5) return texture(tex, uv);
  vec2 o = 0.5 / vec2(textureSize(tex, 0));
  return 0.25 * (texture(tex, uv + vec2(o.x, o.y)) + texture(tex, uv + vec2(-o.x, o.y))
               + texture(tex, uv + vec2(o.x, -o.y)) + texture(tex, uv - o));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec4 a = sceneTap(uSceneA, uv, uSoftA);
  vec4 b = uMix > 0.0 ? sceneTap(uSceneB, uv, uSoftB) : a;
  vec4 s = mix(a, b, uMix);
  vec3 col = s.rgb;
  float cover = clamp(s.a, 0.0, 1.0);

  if (uRayMode > 0 && (uStars > 0.001 || uDisc > 0.001 || uHalo > 0.001)) {
    vec2 R = uResolution / uFrame;
    vec2 p;
    float focal;
    if (uRayMode == 1) {
      p = (-R + 2.0 * gl_FragCoord.xy) / R.y;
      focal = 1.5;
    } else {
      p = (gl_FragCoord.xy + uParallax * uResolution.y) / R.y - 0.65 - vec2(0.0, uTilt);
      focal = 0.8;
    }
    vec3 rd = uCamera * normalize(vec3(p, focal));
    float above = smoothstep(-0.004, 0.012, rd.y);
    float moonness = smoothstep(0.3, 0.7, uNight);
    float hide = 0.0; // how much of the stars the disc covers

    // The light projected through the camera: round on screen whatever the
    // lens (the off-axis classic framing would stretch an angular disc).
    vec3 v = transpose(uCamera) * uSunDir;
    if (v.z > 0.0) {
      vec2 c = v.xy / v.z * focal;
      float rad = focal * sqrt(1.0 - uSunCos * uSunCos) / max(uSunCos, 1e-3);
      float dp = length(p - c);
      float d = dp / rad;
      float px = 2.0 / R.y;             // one output pixel in p units
      float clear = 1.0 - cover;
      // The disc first, over the sky as it is; then the halo round it.
      if (uDisc > 0.001 && d < 1.3) {
        float show = uDisc * pow(clear, 1.5) * above;
        // The sun: a white-hot core, the hour's colour at a darkened limb.
        float aaS = max(px / rad * 1.5, 0.05);
        float sunCore = 1.0 - smoothstep(1.0 - aaS, 1.0 + aaS, d);
        float mu = sqrt(max(0.0, 1.0 - d * d));
        vec3 sunCol = mix(uSunColor, vec3(1.0, 0.99, 0.96), 0.6 + 0.4 * mu) * (0.9 + 0.1 * mu) * 1.12;
        vec3 sunPix = mix(col, max(col, sunCol), sunCore);
        // The moon: crisp, at full resolution; its dark side hides the sky.
        vec4 mo = moon((p - c) / rad, max(px / rad * 1.2, 0.012));
        vec3 moonPix = mix(col, col * 0.35 + mo.rgb, mo.a);
        col = mix(col, mix(sunPix, moonPix, moonness), show);
        hide = mix(sunCore, mo.a, moonness) * show;
      }
      // Halo: a tight corona in disc radii and a wide angular bloom; it
      // reaches through cloud (lit cloud glows), the disc only through gaps.
      float corona = exp(-max(d - 1.0, 0.0) * mix(1.5, 1.05, moonness));
      float bloom = exp(-dp * mix(3.0, 2.6, moonness));
      float veil = exp(-dp * 0.85);
      vec3 sunHalo = uSunColor * (0.3 * corona + 0.18 * bloom) + uGlareColor * 0.1 * veil;
      vec3 moonHalo = mix(uSunColor, vec3(0.72, 0.82, 1.0), 0.5) * (0.32 * corona + 0.11 * bloom + 0.04 * veil);
      vec3 halo = uHalo * mix(sunHalo, moonHalo, moonness) * mix(1.0, 0.5, cover) * mix(0.35, 1.0, above);
      halo *= 1.0 - hide * moonness;
      col = 1.0 - (1.0 - col) * (1.0 - clamp(halo, 0.0, 1.0));
    }

    if (uStars > 0.001) {
      float sky = smoothstep(0.0, 0.12, rd.y) * (1.0 - cover) * (1.0 - hide);
      col += vec3(0.9, 0.94, 1.0) * stars(rd) * 1.6 * uStars * sky;
    }
  }

  float n = h21(gl_FragCoord.xy + fract(uTime * 7.31) * 517.0) - 0.5;
  col += n * (uGrain + 1.0 / 255.0);
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,K=["sky","cloud","shadow","sun","glare","sunlight"],De=68,Lo=24,le=n=>De*Math.sin(Math.PI*(n-6)/12),ke=(n,l,c)=>{const h=Math.min(1,Math.max(0,(c-n)/(l-n)));return h*h*(3-2*h)},Pe=n=>ke(-1.5,-14,n),uo=n=>{const l=le(n),c=Pe(l);return l*(1-c)+Lo*c},ie={sky:"#0a1730",cloud:"#151f38",shadow:"#03060d",sun:"#dfe6ff",glare:"#2a3d6e",sunlight:"#9fb4e0"},fo={sky:"#4a9ddb",cloud:"#97aac6",shadow:"#284866",sun:"#fff4dc",glare:"#ffe6c2",sunlight:"#f2e4cc"},Uo=[[-90,ie],[-14,ie],[-6,{sky:"#283d6b",cloud:"#4a5785",shadow:"#141a36",sun:"#ffb3a0",glare:"#8a5a96",sunlight:"#b07fa6"}],[0,{sky:"#6a8fc0",cloud:"#c4a8c0",shadow:"#3a2f52",sun:"#ff9f7a",glare:"#ff7a7a",sunlight:"#ffa38a"}],[8,{sky:"#73a6d4",cloud:"#b4a3b2",shadow:"#3e4466",sun:"#ffc68a",glare:"#ffa07a",sunlight:"#ffbd8f"}],[24,{sky:"#5ca8dc",cloud:"#9fb0c8",shadow:"#2c4566",sun:"#ffe2b0",glare:"#ffc994",sunlight:"#ffdcae"}],[De,fo]],Oo=[[-90,ie],[-14,ie],[-6,{sky:"#24356a",cloud:"#53477a",shadow:"#16112e",sun:"#ff8a5c",glare:"#9c3f6a",sunlight:"#c06a7a"}],[0,{sky:"#5e8fbd",cloud:"#b8a3b4",shadow:"#2c2440",sun:"#ff8a1f",glare:"#ff5a2e",sunlight:"#ff8c33"}],[8,{sky:"#68b0d6",cloud:"#b3a29f",shadow:"#33405e",sun:"#ffa53d",glare:"#ff7a3d",sunlight:"#ffa54d"}],[24,{sky:"#5aa8da",cloud:"#a0afc6",shadow:"#2c4566",sun:"#ffd89c",glare:"#ffbd85",sunlight:"#ffd49e"}],[De,fo]],Re=n=>{const l=parseInt(n.replace(/^#/,"").slice(0,6),16);return[(l>>16&255)/255,(l>>8&255)/255,(l&255)/255]},Io=n=>`#${n.slice(0,3).map(l=>Math.round(Math.min(1,Math.max(0,l))*255).toString(16).padStart(2,"0")).join("")}`,X=(n,l,c)=>{const h=Re(n),T=Re(l);return Io(h.map((v,p)=>v+(T[p]-v)*c))},ho=(n,l,c)=>({sky:X(n.sky,l.sky,c),cloud:X(n.cloud,l.cloud,c),shadow:X(n.shadow,l.shadow,c),sun:X(n.sun,l.sun,c),glare:X(n.glare,l.glare,c),sunlight:X(n.sunlight,l.sunlight,c)}),to=(n,l)=>{for(let c=1;c<n.length;c++){const[h,T]=n[c],[v,p]=n[c-1];if(l<=h)return ho(p,T,ke(v,h,l))}return n[n.length-1][1]},mo=n=>{const l=(n%24+24)%24,c=le(l),h=ke(10,14,l);return ho(to(Uo,c),to(Oo,c),h)},ro=["clouds","clouds2","fog"],no=12e5,so=42e5,Se=.45,ao=.05,Ae=800,No=Ae,qo=3200,io=.05,Bo=.11,Go=1280,U=["hour","elevation","night","sunAzimuth","sunDisc","sunSize","halo","lining","moonPhase","horizon","stars","cover","density","thickness","layer","streaks","haze","blur","zoom","speed","wind","sway","heading","altitude","tilt","parallax","lens","grain","steps"],Xo=["layer","thickness","cover","density","streaks","haze"],Te={hour:24,sunAzimuth:Math.PI*2,wind:Math.PI*2,heading:Math.PI*2},j=Math.PI/180,ne=n=>{const l=n.autoColours?mo(n.hour):n;return{colours:Object.fromEntries(K.map(c=>[c,Re(l[c])])),hour:n.hour,elevation:uo(n.hour),night:Pe(le(n.hour)),sunAzimuth:n.sunAzimuth*j,sunDisc:n.sunDisc,sunSize:n.sunSize,halo:n.halo,lining:n.lining,moonPhase:n.moonPhase,horizon:n.horizon,stars:n.stars,cover:n.cover,density:n.density,thickness:n.thickness,layer:n.layer,streaks:n.streaks,haze:n.haze,blur:n.blur,zoom:n.zoom,speed:n.speed,wind:n.wind*j,sway:n.sway,heading:n.heading*j,altitude:n.altitude,tilt:n.tilt,parallax:n.parallax,lens:n.lens,grain:n.grain,steps:n.steps}},se=n=>({...n,colours:Object.fromEntries(K.map(l=>[l,[...n.colours[l]]]))}),lo=(n,l,c)=>{let h=(l-n)%c;return h>c/2&&(h-=c),h<-c/2&&(h+=c),h},Ho=()=>{const n=new Uint8Array(262144);let l=2654435769;for(let c=0;c<n.length;c++){l=l+1831565813|0;let h=Math.imul(l^l>>>15,1|l);h=h+Math.imul(h^h>>>7,61|h)^h,n[c]=(h^h>>>14)>>>0&255}return n},V=45,Wo=19,Vo=10;class Ko{constructor(l){this.scale=1,this.gaps=new Float32Array(V),this.count=0,this.skip=30,this.ceiling=1,this.calm=0,this.floor=l}sample(l){if(!(l>0&&l<1e3))return!1;if(this.skip>0)return this.skip--,!1;if(this.gaps[this.count++]=l,this.count<V)return!1;this.count=0;let c=0,h=0;for(let p=0;p<V;p++){const e=this.gaps[p];h+=e,e>Wo&&c++}const T=h/V;let v=this.scale;return c>V/10?(this.ceiling=this.scale,v=this.scale*Math.max(.7,Math.min(.9,Math.sqrt(14/T))),this.calm=0):c<=1&&this.scale<this.ceiling&&++this.calm>=Vo&&(v=Math.min(this.ceiling*.95,this.scale*1.08),this.calm=0),v=Math.round(Math.min(1,Math.max(this.floor,v))*40)/40,v===this.scale?!1:(this.scale=v,this.skip=10,!0)}reset(){this.count=0,this.skip=30,this.calm=0,this.ceiling=1}}const co=(n,l,c,h={})=>{const T={alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"},v=l.getContext("webgl2",{...T,failIfMajorPerformanceCaveat:!0}),p=!v,e=v??l.getContext("webgl2",T);if(!e)return"no-webgl2";const _=!!h.reducedMotion;let S=c,M=ne(c),d=se(M);const po=Bo,ce=e.getExtension("KHR_parallel_shader_compile"),Fe=t=>{const o=e.createShader(e.VERTEX_SHADER),a=e.createShader(e.FRAGMENT_SHADER),s=e.createProgram();return!o||!a||!s?null:(e.shaderSource(o,Do),e.shaderSource(a,t),e.compileShader(o),e.compileShader(a),e.attachShader(s,o),e.attachShader(s,a),e.linkProgram(s),{program:s,vs:o,fs:a})},ze=({program:t,vs:o,fs:a})=>{const s=e.getProgramParameter(t,e.LINK_STATUS);if(!s){for(const i of[o,a])e.getShaderParameter(i,e.COMPILE_STATUS)||console.error("[sky-clouds]",e.getShaderInfoLog(i));console.error("[sky-clouds]",e.getProgramInfoLog(t))}if(e.deleteShader(o),e.deleteShader(a),!s)return e.deleteProgram(t),null;const r=new Map;return{program:t,loc:i=>(r.has(i)||r.set(i,e.getUniformLocation(t,i)),r.get(i)??null)}},Le=t=>{const o=Fe(t);return o?ze(o):null},Ue={clouds:ko,clouds2:Po,fog:Fo},H={},O={},Y=t=>{if(!(t in H)){const o=O[t];delete O[t],H[t]=o?ze(o):Le(Ue[t])}return H[t]??null},go=()=>{if(!(!ce||B||k)){for(const t of ro)if(!(t in H)&&!O[t]){const o=Fe(Ue[t]);o&&(O[t]=o)}}},vo=()=>{if(ce)for(const t of ro){const o=O[t];o&&e.getProgramParameter(o.program,ce.COMPLETION_STATUS_KHR)&&Y(t)}},I=Le(zo);if(!I||!Y(S.mode))return"shader-error";const ue=e.createVertexArray(),fe=e.createTexture();e.bindTexture(e.TEXTURE_2D,fe),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,256,256,0,e.RGBA,e.UNSIGNED_BYTE,Ho()),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT);const he=(t,o)=>{const a=e.createTexture(),s=e.createFramebuffer();return!a||!s?null:(e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,o,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.bindFramebuffer(e.FRAMEBUFFER,null),{tex:a,fbo:s,w:t,h:o})},R=t=>{t&&(e.deleteTexture(t.tex),e.deleteFramebuffer(t.fbo))};let D=null,N=null,$=p?Se:1,J=1,Q=1;const wo=(t,o,a)=>{let s=Math.max(16,Math.round(t*a)),r=Math.max(16,Math.round(o*a));const i=s*r;if(i>no){const f=Math.sqrt(no/i);s=Math.round(s*f),r=Math.round(r*f)}return[s,r]},Z=()=>{const t=n.getBoundingClientRect();J=Math.max(1,t.width),Q=Math.max(1,t.height);let o=Math.min(window.devicePixelRatio||1,Math.min(2,S.maxDpr));J*Q*o*o>so&&(o=Math.sqrt(so/(J*Q)));const a=Math.max(1,Math.round(J*o)),s=Math.max(1,Math.round(Q*o));(l.width!==a||l.height!==s)&&(l.width=a,l.height=s);const[r,i]=wo(a,s,S.renderScale*(S.adaptive?$:1));for(const f of["A","B"]){const u=f==="A"?D:N;if(u&&u.w===r&&u.h===i)continue;R(u);const w=he(r,i);f==="A"?D=w:N=w}z=!0},m={drift:[.25*1e3*c.speed,.005*1e3*c.speed,.5*1e3*c.speed],phase:0,flow2:[0,0],phase2:0,flowFog:[0,0],pointer:[.5,.5]},q=[.5,.5];let y=null,W=0,ee=No,de=null,C=S.mode;const me=t=>{const[o,a]=m.pointer,s=_?0:t.parallax,r=t.heading+t.sway*.75*Math.sin(m.phase+Math.PI)+s*(o-.5)*.75,i=t.altitude+s*(.5-a)*.33,f=Math.hypot(Math.sin(r),.4*i,Math.cos(r)),u=[4*Math.sin(r)/f,4*.4*i/f,4*Math.cos(r)/f],w=[0,t.tilt,0],x=ae([w[0]-u[0],w[1]-u[1],w[2]-u[2]]),g=ae(Ce(x,[0,1,0])),b=ae(Ce(g,x));return{origin:u,basis:new Float32Array([...g,...b,...x])}},Oe=t=>{const[o]=m.pointer,a=_?0:t.parallax,s=t.heading+a*(o-.5)*.3,r=[-Math.sin(s),0,-Math.cos(s)],i=ae(Ce(r,[0,1,0]));return new Float32Array([...i,0,1,0,...r])},Ie=t=>{const o=t.elevation*j,a=t.sunAzimuth;return[-Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)]},pe=t=>t.night,xo=t=>{const o=Math.cos(t.wind),a=Math.sin(t.wind),s=.25*o-.5*a,r=.25*a+.5*o,i=Math.hypot(s,r)||1;return[s/i,r/i]},Ne=t=>{const o=_?0:t.parallax;return[(m.pointer[0]-.5)*.06*o,(.5-m.pointer[1])*.06*o]},ge=(t,o,a)=>{const s=Y(t);if(!s)return;e.bindFramebuffer(e.FRAMEBUFFER,a.fbo),e.viewport(0,0,a.w,a.h),e.useProgram(s.program);const r=s.loc,i=o.colours;e.uniform2f(r("uResolution"),a.w,a.h),e.uniform1f(r("uFrame"),o.lens);const[f,u]=Ne(o);e.uniform2f(r("uParallax"),f,u);const w=pe(o),x=Ie(o);if(t==="clouds"){const g=me(o);e.uniform3fv(r("skyColor"),i.sky),e.uniform3fv(r("cloudColor"),i.cloud),e.uniform3fv(r("cloudShadowColor"),i.shadow),e.uniform3fv(r("sunColor"),i.sun),e.uniform3fv(r("sunlightColor"),i.sunlight),e.uniform3fv(r("sunGlareColor"),i.glare),e.uniform3fv(r("uSunDir"),x),e.uniformMatrix3fv(r("uCamera"),!1,g.basis),e.uniform3fv(r("uOrigin"),g.origin),e.uniform3fv(r("uDrift"),m.drift),e.uniform1f(r("uCover"),o.cover),e.uniform1f(r("uDensity"),o.density),e.uniform1f(r("uLayer"),o.layer),e.uniform1f(r("uThickness"),o.thickness),e.uniform1f(r("uHaze"),o.haze),e.uniform1f(r("uSteps"),o.steps),e.uniform1f(r("uNight"),w),e.uniform1f(r("uHorizon"),o.horizon),e.uniform1f(r("uSunDisc"),o.sunDisc),e.uniform1f(r("uLining"),o.lining),e.uniform1f(r("uStreaks"),o.streaks);const[b,A]=xo(o);e.uniform2f(r("uWindDir"),b,A)}else t==="clouds2"?(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,fe),e.uniform1i(r("iTex"),0),e.uniform3fv(r("skyColor"),i.sky),e.uniform3fv(r("cloudColor"),i.shadow),e.uniform3fv(r("lightColor"),i.sunlight),e.uniform3fv(r("sunColor"),i.sun),e.uniform3fv(r("sunGlareColor"),i.glare),e.uniform3fv(r("uSunDir"),x),e.uniformMatrix3fv(r("uCamera"),!1,Oe(o)),e.uniform2f(r("uFlow"),m.flow2[0],m.flow2[1]),e.uniform1f(r("uSway"),Math.sin(m.phase2)*.25*o.sway),e.uniform1f(r("uCover"),o.cover),e.uniform1f(r("uDensity"),o.density),e.uniform1f(r("uLayer"),o.layer-(o.altitude-.445)*1.5),e.uniform1f(r("uTilt"),-(o.tilt+1)*.3),e.uniform1f(r("uNight"),w),e.uniform1f(r("uSunDisc"),o.sunDisc),e.uniform1f(r("uHorizon"),o.horizon)):(e.uniform1f(r("blurFactor"),o.blur),e.uniform3fv(r("baseColor"),i.sky),e.uniform3fv(r("lowlightColor"),i.shadow),e.uniform3fv(r("midtoneColor"),i.cloud),e.uniform3fv(r("highlightColor"),i.sunlight),e.uniform1f(r("zoom"),o.zoom),e.uniform2f(r("uFlow"),m.flowFog[0],m.flowFog[1]),e.uniform1f(r("uWind"),o.wind));e.bindVertexArray(ue),e.drawArrays(e.TRIANGLES,0,3)},qe=(t,o,a,s,r,i,f)=>{if(!I)return;e.bindFramebuffer(e.FRAMEBUFFER,i.fbo),e.viewport(0,0,i.w,i.h),e.useProgram(I.program);const u=I.loc;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t.tex),e.uniform1i(u("uSceneA"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,o.tex),e.uniform1i(u("uSceneB"),1),e.uniform1f(u("uMix"),a),e.uniform1f(u("uSoftA"),r==="clouds2"?1:0),e.uniform1f(u("uSoftB"),y?.mode==="clouds2"?1:0),e.uniform2f(u("uResolution"),i.w,i.h),e.uniform1f(u("uFrame"),s.lens),e.uniform1f(u("uTime"),f),e.uniform1f(u("uGrain"),s.grain);const w=s.stars*pe(s);e.uniform1f(u("uStars"),r==="fog"?0:w),e.uniform1i(u("uRayMode"),r==="clouds"?1:r==="clouds2"?2:0),e.uniformMatrix3fv(u("uCamera"),!1,r==="clouds"?me(s).basis:Oe(s)),e.uniform1f(u("uTilt"),-(s.tilt+1)*.3);const[x,g]=Ne(s);e.uniform2f(u("uParallax"),x,g);const b=pe(s),A=s.colours;e.uniform3fv(u("uSunDir"),Ie(s)),e.uniform1f(u("uSunCos"),Math.cos(Math.max(.05,s.sunSize)*j)),e.uniform3fv(u("uSunColor"),A.sun),e.uniform3fv(u("uGlareColor"),A.glare),e.uniform1f(u("uDisc"),r==="fog"?0:s.sunDisc),e.uniform1f(u("uHalo"),r==="fog"?0:s.halo),e.uniform1f(u("uNight"),b),e.uniform1f(u("uMoonPhase"),s.moonPhase),e.bindVertexArray(ue),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE0)};let F=0,oe=0,te=0,ve=!0,Be=document.visibilityState!=="hidden",Ge=!1,z=!0,B=!1,k=!1,re=16.7,we=0;const G=new Ko(Se);p&&(G.scale=Se);const L=[],yo=()=>{if(L.length<2)return!1;const t=L[0];return e.getSyncParameter(t,e.SYNC_STATUS)!==e.SIGNALED?!0:(e.deleteSync(t),L.shift(),!1)},xe=()=>ve&&Be&&!Ge&&!k&&!B,Xe=t=>[...U.map(o=>t[o]),...K.flatMap(o=>t.colours[o])],Eo=t=>{U.forEach((o,a)=>{const s=Te[o];d[o]=s?(t[a]%s+s)%s:t[a]}),K.forEach((o,a)=>{for(let s=0;s<3;s++)d.colours[o][s]=t[U.length+a*3+s]})};let E=null;const ye=t=>{const o=t.p,a=o*o*(3-2*o),s=o*(1-o)*(1-o),r=6*o*(1-o),i=(1-o)*(1-3*o);return{pos:t.from.map((f,u)=>f+t.delta[u]*a+t.v0[u]*s),vel:t.from.map((f,u)=>t.delta[u]*r+t.v0[u]*i)}},He=t=>{const o=me(t).origin[1];return o>t.layer+.375+t.cover?1:o<t.layer-t.thickness?-1:0},So=(t,o)=>{const a=E?ye(E).pos:Xe(d),s=E?ye(E).vel.map(x=>x*o/(E?.ms??o)):a.map(()=>0),r=Xe(M),i=He(d),f=He(M);if(C==="clouds"&&t==="clouds"&&(i!==f||i===0)){y={mode:C,live:se(d)},W=0,ee=o;for(const x of Xo){const g=U.indexOf(x);a[g]=r[g],s[g]=0}}const w=r.map((x,g)=>{const b=g<U.length?Te[U[g]]:void 0;return b?lo(a[g],x,b):x-a[g]});E={from:a,delta:w,v0:s,p:0,ms:o}},To=t=>{if(E){E.p=Math.min(1,E.p+Math.min(t,io)/(E.ms/1e3)),Eo(ye(E).pos),E.p>=1&&(E=null);return}const o=1-Math.exp(-t/po);for(const s of U){const r=Te[s],i=r?lo(d[s],M[s],r):M[s]-d[s];let f=d[s]+i*o;Math.abs(i)<1e-5&&(f=M[s]),r&&(f=(f%r+r)%r),d[s]=f}d.elevation=uo(d.hour),d.night=Pe(le(d.hour));const a=S.autoColours?ne({...S,hour:d.hour}).colours:M.colours;for(const s of K){const r=d.colours[s],i=a[s];for(let f=0;f<3;f++)r[f]+=(i[f]-r[f])*o}},Co=t=>{const o=_?ao:1,a=t*d.speed*o,s=d.wind,r=Math.cos(s),i=Math.sin(s),f=.25*r-.5*i,u=.25*i+.5*r;m.drift[0]+=f*d.speed*a,m.drift[1]+=.005*d.speed*a,m.drift[2]+=u*d.speed*a,m.phase+=.1*a,m.flow2[0]+=(r-i)*.5*d.speed*a,m.flow2[1]+=(i+r)*.5*d.speed*a,m.phase2+=.25*d.speed*a,m.flowFog[0]+=.15*a,m.flowFog[1]+=.126*a;const w=1-Math.pow(.95,t*60);m.pointer[0]+=(q[0]-m.pointer[0])*w,m.pointer[1]+=(q[1]-m.pointer[1])*w},bo=(t,o)=>{re+=(t-re)*.08,we=1e3/re,!(!S.adaptive||o)&&G.sample(t)&&($=G.scale,re=16.7,Z())},We=t=>{if(!D||!N)return;const o=y?Math.min(1,W/ee):1;ge(C,d,D),y&&o<1&&ge(y.mode,y.live,N);const a=y&&o<1?1-o*o*(3-2*o):0;qe(D,N,a,d,C,{fbo:null,w:l.width,h:l.height},t),y&&o>=1&&(y=null)},Ee=t=>{if(F=0,!xe()){oe=0;return}if(yo()){F=requestAnimationFrame(Ee);return}const o=oe?Math.max(0,Math.min(100,t-oe)):16.7;oe=t;const a=o/1e3;te+=a*(_?ao:1),y&&(W+=Math.min(o,io*1e3)),To(a),Co(a),vo(),We(te);const s=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);s&&L.push(s),bo(o,y!==null),F=requestAnimationFrame(Ee)},P=()=>{F||B||k||(xe()?(G.reset(),F=requestAnimationFrame(Ee)):z&&(z=!1,d=se(M),S.autoColours&&(d.colours=ne(S).colours),y=null,E=null,We(te)))},Ve=new ResizeObserver(()=>{Z(),P()});Ve.observe(n);const Ke=new IntersectionObserver(t=>{ve=t.some(o=>o.isIntersecting),ve||(we=0),P()},{rootMargin:"64px"});Ke.observe(n);const je=()=>{Be=document.visibilityState!=="hidden",P()};document.addEventListener("visibilitychange",je);const Ye=t=>{const o=n.getBoundingClientRect();q[0]=Math.min(1,Math.max(0,(t.clientX-o.left)/Math.max(1,o.width))),q[1]=Math.min(1,Math.max(0,(t.clientY-o.top)/Math.max(1,o.height)))},$e=()=>{q[0]=.5,q[1]=.5};n.addEventListener("pointermove",Ye),n.addEventListener("pointerleave",$e);const Je=t=>{t.preventDefault(),k=!0,L.length=0},Qe=()=>{k=!1,n.dispatchEvent(new CustomEvent("sky-clouds:context-restored",{bubbles:!0}))};l.addEventListener("webglcontextlost",Je),l.addEventListener("webglcontextrestored",Qe),Z(),P();const Mo=window.setTimeout(go,1500),Ro=t=>{const o=S;S=t;const a=Object.keys(t).filter(r=>t[r]!==o[r]).length;M=ne(t);const s=a>3?de??Ae:Ae;if(a>3?(So(t.mode,s),de=null):E=null,t.mode!==C){const r=y?Math.min(1,W/ee):1;(!y||r>.5)&&(y={mode:C,live:se(d)}),W=0,ee=s,G.reset(),C=t.mode,Y(C)||(C=o.mode)}(t.renderScale!==o.renderScale||t.maxDpr!==o.maxDpr||t.adaptive!==o.adaptive)&&(t.renderScale!==o.renderScale&&($=1,G.scale=1),Z()),z=!0,P()},Ao=()=>{de=qo},_o=t=>{Ge=t,z=!0,P()},Ze=t=>{if(k||B)return null;const o=l.width/Math.max(1,l.height),a=o>=1?t:Math.round(t*o),s=o>=1?Math.round(t/o):t,r=Math.min(1,Go/Math.max(a,s)),i=he(Math.max(16,Math.round(a*r)),Math.max(16,Math.round(s*r))),f=he(a,s);return!i||!f?(R(i),R(f),null):(ge(C,d,i),qe(i,i,0,{...d,grain:d.grain*.6},C,f,te),{out:f,scene:i})},eo=(t,o,a)=>{const s=new ImageData(o,a),r=o*4;for(let i=0;i<a;i++)s.data.set(t.subarray((a-1-i)*r,(a-i)*r),i*r);return s};return{setSettings:Ro,slowNextLook:Ao,setPaused:_o,capture:t=>{const o=Ze(t);if(!o)return null;const{out:a,scene:s}=o;e.bindFramebuffer(e.FRAMEBUFFER,a.fbo);const r=new Uint8Array(a.w*a.h*4);return e.readPixels(0,0,a.w,a.h,e.RGBA,e.UNSIGNED_BYTE,r),e.bindFramebuffer(e.FRAMEBUFFER,null),R(s),R(a),z=!0,P(),eo(r,a.w,a.h)},captureAsync:t=>{const o=Ze(t);if(!o)return Promise.resolve(null);const{out:a,scene:s}=o,{w:r,h:i}=a,f=e.createBuffer();e.bindFramebuffer(e.FRAMEBUFFER,a.fbo),e.bindBuffer(e.PIXEL_PACK_BUFFER,f),e.bufferData(e.PIXEL_PACK_BUFFER,r*i*4,e.STREAM_READ),e.readPixels(0,0,r,i,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.bindFramebuffer(e.FRAMEBUFFER,null);const u=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),R(s),R(a),z=!0,P(),new Promise(w=>{let x=0;const g=A=>{k||(u&&e.deleteSync(u),e.deleteBuffer(f)),w(A)},b=()=>{if(k||B||!u)return g(null);const A=e.clientWaitSync(u,0,0);if(A===e.WAIT_FAILED||++x>120)return g(null);if(A===e.TIMEOUT_EXPIRED){window.setTimeout(b,16);return}const oo=new Uint8Array(r*i*4);e.bindBuffer(e.PIXEL_PACK_BUFFER,f),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,oo),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),g(eo(oo,r,i))};window.setTimeout(b,16)})},stats:()=>({fps:xe()?Math.round(we):0,sceneWidth:D?.w??0,sceneHeight:D?.h??0,adapt:$}),dispose:()=>{B=!0,window.clearTimeout(Mo),F&&cancelAnimationFrame(F),Ve.disconnect(),Ke.disconnect(),document.removeEventListener("visibilitychange",je),n.removeEventListener("pointermove",Ye),n.removeEventListener("pointerleave",$e),l.removeEventListener("webglcontextlost",Je),l.removeEventListener("webglcontextrestored",Qe),R(D),R(N);for(const t of Object.values(H))t&&e.deleteProgram(t.program);for(const t of Object.values(O))t&&(e.deleteShader(t.vs),e.deleteShader(t.fs),e.deleteProgram(t.program));I&&e.deleteProgram(I.program),e.deleteTexture(fe),e.deleteVertexArray(ue);for(const t of L)e.deleteSync(t);L.length=0}}};function ae(n){const l=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/l,n[1]/l,n[2]/l]}function Ce(n,l){return[n[1]*l[2]-n[2]*l[1],n[2]*l[0]-n[0]*l[2],n[0]*l[1]-n[1]*l[0]]}const jo="clouds",Yo="#68b8d7",$o="#adc1de",Jo="#183550",Qo="#ff9919",Zo="#ff6633",et="#ff9933",ot=!0,tt=23,rt=34,nt=1,st=3.2,at=.85,it=.9,lt=.22,ct=.35,ut=1,ft=-.25,ht=.42,dt=8,mt=0,pt=0,gt=.5,vt=.6,wt=1,xt=.4,yt=0,Et=.4,St=40,Tt=.445,Ct=.75,bt=1,Mt=1.25,Rt=0,At=.33,_t=1,Dt=2,kt=!0,be={mode:jo,sky:Yo,cloud:$o,shadow:Jo,sun:Qo,glare:Zo,sunlight:et,autoColours:ot,hour:tt,sunAzimuth:rt,sunDisc:nt,sunSize:st,halo:at,lining:it,moonPhase:lt,horizon:ct,stars:ut,cover:ft,density:ht,thickness:dt,layer:mt,streaks:pt,haze:gt,blur:vt,zoom:wt,speed:xt,wind:yt,sway:Et,heading:St,altitude:Tt,tilt:Ct,parallax:bt,lens:Mt,grain:Rt,renderScale:At,steps:_t,maxDpr:Dt,adaptive:kt},Me=n=>({...be,hour:n.hora,cover:n.nuvens,parallax:n.fraco?0:1,renderScale:n.fraco?.25:be.renderScale,maxDpr:n.fraco?1:be.maxDpr});function Ut(n,l,c){const h=document.createElement("canvas");h.style.cssText="display:block;width:100%;height:100%";const T=e=>{const _=mo(e.hora);l.style.background="linear-gradient(to bottom, "+_.sky+", "+_.cloud+")"};T(c),l.appendChild(h);let v=!!c.parado,p=co(n,h,Me(c),{reducedMotion:v});return typeof p=="string"&&(h.remove(),p=null),{mudar(e){if(T(e),!!p){if(!!e.parado!==v){v=!!e.parado,p.dispose(),p=co(n,h,Me(e),{reducedMotion:v}),typeof p=="string"&&(p=null);return}p.setSettings(Me(e))}},parar(){p&&p.dispose(),h.remove(),l.style.background=""}}}export{Ut as montar};
