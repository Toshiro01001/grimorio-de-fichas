import{a6 as y}from"./index-BgLvqmFu.js";const T="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",M=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r; uniform float t; uniform float modo; uniform vec3 c0; uniform vec3 c1; uniform vec3 c2;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + vec2(1., 1.)), f.x), f.y); }
void main(){
  vec2 uv = gl_FragCoord.xy / r; vec3 col;
  if (modo < .5) {
    vec2 d = uv - vec2(.5 + .12 * sin(t * .07), 1.3); d.x *= r.x / r.y;
    float a = atan(d.x, -d.y), dist = length(d);
    float s = (.5 + .5 * sin(a * 14. + t * .11)) * (.5 + .5 * sin(a * 23. - t * .07 + 1.7)) + .35 * (.5 + .5 * sin(a * 41. + t * .05));
    float luz = s * smoothstep(1.05, .1, abs(a)) * smoothstep(1.8, .25, dist);
    col = mix(c0, c1, smoothstep(1.9, .3, dist) * .7) + c2 * luz * .5 + c2 * .07 * n(uv * 3. + vec2(t * .02, 0.));
  } else {
    vec2 q = uv * vec2(r.x / r.y, 1.) * 2.2;
    float v = n(q + vec2(t * .03, t * .012)) * .55 + n(q * 2.1 - vec2(t * .02, 0.)) * .3 + n(q * 4.3 + vec2(0., t * .04)) * .15;
    v = smoothstep(.25, .85, v);
    col = mix(c0, c1, v * (.45 + .55 * uv.y)) + c2 * v * v * v * .3 * (.65 + .35 * sin(t * .2));
  }
  gl_FragColor = vec4(col, 1.);
}`,P={raios:["#0a0806","#2a1d0c","#c8963c"],tempestade:["#0a0506","#4a0d12","#b3262a"]};function q(L,l,R){const n=document.createElement("canvas");n.style.cssText="display:block;width:100%;height:100%";const e=n.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!e)return null;let i;try{const t=(a,f)=>{const o=e.createShader(a);if(e.shaderSource(o,f),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw new Error("shader");return o};if(i=e.createProgram(),e.attachShader(i,t(e.VERTEX_SHADER,T)),e.attachShader(i,t(e.FRAGMENT_SHADER,M)),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error("link")}catch{return null}l.appendChild(n),e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const v=e.getAttribLocation(i,"p");e.enableVertexAttribArray(v),e.vertexAttribPointer(v,2,e.FLOAT,!1,0,0);const s=t=>e.getUniformLocation(i,t),w=s("r"),b=s("t"),F=s("modo"),S=[s("c0"),s("c1"),s("c2")];let r=R,u=!0,c=0,h=0,p=40;function g(){const t=r.estilo==="tempestade"?"tempestade":"raios",a=r.cores?[r.cores[0],r.cores[1],r.cores[3]]:P[t];e.uniform1f(F,t==="tempestade"?1:0),a.forEach((f,o)=>e.uniform3fv(S[o],y(f)))}function _(){const t=Math.max(2,l.clientWidth),a=Math.max(2,l.clientHeight),f=Math.min(1,(r.fraco?420:640)/Math.max(t,a)),o=Math.max(2,Math.round(t*f)),d=Math.max(2,Math.round(a*f));(n.width!==o||n.height!==d)&&(n.width=o,n.height=d),e.viewport(0,0,o,d),e.uniform2f(w,o,d)}const A=()=>{e.uniform1f(b,p),e.drawArrays(e.TRIANGLES,0,3)};function x(t){if(c=0,!u||r.parado||document.hidden)return;const a=(t-h)/1e3;a>=1/30&&(h=t,p+=Math.min(a,.1)*(.4+(r.ritmo||.5)),A()),c=requestAnimationFrame(x)}const m=()=>{u&&(_(),A(),!r.parado&&!c&&!document.hidden&&(h=performance.now(),c=requestAnimationFrame(x)))},E=new ResizeObserver(m);return E.observe(l),document.addEventListener("visibilitychange",m),g(),m(),{mudar(t){r=t,g(),cancelAnimationFrame(c),c=0,m()},parar(){u=!1,cancelAnimationFrame(c),E.disconnect(),document.removeEventListener("visibilitychange",m);const t=e.getExtension("WEBGL_lose_context");t&&t.loseContext(),n.remove()}}}export{q as montar};
