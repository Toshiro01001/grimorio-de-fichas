const Tt=u=>{let t=u>>>0;return()=>{t=t+1831565813>>>0;let s=t;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}};const $=(u,t,s,e,o)=>{const r=new Float32Array(u.length),h=new Float32Array(u.length);for(let a=0;a<s;a++)for(let n=0;n<t;n++){let i=u[a*t+n];for(let l=Math.max(0,n-e);l<=Math.min(t-1,n+e);l++){const c=u[a*t+l];(o?c>i:c<i)&&(i=c)}r[a*t+n]=i}for(let a=0;a<s;a++)for(let n=0;n<t;n++){let i=r[a*t+n];for(let l=Math.max(0,a-e);l<=Math.min(s-1,a+e);l++){const c=r[l*t+n];(o?c>i:c<i)&&(i=c)}h[a*t+n]=i}return h},it=(u,t,s,e)=>{const o=new Float32Array(u.length),r=new Float32Array(u.length);for(let n=0;n<s;n++){const i=n*t;for(let l=0;l<t;l++){let c=u[i+l],d=c;const f=Math.min(t-1,l+e);for(let m=Math.max(0,l-e);m<=f;m++){const p=u[i+m];p<c?c=p:p>d&&(d=p)}o[i+l]=c,r[i+l]=d}}const h=new Float32Array(u.length),a=new Float32Array(u.length);for(let n=0;n<s;n++){const i=Math.max(0,n-e),l=Math.min(s-1,n+e);for(let c=0;c<t;c++){let d=o[n*t+c],f=r[n*t+c];for(let m=i;m<=l;m++){const p=o[m*t+c],g=r[m*t+c];p<d&&(d=p),g>f&&(f=g)}h[n*t+c]=d,a[n*t+c]=f}}return[h,a]},et=(u,t,s,e,o)=>{if(s<=1&&e<=1)return;const r=Math.max(1,Math.ceil(s/2)),h=Math.max(1,Math.ceil(e/2)),a=new Float32Array(r*h*o),n=new Float32Array(r*h);for(let i=0;i<e;i++)for(let l=0;l<s;l++){const c=i*s+l,d=(i>>1)*r+(l>>1),f=t[c];if(!(f<=0)){n[d]+=f;for(let m=0;m<o;m++)a[d*o+m]+=u[c*o+m]*f}}for(let i=0;i<r*h;i++){if(n[i]>0)for(let l=0;l<o;l++)a[i*o+l]/=n[i];n[i]=Math.min(1,n[i])}et(a,n,r,h,o);for(let i=0;i<e;i++){const l=Math.min(h-1,Math.max(0,(i+.5)/2-.5)),c=Math.floor(l),d=Math.min(h-1,c+1),f=l-c;for(let m=0;m<s;m++){const p=i*s+m,g=t[p];if(g>=1)continue;const b=Math.min(r-1,Math.max(0,(m+.5)/2-.5)),M=Math.floor(b),w=Math.min(r-1,M+1),y=b-M;for(let T=0;T<o;T++){const P=a[(c*r+M)*o+T]*(1-y)+a[(c*r+w)*o+T]*y,D=a[(d*r+M)*o+T]*(1-y)+a[(d*r+w)*o+T]*y;u[p*o+T]=u[p*o+T]*g+(P*(1-f)+D*f)*(1-g)}}}},ot=(u,t,s,e,o)=>u[Math.min(s-1,Math.max(0,Math.floor(o*s)))*t+Math.min(t-1,Math.max(0,Math.floor(e*t)))],st=(u,t,s,e,o)=>{const r=Math.min(t-1,Math.max(0,e*(t-1))),h=Math.min(s-1,Math.max(0,o*(s-1))),a=Math.floor(r),n=Math.floor(h),i=Math.min(t-1,a+1),l=Math.min(s-1,n+1),c=r-a,d=h-n,f=u[n*t+a]*(1-c)+u[n*t+i]*c,m=u[l*t+a]*(1-c)+u[l*t+i]*c;return f*(1-d)+m*d},Mt=(u,t)=>{const{width:s,height:e,data:o}=t,r=Math.max(1,Math.round(Math.max(s,e)/160)),[h,a]=it(o,s,e,r),n=64/Math.max(u.width,u.height),i=Math.max(2,Math.round(u.width*n)),l=Math.max(2,Math.round(u.height*n)),c=i*l,d=new Float32Array(c),f=new Float32Array(c*3),m=u.data,p=u.width,g=u.height;for(let v=0;v<l;v++)for(let k=0;k<i;k++){const F=v*i+k;d[F]=st(o,s,e,(k+.5)/i,(v+.5)/l);const L=Math.floor(k/i*p),S=Math.floor(v/l*g),x=Math.max(L+1,Math.floor((k+1)/i*p)),z=Math.max(S+1,Math.floor((v+1)/l*g));let R=0,B=0,I=0,N=0;for(let W=S;W<z;W+=2)for(let _=L;_<x;_+=2){const O=(W*p+_)*4;R+=m[O],B+=m[O+1],I+=m[O+2],N++}f[F*3]=R/N,f[F*3+1]=B/N,f[F*3+2]=I/N}const b=Math.max(2,Math.round(64*.3)),M=$(d,i,l,b,!1),[w,y]=it(d,i,l,1),T=new Float32Array(c);for(let v=0;v<c;v++)T[v]=y[v]-w[v]>.06?1:0;const P=$(T,i,l,b,!0),D=$(T,i,l,2,!0),U=new Float32Array(c),G=new Float32Array(c);for(let v=0;v<c;v++)U[v]=P[v]>.5?Math.min(1,Math.max(0,(d[v]-M[v]-.06)/.2)):0,G[v]=U[v]>0||D[v]>.5?0:1;const E=new Float32Array(d),C=new Float32Array(f);return et(E,new Float32Array(G),i,l,1),et(C,G,i,l,3),{lo:h,hi:a,gw:i,gh:l,band:U,fillDepth:E,fillColour:C}},nt=(u,t,s,e,o)=>{const r=u.width/u.height,h=r>=1?1:r,a=r>=1?1/r:1,n=Tt(e),i=Mt(u,t);let l=0;for(let E=0;E<i.band.length;E++)l+=i.band[E];const c=o!==void 0?Math.max(0,Math.min(s-1,Math.round(o))):Math.min(Math.round(s*.22),Math.round(s*l/i.band.length)),d=s-c,f=Math.max(1,Math.round(Math.sqrt(d*r))),m=Math.max(1,Math.ceil(d/f)),p=f*m,g=new Uint32Array(p);for(let E=0;E<p;E++)g[E]=E;const b=Math.min(d,p);for(let E=0;E<b;E++){const C=E+Math.floor(n()*(p-E)),v=g[E];g[E]=g[C],g[C]=v}const M=new Float32Array(s*3),w=new Uint8Array(s*4),y=u.data,T=u.width,P=u.height,{width:D,height:U,data:G}=t;for(let E=0;E<d;E++){const C=g[E%b],v=C%f,k=Math.floor(C/f),F=(v+.5+(n()-.5)*.45)/f,L=(k+.5+(n()-.5)*.45)/m,S=Math.min(T-1,Math.floor(v/f*T)),x=Math.min(P-1,Math.floor(k/m*P)),z=Math.max(S+1,Math.min(T,Math.ceil((v+1)/f*T))),R=Math.max(x+1,Math.min(P,Math.ceil((k+1)/m*P)));let B=0,I=0,N=0,W=0;for(let H=x;H<R;H++)for(let K=S;K<z;K++){const Y=(H*T+K)*4;B+=y[Y],I+=y[Y+1],N+=y[Y+2],W+=y[Y+3]}const _=(z-S)*(R-x);let O=st(G,D,U,F,L);const q=ot(i.lo,D,U,F,L),V=ot(i.hi,D,U,F,L);let J=!1;if(V-q>.08&&(J=O-q<V-O,O=J?q:V),M[E*3]=(F*2-1)*h,M[E*3+1]=(1-L*2)*a,M[E*3+2]=O-.5,J){const H=Math.min(i.gh-1,Math.floor(L*i.gh))*i.gw+Math.min(i.gw-1,Math.floor(F*i.gw));B=i.fillColour[H*3]*_,I=i.fillColour[H*3+1]*_,N=i.fillColour[H*3+2]*_}w[E*4]=Math.round(B/_),w[E*4+1]=Math.round(I/_),w[E*4+2]=Math.round(N/_),w[E*4+3]=128+Math.round(W/_*.4980392156862745)}if(c>0){const E=l>0?c/l:0;let C=0,v=d;for(let x=0;x<i.band.length&&v<s;x++){if(i.band[x]<=0)continue;C+=E*i.band[x];const z=x%i.gw,R=Math.floor(x/i.gw);for(;C>=1&&v<s;C--,v++){const B=(z+n())/i.gw,I=(R+n())/i.gh;M[v*3]=(B*2-1)*h,M[v*3+1]=(1-I*2)*a,M[v*3+2]=Math.min(i.fillDepth[x],st(G,D,U,B,I))-.5,w[v*4]=Math.round(i.fillColour[x*3]),w[v*4+1]=Math.round(i.fillColour[x*3+1]),w[v*4+2]=Math.round(i.fillColour[x*3+2]),w[v*4+3]=127}}for(;v<s;v++){const x=Math.floor(n()*d);M.copyWithin(v*3,x*3,x*3+3),w.copyWithin(v*4,x*4,x*4+4)}const k=new Float32Array(s*3),F=new Uint8Array(s*4);let L=0,S=d;for(let x=0;x<s;x++){const R=S<s&&Math.floor((S-d+.5)*s/c)<=x?S++:L++;k[x*3]=M[R*3],k[x*3+1]=M[R*3+1],k[x*3+2]=M[R*3+2],F[x*4]=w[R*4],F[x*4+1]=w[R*4+1],F[x*4+2]=w[R*4+2],F[x*4+3]=w[R*4+3]}return{count:s,halfW:h,halfH:a,cell:2*h/f,positions:k,colors:F,back:c}}return{count:s,halfW:h,halfH:a,cell:2*h/f,positions:M,colors:w,back:0}};const xt=(u,t)=>{const s=392/Math.max(u,t),e=o=>Math.max(14,Math.round(o*s/14)*14);return{width:e(u),height:e(t)}},rt=(u,t)=>{const s=Math.max(1,Math.floor(u.length/2e4)),e=[];for(let a=0;a<u.length;a+=s)(!t||t[a])&&e.push(u[a]);if(e.length<2){u.fill(.5);return}e.sort((a,n)=>a-n);const o=e[Math.floor(e.length*.01)],r=e[Math.floor(e.length*.99)],h=r-o>1e-6?r-o:1;for(let a=0;a<u.length;a++){const n=(u[a]-o)/h;u[a]=n<0?0:n>1?1:n}},at=(u,t,s,e)=>{const o=new Float32Array(u.length),r=new Float32Array(u.length);for(let h=0;h<s;h++)for(let a=0;a<t;a++){let n=0,i=0;for(let l=-e;l<=e;l++){const c=a+l;c<0||c>=t||(n+=u[h*t+c],i++)}o[h*t+a]=n/i}for(let h=0;h<s;h++)for(let a=0;a<t;a++){let n=0,i=0;for(let l=-e;l<=e;l++){const c=h+l;c<0||c>=s||(n+=o[c*t+a],i++)}r[h*t+a]=n/i}return r},Et=u=>{const{width:t,height:s,data:e}=u,o=new Float32Array(t*s),r=new Uint8Array(t*s);for(let i=0;i<t*s;i++){const l=e[i*4+3]/255;o[i]=(.2126*e[i*4]+.7152*e[i*4+1]+.0722*e[i*4+2])/255*l,r[i]=l>.5?1:0}const h=Math.max(1,Math.round(Math.max(t,s)/90)),a=at(at(o,t,s,h),t,s,h);rt(a,r);const n=new Float32Array(t*s);for(let i=0;i<s;i++)for(let l=0;l<t;l++){const c=i*t+l,d=l/(t-1)*2-1,f=i/(s-1)*2-1,m=Math.max(0,1-(d*d+f*f)*.5);n[c]=r[c]?.65*a[c]+.35*m:0}return rt(n,r),{width:t,height:s,data:n}};class wt{constructor(){this.worker=null,this.broken=!1,this.nextId=1,this.pending=new Map,this.onProgress=null}estimate(t){const s=this.ensureWorker();if(!s)return Promise.reject(new Error("The depth worker isn't available."));const e=this.nextId++;return new Promise((o,r)=>{this.pending.set(e,{resolve:o,reject:r});const h={id:e,image:t};s.postMessage(h)})}destroy(){this.worker?.terminate(),this.worker=null,this.failAll("destroyed")}ensureWorker(){if(this.worker)return this.worker;if(this.broken||typeof Worker>"u")return null;try{const t=new Worker(new URL(""+new URL("depth.worker-FP_bPSrd.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=s=>this.onMessage(s.data),t.onerror=()=>{this.broken=!0,t.terminate(),this.worker===t&&(this.worker=null),this.failAll("The depth worker failed to start.")},this.worker=t,t}catch{return this.broken=!0,null}}onMessage(t){if(t.type==="progress"){this.onProgress?.(t.loaded,t.total);return}const s=this.pending.get(t.id);s&&(this.pending.delete(t.id),t.type==="result"?s.resolve(t.depth):s.reject(new Error(t.message)))}failAll(t){for(const s of this.pending.values())s.reject(new Error(t));this.pending.clear()}}const At=`
float rnd(uint x) {
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return float(x) / 4294967295.0;
}

// 1 for the points that stay on the picture when focused, 0 for the share
// (highest r.x) that Gather lets go: 1 − gather, a quarter of it at full focus.
float heldBy(float rx, float gather, float focus) {
  float lw = max((1.0 - gather) * (1.0 - 0.75 * focus), 0.002);
  return 1.0 - smoothstep(1.0 - lw, 1.0 - lw * 0.5, rx);
}

vec3 restOffset(vec3 p, float t, vec3 r, float drift, float gather, float focus) {
  float ph = 1.0 - focus;
  vec3 d = vec3(
    sin(p.y * 3.1 + t * 0.71 + r.x * 6.2832 * ph),
    sin(p.x * 2.7 - t * 0.63 + r.y * 4.17 * ph),
    sin((p.x + p.y) * 2.3 + t * 0.52 + r.z * 5.03 * ph)
  ) * (0.045 * drift * (1.0 - 0.6 * focus));
  float loose = 1.0 - gather;
  float hold = focus * heldBy(r.x, gather, focus);
  vec3 scatter = (r - 0.5) * (0.9 * r.x * r.x * loose * (1.0 - hold));
  float tail = pow(r.y, 6.0) * loose * (1.0 - hold) * 2.2 * fract(r.z + t * 0.035);
  return d + scatter + vec3(tail, tail * 0.12 * (r.x - 0.5), 0.0);
}
`,Q=u=>{let t=u>>>0;return t^=t>>>16,t=Math.imul(t,2146121005)>>>0,t^=t>>>15,t=Math.imul(t,2221713035)>>>0,t^=t>>>16,(t>>>0)/4294967295},yt=u=>u-Math.floor(u),Ft=(u,t,s)=>{const e=Math.min(1,Math.max(0,(s-u)/(t-u)));return e*e*(3-2*e)},kt=(u,t,s)=>{const e=Math.max((1-t)*(1-.75*s),.002);return 1-Ft(1-e,1-e*.5,u)},ht=(u,t,s,e,o,r,h,a)=>{const n=Q(s*3),i=Q(s*3+1),l=Q(s*3+2),c=.045*o*(1-.6*h),d=1-h,f=1-r,m=h*kt(n,r,h),p=.9*n*n*f*(1-m),g=Math.pow(i,6)*f*(1-m)*2.2*yt(l+e*.035);a[0]=Math.sin(t*3.1+e*.71+n*6.2832*d)*c+(n-.5)*p+g,a[1]=Math.sin(u*2.7-e*.63+i*4.17*d)*c+(i-.5)*p+g*.12*(n-.5),a[2]=Math.sin((u+t)*2.3+e*.52+l*5.03*d)*c+(l-.5)*p},Rt=`#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec3 aPosA;
layout(location = 1) in vec4 aColA;
layout(location = 2) in vec3 aPosB;
layout(location = 3) in vec4 aColB;

uniform mat4 uViewProj;
uniform float uTime;
uniform float uT;
uniform float uDur;
uniform int uTravel;
uniform float uScatterA;
uniform float uDepth;
uniform float uDrift;
uniform float uGather;
uniform float uPointSize;
uniform vec4 uPointer;
uniform vec2 uPointerLag;
uniform float uSplash;
uniform int uColorMode;
uniform vec3 uLight;
uniform float uLightAmt;
uniform float uScan;
uniform float uMarks;
uniform float uFocus;
uniform float uCellPx;
uniform highp float uDepthPass;

out vec4 vColor;
out float vMark;
out float vCover;
out float vEdge;
out float vFocus;

${At}

float decodeAlpha(float a, float back) {
  return clamp(back > 0.5 ? a * (255.0 / 127.0) : (a - 128.0 / 255.0) * (255.0 / 127.0), 0.0, 1.0);
}

void main() {
  uint id = uint(gl_VertexID);
  vec3 r = vec3(rnd(id * 3u), rnd(id * 3u + 1u), rnd(id * 3u + 2u));

  vec3 b = vec3(aPosB.xy, aPosB.z * uDepth);
  vec3 a = vec3(aPosA.xy, aPosA.z * uDepth);
  // Alpha byte: 128‥255 the picture, 0‥127 the backfill (cloud.ts).
  float bkA = step(aColA.a, 0.499);
  float bkB = step(aColB.a, 0.499);
  vec4 colA = vec4(aColA.rgb, decodeAlpha(aColA.a, bkA));
  vec4 colB = vec4(aColB.rgb, decodeAlpha(aColB.a, bkB));
  if (uScatterA > 0.5) {
    vec3 dir = normalize(r * 2.0 - 1.0 + 1e-4);
    a = dir * (0.8 + 2.2 * r.y) + vec3(0.0, 0.0, -0.6);
    colA = vec4(colB.rgb, 0.0);
    bkA = bkB;
  }
  float bk;

  vec3 p;
  vec4 col;
  float t = clamp(uT, 0.0, 1.0);
  if (uTravel == 1) {
    // Melt: the old picture drips away bottom-first, the new one rises.
    if (t < 0.5) {
      float k = clamp(t * 2.8 - (0.25 * (a.y * 0.5 + 0.5) + r.x * 0.15), 0.0, 1.0);
      p = a;
      p.y -= k * k * 2.6;
      p.x += sin(a.y * 9.0 + r.y * 6.2832) * k * 0.05;
      p.z -= k * 0.2;
      col = colA;
      col.a *= 1.0 - smoothstep(0.5, 1.0, k);
      bk = bkA;
    } else {
      float k = clamp((1.0 - t) * 2.8 - (0.25 * (0.5 - b.y * 0.5) + r.x * 0.15), 0.0, 1.0);
      p = b;
      p.y -= k * k * 2.6;
      p.x += sin(b.y * 9.0 + r.y * 6.2832) * k * 0.05;
      p.z -= k * 0.2;
      col = colB;
      col.a *= 1.0 - smoothstep(0.5, 1.0, k);
      bk = bkB;
    }
  } else if (uTravel == 2) {
    float e = smoothstep(0.0, 1.0, t);
    if (max(bkA, bkB) > 0.5) {
      // A backfill slot on either side: no shared spot to slide between.
      float side = step(0.5, e);
      p = mix(a, b, side);
      col = mix(colA, colB, side);
      col.a *= smoothstep(0.0, 0.35, abs(e - 0.5));
      bk = mix(bkA, bkB, side);
    } else {
      p = mix(a, b, e);
      col = mix(colA, colB, e);
      bk = 0.0;
    }
  } else if (uTravel == 3) {
    // Intro: out of the depth, centre first. A point's start waits on its
    // distance from the middle (and a little on chance), then a critically
    // damped spring, x(s) = 1 - (1 + ws) e^(-ws), carries it home.
    float wait = length(b.xy) * 0.55 + r.x * 0.3;
    float s = max(0.0, t * uDur - wait);
    float e = 1.0 - (1.0 + 5.2 * s) * exp(-5.2 * s);
    vec3 start = vec3(b.xy * (0.35 + 0.3 * r.z), b.z - 2.4 - 2.6 * r.y);
    p = mix(start, b, e);
    float ang = (1.0 - e) * (1.0 - e) * (1.4 + 0.8 * r.z);
    float cs = cos(ang);
    float sn = sin(ang);
    p.xy = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
    col = colB;
    // A faint far kernel from the first frame, full colour as it lands.
    col.a *= (0.3 + 0.7 * smoothstep(0.0, 0.6, e)) * smoothstep(0.0, 0.08, t);
    bk = bkB;
  } else {
    // Swarm: staggered, bowed through a swirl.
    float e = clamp((t - r.x * 0.35) / 0.65, 0.0, 1.0);
    e = e * e * (3.0 - 2.0 * e);
    float arc = sin(3.14159265 * e);
    p = mix(a, b, e);
    vec3 swirl = (r - 0.5) * 1.6 + vec3(0.0, 0.0, 0.6 * (r.z - 0.3));
    float ang = arc * (r.y - 0.5) * 2.4;
    float cs = cos(ang);
    float sn = sin(ang);
    p = vec3(p.x * cs - p.z * sn, p.y, p.x * sn + p.z * cs) + swirl * arc;
    col = mix(colA, colB, e);
    bk = mix(bkA, bkB, e);
  }

  p += restOffset(b, uTime, r, uDrift, uGather, uFocus);
  // Focus applies to the points that stay on the picture; the few Gather
  // lets go stay small glowing dust around it.
  float held = heldBy(r.x, uGather, uFocus);
  float focus = uFocus * held;

  // Scan: a band sweeping down the picture lights and lifts the points in it.
  float band = uScan > -8.0 ? exp(-pow((b.y - uScan) / 0.022, 2.0)) : 0.0;
  p.z += band * 0.06;

  // Splash: a soft lens that trails the cursor. The engine springs two
  // followers after it (uPointer.xy leads, uPointerLag lags) and the field's
  // strength (uPointer.z) eases in and lets go slowly; each point answers
  // to its own blend of the two, so the cloud parts like a wake, not all at
  // once. The push is dd · gaussian — nothing under the cursor's centre,
  // most a ring out, nothing far off — so it never flips direction.
  vec4 clip = uViewProj * vec4(p, 1.0);
  float amp = uPointer.z * uSplash;
  if (amp > 0.001) {
    vec2 ndc = clip.xy / clip.w;
    vec2 at = mix(uPointer.xy, uPointerLag, r.z);
    vec2 dd = (ndc - at) * vec2(uPointer.w, 1.0);
    float g = exp(-dot(dd, dd) / 0.05);
    p.xy += dd * g * amp * (1.2 + 0.9 * r.y);
    p.z += g * amp * (0.16 + 0.24 * r.z);
    clip = uViewProj * vec4(p, 1.0);
  }
  gl_Position = clip;
  // The backfill shows only once the cloud has landed (and never in flight).
  float showBack = smoothstep(0.45, 0.9, focus);

  vec3 c = col.rgb;
  if (uColorMode == 1) c = 1.0 - c;
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  // The light: brightness carried in the light colour. Black stays (near)
  // black, so a tinted look keeps a dark backdrop dark instead of lifting it
  // to a flat slab of the tint.
  c = mix(c, uLight * (0.03 + lum * 1.5), uLightAmt);
  float alpha = col.a;
  if (uColorMode == 2) {
    // On white: ink, normal blending (full strength once focused).
    c *= mix(0.82, 1.0, focus);
    alpha *= mix(0.78, 1.0, focus);
    vCover = 1.0;
  } else {
    // On dark: light that adds up — until focus makes it an opaque dot.
    alpha *= mix(0.9, 1.0, focus);
    vCover = focus;
  }
  c += band * 0.6;
  vEdge = mix(0.45, 0.94, focus);
  vFocus = focus;

  float size = uPointSize * (3.2 / clip.w);
  size = mix(size, max(size, uCellPx * 2.3 / clip.w), focus) * (1.0 + band * 1.4);
  // The backfill is sparser than the picture (≤ 22 % of the points): bigger dots close it up.
  size *= 1.0 + 0.4 * bk;
  vMark = 0.0;
  if (uMarks > 0.5 && id % 499u == 0u) {
    // A sparse "+" on the picture's content (faint where it is dark).
    vMark = 1.0;
    size = uPointSize * 4.5;
    c = uColorMode == 2 ? vec3(0.08) : mix(vec3(1.0), uLight, 0.5);
    alpha = col.a * clamp(0.15 + lum * 1.2, 0.0, 0.9);
  }
  gl_PointSize = clamp(size, 1.0, 64.0);
  alpha *= mix(1.0, showBack, bk);
  vColor = vec4(c, alpha);
  if (uDepthPass > 0.5) {
    // The depth pre-pass: this point's depth, eased toward the far plane
    // by (1 − focus) so occlusion grows with the focus, plus a small bias so
    // a point never hides itself or its neighbours on the same surface.
    // Loose points hide nothing (moved outside the clip volume).
    float z = min(0.9999, mix(0.9999, gl_Position.z / gl_Position.w, focus) + 3e-4);
    gl_Position = held > 0.5 && bk < 0.5 ? vec4(gl_Position.xy, z * gl_Position.w, gl_Position.w) : vec4(0.0, 0.0, 2.0, 1.0);
  } else if (bk > 0.5) {
    // The backfill tests against the pre-pass on the same eased scale (a
    // shade farther), so whatever stands in front of it always wins.
    float z = min(0.99995, mix(0.9999, gl_Position.z / gl_Position.w, focus) + 6e-4);
    gl_Position.z = z * gl_Position.w;
  }
}
`,Pt=`#version 300 es
precision mediump float;

in vec4 vColor;
in float vMark;
in float vCover;
in float vEdge;
in float vFocus;
uniform highp float uDepthPass;
out vec4 outColor;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  if (vMark > 0.5) {
    if (uDepthPass > 0.5) discard;
    vec2 m = abs(q);
    if (min(m.x, m.y) > 0.11 || max(m.x, m.y) > 0.95) discard;
    outColor = vec4(vColor.rgb * vColor.a, vColor.a * vCover);
    return;
  }
  // A disc in flight, a squircle once focused: a few-px disc on a jittered
  // grid leaves pinholes between the dots, the rounder square closes them.
  vec2 q2 = q * q;
  float d = mix(dot(q, q), sqrt(q2.x * q2.x + q2.y * q2.y), vFocus);
  if (d > 1.0) discard;
  // Depth pre-pass: only the opaque core of a point hides what is behind it.
  if (uDepthPass > 0.5 && d > vEdge) discard;
  float a = vColor.a * (1.0 - smoothstep(vEdge, 1.0, d));
  // Premultiplied; alpha × vCover: 0 adds light, 1 covers what is behind.
  outColor = vec4(vColor.rgb * a, a * vCover);
}
`,lt=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,Ct=`#version 300 es
precision mediump float;
uniform vec3 uColor;
uniform float uAlpha;
out vec4 outColor;
void main() {
  outColor = vec4(uColor * uAlpha, uAlpha);
}
`,Dt=`#version 300 es
precision mediump float;
uniform sampler2D uScene;
out vec4 outColor;
void main() {
  outColor = vec4(texelFetch(uScene, ivec2(gl_FragCoord.xy), 0).rgb, 1.0);
}
`,_t=()=>{if(typeof window>"u")return 131072;const u=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t=Math.min(window.screen.width,window.screen.height)<700;return u||t?4e4:(navigator.hardwareConcurrency||4)<=4?8e4:131072},Lt=720,j=35*Math.PI/180,ct=2.4,ut=.55,St=1.4,Bt=.14,It=2.5,ft=1,dt=.86,A={leadX:0,leadY:1,lagX:2,lagY:3,field:4,parX:5,parY:6},Ut=7,mt=10,pt=4.2,Nt=4.8,Ot=2.1,gt=2.4,X=(u,t,s,e,o)=>{const r=u[t*2]-s,h=u[t*2+1],a=h+e*r,n=Math.exp(-e*o);u[t*2]=s+(r+a*o)*n,u[t*2+1]=(h-a*e*o)*n},zt={swarm:0,melt:1,settle:2,intro:3},Ht=()=>typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,bt=(u,t)=>{const s=parseInt(u.slice(1,7),16);t[0]=(s>>16&255)/255,t[1]=(s>>8&255)/255,t[2]=(s&255)/255},Xt=u=>new Promise((t,s)=>{const e=new Image;e.crossOrigin="anonymous",e.decoding="async",e.onload=()=>t(e),e.onerror=()=>s(new Error(`Couldn't load ${u}`)),e.src=u}),Z=(u,t,s,e,o)=>{const r=document.createElement("canvas");r.width=e,r.height=o;const h=r.getContext("2d",{willReadFrequently:!0});if(!h)throw new Error("2D canvas unavailable");h.drawImage(u,0,0,t,s,0,0,e,o);const{data:a}=h.getImageData(0,0,e,o);return{width:e,height:o,data:a}},tt=(u,t,s)=>{const e=(a,n)=>{const i=u.createShader(a);if(!i)throw new Error("createShader failed");if(u.shaderSource(i,n),u.compileShader(i),!u.getShaderParameter(i,u.COMPILE_STATUS)&&!u.isContextLost())throw new Error(u.getShaderInfoLog(i)??"shader compile failed");return i},o=u.createProgram();if(!o)throw new Error("createProgram failed");const r=e(u.VERTEX_SHADER,t),h=e(u.FRAGMENT_SHADER,s);if(u.attachShader(o,r),u.attachShader(o,h),u.linkProgram(o),u.deleteShader(r),u.deleteShader(h),!u.getProgramParameter(o,u.LINK_STATUS)&&!u.isContextLost())throw new Error(u.getProgramInfoLog(o)??"program link failed");return o},Gt=["uViewProj","uTime","uT","uDur","uTravel","uScatterA","uDepth","uDrift","uGather","uPointSize","uPointer","uPointerLag","uSplash","uColorMode","uLight","uLightAmt","uScan","uMarks","uFocus","uCellPx","uDepthPass"],vt=(u,t)=>{const s=t.length;if(s===0)return 0;let e=0;const o=Math.max(1,Math.floor(u.count/(s*40)));for(let r=7;r<u.count&&e<s;r+=o){if(u.colors[r*4+3]<228)continue;const h=u.positions[r*3],a=u.positions[r*3+1];if(Math.abs(h)>u.halfW*.85||Math.abs(a)>u.halfH*.85)continue;let n=!1;for(let i=0;i<e;i++){const l=t[i],c=u.positions[l*3]-h,d=u.positions[l*3+1]-a;if(c*c+d*d<.06){n=!0;break}}n||(t[e++]=r)}for(let r=e;r<s;r++)t[r]=t[0]??0;return e};class Wt{constructor(t,s){this.prog=null,this.gpu=new WeakMap,this.gpuAll=new Set,this.sceneTex=null,this.sceneFbo=null,this.sceneDepth=null,this.halfFloat=!1,this.cache=new Map,this.pictures=[],this.index=0,this.loadToken=0,this.estimator=null,this.downloadProgress=0,this.modelMessage=null,this.from=null,this.to=null,this.travel="swarm",this.travelT=1,this.travelDur=1,this.idleFor=0,this.rest=0,this.time=0,this.last=0,this.raf=0,this.camDist=3,this.camTarget=3,this.pointerX=0,this.pointerY=0,this.hovering=!1,this.moved=0,this.speed=0,this.boost=0,this.springs=new Float32Array(Ut*2),this.hudAlpha=0,this.frameNo=0,this.cleared=!1,this.cssW=1,this.cssH=1,this.dpr=1,this.visible=!0,this.reduced=!1,this.lost=!1,this.destroyed=!1,this.recording=null,this.viewProj=new Float32Array(16),this.bg=new Float32Array(3),this.light=new Float32Array(3),this.tmp=new Float32Array(3),this.trackerIdx=new Int32Array(0),this.trackerScreen=new Float32Array(0),this.trackerLabels=[],this.hudColor="#ffffff",this.thumbJobs=[],this.thumbSize={width:256,height:160},this.onThumb=null,this.thumbCache=new Map,this.thumbTarget=null,this.thumbPending=null,this.thumbEncoding=!1,this.thumbTimer=null,this.thumbCanvas=null,this.resizeObserver=null,this.intersectionObserver=null,this.cleanups=[],this.frame=n=>{if(this.raf=0,!this.canRun())return;const i=Math.min(.05,Math.max(0,(n-this.last)/1e3));if(this.last=n,this.step(i),this.render(this.dpr,!1),this.recording){const l=this.recording.getContext("2d");l&&(l.drawImage(this.canvas,0,0),this.hudAlpha>.01&&l.drawImage(this.hud,0,0))}(this.busy()||this.recording)&&(this.raf=requestAnimationFrame(this.frame))},this.box=t,this.opts=s,this.settings=s.settings,this.count=Math.max(1e3,Math.round(s.points??_t())),this.reduced=s.reducedMotion??Ht(),this.canvas=document.createElement("canvas"),s.canvasClassName&&(this.canvas.className=s.canvasClassName),Object.assign(this.canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%"});const e=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!e)throw new Error("WebGL2 isn't available in this browser.");this.gl=e,this.hud=document.createElement("canvas"),Object.assign(this.hud.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"});const o=this.hud.getContext("2d");if(!o)throw new Error("2D canvas unavailable");this.hudCtx=o,this.initGL(),this.applyColours(),t.appendChild(this.canvas),t.appendChild(this.hud);const r=n=>{n.preventDefault(),this.lost=!0,cancelAnimationFrame(this.raf),this.raf=0,this.thumbPending=null,this.thumbTarget=null},h=()=>{this.destroyed||(this.lost=!1,this.initGL(),this.wake(),this.scheduleThumbs())};this.canvas.addEventListener("webglcontextlost",r),this.canvas.addEventListener("webglcontextrestored",h),this.cleanups.push(()=>{this.canvas.removeEventListener("webglcontextlost",r),this.canvas.removeEventListener("webglcontextrestored",h)}),this.resizeObserver=new ResizeObserver(()=>{this.layout(),this.wake()}),this.resizeObserver.observe(t),this.layout(),this.intersectionObserver=new IntersectionObserver(n=>{this.visible=n.some(i=>i.isIntersecting),this.wake()},{rootMargin:"64px"}),this.intersectionObserver.observe(t);const a=()=>this.wake();if(document.addEventListener("visibilitychange",a),this.cleanups.push(()=>document.removeEventListener("visibilitychange",a)),s.reducedMotion===void 0&&typeof window.matchMedia=="function"){const n=window.matchMedia("(prefers-reduced-motion: reduce)"),i=()=>{this.reduced=n.matches,this.reduced&&this.finishTravel(),this.wake()};n.addEventListener("change",i),this.cleanups.push(()=>n.removeEventListener("change",i))}s.interactive!==!1&&this.bindPointer()}getCanvas(){return this.canvas}getPointCount(){return this.count}getIndex(){return this.index}getStatus(){const t=this.pictures[this.index];return this.settings.depthSource==="luma"||!t?{depth:"luma",progress:0,message:null}:t.model?{depth:"model",progress:1,message:null}:t.modelState==="failed"?{depth:"fallback",progress:0,message:this.modelMessage}:this.downloadProgress<1?{depth:"downloading",progress:this.downloadProgress,message:null}:{depth:"estimating",progress:1,message:null}}setSettings(t){const s=this.settings;this.settings=t,this.applyColours(),t.trackers!==s.trackers&&this.pickTrackers(),t.depthSource!==s.depthSource&&(this.travelT>=1&&this.settleToDepth(),this.queueModel(),this.emitStatus()),this.wake()}async setPictures(t){const s=++this.loadToken,e=[],o=await Promise.all(t.map(async(i,l)=>{const c=this.cache.get(i);if(c)return c;try{const d=await this.preparePicture(i,l+1);return this.cache.set(i,d),d}catch{return e.push(i),null}}));if(s!==this.loadToken||this.destroyed)return e;const r=o.filter(i=>i!==null);for(const[i,l]of this.cache)r.includes(l)||(this.freeCloud(l.luma),l.model&&this.freeCloud(l.model),this.cache.delete(i),this.thumbCache.delete(l));if(r.length===0)return this.pictures=[],e;const h=this.pictures[this.index],a=this.to===null;this.pictures=r;const n=h?r.indexOf(h):-1;if(n>=0)this.index=n;else{this.index=0;const i=this.cloudOf(r[0]);a?(this.from=this.opts.intro===!1?i:null,this.to=i,this.travel="intro",this.travelDur=ct,this.travelT=this.opts.intro===!1||this.reduced?1:0,this.travelT>=1&&(this.from=i),this.onTargetChanged(),this.travelT<1&&(this.camDist=this.camTarget+ut)):this.travelTo(i,this.settings.travel,this.settings.travelTime),this.opts.onPicture?.(this.index,r.length)}return this.queueModel(),this.emitStatus(),this.wake(),this.refreshThumbs(),e}next(){this.pictures.length!==0&&this.goTo((this.index+1)%this.pictures.length)}goTo(t){const s=this.pictures[t];s&&(this.index=t,this.travelTo(this.cloudOf(s),this.settings.travel,this.settings.travelTime),this.opts.onPicture?.(t,this.pictures.length),this.emitStatus(),this.refreshThumbs())}replayIntro(){!this.to||this.reduced||(this.from=null,this.travel="intro",this.travelDur=ct,this.travelT=0,this.camDist=this.camTarget+ut,this.wake())}setRecording(t){if(!t)return this.recording=null,null;const s=document.createElement("canvas");return s.width=this.canvas.width,s.height=this.canvas.height,this.recording=s,this.wake(),s}capture(t=2){if(this.lost||!this.prog||!this.to)return null;const s=this.gl,e=Math.min(s.getParameter(s.MAX_RENDERBUFFER_SIZE),4096),o=Math.min(t,e/Math.max(this.cssW,this.cssH)),r=Math.max(1,Math.round(this.cssW*o)),h=Math.max(1,Math.round(this.cssH*o)),a=this.canvas.width,n=this.canvas.height;this.allocate(r,h),this.render(o,!0);const i=document.createElement("canvas");i.width=r,i.height=h;const l=i.getContext("2d");if(!l)return null;l.drawImage(this.canvas,0,0),this.hudAlpha>.01&&l.drawImage(this.hud,0,0);const c=i.toDataURL("image/png");return this.allocate(a,n),this.render(this.dpr,!0),c}destroy(){this.destroyed=!0,cancelAnimationFrame(this.raf),this.raf=0,this.thumbTimer?.(),this.thumbTimer=null,this.onThumb=null,this.thumbCache.clear(),this.resizeObserver?.disconnect(),this.intersectionObserver?.disconnect();for(const t of this.cleanups)t();if(this.estimator?.destroy(),this.estimator=null,!this.lost&&!this.gl.isContextLost()){for(const t of this.gpuAll)this.gl.deleteBuffer(t.pos),this.gl.deleteBuffer(t.col);this.gl.getExtension("WEBGL_lose_context")?.loseContext()}this.gpuAll.clear(),this.canvas.remove(),this.hud.remove()}setThumbnails(t,s,e){this.thumbJobs=t,this.thumbSize={width:Math.max(16,Math.round(s.width)),height:Math.max(16,Math.round(s.height))},this.onThumb=e,this.refreshThumbs()}thumbCloud(t,s){return s.depthSource==="model"&&t.model?t.model:t.luma}freshThumb(t,s){const e=this.thumbCache.get(t)?.get(s.id);return!e||e.settings!==s.settings||e.cloud!==this.thumbCloud(t,s.settings)?null:e}refreshThumbs(){const t=this.pictures[this.index],s=this.onThumb;if(!(!t||!s)){for(const e of this.thumbJobs){const o=this.thumbCache.get(t)?.get(e.id);s(e.id,o&&o.settings===e.settings?o.image:null)}this.scheduleThumbs()}}nextThumb(){const t=this.pictures[this.index];if(!t)return null;const s=this.thumbJobs.find(e=>!this.freshThumb(t,e));if(s)return{pic:t,job:s};for(const e of this.pictures){if(e===t)continue;const o=this.thumbJobs.find(r=>!this.freshThumb(e,r)&&!(r.settings.depthSource==="model"&&e.modelState==="pending"));if(o)return{pic:e,job:o}}return null}scheduleThumbs(t=0){if(this.thumbTimer||this.destroyed||!this.onThumb)return;if(t>0){const e=window.setTimeout(()=>{this.thumbTimer=null,this.scheduleThumbs()},t);this.thumbTimer=()=>window.clearTimeout(e);return}const s=e=>{this.thumbTimer=null,this.pumpThumbs(e)};if(typeof window.requestIdleCallback=="function"){const e=window.requestIdleCallback(s,{timeout:1e3});this.thumbTimer=()=>window.cancelIdleCallback(e)}else{const e=window.setTimeout(()=>s(),50);this.thumbTimer=()=>window.clearTimeout(e)}}pumpThumbs(t){if(this.destroyed||this.lost||!this.onThumb||this.thumbEncoding)return;const s=this.gl,e=this.thumbPending;if(e){const r=s.clientWaitSync(e.sync,0,0);if(r===s.TIMEOUT_EXPIRED){this.scheduleThumbs(16);return}s.deleteSync(e.sync),this.thumbPending=null;const h=this.thumbTarget;if(r===s.WAIT_FAILED||!h||h.w!==e.w||h.h!==e.h){this.scheduleThumbs();return}const a=new Uint8Array(e.w*e.h*4);s.bindBuffer(s.PIXEL_PACK_BUFFER,h.pbo),s.getBufferSubData(s.PIXEL_PACK_BUFFER,0,a),s.bindBuffer(s.PIXEL_PACK_BUFFER,null),this.finishThumb(e,a);return}if(!this.to||!this.prog)return;const o=this.nextThumb();if(o){if(this.travelT<1||this.rest<.9){this.scheduleThumbs(250);return}if(t&&!t.didTimeout&&t.timeRemaining()<4){this.scheduleThumbs();return}this.drawThumb(o.pic,o.job),this.scheduleThumbs()}}thumbTargetOf(t,s){const e=this.thumbTarget;if(e&&e.w===t&&e.h===s)return e;const o=this.gl;e&&(o.deleteFramebuffer(e.fbo),o.deleteTexture(e.tex),o.deleteRenderbuffer(e.depth),o.deleteBuffer(e.pbo),this.thumbTarget=null);const r=o.createFramebuffer(),h=o.createTexture(),a=o.createRenderbuffer(),n=o.createBuffer();return!r||!h||!a||!n?null:(o.bindTexture(o.TEXTURE_2D,h),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST),o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,t,s,0,o.RGBA,o.UNSIGNED_BYTE,null),o.bindRenderbuffer(o.RENDERBUFFER,a),o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_COMPONENT24,t,s),o.bindRenderbuffer(o.RENDERBUFFER,null),o.bindFramebuffer(o.FRAMEBUFFER,r),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,h,0),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,a),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindBuffer(o.PIXEL_PACK_BUFFER,n),o.bufferData(o.PIXEL_PACK_BUFFER,t*s*4,o.STREAM_READ),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),this.thumbTarget={fbo:r,tex:h,depth:a,pbo:n,w:t,h:s},this.thumbTarget)}drawThumb(t,s){const{width:e,height:o}=this.thumbSize,r=this.thumbTargetOf(e,o);if(!r)return;const h=this.gl,a=this.thumbCloud(t,s.settings),n={settings:this.settings,from:this.from,to:this.to,travel:this.travel,travelT:this.travelT,rest:this.rest,time:this.time,camDist:this.camDist,cssW:this.cssW,cssH:this.cssH,springs:this.springs.slice()};try{const i={...s.settings,trails:!1};this.settings=i,this.applyColours();const l=this.hudColor;this.from=a,this.to=a,this.travel="settle",this.travelT=1,this.rest=1,this.time=It,this.springs.fill(0),this.cssW=e,this.cssH=o;const c=Math.tan(j/2);this.camDist=Math.max(a.halfH/(c*ft),a.halfW/(c*(e/o)*ft))+.15;const d=o/this.camDist/(Math.max(1,this.canvas.height)/Math.max(.1,this.camTarget)),f=this.dpr*d,m=this.count*Math.max(.01,i.density),p=i.pointSize*f*(3.2/this.camDist),g=m*Math.min(1,3*p*p),b=Math.min(m,e*o*.7),M=Math.min(1,Math.max(0,i.sharpness)),w=Math.round(g+(b-g)*M*M);if(!this.drawScene(r.fbo,e,o,f,!1,Math.max(1e3,w)))return;const y=i.track||i.links?this.thumbHud(a,e,o):null;h.bindFramebuffer(h.READ_FRAMEBUFFER,r.fbo),h.bindBuffer(h.PIXEL_PACK_BUFFER,r.pbo),h.readPixels(0,0,e,o,h.RGBA,h.UNSIGNED_BYTE,0),h.bindBuffer(h.PIXEL_PACK_BUFFER,null),h.bindFramebuffer(h.FRAMEBUFFER,null);const T=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);if(!T)return;h.flush(),this.thumbPending={pic:t,job:s,cloud:a,sync:T,w:e,h:o,hud:y,hudColor:l}}finally{this.settings=n.settings,this.from=n.from,this.to=n.to,this.travel=n.travel,this.travelT=n.travelT,this.rest=n.rest,this.time=n.time,this.camDist=n.camDist,this.cssW=n.cssW,this.cssH=n.cssH,this.springs.set(n.springs),this.applyColours()}}thumbHud(t,s,e){const o=this.settings,r=new Int32Array(Math.max(0,Math.round(o.trackers))),h=vt(t,r);if(h===0)return null;const a=this.viewProj,n=new Float32Array(3),i=new Float32Array(h*2);for(let l=0;l<h;l++){const c=r[l],d=t.positions[c*3],f=t.positions[c*3+1],m=t.positions[c*3+2]*o.depth;ht(d,f,c,this.time,this.reduced?0:o.drift,o.gather,this.focus(),n);const p=d+n[0],g=f+n[1],b=m+n[2],M=a[3]*p+a[7]*g+a[11]*b+a[15];if(M<=.01){i[l*2]=NaN;continue}i[l*2]=(a[0]*p+a[4]*g+a[8]*b+a[12])/M*.5*s+.5*s,i[l*2+1]=(.5-(a[1]*p+a[5]*g+a[9]*b+a[13])/M*.5)*e}return i}async finishThumb(t,s){this.thumbEncoding=!0;try{const{w:e,h:o}=t,r=new Uint8ClampedArray(e*o*4),h=e*4;for(let d=0;d<o;d++)r.set(s.subarray((o-1-d)*h,(o-d)*h),d*h);const a=this.thumbCanvas??document.createElement("canvas");this.thumbCanvas=a,a.width!==e&&(a.width=e),a.height!==o&&(a.height=o);const n=a.getContext("2d");if(!n)return;n.putImageData(new ImageData(r,e,o),0,0);const i=t.hud;if(i){const d=t.job.settings,f=i.length/2;if(n.save(),n.strokeStyle=t.hudColor,n.lineWidth=1,d.links){n.globalAlpha=.35,n.beginPath();for(let m=0;m<f;m++){const p=(m+1)%f;Number.isNaN(i[m*2])||Number.isNaN(i[p*2])||(n.moveTo(i[m*2],i[m*2+1]),n.lineTo(i[p*2],i[p*2+1]))}n.stroke()}if(d.track){n.globalAlpha=.85,n.beginPath();for(let g=0;g<f;g++){const b=i[g*2],M=i[g*2+1];Number.isNaN(b)||(n.moveTo(b-4,M-4+2),n.lineTo(b-4,M-4),n.lineTo(b-4+2,M-4),n.moveTo(b+4-2,M+4),n.lineTo(b+4,M+4),n.lineTo(b+4,M+4-2))}n.stroke()}n.restore()}const l=await createImageBitmap(a);if(this.destroyed||!this.pictures.includes(t.pic))return;let c=this.thumbCache.get(t.pic);c||(c=new Map,this.thumbCache.set(t.pic,c)),c.set(t.job.id,{cloud:t.cloud,settings:t.job.settings,image:l}),this.pictures[this.index]===t.pic&&this.onThumb?.(t.job.id,l)}catch{}finally{this.thumbEncoding=!1,this.scheduleThumbs()}}async preparePicture(t,s){const e=await Xt(t),o=e.naturalWidth,r=e.naturalHeight;if(!o||!r)throw new Error("empty image");const h=Math.min(1,Lt/Math.max(o,r)),a=Z(e,o,r,Math.max(1,Math.round(o*h)),Math.max(1,Math.round(r*h))),n=xt(o,r),i=Z(e,o,r,n.width,n.height),l=160/Math.max(o,r),c=Z(e,o,r,Math.max(2,Math.round(o*l)),Math.max(2,Math.round(r*l))),d=nt(a,Et(c),this.count,s);return{src:t,seed:s,colour:a,modelInput:i,luma:d,model:null,modelState:"none"}}cloudOf(t){return this.settings.depthSource==="model"&&t.model?t.model:t.luma}queueModel(){if(this.settings.depthSource!=="model"||this.destroyed)return;const t=[...this.pictures.slice(this.index),...this.pictures.slice(0,this.index)];for(const s of t)s.modelState==="none"&&(s.modelState="pending",this.estimator||(this.estimator=new wt,this.estimator.onProgress=(e,o)=>{this.downloadProgress=o>0?Math.min(1,e/o):0,this.emitStatus()}),this.estimator.estimate(s.modelInput).then(e=>this.onModelDepth(s,e),e=>{s.modelState="failed",this.modelMessage=e instanceof Error?e.message:"The depth model failed.",this.emitStatus()}))}onModelDepth(t,s){this.destroyed||(this.downloadProgress=1,t.model=nt(t.colour,s,this.count,t.seed,t.luma.back),t.modelState="done",this.travelT>=1&&this.settleToDepth(),this.refreshThumbs(),this.emitStatus())}settleToDepth(){const t=this.pictures[this.index];if(!t||!this.to)return;const s=this.cloudOf(t);s===this.to||s!==t.luma&&s!==t.model||this.to!==t.luma&&this.to!==t.model||this.travelTo(s,"settle",St)}emitStatus(){this.opts.onStatus?.(this.getStatus())}travelTo(t,s,e){this.from=this.to??t,this.to=t,this.travel=s,this.travelDur=Math.max(.05,e),this.travelT=this.reduced?1:0,this.travelT>=1&&(this.from=t),this.idleFor=0,this.onTargetChanged(),this.wake()}finishTravel(){this.travelT=1,this.to&&(this.from=this.to)}onTargetChanged(){const t=this.to;if(!t)return;const s=Math.tan(j/2),e=this.cssW/Math.max(1,this.cssH),o=t.halfH/(s*dt),r=t.halfW/(s*e*dt);this.camTarget=Math.max(o,r)+.3,(this.travelT>=1||this.from===null)&&(this.camDist=this.camTarget),this.pickTrackers()}pickTrackers(){const t=this.to,s=t?Math.max(0,Math.round(this.settings.trackers)):0;this.trackerIdx.length!==s&&(this.trackerIdx=new Int32Array(s),this.trackerScreen=new Float32Array(s*3),this.trackerLabels=new Array(s).fill("")),!(!t||s===0)&&(vt(t,this.trackerIdx),this.trackerLabels.fill(""))}initGL(){const t=this.gl,s=tt(t,Rt,Pt),e=tt(t,lt,Ct),o=tt(t,lt,Dt),r={};for(const h of Gt)r[h]=t.getUniformLocation(s,h);r.fadeColor=t.getUniformLocation(e,"uColor"),r.fadeAlpha=t.getUniformLocation(e,"uAlpha"),r.copyScene=t.getUniformLocation(o,"uScene"),this.prog={points:s,fade:e,copy:o,u:r},this.gpu=new WeakMap,this.gpuAll.clear(),this.halfFloat=t.getExtension("EXT_color_buffer_float")!==null,this.sceneTex=null,this.sceneFbo=null,this.sceneDepth=null,this.thumbTarget=null,this.thumbPending=null,this.allocate(this.canvas.width||1,this.canvas.height||1)}gpuOf(t){const s=this.gpu.get(t);if(s)return s;const e=this.gl,o=e.createBuffer(),r=e.createBuffer();if(!o||!r)return null;e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,t.positions,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.colors,e.STATIC_DRAW);const h={pos:o,col:r};return this.gpu.set(t,h),this.gpuAll.add(h),h}freeCloud(t){const s=this.gpu.get(t);s&&(this.gpu.delete(t),this.gpuAll.delete(s),this.lost||(this.gl.deleteBuffer(s.pos),this.gl.deleteBuffer(s.col)))}allocate(t,s){const e=this.gl;if(this.canvas.width=t,this.canvas.height=s,this.hud.width=t,this.hud.height=s,this.lost)return;this.sceneTex&&e.deleteTexture(this.sceneTex),this.sceneFbo&&e.deleteFramebuffer(this.sceneFbo),this.sceneDepth&&e.deleteRenderbuffer(this.sceneDepth);const o=e.createTexture(),r=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.halfFloat?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,s,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE&&this.halfFloat&&(this.halfFloat=!1,e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,s,0,e.RGBA,e.UNSIGNED_BYTE,null));const h=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,h),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t,s),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,h),e.bindRenderbuffer(e.RENDERBUFFER,null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sceneTex=o,this.sceneFbo=r,this.sceneDepth=h,this.cleared=!1}layout(){const t=this.box.getBoundingClientRect();this.cssW=Math.max(1,t.width),this.cssH=Math.max(1,t.height),this.dpr=Math.min(window.devicePixelRatio||1,this.opts.maxDpr??2);const s=Math.max(1,Math.round(this.cssW*this.dpr)),e=Math.max(1,Math.round(this.cssH*this.dpr));(s!==this.canvas.width||e!==this.canvas.height)&&this.allocate(s,e),this.recording&&(this.recording.width=s,this.recording.height=e),this.onTargetChanged()}applyColours(){const t=this.settings;bt(t.background,this.bg),bt(t.light,this.light),this.hudColor=t.colorMode==="white"?"#18181b":t.light}bindPointer(){const t=this.box;let s=0,e=0,o=!1;const r=l=>{const c=this.canvas.getBoundingClientRect();return[(l.clientX-c.left)/c.width*2-1,1-(l.clientY-c.top)/c.height*2]},h=(l,c)=>{const d=this.springs;for(const[f,m]of[[A.leadX,l],[A.leadY,c],[A.lagX,l],[A.lagY,c]])d[f*2]=m,d[f*2+1]=0},a=l=>{if(this.reduced)return;const[c,d]=r(l);o?this.moved+=Math.hypot(c-s,d-e):this.springs[A.field*2]<.02&&h(c,d),o=!0,this.hovering=!0,s=c,e=d,this.pointerX=c,this.pointerY=d,this.wake()},n=l=>{if(this.reduced)return;const[c,d]=r(l);!o&&this.springs[A.field*2]<.02&&h(c,d),o=!0,this.hovering=!0,s=c,e=d,this.pointerX=c,this.pointerY=d,this.boost=1,this.wake()},i=()=>{o=!1,this.hovering=!1,this.wake()};t.addEventListener("pointermove",a,{passive:!0}),t.addEventListener("pointerdown",n,{passive:!0}),t.addEventListener("pointerleave",i,{passive:!0}),t.addEventListener("pointercancel",i,{passive:!0}),this.cleanups.push(()=>{t.removeEventListener("pointermove",a),t.removeEventListener("pointerdown",n),t.removeEventListener("pointerleave",i),t.removeEventListener("pointercancel",i)})}canRun(){return!this.destroyed&&!this.lost&&this.visible&&!document.hidden&&this.to!==null}wake(){this.raf||!this.canRun()||(this.last=performance.now(),this.raf=requestAnimationFrame(this.frame))}busy(){return this.reduced?this.travelT<1||Math.abs(this.camDist-this.camTarget)>.001:!0}step(t){const s=this.settings;this.reduced||(this.time+=t),this.travelT<1?(this.travelT=Math.min(1,this.travelT+t/this.travelDur),this.travelT>=1&&(this.finishTravel(),this.settleToDepth())):s.autoplay&&this.pictures.length>1&&!this.reduced&&(this.idleFor+=t,this.idleFor>=s.hold&&this.next());const e=this.travel==="settle"?1:this.travel==="intro"?Math.min(1,Math.max(0,(this.travelT-.45)/.45)):Math.min(1,Math.max(0,(this.travelT-.75)/.25)),o=e>this.rest?2.5:6;this.rest+=(e-this.rest)*(this.reduced?1:1-Math.exp(-t*o));const r=1-Math.exp(-t*2.2);this.camDist+=(this.camTarget-this.camDist)*(this.reduced?1:r),this.stepPointer(t);const h=(s.track||s.links)&&(this.travelT>=1||this.travel==="settle"),a=1-Math.exp(-t*5);this.hudAlpha+=((h?1:0)-this.hudAlpha)*(this.reduced?1:a),this.frameNo++}stepPointer(t){const s=this.springs,e=t>0?this.moved/t:0;this.moved=0,this.speed+=(Math.min(e,6)-this.speed)*(1-Math.exp(-t*6)),this.boost*=Math.exp(-t*2.2);const o=this.hovering&&!this.reduced,r=o?Math.min(1.25,.35+.7*Math.min(1,this.speed/2.5)+.6*this.boost):0,h=s[A.field*2];X(s,A.field,r,r>h?Nt:Ot,t),s[A.field*2]<0&&(s[A.field*2]=0),X(s,A.leadX,this.pointerX,mt,t),X(s,A.leadY,this.pointerY,mt,t),X(s,A.lagX,s[A.leadX*2],pt,t),X(s,A.lagY,s[A.leadY*2],pt,t),X(s,A.parX,o?this.pointerX:0,gt,t),X(s,A.parY,o?this.pointerY:0,gt,t)}focus(){return Math.min(1,Math.max(0,this.settings.sharpness))*this.rest}updateViewProj(){const t=this.settings,s=this.reduced?0:1,e=this.time,o=this.springs[A.parX*2],r=this.springs[A.parY*2],h=s*(t.turn*.55*Math.sin(e*.21)+o*.16*(.3+t.turn)),a=s*(t.turn*.12*Math.sin(e*.13)-r*.1*(.3+t.turn)),n=Math.cos(h),i=Math.sin(h),l=Math.cos(a),c=Math.sin(a),d=this.cssW/Math.max(1,this.cssH),f=1/Math.tan(j/2),m=.05,p=40,g=1/(m-p),b=(p+m)*g,M=2*p*m*g,w=f/d,y=this.camDist,T=this.viewProj;T[0]=w*n,T[1]=f*c*i,T[2]=b*-l*i,T[3]=l*i,T[4]=0,T[5]=f*l,T[6]=b*c,T[7]=-c,T[8]=w*i,T[9]=f*-c*n,T[10]=b*l*n,T[11]=-l*n,T[12]=0,T[13]=0,T[14]=b*-y+M,T[15]=y}bindCloud(t,s,e){const o=this.gl;o.bindBuffer(o.ARRAY_BUFFER,t.pos),o.enableVertexAttribArray(s),o.vertexAttribPointer(s,3,o.FLOAT,!1,0,0),o.bindBuffer(o.ARRAY_BUFFER,t.col),o.enableVertexAttribArray(e),o.vertexAttribPointer(e,4,o.UNSIGNED_BYTE,!0,0,0)}render(t,s){const e=this.prog;if(!e||this.lost)return;const o=this.gl,r=this.canvas.width,h=this.canvas.height,a=this.settings.trails&&!this.reduced&&!s&&this.cleared;if(!this.drawScene(this.sceneFbo,r,h,t,a,this.count))return;this.cleared=!0,o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,r,h),o.useProgram(e.copy),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.sceneTex),o.uniform1i(e.u.copyScene,0),o.drawArrays(o.TRIANGLES,0,3);const n=this.hudCtx;n.clearRect(0,0,r,h),this.hudAlpha>.01&&this.drawHud(n,r,h,t)}drawScene(t,s,e,o,r,h){const a=this.prog,n=this.to;if(!a||!n||this.lost)return!1;const i=this.gl,l=this.settings,c=a.u,d=this.gpuOf(n),f=this.from?this.gpuOf(this.from):d;if(!d||!f)return!1;this.updateViewProj(),i.bindFramebuffer(i.FRAMEBUFFER,t),i.viewport(0,0,s,e),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.useProgram(a.fade),i.uniform3fv(c.fadeColor,this.bg),i.uniform1f(c.fadeAlpha,r?Bt:1),i.drawArrays(i.TRIANGLES,0,3),i.useProgram(a.points),this.bindCloud(f,0,1),this.bindCloud(d,2,3),i.uniformMatrix4fv(c.uViewProj,!1,this.viewProj),i.uniform1f(c.uTime,this.time),i.uniform1f(c.uT,this.travelT),i.uniform1f(c.uDur,this.travelDur),i.uniform1i(c.uTravel,zt[this.travel]),i.uniform1f(c.uScatterA,this.from===null?1:0),i.uniform1f(c.uDepth,l.depth),i.uniform1f(c.uDrift,this.reduced?0:l.drift),i.uniform1f(c.uGather,l.gather),i.uniform1f(c.uPointSize,l.pointSize*o);const m=this.springs;i.uniform4f(c.uPointer,m[A.leadX*2],m[A.leadY*2],this.reduced?0:Math.max(0,m[A.field*2]),this.cssW/this.cssH),i.uniform2f(c.uPointerLag,m[A.lagX*2],m[A.lagY*2]),i.uniform1f(c.uSplash,l.splash),i.uniform1i(c.uColorMode,l.colorMode==="negative"?1:l.colorMode==="white"?2:0),i.uniform3fv(c.uLight,this.light),i.uniform1f(c.uLightAmt,l.lightAmount),i.uniform1f(c.uScan,l.scan?this.scanY(n):-9),i.uniform1f(c.uMarks,l.marks?1:0);const p=this.focus();i.uniform1f(c.uFocus,p);const g=Math.max(.01,l.density),b=Math.max(1,Math.min(h,this.count,Math.round(this.count*g))),M=b/this.count*Math.max(.1,1-(1-l.gather)*(1-.75*p)*p);return i.uniform1f(c.uCellPx,n.cell/Math.sqrt(M)*(e/2)/Math.tan(j/2)),p>.001&&(i.clear(i.DEPTH_BUFFER_BIT),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.disable(i.BLEND),i.colorMask(!1,!1,!1,!1),i.depthMask(!0),i.uniform1f(c.uDepthPass,1),i.drawArrays(i.POINTS,0,b),i.colorMask(!0,!0,!0,!0),i.depthMask(!1),i.enable(i.BLEND)),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.uniform1f(c.uDepthPass,0),i.drawArrays(i.POINTS,0,b),i.disable(i.DEPTH_TEST),i.depthMask(!0),i.disableVertexAttribArray(0),i.disableVertexAttribArray(1),i.disableVertexAttribArray(2),i.disableVertexAttribArray(3),i.disable(i.BLEND),!0}scanY(t){if(this.reduced)return 0;const s=this.time*.12%1;return t.halfH*1.1-s*t.halfH*2.2}drawHud(t,s,e,o){const r=this.to,h=this.settings,a=this.trackerIdx.length;if(!r||a===0)return;const n=this.viewProj,i=this.trackerScreen,l=this.tmp,c=this.frameNo%8===0||this.trackerLabels[0]==="",d=this.focus();for(let f=0;f<a;f++){const m=this.trackerIdx[f],p=r.positions[m*3],g=r.positions[m*3+1],b=r.positions[m*3+2]*h.depth;ht(p,g,m,this.time,this.reduced?0:h.drift,h.gather,d,l);const M=p+l[0],w=g+l[1],y=b+l[2],T=n[3]*M+n[7]*w+n[11]*y+n[15];if(T<=.01){i[f*3+2]=0;continue}if(i[f*3]=(n[0]*M+n[4]*w+n[8]*y+n[12])/T*.5*s+.5*s,i[f*3+1]=(.5-(n[1]*M+n[5]*w+n[9]*y+n[13])/T*.5)*e,i[f*3+2]=1,c){const P=D=>(D>=0?"+":"−")+Math.abs(D).toFixed(2);this.trackerLabels[f]=`${String(f+1).padStart(2,"0")}  ${P(M)} ${P(w)} ${P(y)}`}}if(t.save(),t.strokeStyle=this.hudColor,t.fillStyle=this.hudColor,t.lineWidth=Math.max(1,o),h.links){t.globalAlpha=this.hudAlpha*.4,t.beginPath();for(let f=0;f<a;f++){const m=f,p=(f+1)%a,g=(f+3)%a;i[m*3+2]&&(i[p*3+2]&&(t.moveTo(i[m*3],i[m*3+1]),t.lineTo(i[p*3],i[p*3+1])),f%2===0&&i[g*3+2]&&(t.moveTo(i[m*3],i[m*3+1]),t.lineTo(i[g*3],i[g*3+1])))}t.stroke()}if(h.track){const f=8*o,m=4*o;t.globalAlpha=this.hudAlpha*.9,t.beginPath();for(let p=0;p<a;p++){if(!i[p*3+2])continue;const g=i[p*3],b=i[p*3+1];t.moveTo(g-f,b-f+m),t.lineTo(g-f,b-f),t.lineTo(g-f+m,b-f),t.moveTo(g+f-m,b-f),t.lineTo(g+f,b-f),t.lineTo(g+f,b-f+m),t.moveTo(g+f,b+f-m),t.lineTo(g+f,b+f),t.lineTo(g+f-m,b+f),t.moveTo(g-f+m,b+f),t.lineTo(g-f,b+f),t.lineTo(g-f,b+f-m)}t.stroke(),t.globalAlpha=this.hudAlpha*.75,t.font=`${Math.round(9.5*o)}px ui-monospace, SFMono-Regular, Menlo, monospace`,t.textBaseline="middle";for(let p=0;p<a;p++){if(!i[p*3+2])continue;const g=i[p*3]>s*.66;t.textAlign=g?"right":"left";const b=g?i[p*3]-f-4*o:i[p*3]+f+4*o;t.fillText(this.trackerLabels[p],b,i[p*3+1]-f)}}t.restore()}}export{Wt as DepthSwarmEngine,_t as pointBudget};
