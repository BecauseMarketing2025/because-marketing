// Design your pool. A backyard modelled in code: every choice reshapes the scene while you watch. No model or image files.
import * as T from './vendor/three.module.min.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, ease = (t) => (t = clamp(t), t * t * (3 - 2 * t));
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const FT = 3.3; // feet in one scene unit
const WL = -.13, N = 360;

// ---- pool outlines, seen from above: x runs across the yard, z runs toward the viewer
const area = (p) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
const round = (pts, r) => pts.flatMap(([x, z, q], i) => { // corners become short curves; a third number overrides the radius
  const R = q || r, a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], u = [a[0] - x, a[1] - z], v = [b[0] - x, b[1] - z], lu = Math.hypot(...u), lv = Math.hypot(...v), out = [];
  const A = [x + u[0] / lu * R, z + u[1] / lu * R], B = [x + v[0] / lv * R, z + v[1] / lv * R];
  for (let k = 0; k <= 8; k++) { const t = k / 8, s = 1 - t; out.push([s * s * A[0] + 2 * s * t * x + t * t * B[0], s * s * A[1] + 2 * s * t * z + t * t * B[1]]); } return out;
});
const curve = (pts) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'); return c.getPoints(400).slice(0, -1).map((p) => [p.x, p.z]); };
const even = (pts) => { // the same number of evenly spaced points for every shape, so one can turn into another
  if (area(pts) < 0) pts = pts.slice().reverse();
  let k = 0, best = -1e9; pts.forEach(([x, z], i) => { const s = x - Math.abs(z) * 2; if (s > best) { best = s; k = i; } }); pts = [...pts.slice(k), ...pts.slice(0, k)];
  const L = [0]; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; L.push(L[i] + Math.hypot(q[0] - p[0], q[1] - p[1])); });
  const out = []; let j = 0; for (let i = 0; i < N; i++) { const d = L[pts.length] * i / N; while (L[j + 1] < d) j++; const a = pts[j], b = pts[(j + 1) % pts.length], t = (d - L[j]) / (L[j + 1] - L[j] || 1); out.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t)]); } return out;
};
// spa and fall: where they sit on the back edge. ledge: where the shallow shelf ends.
export const SHAPES = {
  rect: { pts: round([[-5, -2.5], [5, -2.5], [5, 2.5], [-5, 2.5]], .3), w: 10, h: 5, spa: [3.2, -2.5], fall: [-1.2, -2.5], ledge: -2.7, lz: 0 },
  free: { pts: curve([[-5, -.6], [-4.1, -2.35], [-2, -2.62], [.2, -2.4], [2.2, -2.5], [4.2, -2.3], [5.3, -.6], [4.5, 1.3], [2.3, 1.75], [.2, 1.8], [-1.6, 2.9], [-3.8, 2.75], [-5.05, 1.2]]), w: 10.3, h: 5.5, spa: [3.1, -2.5], fall: [-1.2, -2.55], ledge: -2.9, lz: .2 },
  ell: { pts: round([[-5, -2.5], [5, -2.5], [5, 4.3], [1.4, 4.3], [1.4, 1.6, .7], [-5, 1.6]], .3), w: 10, h: 6.8, spa: [3.2, -2.5], fall: [-1.2, -2.5], ledge: -2.9, lz: -.45 },
  lap: { pts: round([[-6.2, -1.5], [6.2, -1.5], [6.2, 1.5], [-6.2, 1.5]], .25), w: 12.4, h: 3, spa: [4.1, -1.5], fall: [-1.4, -1.5], ledge: -4, lz: 0 },
};
export const SIZES = { s: .84, m: 1, l: 1.15, xl: 1.75 };
const WATER = { sky: ['#b9d9de', '#4fb2cf'], turq: ['#b2dccd', '#21a99d'], deep: ['#6f9fbd', '#0f4f92'], dark: ['#47565c', '#0b2c3a'] };
const LIGHT = { blue: '#2f8dff', white: '#d9f1ff', green: '#23e6a0', rose: '#ff3f9c', show: '#8a5bff' };
const DECK = { trav: 0, gray: 1, turf: 2 };
const TILE = { blue: ['#021a4d', '#144d85'], pearl: ['#b9c4c6', '#eef3f2'], sea: ['#0b4a44', '#3f9c8b'], bronze: ['#1c1a18', '#6b5136'] };
const INNER = { pebble: [.24, 0], plaster: [.035, 0], glass: [.10, 1] }; // how grainy, how sparkly
const COPE = { match: null, lime: ['#d9cfb8', '#efe8d8'], blue: ['#39434b', '#56616a'], brick: ['#8a5443', '#b07a62'] };
const HOUSE = { stucco: 0, brick: 1, stone: 2 }, ROOF = { char: '#39424a', brown: '#6b4b35', clay: '#b0573a' };
for (const q of Object.values(SHAPES)) { const z = q.pts.map((p) => p[1]), x = q.pts.map((p) => p[0]); q.z0 = Math.min(...z); q.z1 = Math.max(...z); q.x0 = Math.min(...x); q.x1 = Math.max(...x); }
export const LIMITS = { L: [20, 100], W: [10, 50], D: [4, 9] }; // feet
export const feet = (s) => { const q = SHAPES[s.shape], k = SIZES[s.size]; return k ? [q.w * k * FT, q.h * k * FT, 6.5] : [s.L, s.W, s.D]; };
const room = (s) => (s.slide && s.back ? 1.9 : 2.95); // how close the back edge may come to the house. A slide behind the pool needs more
const scale = (s) => { const q = SHAPES[s.shape], [L, W, D] = feet(s), kx = L / FT / q.w, kz = W / FT / q.h; return { q, kx, kz, oz: Math.max(0, -q.z0 * kz - room(s)), dp: D }; }; // oz: a wide pool grows toward you, not into the house
const outline = (s) => { const { q, kx, kz, oz } = scale(s); return even(q.pts.map(([x, z]) => [x * kx, z * kz + oz])); };
const span = (p, x) => { let a = 1e9, b = -1e9; p.forEach((u, i) => { const v = p[(i + 1) % p.length]; if ((u[0] - x) * (v[0] - x) <= 0 && u[0] !== v[0]) { const z = lerp(u[1], v[1], (x - u[0]) / (v[0] - u[0])); a = Math.min(a, z); b = Math.max(b, z); } }); return a < 1e8 ? [a, b] : [0, 0]; }; // front and back edge at x

const CAUSTIC = `float caustic(vec2 p, float t){ p = mod(p, 6.28318)-250.; vec2 i = p; float c = 1.; const float k = .005;
  for(int n=0;n<4;n++){ float q = t*(1.-(3.5/float(n+1))); i = p + vec2(cos(q-i.x)+sin(q+i.y), sin(q-i.y)+cos(q+i.x)); c += 1./length(vec2(p.x/(sin(i.x+q)/k), p.y/(cos(i.y+q)/k))); }
  c = 1.17 - pow(c/4., 1.4); return min(pow(abs(c), 8.), 1.); }`;
const NOISE = `float hs(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p,p.yx+33.33); return fract((p.x+p.y)*p.y*7.13); }
  float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }`;

export function design(canvas, first, { reduced = false } = {}) {
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .3, 320), mir = new T.PerspectiveCamera(); cam.layers.enable(1); // layer 1: what lies under water. layer 2: hidden from the reflection
  cam.layers.enable(2); S.fog = new T.Fog('#cfe3ec', 34, 85);
  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .9, ...o });
  const add = (g, m, x = 0, y = 0, z = 0, par = S) => { const e = new T.Mesh(g, m); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; par.add(e); return e; };
  const box = (x0, x1, y0, y1, z0, z1, m, par) => add(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, par);
  const group = () => { const g = new T.Group(); S.add(g); return g; };
  const patch = (m, uni, head, body) => { m.customProgramCacheKey = () => head + body; m.onBeforeCompile = (s) => { Object.assign(s.uniforms, uni); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;' + NOISE + head).replace('#include <color_fragment>', '#include <color_fragment>\n' + body); }; return m; };

  // ---- shared numbers for the shaders
  const V2 = T.Vector2, V3 = T.Vector3, col = (c) => ({ value: new T.Color(c) });
  const U = { t: { value: 0 }, night: { value: 0 }, sun: { value: new V3(7, 13, 9).normalize() }, glow: col(LIGHT.blue), peb: col('#fff'), tint: col('#fff'), lamp: { value: Array.from({ length: 8 }, () => new V3()) },
    ref: { value: null }, mir: { value: null }, res: { value: new V2(1, 1) }, mm: { value: new T.Matrix4() }, hit: { value: Array.from({ length: 4 }, () => new V3(0, 0, 0)) }, tap: { value: Array.from({ length: 6 }, () => new T.Vector4(0, 0, -99, 0)) },
    dk: { value: new V3(1, 0, 0) }, tA: col(TILE.blue[0]), tB: col(TILE.blue[1]), grain: { value: new V2(.24, 0) }, cA: col('#fff'), cB: col('#fff'), cw: { value: new V2(0, 1) }, hw: { value: new V3(1, 0, 0) }, uw: { value: 0 }, gold: { value: 0 }, sund: { value: new V3(0, 1, 0) }, skyT: col('#4f9fd0'), skyB: col('#d9ebf0') };

  // ---- light and sky
  const hemi = new T.HemisphereLight('#d6ebff', '#6b6a4e', 1.25); S.add(hemi);
  const sun = new T.DirectionalLight('#fff0d6', 3.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.position.set(12, 22, 15); Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 17, bottom: -15, near: 1, far: 90 }); sun.shadow.bias = -.0005; sun.shadow.normalBias = .035; S.add(sun);
  const sky = new T.Mesh(new T.SphereGeometry(120, 32, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: U, vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform vec3 skyT,skyB,sund; uniform float night,t,gold; ${NOISE}
      float fb(vec2 p){ return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+9.)*.15+ns(p*8.9)*.08; }
      void main(){ vec3 q=normalize(d); float h=max(q.y,0.); vec3 c=mix(skyB,skyT,pow(h,.55)); vec2 p=q.xz/(h+.16);
        float cl=smoothstep(.50,.80,fb(p*1.5+t*.006)); c=mix(c,mix(mix(vec3(1.),vec3(1.,.62,.42),gold*.8),vec3(.05,.08,.15),night),cl*.75*smoothstep(.02,.22,h));
        vec2 g=q.xz/(h+.35)*46.; float s=hs(floor(g)); float st=step(.965,s)*smoothstep(.22,.0,length(fract(g)-.5))*(.6+.4*sin(t*2.+s*90.)); c+=st*night*smoothstep(.05,.3,h)*(1.-cl);
        float sd=max(dot(q,sund),0.); c+=(vec3(1.,.42,.14)*pow(sd,5.)*.55+vec3(1.,.66,.30)*pow(sd,60.)*.9)*gold*(1.-night)+vec3(1.,.93,.78)*smoothstep(.9992,.9997,sd)*4.*(1.-night);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); sky.frustumCulled = false; S.add(sky);

  // ---- mesh helpers for outlines
  const flat = (poly, holes, y) => {
    const c = poly.map(([x, z]) => new V2(x, -z)), hh = holes.map((h) => h.map(([x, z]) => new V2(x, -z))), f = T.ShapeUtils.triangulateShape(c, hh), all = [c, ...hh].flat(), pos = [], nor = [], idx = [];
    all.forEach((p) => { pos.push(p.x, typeof y === 'function' ? y(p.x) : y, -p.y); nor.push(0, 1, 0); });
    f.forEach(([a, b, d]) => { const A = all[a], B = all[b], D = all[d]; (B.x - A.x) * (D.y - A.y) - (B.y - A.y) * (D.x - A.x) > 0 ? idx.push(a, b, d) : idx.push(a, d, b); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
  };
  const normals = (p) => p.map((_, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], x = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(x, z) || 1; return [z / l, -x / l]; }); // pointing out of the pool
  const grow = (p, d) => { const n = normals(p); return p.map(([x, z], i) => [x + n[i][0] * d, z + n[i][1] * d]); };
  const wall = (p, top, bot, inward) => { // a band that follows the outline
    const n = normals(p), pos = [], nor = [], uv = [], idx = [], s = inward ? -1 : 1, L = p.length; let u = 0;
    for (let i = 0; i <= L; i++) { const [x, z] = p[i % L], k = n[i % L]; if (i) { const q = p[i - 1]; u += Math.hypot(x - q[0], z - q[1]); } pos.push(x, typeof top === 'function' ? top(x) : top, z, x, typeof bot === 'function' ? bot(x) : bot, z); nor.push(k[0] * s, 0, k[1] * s, k[0] * s, 0, k[1] * s); uv.push(u, 1, u, 0); if (i < L) { const a = i * 2; inward ? idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) : idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  };
  const band = (a, b, y) => { const g = wall(a, y, y, false), L = a.length, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i <= L; i++) { p.setXYZ(i * 2 + 1, b[i % L][0], y, b[i % L][1]); n.setXYZ(i * 2, 0, 1, 0); n.setXYZ(i * 2 + 1, 0, 1, 0); } g.index.array.reverse(); return g; };

  // ---- under water: pebble finish, tile line, moving light, and the water's own colour with depth
  const lit = [];
  const shellM = (wl) => { const m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...U, wl: { value: wl } }, vertexShader: 'varying vec3 w,n; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; n=normal; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying vec3 w,n; uniform float t,night,wl,uw; uniform vec2 grain; uniform vec3 sun,glow,peb,tint,tA,tB,lamp[8]; ${CAUSTIC} ${NOISE}
      void main(){ vec3 m=normalize(n); float d=max(0.,wl-w.y), side=1.-abs(m.y); vec2 q=mix(w.xz, vec2(w.x+w.z,w.y), side);
        float g=hs(floor(q*26.)); g=mix(g,ns(q*34.),uw); vec3 c=peb*(1.-grain.x*.5+grain.x*g)+grain.y*step(.965,hs(floor(q*30.)+3.))*(.5+.5*sin(t*2.+g*40.))*.8;
        vec2 tq=vec2(w.x+w.z,w.y-wl)*7.; float ti=side*step(-.30,w.y-wl), gr=step(.08,fract(tq.x))*step(.08,fract(tq.y)); c=mix(c, mix(vec3(.62,.70,.72), mix(tA,tB,hs(floor(tq))), gr), ti);
        float ca=caustic(w.xz*1.15+side*w.y*.6, t*.55), c2=caustic(w.xz*1.9+4.,t*.4), wet=step(w.y,wl);
        float day=1.-night*.93; vec3 L=vec3(.62,.70,.74)*.62+vec3(1.05,.98,.86)*.8*(max(dot(m,sun),0.)*.85+.12); vec3 o=c*L*day;
        o+=c*(ca*.85+c2*.35)*vec3(.8,1.,1.)*exp(-d*.2)*day*wet*(1.-side*.6);
        vec3 lg=vec3(0.); for(int i=0;i<8;i++){ vec3 v=lamp[i]-w; float r=dot(v,v); lg+=glow*(.95/(.35+r*.30))+vec3(1.)*exp(-r*7.)*1.3; }
        o+=c*lg*night*(.75+.9*ca*wet); float k=exp(-d*.62);
        o=mix((tint*day*.92+glow*tint*night*.35+tint*night*.06), o*mix(vec3(1.), tint*1.5+.12, clamp(d*.55,0.,.8)), k);
        if(uw>.5){ float ds=length(cameraPosition-w); vec3 u=c*L*day*.9+c*(ca*1.5+c2*.7)*vec3(.85,1.,1.)*day*wet+c*lg*night*(.6+.9*ca); vec3 fg=tint*(day*1.05+.05)+vec3(.05,.13,.15)*day+glow*tint*night*.5; o=mix(fg*(1.+.35*smoothstep(-1.6,0.,w.y)),u*mix(vec3(1.),tint*1.4+.25,clamp(ds*.09,0.,.85)),exp(-ds*.10)); }
        gl_FragColor=vec4(o,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }); lit.push(m); return m; };
  const poolM = shellM(WL);

  // ---- the water surface: bends what is under it, mirrors what is above it
  const waterM = new T.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec3 w; varying vec4 s,r; uniform mat4 mm; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; r=mm*p; gl_Position=projectionMatrix*viewMatrix*p; s=gl_Position; }',
    fragmentShader: `varying vec3 w; varying vec4 s,r; uniform float t,night; uniform vec3 sun,glow,hit[4]; uniform vec4 tap[6]; uniform sampler2D ref,mir;
      vec2 wave(vec2 p){ vec2 g=vec2(0.); vec2 d; float a=1.; 
        for(int i=0;i<6;i++){ float f=float(i); d=vec2(cos(f*2.4+.5),sin(f*2.4+.5)); float k=1.7+f*1.55; g+=d*cos(dot(p,d)*k+t*(1.1+f*.33)+sin(dot(p.yx,d)*1.3+f)*1.1)*a; a*=.80; }
        g*=.017;
        for(int i=0;i<4;i++) if(hit[i].z>.01){ vec2 v=p-hit[i].xy; float l=length(v)+.001; g+=v/l*sin(l*10.-t*9.)*exp(-l*1.25)*.20*hit[i].z; }
        for(int i=0;i<6;i++){ float e=t-tap[i].z; if(e<0.||e>3.) continue; vec2 v=p-tap[i].xy; float l=length(v)+.001,x=l-e*1.7; g+=v/l*sin(x*13.)*exp(-x*x*7.)*exp(-e*1.3)*.24; }
        return g; }
      void main(){ vec2 g=wave(w.xz); vec3 n=normalize(vec3(-g.x,1.,-g.y)), v=normalize(cameraPosition-w); float dist=length(cameraPosition-w);
        vec2 u=s.xy/s.w*.5+.5; vec3 lo=texture2D(ref, clamp(u+g*vec2(1.,-1.)*2.6/dist*1.6, .002,.998)).rgb;
        vec2 q=r.xy/r.w; vec3 hi=texture2D(mir, clamp(q+g*vec2(.55,.9)*.55, .002,.998)).rgb;
        float f=.025+.975*pow(1.-max(dot(n,v),0.),4.6); vec3 c=mix(lo,hi,clamp(f,0.,.92));
        vec3 h=normalize(sun+v); c+=pow(max(dot(n,h),0.),900.)*vec3(1.,.95,.85)*7.*(1.-night);
        float foam=0.; for(int i=0;i<4;i++) foam+=hit[i].z*exp(-dot(w.xz-hit[i].xy,w.xz-hit[i].xy)*7.)*(.45+.35*sin(w.x*31.+t*11.)*sin(w.z*27.-t*9.)); c+=foam*mix(vec3(.8),glow*.7+.12,night);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const WAVE = waterM.fragmentShader.slice(waterM.fragmentShader.indexOf('vec2 wave'), waterM.fragmentShader.indexOf('void main'));
  const underM = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: U, vertexShader: 'varying vec3 w; varying vec4 s; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; s=gl_Position; }',
    fragmentShader: `varying vec3 w; varying vec4 s; uniform float t,night; uniform vec3 tint,glow,hit[4]; uniform vec4 tap[6]; uniform sampler2D ref; ${CAUSTIC} ${WAVE}
      void main(){ vec2 g=wave(w.xz)*2.2; vec3 v=normalize(w-cameraPosition), n=normalize(vec3(-g.x,1.,-g.y)); float ds=length(w-cameraPosition), c=dot(v,n), win=smoothstep(.60,.74,c); vec2 u=s.xy/s.w*.5+.5;
        vec3 up=texture2D(ref,clamp(u+g*.55,.003,.997)).rgb*vec3(.86,1.,1.), day=vec3(1.-night*.93); vec3 fg=tint*(day*1.05+.05)+vec3(.05,.13,.15)*day+glow*tint*night*.5;
        vec3 inn=fg*(1.1+1.1*caustic(w.xz*1.3,t*.6))+glow*night*.10; vec3 o=mix(inn,up*1.15+.04*day,win); o+=vec3(.9,1.,1.)*pow(max(0.,1.-abs(c-.67)*9.),3.)*.22*day; o=mix(fg*1.35,o,exp(-ds*.085));
        gl_FragColor=vec4(o,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const rayM = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: U, vertexShader: 'varying vec3 w; varying vec2 u; void main(){ u=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying vec3 w; varying vec2 u; uniform float t,night; uniform vec3 glow; ${NOISE} void main(){ float x=w.z+w.y*.38; vec3 q=w-cameraPosition; float l=length(q); float a=ns(vec2(x*2.2+t*.10,t*.20+w.x*3.))*ns(vec2(x*5.1-t*.14,4.+w.x*5.)); a=smoothstep(.16,.70,a)*pow(u.y,.9)*smoothstep(1.,.72,u.y)*smoothstep(0.,.2,u.x)*smoothstep(1.,.8,u.x)*smoothstep(.8,2.6,l)*smoothstep(.15,.7,abs(q.x)/l); gl_FragColor=vec4(mix(vec3(.75,1.,.98)*.30,glow*.10,night)*a,1.); }` });
  const fallM = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ...U, a: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 u; uniform float t,night; uniform vec3 glow; ${NOISE} void main(){ float s=ns(vec2(u.x*38.,u.y*2.2+t*3.4)), f=ns(vec2(u.x*90.,u.y*6.+t*6.)); vec3 c=mix(vec3(.80,.92,.97)*1.1, glow*.75+vec3(.10,.13,.16), night);
      gl_FragColor=vec4(c*(.75+.5*s), (.26+.42*s+.22*f*(1.-u.y))*smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const sheet = (w, h, out, par, x, y, z) => { const g = new T.PlaneGeometry(w, h, 1, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sqrt(clamp((h / 2 - p.getY(i)) / h)) * out); const e = new T.Mesh(g, fallM); e.position.set(x, y - h / 2, z); par.add(e); return e; };

  // ---- grass and deck. The deck is one surface with its pattern worked out per pixel, so any pool shape cuts it cleanly.
  const YARD = [[-110, -110], [110, -110], [110, 110], [-110, 110]];
  const TURF = `vec3 turf(vec2 p){ float a=ns(p*.35),b=ns(p*vec2(26.,17.)),c=ns(p*vec2(9.,61.)); float st=smoothstep(-.12,.12,sin(p.x*1.75))*.05; return mix(vec3(.080,.135,.040),vec3(.170,.235,.080),b*.55+c*.35+a*.25-.05+st); }`;
  const grassM = patch(mat('#fff', { roughness: 1 }), {}, TURF, 'diffuseColor.rgb=turf(vW.xz);');
  const STONE = `float cellv(vec2 p, vec2 s, float off, out float e, float j){ vec2 q=p/s; q.x+=off*mod(floor(q.y),2.); vec2 f=fract(q),d=min(f,1.-f)*s; e=smoothstep(j,j+.018,min(d.x,d.y)); return hs(floor(q)+7.); }
    vec3 stone(vec2 p, vec3 dk){ float e; vec3 o=vec3(0.); float gn=ns(p*31.)*.6+ns(p*83.)*.4, w=ns(p*vec2(5.,2.2));
      if(dk.x>.001){ vec2 g=floor(p/1.24); float m=hs(g+3.); vec2 l=fract(p/1.24)*1.24; float h=m<.5?cellv(l,vec2(1.24,.62),0.,e,.014):cellv(l,vec2(.62,1.24),0.,e,.014); vec2 b=min(l,1.24-l); e*=smoothstep(.014,.032,min(b.x,b.y)); h=fract(h+m*3.7); vec3 c=mix(vec3(.60,.50,.375),vec3(.80,.715,.58),h*.55+w*.45)*(.90+.16*gn); c*=1.-.28*step(.74,ns(p*vec2(17.,48.)))*.5; o+=dk.x*mix(vec3(.38,.32,.24),c,e); }
      if(dk.y>.001){ float h=cellv(p,vec2(1.5,.75),.5,e,.012); vec3 c=mix(vec3(.36,.385,.40),vec3(.50,.52,.53),h*.6+w*.3)*(.92+.14*gn); o+=dk.y*mix(vec3(.13,.14,.15),c,e); }
      if(dk.z>.001){ float h=cellv(p,vec2(1.42,1.42),0.,e,.105); vec3 c=mix(vec3(.62,.60,.555),vec3(.74,.72,.67),h)*(.92+.13*gn); o+=dk.z*mix(turf(p)*1.05,c,e); }
      return o; }`;
  const deckM = patch(mat('#fff', { roughness: .82 }), { dk: U.dk }, 'uniform vec3 dk;' + TURF + STONE, 'diffuseColor.rgb=stone(vW.xz,dk);');
  const copeM = patch(mat('#fff', { roughness: .75, side: T.DoubleSide }), { dk: U.dk, cA: U.cA, cB: U.cB, cw: U.cw }, 'uniform vec3 dk,cA,cB; uniform vec2 cw; varying vec2 vC;', 'float cx=vC.x*cw.y; float jn=smoothstep(.02,.045,min(fract(cx),1.-fract(cx))); float hc=hs(vec2(floor(cx),3.)); vec3 cc=dk.x*mix(vec3(.72,.62,.48),vec3(.86,.79,.67),hc)+dk.y*mix(vec3(.24,.26,.28),vec3(.31,.33,.35),hc)+dk.z*mix(vec3(.78,.76,.71),vec3(.86,.84,.80),hc); cc=mix(cc,mix(cA,cB,hc),cw.x); diffuseColor.rgb=mix(cc*.55,cc,jn)*(.94+.1*ns(vW.xz*40.));');
  { const f = copeM.onBeforeCompile; copeM.onBeforeCompile = (s) => { f(s); s.vertexShader = s.vertexShader.replace('varying vec3 vW;', 'varying vec3 vW; varying vec2 vC; attribute vec2 run;').replace('vW=(', 'vC=run; vW=('); }; }

  const M = {}; for (const [k, m] of [['ground', grassM], ['deck', deckM], ['cope', copeM], ['lip', copeM], ['edge', copeM], ['walls', poolM], ['floor', poolM], ['ledge', poolM], ['step', poolM], ['water', waterM], ['under', underM]]) { M[k] = new T.Mesh(new T.BufferGeometry(), m); M[k].frustumCulled = false; S.add(M[k]); M[k].receiveShadow = true; }
  M.cope.castShadow = M.edge.castShadow = true; for (const k of ['walls', 'floor', 'ledge', 'step']) M[k].layers.set(1); for (const k of ['ground', 'deck', 'water', 'lip']) M[k].layers.set(2); M.under.visible = false;
  const DK = { x0: -8.7, x1: 11.6, z0: -5.4, z1: 5.7 };
  const deckP = () => (photo ? grow(P, 1.35) : round([[DK.x0, DK.z0], [DK.x1, DK.z0], [DK.x1, DK.z1], [DK.x0, DK.z1]], .1));
  const run = (g) => { const uv = g.attributes.uv; let tot = uv.getX(uv.count - 1), n = Math.round(tot / .64), a = new Float32Array(uv.count * 2); for (let i = 0; i < uv.count; i++) { a[i * 2] = uv.getX(i) / tot * n; a[i * 2 + 1] = uv.getY(i); } g.setAttribute('run', new T.BufferAttribute(a, 2)); return g; };
  const put = (k, g) => { M[k].geometry.dispose(); M[k].geometry = g; };
  const clip = (p, x) => { const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], ia = a[0] <= x, ib = b[0] <= x; if (ia) o.push(a); if (ia !== ib) o.push([x, lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0]))]); }); return o; };
  let P = null, PL = 30, lx = 0, X = [-5, 5], Zf = 2.5, photo = false, flip = false, grown = [0, 0, 0]; const yF = (x) => { const t = clamp((x - X[0]) / (X[1] - X[0])); return lerp(WL - Math.min(3.7, v.deep - .5) / FT, WL - v.deep / FT, lerp(t, 1 - t, ease(v.flip))); };
  function pool(p, rise) { // everything that follows the outline
    P = p; X = [Math.min(...p.map((q) => q[0])), Math.max(...p.map((q) => q[0]))]; const o = grow(p, .46), i = grow(p, -.05); Zf = Math.max(...p.map((q) => q[1])); PL = p.reduce((t, a, i) => { const b = p[(i + 1) % N]; return t + Math.hypot(b[0] - a[0], b[1] - a[1]); }, 0); Object.assign(DK, deckFor(X[0], X[1], Zf)); yard(DK.x0, X[1], Zf);
    put('ground', flat(YARD, [grow(p, .2)], -.03)); put('deck', flat(deckP(), [grow(p, .3)], .05)); put('cope', run(band(i, o, .11))); put('lip', run(wall(o, .11, .03, false))); put('edge', run(wall(i, .11, .0, true)));
    put('walls', wall(p, .1, (x) => yF(x) - .05, true)); put('floor', flat(p, [], yF)); put('water', flat(grow(p, .02), [], WL)); M.under.geometry = M.water.geometry; shelf(rise);
    const nl = PL > 46 ? 8 : 4, nm = normals(p); for (let k = 0; k < 8; k++) { const j = Math.floor(N * (.10 + k / nl)) % N, a = p[j], b = nm[j]; if (k < nl) U.lamp.value[k].set(a[0] - b[0] * .12, -.72, a[1] - b[1] * .12); else U.lamp.value[k].set(0, -999, 0); } // a big pool gets eight lamps
  }
  const need = (side) => Math.max(1.5, ...[['slide', 4.1], ['spa', 2.4], ['fall', 1.9], ['f1', 1.6], ['f2', 1.6]].map(([k, d]) => (sideOf(k) === side ? d : 0))); // how much deck each side needs for what stands on it
  const deckFor = (x0, x1, zf) => ({ x0: Math.min(-8.7, x0 - Math.max(1.7, need('left'))), x1: 11.6 + Math.max(0, x1 - 5.8), z0: sideOf('slide') === 'back' ? -5.72 : -5.4, z1: Math.max(5.7, zf + need('front')) });
  const off = () => Math.max(0, X[1] - 5.8); // a longer pool pushes the kitchen and fire pit along
  function shelf(rise) {
    const on = rise > .01; M.ledge.visible = M.step.visible = on; if (!on) return; const c = flip ? clip(P.map(([x, z]) => [-x, z]).reverse(), -lx).map(([x, z]) => [-x, z]).reverse() : clip(P, lx), y = lerp(Math.min(-1.6, yF(lx)), -.42, rise); put('ledge', flat(c, [], y)); const z = c.filter((q) => Math.abs(q[0] - lx) < 1e-6).map((q) => q[1]), a = Math.min(...z), b = Math.max(...z);
    const g = new T.PlaneGeometry(b - a, 3); g.rotateY(flip ? -Math.PI / 2 : Math.PI / 2); g.translate(lx, y - 1.5, (a + b) / 2); put('step', g);
  }

  // ---- spa, square or round
  const spaWL = .37, spaM = shellM(spaWL), stone = (rot = { value: 0 }) => { const m = patch(mat('#fff', { roughness: .85 }), { dk: U.dk, rot }, 'uniform vec3 dk; uniform float rot;', 'float rc=cos(rot),rs=sin(rot); vec2 sq=vec2(rc*vW.x-rs*vW.z+rs*vW.x+rc*vW.z,vW.y)*vec2(2.6,7.4); sq.x+=hs(vec2(floor(sq.y),1.))*3.; vec2 sf=fract(sq); float se=smoothstep(.0,.06,min(sf.x,1.-sf.x))*smoothstep(.0,.12,min(sf.y,1.-sf.y)); float sh=hs(floor(sq)+2.); vec3 sa=mix(vec3(.46,.37,.27),vec3(.72,.62,.49),sh), sb=mix(vec3(.20,.22,.24),vec3(.38,.40,.42),sh); diffuseColor.rgb=mix(sa,sb,dk.y)*(.35+.65*se)*(.86+.2*ns(vW.xy*22.+vW.z*9.));'); m.rot = rot; return m; }, stoneM = stone(); // the courses turn with whatever they are built on
  const spas = {}; for (const [k, pts] of [['square', round([[-1.25, -1.25], [1.25, -1.25], [1.25, 1.25], [-1.25, 1.25]], .12)], ['round', Array.from({ length: 64 }, (_, i) => [Math.cos(i / 64 * 6.28318) * 1.35, Math.sin(i / 64 * 6.28318) * 1.35])]]) {
    const g = group(), stoneM = stone(), p = area(pts) < 0 ? pts.slice().reverse() : pts, i = grow(p, -.22), mk = (geo, m, l) => { const e = new T.Mesh(geo, m); e.receiveShadow = true; e.frustumCulled = false; if (l) e.layers.set(l); g.add(e); return e; }; spas[k] = g; g.rot = stoneM.rot;
    mk(wall(p, .46, WL - .02, false), stoneM).castShadow = true; mk(wall(p, WL, -2.8, false), poolM, 1); const c = mk(run(band(grow(i, -.02), grow(p, .06), .53)), copeM); c.castShadow = true; mk(run(wall(grow(p, .06), .53, .45, false)), copeM); mk(run(wall(grow(i, -.02), .53, .42, true)), copeM);
    mk(wall(i, .5, -.75, true), spaM, 1); mk(flat(i, [], -.72), spaM, 1); const seat = grow(i, -.42); mk(band(seat, i, -.12), spaM, 1); mk(wall(seat, -.12, -.72, true), spaM, 1); mk(flat(i, [], spaWL), waterM, 2);
    const z = k === 'round' ? 1.41 : 1.31; sheet(k === 'round' ? .85 : 1.3, .64, .16, g, 0, .53, z);
  }

  // ---- waterfalls
  const F = {}; const wallG = F.sheer = group(), wallS = stone(); wallG.rot = wallS.rot; box(-1.75, 1.75, 0, 1.16, -.36, .16, wallS, wallG); const capM = mat('#e3d8c2', { roughness: .8 }); box(-1.85, 1.85, 1.16, 1.25, -.44, .24, capM, wallG);
  for (const x of [-1.05, 0, 1.05]) { box(x - .38, x + .38, .90, .95, .1, .26, mat('#55606a', { metalness: .6, roughness: .4 }), wallG); sheet(.72, 1.06, .42, wallG, x, .93, .26); }
  const rockG = F.rock = group(), rockM = [0, 1, 2].map((i) => patch(mat('#fff', { roughness: .95, flatShading: true }), {}, '', `float rk=ns(vW.xy*3.+vW.z*2.)*.6+ns(vW.zy*11.)*.4; diffuseColor.rgb=mix(vec3(.25,.215,.175),${['vec3(.58,.50,.40)', 'vec3(.50,.45,.385)', 'vec3(.64,.55,.43)'][i]},rk);`));
  const rock = (x, y, z, sx, sy, sz, i) => { const g = new T.IcosahedronGeometry(1, 3), p = g.attributes.position, m = new Map(); for (let k = 0; k < p.count; k++) { const key = [p.getX(k), p.getY(k), p.getZ(k)].map((v) => v.toFixed(3)).join(); if (!m.has(key)) m.set(key, .80 + rnd() * .30); const s = m.get(key); p.setXYZ(k, clamp(p.getX(k) * s, -.82, .82), clamp(p.getY(k) * s, -.8, .78), clamp(p.getZ(k) * s, -.82, .82)); } g.computeVertexNormals(); const e = add(g, rockM[i % 3], x, y, z, rockG); e.scale.set(sx, sy, sz); e.rotation.y = rnd() * .5 - .25; return e; };
  [[-1.75, .25, -.1, .72, .55, .6], [-.95, .3, -.35, .8, .8, .65], [0, .35, -.55, 1, 1.0, .7], [.95, .3, -.35, .8, .75, .65], [1.7, .2, -.05, .68, .5, .58], [-.55, 1.0, -.75, .72, .55, .55], [.6, 1.0, -.75, .75, .6, .55], [0, 1.32, -.95, .85, .42, .5], [0, .02, .18, .62, .3, .34], [-1.2, -.05, .38, .42, .3, .3], [1.25, -.05, .36, .45, .3, .32], [-2.3, .1, -.2, .42, .32, .4], [2.25, .1, -.2, .4, .3, .38]].forEach((r, i) => rock(...r, i));
  sheet(.95, .85, .30, rockG, 0, 1.18, -.22); sheet(1.05, .55, .28, rockG, 0, .36, .42); sheet(.35, .62, .2, rockG, -.95, .52, .24); sheet(.35, .62, .2, rockG, .98, .50, .24);
  const jetG = F.jets = group(); const jets = [-1.8, -.6, .6, 1.8].map((x) => { const c = new T.QuadraticBezierCurve3(new V3(x, .12, -.32), new V3(x, 2.5, .55), new V3(x, WL, 1.5)); const e = new T.Mesh(new T.TubeGeometry(c, 40, .022, 6), new T.ShaderMaterial({ ...{ transparent: true, depthWrite: false }, uniforms: U, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; uniform float t,night; uniform vec3 glow; void main(){ float s=.7+.3*sin(u.x*70.-t*26.); gl_FragColor=vec4(mix(vec3(.88,.96,1.)*1.15,glow*1.2+.25,night)*s,.80);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); jetG.add(e); add(new T.CylinderGeometry(.07, .07, .05, 14), mat('#8a949b', { metalness: .7, roughness: .35 }), x, .13, -.32, jetG); return e; });
  const HITS = { sheer: [[-1.05, .7], [0, .7], [1.05, .7]], rock: [[0, .75], [-.95, .45], [.98, .45]], jets: [[-1.8, 1.5], [-.6, 1.5], [.6, 1.5], [1.8, 1.5]] };

  // ---- extras: chairs on the ledge, fire bowls, covered kitchen
  const cloth = mat('#f6f4ee', { roughness: .7 }), dark = mat('#2b343b', { roughness: .5 }), wood = mat('#8d6240', { roughness: .8 }), steel = mat('#aab3b9', { metalness: .7, roughness: .35 });
  const chairs = group(); for (const z of [-.75, .75]) { const g = new T.Group(); g.position.set(0, 0, z); chairs.add(g); const p = [[1.05, .02], [.55, .10], [.05, .06], [-.35, .16], [-.95, .62]]; for (let i = 0; i < 4; i++) { const [a, b] = [p[i], p[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); const e = add(new T.BoxGeometry(L + .04, .09, .58), cloth, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, g); e.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); } }
  add(new T.CylinderGeometry(.03, .03, 2.6, 8), steel, -.2, 1.1, 0, chairs); const shade = add(new T.ConeGeometry(1.25, .42, 8), mat('#1f6f8c', { roughness: .85, flatShading: true, side: T.DoubleSide }), -.2, 2.45, 0, chairs); shade.rotation.y = .39;
  const flameM = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: U, vertexShader: 'varying vec2 u; void main(){ u=uv; vec4 c=modelViewMatrix*vec4(0.,position.y,0.,1.); c.x+=position.x; gl_Position=projectionMatrix*c; }',
    fragmentShader: `varying vec2 u; uniform float t,night; ${NOISE} void main(){ vec2 p=vec2(u.x-.5,u.y); float n=ns(vec2(p.x*7.,p.y*4.-t*3.4))*.6+ns(vec2(p.x*15.,p.y*9.-t*5.6))*.4; float w=.40*(1.-p.y)*smoothstep(0.,.18,p.y+.08); float f=smoothstep(w,w*.15,abs(p.x+(n-.5)*.30*p.y))*smoothstep(1.,.30,p.y+(1.-n)*.55);
      vec3 c=mix(vec3(1.,.20,.02),vec3(1.,.78,.32),f*f); gl_FragColor=vec4(c*f*mix(.95,1.5,night),f); }` });
  const fires = [0, 1].map(() => { const g = group(), sm = stone(); g.rot = sm.rot; box(-.3, .3, 0, .72, -.3, .3, sm, g); box(-.35, .35, .72, .79, -.35, .35, capM, g); add(new T.CylinderGeometry(.46, .20, .30, 24), mat('#3a3f42', { roughness: .6 }), 0, .94, 0, g); add(new T.CylinderGeometry(.40, .40, .03, 24), mat('#15181a'), 0, 1.085, 0, g); const f = new T.Mesh(new T.PlaneGeometry(.9, .95), flameM); f.position.set(0, 1.5, 0); f.frustumCulled = false; g.add(f); return g; });
  const kit = group(), kitS = stone(); kit.rot = kitS.rot; kit.position.set(9.55, .05, -1.9); for (const x of [-1.65, 1.65]) for (const z of [-1.8, 1.8]) box(x - .1, x + .1, 0, 2.75, z - .1, z + .1, wood, kit); for (const z of [-1.8, 1.8]) box(-2, 2, 2.68, 2.9, z - .08, z + .08, wood, kit); for (let x = -1.9; x <= 1.91; x += .27) box(x - .045, x + .045, 2.9, 3.06, -2.15, 2.15, wood, kit);
  box(.55, 1.4, 0, .95, -1.5, 1.5, kitS, kit); box(.45, 1.5, .95, 1.03, -1.6, 1.6, capM, kit); box(.62, 1.3, 1.03, 1.35, -.95, .05, steel, kit); add(new T.CylinderGeometry(.34, .34, 1, 18, 1, false, 0, Math.PI), steel, .96, 1.33, -.45, kit).rotation.set(Math.PI / 2, Math.PI / 2, 0, 'YXZ');
  for (const z of [-1.1, 0, 1.1]) { add(new T.CylinderGeometry(.2, .2, .07, 16), cloth, .02, .7, z, kit); add(new T.CylinderGeometry(.025, .16, .68, 10), dark, .02, .34, z, kit); }
  const bulbM = mat('#fff', { emissive: '#ffc070', emissiveIntensity: 0 }); for (const z of [-.8, .8]) { add(new T.CylinderGeometry(.008, .008, .6, 4), dark, .9, 2.55, z, kit); add(new T.SphereGeometry(.11, 14, 10), bulbM, .9, 2.22, z, kit); }

  // ---- the house, fence and planting stay put
  const mark = S.children.length;
  const stucco = patch(mat('#fff'), { hw: U.hw }, 'uniform vec3 hw;', `vec2 h=vec2(vW.x+vW.z,vW.y); vec3 hc=hw.x*vec3(.84,.815,.755);
    if(hw.y>.001){ vec2 b=h*vec2(3.1,8.6); b.x+=.5*mod(floor(b.y),2.); vec2 f=fract(b); float e=smoothstep(.02,.07,min(f.x,1.-f.x))*smoothstep(.05,.18,min(f.y,1.-f.y)), k=hs(floor(b)+5.); hc+=hw.y*mix(vec3(.55,.49,.43),mix(vec3(.26,.075,.045),vec3(.47,.175,.105),k),e); }
    if(hw.z>.001){ vec2 b=h*vec2(1.05,2.5); b.x+=hs(vec2(floor(b.y),2.))*3.; vec2 f=fract(b); float e=smoothstep(.0,.035,min(f.x,1.-f.x))*smoothstep(.0,.09,min(f.y,1.-f.y)), k=hs(floor(b)+9.); hc+=hw.z*mix(vec3(.62,.56,.46),mix(vec3(.60,.50,.36),vec3(.82,.74,.60),k),e)*(.85+.25*ns(h*9.)); }
    diffuseColor.rgb=hc;`), roofM = patch(mat('#39424a', { roughness: .8 }), {}, '', 'float ry=fract(vW.y*5.2); diffuseColor.rgb*=(.78+.22*smoothstep(.0,.22,ry))*(.84+.3*hs(floor(vec2((vW.x+vW.z)*2.2,vW.y*5.2))));'), frame = mat('#22292e', { roughness: .5 }), glassM = new T.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }', fragmentShader: `varying vec3 w; uniform float night; uniform vec3 skyB,skyT; ${NOISE} void main(){ vec3 v=normalize(w-cameraPosition); float f=.25+.6*pow(1.-abs(v.z),2.); float rm=hs(vec2(floor(w.x/2.4),floor(w.y/3.1))); vec3 in_=mix(vec3(.9,.46,.16),vec3(1.,.66,.32),smoothstep(0.,2.6,mod(w.y,3.1)))*(.30+.45*rm)*(.55+.6*ns(vec2(w.x*2.2,w.y*1.4))); vec3 c=mix(vec3(.05,.075,.09),mix(skyB,skyT,.35),f*.75); c=mix(c,in_*1.25,night);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` });
  const glazing = (x0, x1, y0, y1, z, n) => { const e = box(x0, x1, y0, y1, z, z + .04, glassM); e.castShadow = false; for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n); box(x - .045, x + .045, y0, y1, z, z + .1, frame); } box(x0, x1, y1 - .06, y1 + .04, z, z + .12, frame); };
  box(-11, 6.5, 0, 3.1, -15.5, -9.6, stucco); box(-11.5, 7, 3.1, 3.36, -16, -7.7, roofM); box(-11.45, 6.95, 3.03, 3.1, -15.9, -7.75, wood); glazing(-9.8, -4.2, .1, 2.65, -9.6, 4); glazing(-2.6, 3.8, .1, 2.65, -9.6, 5); glazing(4.7, 5.9, 1.1, 2.4, -9.6, 1);
  for (const x of [-10.9, -3.4, 6.4]) box(x - .11, x + .11, 0, 3.05, -8.1, -7.88, frame); box(-7.5, 1.8, 3.36, 6.0, -15.5, -10.6, stucco); box(-8, 2.3, 6.0, 6.24, -16, -9.9, roofM); glazing(-6.6, -3.6, 3.9, 5.5, -10.6, 2); glazing(-1.9, .9, 3.9, 5.5, -10.6, 2); box(-11, 6.6, 0, .07, -9.6, -7.2, mat('#c9c2b4'));
  box(-3.5, -3.05, 0, 3.05, -9.62, -9.5, wood);
  const hip = (x0, x1, z0, z1, y, h) => { const m = Math.min(x1 - x0, z1 - z0) / 2, zc = (z0 + z1) / 2, A = [x0, 0, z1], B = [x1, 0, z1], C2 = [x1, 0, z0], D2 = [x0, 0, z0], E = [x0 + m, h, zc], G = [x1 - m, h, zc], g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([A, B, G, A, G, E, B, C2, G, C2, D2, E, C2, E, G, D2, A, E].flat(), 3)); g.computeVertexNormals(); const e = add(g, roofM, 0, y, 0); return e; };
  const hips = [hip(-8.1, 2.4, -16.1, -9.8, 6.24, 1.9), hip(-11.6, 7.1, -13.4, -7.6, 3.36, 1.25)]; const houseN = S.children.length;
  const D = new T.Object3D(), C = new T.Color(); const sides = []; const many = (geo, m, list, par = S) => { const I = new T.InstancedMesh(geo, m, list.length); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; list.forEach((q, i) => { D.position.set(...q.p); D.rotation.set(...(q.r || [0, 0, 0])); D.scale.set(...q.s); D.updateMatrix(); I.setMatrixAt(i, D.matrix); I.setColorAt(i, C.set(q.c)); }); par.add(I); return I; };
  for (let i = 0; i < 3; i++) sides.push(group()); const spread = (geo, m, list) => sides.map((g, i) => { const l = list.filter((q) => (q.p[0] < -9 ? 0 : q.p[0] > 7 ? 1 : 2) === i); return l.length ? many(geo, m, l, g) : null; }); // left, right and middle: a bigger yard moves the sides apart
  const cedar = ['#9a6a43', '#a87750', '#8d6040', '#b0815a', '#956647'], pc = Array.from({ length: 700 }, () => cedar[Math.floor(rnd() * 5)]), pk = many(new T.BoxGeometry(1, 1, 1), mat('#fff'), pc.map((c) => ({ p: [0, -9, 0], s: [1, 1, 1], c })));
  let yKey = ''; function yard(x0, x1, zf) { // the fence, the planting and the shadows make room for a bigger pool
    const e = [Math.max(0, -8.7 - x0), Math.max(0, x1 - 7), Math.max(0, zf - 6.5)]; grown = e; sides[0].position.x = -e[0]; sides[1].position.x = e[1]; if (bedL) bedL.position.x = -e[0]; const key = e.map((n) => n.toFixed(2)).join(); if (key === yKey) return; yKey = key;
    let n = 0; const one = (x, z, sx, sz) => { if (n >= pc.length) return; D.position.set(x, 1.05, z); D.rotation.set(0, 0, 0); D.scale.set(sx, 2.1, sz); D.updateMatrix(); pk.setMatrixAt(n++, D.matrix); }, a = -17 - e[0], b = 17 + e[1];
    for (let x = a; x <= b; x += .36) if (x < -11.2 || x > 6.8) one(x, -13, .33, .06); for (let z = -13; z <= 14 + e[2]; z += .36) for (const x of [a, b]) one(x, z, .06, .33); pk.count = n; pk.instanceMatrix.needsUpdate = true;
    Object.assign(sun.shadow.camera, { left: -19 - e[0], right: 19 + e[1], top: 17 + e[2] * .5, bottom: -15 - e[2] }); sun.shadow.camera.updateProjectionMatrix(); }
  let bedL = null;
  const greens = ['#6f9a4a', '#83ad58', '#5c8640', '#97bd68'], blobs = [], trunks = [], bushes = [], blades = [];
  const leaves = [], leafy = (x, y, z, sx, sy, n, q) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.283, h = rnd() * 2 - 1, r = Math.sqrt(1 - h * h), k = .86 + rnd() * .26; leaves.push({ p: [x + Math.cos(a) * r * sx * k, y + h * sy * k, z + Math.sin(a) * r * sx * k], r: [rnd() * 1.6 - .8 - h, a, rnd() * 3], s: [q, q, q], c: greens[Math.floor(rnd() * 4)] }); } };
  const tree = (x, z, s) => { trunks.push({ p: [x, 1.5 * s, z], s: [.16 * s, 3 * s, .16 * s], c: '#66503c' }); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = Math.sqrt(i / 9) * 1.75 * s, bx = x + Math.cos(a) * r, by = (3.75 - i * .12 + rnd() * .8) * s, bz = z + Math.sin(a) * r, w = (.85 + rnd() * .35) * s; blobs.push({ p: [bx, by, bz], r: [0, rnd() * 3, 0], s: [w * .92, w * .72, w * .92], c: '#46662f' }); leafy(bx, by, bz, w, w * .8, 105, .30 * s); } };
  [[-19.5, -9, 1.5], [-20, 1, 1.3], [-14.5, -17, 1.7], [10.5, -16.5, 1.7], [15, -17.5, 1.45], [20, -7, 1.5], [20.5, 3, 1.35], [-20, 9, 1.4], [3, -20, 1.9], [-6, -21, 2], [-22, -15, 1.8], [18, -14, 1.7], [23, -12, 1.9], [-24, -6, 1.7], [24, 7, 1.6], [-23, 5, 1.6]].forEach((q) => tree(...q));
  for (let x = -16; x < 16.3; x += .95) if (x < -11.6 || x > 7.4) bushes.push([x, -12.2]); for (let z = -11.5; z < 11; z += .95) bushes.push([-16.2, z], [16.2, z]);
  bushes.forEach(([x, z], i) => { const s = .42 + rnd() * .22; if (i % 4 === 3) for (let k = 0; k < 15; k++) { const a = k * 2.4, t = .35 + (k % 5) * .17; blades.push({ p: [x, .02, z], r: [t * Math.cos(a), a, t * Math.sin(a)], s: [1, .8 + rnd() * .5, 1], c: k % 2 ? '#7f9a55' : '#92ab62' }); } else { blobs.push({ p: [x, s * .75, z], r: [0, rnd() * 3, 0], s: [s, s * .9, s], c: '#46662f' }); leafy(x, s * .8, z, s * 1.1, s, 70, .15); } });
  const leafG = new T.IcosahedronGeometry(1, 2); { const p = leafG.attributes.position, m = new Map(); for (let k = 0; k < p.count; k++) { const key = [p.getX(k), p.getY(k), p.getZ(k)].map((v) => v.toFixed(3)).join(); if (!m.has(key)) m.set(key, .82 + rnd() * .34); const s = m.get(key); p.setXYZ(k, p.getX(k) * s, p.getY(k) * s, p.getZ(k) * s); } leafG.computeVertexNormals(); }
  spread(leafG, patch(mat('#fff', { flatShading: true, roughness: 1 }), {}, '', 'diffuseColor.rgb*=.72+.55*ns(vW.xy*7.+vW.z*5.);'), blobs); for (let i = 0; i < 46; i++) { const a = -2.75 + i * .053 * 1.0, q = 34 + rnd() * 7, w = 3 + rnd() * 2.4; blobs.push({ p: [Math.cos(a) * q * 1.05, 1.6 + rnd() * 1.6, Math.sin(a) * q], r: [0, rnd() * 3, 0], s: [w, w * .95, w], c: ['#5d7d4a', '#6a8a55', '#54744a'][i % 3] }); }
  const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, 0, -.32, .08, .5, 0, 0, -.5, 0, 0, .5, 0, 0, 0, .32, .08], 3)); lg.computeVertexNormals(); spread(lg, mat('#fff', { side: T.DoubleSide, roughness: .85 }), leaves).forEach((m) => { if (m) m.castShadow = false; }); spread(new T.CylinderGeometry(.7, 1, 1, 8), mat('#fff'), trunks); const bl = new T.ConeGeometry(.045, 1, 4); bl.translate(0, .5, 0); spread(bl, mat('#fff'), blades);
  const palmM = mat('#5c8a3d', { side: T.DoubleSide, roughness: .8 }), barkM = patch(mat('#fff'), {}, '', 'diffuseColor.rgb=mix(vec3(.30,.235,.17),vec3(.50,.415,.32),smoothstep(.2,.5,abs(fract(vW.y*4.5)-.5)));');
  const palm = (x, z, h, lean) => { const c = new T.QuadraticBezierCurve3(new V3(x, 0, z), new V3(x + lean * .2, h * .6, z), new V3(x + lean, h, z)); const sg = sides[x < 0 ? 0 : 1]; add(new T.TubeGeometry(c, 14, .15, 8), barkM, 0, 0, 0, sg); const pos = []; for (let f = 0; f < 17; f++) { const a = f * 2.4, up = .15 + (f % 4) * .26, L = 2.1 + rnd() * .4; let px = 0, py = 0; const dir = [Math.cos(a), Math.sin(a)], sd = [-dir[1], dir[0]], at = (r, y, s) => [x + lean + dir[0] * r + sd[0] * s, h + y, z + dir[1] * r + sd[1] * s]; for (let i = 0; i < 22; i++) { const t = i / 21, ang = up + .55 - t * 1.75, st = L / 22; const qx = px + Math.cos(ang) * st, qy = py + Math.sin(ang) * st, w = .62 * Math.sin(Math.PI * clamp(t * .86 + .12)) + .04; for (const s of [1, -1]) pos.push(...at(px, py, 0), ...at(qx, qy, 0), ...at(qx + .24, qy - w * .42, s * w)); px = qx; py = qy; } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); add(g, palmM, 0, 0, 0, sg); };
  palm(-10.6, -4.6, 4.6, .5); palm(-11.4, -3.2, 3.5, -.4); palm(12.9, -6.6, 5, -.5); palm(13.6, 3.4, 4.1, .3); palm(-12.2, 4.6, 4.3, .4);

  const world = S.children.slice(mark), house = new Set(S.children.slice(mark, houseN)); world.push(sky);

  // ---- more extras: slide, swim-up bar, pergola, fire pit, putting green, planting, safety fence
  const X2 = {}; const white = mat('#f3f6f7', { roughness: .35, side: T.DoubleSide }), blueM = mat('#2f9fc4', { roughness: .35, side: T.DoubleSide }), seatM = mat('#d8cdb8', { roughness: .85 }), beam = (a, b, r0, m, par) => { const c = new T.LineCurve3(new V3(...a), new V3(...b)); return add(new T.TubeGeometry(c, 1, r0, 8), m, 0, 0, 0, par); };
  { const g = X2.slide = group(), c = new T.CatmullRomCurve3([[0, 2.05, 2.5], [.05, 2.0, 2.05], [.42, 1.5, 1.5], [.55, .98, .85], [.2, .52, .2], [-.12, .26, -.38], [-.16, .18, -.72]].map((p) => new V3(...p))), n = 46, m = 12, pos = [], idx = [];
    for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n), t = c.getTangent(i / n), sd = new V3(-t.z, 0, t.x).normalize(), up = new V3().crossVectors(sd, t).normalize(); if (up.y < 0) up.negate(); for (let j = 0; j <= m; j++) { const a = Math.PI * (j / m), q = p.clone().addScaledVector(sd, Math.cos(a) * .36).addScaledVector(up, (1 - Math.sin(a)) * .34); pos.push(q.x, q.y, q.z); if (i < n && j < m) { const k = i * (m + 1) + j; idx.push(k, k + 1, k + m + 1, k + 1, k + m + 2, k + m + 1); } } }
    const f = new T.BufferGeometry(); f.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); f.setIndex(idx); f.computeVertexNormals(); add(f, blueM, 0, 0, 0, g);
    box(-.42, .42, 1.86, 1.95, 2.4, 3.0, white, g); for (const x of [-.38, .38]) { beam([x, 0, 3.35], [x, 1.9, 2.95], .035, steel, g); beam([x, 1.9, 2.95], [x, 2.6, 2.85], .03, steel, g); beam([x, 2.6, 2.85], [x, 2.3, 2.3], .03, steel, g); beam([x, 0, 2.45], [x, 1.9, 2.45], .035, steel, g); } for (let i = 1; i < 6; i++) box(-.38, .38, i * .32 - .02, i * .32 + .02, 3.24 - i * .062, 3.36 - i * .062, steel, g); beam([.5, 0, 1.0], [.5, .95, 1.0], .045, steel, g); }
  { const g = X2.bar = group(), sm = stone(); g.rot = sm.rot; box(.12, .82, 0, .62, -1.05, 1.05, sm, g); box(-.12, .95, .62, .71, -1.18, 1.18, capM, g); for (const z of [-1.0, 1.0]) box(.72, .84, 0, 2.5, z - .06, z + .06, wood, g); const rf = add(new T.ConeGeometry(1.75, .95, 24, 4, true), patch(mat('#fff', { side: T.DoubleSide, roughness: 1 }), {}, '', 'float th=ns(vec2(atan(vW.z,vW.x)*60.+vW.x*30.,vW.y*3.)); diffuseColor.rgb=mix(vec3(.33,.24,.13),vec3(.66,.52,.31),th);'), .5, 2.82, 0, g); rf.scale.set(.86, 1, 1);
    for (const z of [-.68, 0, .68]) { add(new T.CylinderGeometry(.21, .21, .09, 18), seatM, -.52, -.06, z, g); add(new T.CylinderGeometry(.08, .10, 2, 12), seatM, -.52, -1.1, z, g).layers.set(1); } [[-.3, '#ff9d4a'], [.35, '#9fe0d0'], [.75, '#ffd36b']].forEach(([z, c]) => add(new T.CylinderGeometry(.055, .035, .2, 10), mat(c, { roughness: .2 }), .1, .81, z, g)); }
  { const g = X2.pergola = group(); box(-2, 2, -.03, .05, -1.9, 1.9, deckM, g); for (const x of [-1.75, 1.75]) for (const z of [-1.6, 1.6]) box(x - .09, x + .09, 0, 2.6, z - .09, z + .09, white, g); for (const z of [-1.6, 1.6]) box(-2.1, 2.1, 2.56, 2.76, z - .06, z + .06, white, g); for (let x = -1.95; x < 2; x += .3) box(x - .035, x + .035, 2.76, 2.92, -2, 2, white, g);
    const so = (x0, x1, z0, z1) => { box(x0, x1, .08, .38, z0, z1, wood, g); box(x0 + .04, x1 - .04, .38, .55, z0 + .04, z1 - .04, cloth, g); }; so(-1.5, -.8, -1.2, 1.2); box(-1.6, -1.42, .3, .95, -1.2, 1.2, cloth, g); so(-.8, .9, -1.3, -.6); box(-.8, .9, .3, .95, -1.4, -1.24, cloth, g); box(-.2, .7, .1, .36, .0, .75, wood, g);
    const w = X2.string = []; for (let i = 0; i < 9; i++) for (const z of [-1.6, 1.6]) { const x = -1.7 + i * .425; w.push([x, 2.5 - Math.sin(i / 8 * Math.PI) * .2, z]); } w.forEach((p) => add(new T.SphereGeometry(.05, 8, 6), bulbM, ...p, g)); }
  { const g = X2.pit = group(), bench = (r0, r1, y0, y1, a0, a1, m) => { const sh = new T.Shape(); sh.absarc(0, 0, r1, a0, a1, false); sh.absarc(0, 0, r0, a1, a0, true); const e = add(new T.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: false, curveSegments: 30 }), m, 0, y0, 0, g); e.rotation.x = -Math.PI / 2; e.position.y = y0; return e; }; bench(.42, .64, 0, .36, 0, 6.2831, stoneM); bench(.38, .69, .36, .42, 0, 6.2831, capM); add(new T.CylinderGeometry(.42, .42, .05, 24), dark, 0, .28, 0, g); bench(1.32, 1.8, 0, .40, -.95, 1.9, stoneM); bench(1.28, 1.72, .40, .52, -.95, 1.9, cloth); bench(1.74, 1.9, 0, .86, -.95, 1.9, stoneM);
    for (const a of [0, 1.05, 2.1]) { const f = new T.Mesh(new T.PlaneGeometry(.75, .8), flameM); f.position.set(0, .66, 0); f.rotation.y = a; f.frustumCulled = false; g.add(f); } }
  { const g = X2.green = group(), sh = new T.Shape(), pt2 = [[-4.1, 0], [-3, -1.15], [-.8, -.9], [1.2, -1.35], [3.4, -1.05], [4.2, .1], [3.1, 1.15], [.9, .85], [-1.4, 1.25], [-3.3, 1.0]]; const cv = curve(pt2), fr = grow(area(cv) < 0 ? cv.slice().reverse() : cv, .32), a = area(cv) < 0 ? cv.slice().reverse() : cv;
    const f1 = new T.Mesh(flat(fr, [a], .0), patch(mat('#fff', { roughness: 1 }), {}, '', 'float b=ns(vW.xz*vec2(40.,30.)); diffuseColor.rgb=mix(vec3(.07,.15,.04),vec3(.13,.24,.07),b);')), f2 = new T.Mesh(flat(a, [], .012), patch(mat('#fff', { roughness: 1 }), {}, '', 'float b=ns(vW.xz*60.),k=smoothstep(-.1,.1,sin(vW.x*4.))*.03; diffuseColor.rgb=vec3(.16,.40,.13)*(.88+.2*b)+k;')); for (const m of [f1, f2]) { m.receiveShadow = true; g.add(m); }
    for (const [x, z, c] of [[-2.7, .1, '#e8483a'], [.4, -.2, '#ffd23f'], [3, .1, '#e8483a']]) { add(new T.CylinderGeometry(.07, .07, .01, 14), mat('#0c1410'), x, .018, z, g); add(new T.CylinderGeometry(.012, .012, 1.0, 6), white, x, .5, z, g); const t = add(new T.BufferGeometry(), mat(c, { side: T.DoubleSide }), x, 0, z, g); t.geometry.setAttribute('position', new T.Float32BufferAttribute([0, 1, 0, 0, .74, 0, .38, .87, 0], 3)); t.geometry.computeVertexNormals(); } for (const [x, z] of [[-1.9, .35], [.95, .2], [1.6, -.4]]) add(new T.SphereGeometry(.045, 10, 8), white, x, .055, z, g); }
  X2.plants = group(); bedL = new T.Group(); X2.plants.add(bedL); for (const left of [false, true]) { const g = left ? bedL : X2.plants, many2 = (geo, m, l) => { const I = many(geo, m, l); g.add(I); return I; }, bed = [], fl = [], gr = [], st = []; const run2 = (x0, x1, z0, z1) => { box(x0, x1, -.02, .07, z0, z1, patch(mat('#fff', { roughness: 1 }), {}, '', 'diffuseColor.rgb=mix(vec3(.055,.032,.02),vec3(.16,.10,.06),ns(vW.xz*18.));'), g); const n = Math.round(Math.max(x1 - x0, z1 - z0) * 2.6), al = x1 - x0 > z1 - z0; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = al ? lerp(x0, x1, t) : lerp(x0, x1, .3 + rnd() * .4), z = al ? lerp(z0, z1, .3 + rnd() * .4) : lerp(z0, z1, t), k = i % 5; if (k === 2) { for (let j = 0; j < 18; j++) { const a = j * 2.4, q = .2 + (j % 5) * .16; gr.push({ p: [x, .05, z], r: [q * Math.cos(a), a, q * Math.sin(a)], s: [.8, .8 + rnd() * .5, .8], c: j % 3 ? '#a9b86a' : '#8aa251' }); } } else if (k === 4) st.push({ p: [x, .12, z], r: [rnd(), rnd() * 3, 0], s: [.3 + rnd() * .12, .2, .24], c: '#a99c88' }); else { bed.push({ p: [x, .24, z], r: [0, rnd() * 3, 0], s: [.34, .28, .34], c: '#4c7a37' }); const c = [['#ff5f8f', '#ff8fb0'], ['#ffb42e', '#ffd36b'], ['#b184ff', '#d3b6ff'], ['#fff', '#ffe9ef']][(i + (al ? 0 : 1)) % 4]; for (let j = 0; j < 20; j++) { const a = rnd() * 6.283, h = rnd(); fl.push({ p: [x + Math.cos(a) * .36 * Math.sqrt(1 - h * h * .8), .24 + h * .3, z + Math.sin(a) * .36 * Math.sqrt(1 - h * h * .8)], r: [rnd() * 3, rnd() * 3, 0], s: [.055, .055, .055], c: c[j % 2] }); } } } };
    if (left) run2(-9.75, -8.85, -4.6, 5.4); else run2(-8.6, 6.4, -6.75, -5.75); many2(leafG, mat('#fff', { flatShading: true, roughness: 1 }), bed); many2(new T.IcosahedronGeometry(1, 0), mat('#fff', { flatShading: true, emissive: '#222' }), fl).castShadow = false; many2(bl, mat('#fff'), gr); many2(leafG, mat('#fff', { flatShading: true }), st);
    for (const [x, z] of [[-7.4, -5.9], [-3.6, -5.9], [.2, -5.9], [4, -5.9], [-9, -3], [-9, 1], [-9, 4.6]].filter((q) => (q[0] === -9) === left)) { beam([x, 0, z], [x, .5, z], .025, dark, g); add(new T.ConeGeometry(.13, .1, 12), dark, x, .56, z, g); add(new T.SphereGeometry(.05, 8, 6), bulbM, x, .49, z, g); } }
  const fenceG = X2.fence = group(), meshM = new T.MeshBasicMaterial({ color: '#0f1a22', transparent: true, opacity: .20, side: T.DoubleSide, depthWrite: false }); let fKey = '';
  function fenceAt() { const k = [DK.x0, DK.x1, DK.z0, DK.z1].map((n) => n.toFixed(1)).join(); if (k === fKey) return; fKey = k; fenceG.children.slice().forEach((c) => { c.geometry.dispose(); fenceG.remove(c); }); const a = [DK.x0 + .12, DK.z0 + .12], b = [DK.x1 - .12, DK.z1 - .12], C4 = [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], ps = [];
    C4.forEach((p, i) => { const q = C4[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 1.25); for (let j = 0; j < n; j++) ps.push([lerp(p[0], q[0], j / n), lerp(p[1], q[1], j / n)]); for (const y of [1.24, .1]) beam([p[0], y, p[1]], [q[0], y, q[1]], .02, dark, fenceG); const m = new T.Mesh(new T.PlaneGeometry(L, 1.14), meshM); m.position.set((p[0] + q[0]) / 2, .67, (p[1] + q[1]) / 2); m.rotation.y = i % 2 ? Math.PI / 2 : 0; fenceG.add(m); });
    const I = new T.InstancedMesh(new T.CylinderGeometry(.032, .032, 1.32, 8), dark, ps.length); ps.forEach((p, i) => { D.position.set(p[0], .66, p[1]); D.rotation.set(0, 0, 0); D.scale.set(1, 1, 1); D.updateMatrix(); I.setMatrixAt(i, D.matrix); }); I.castShadow = true; I.frustumCulled = false; fenceG.add(I); }
  const EX = ['slide', 'bar', 'pergola', 'pit', 'green', 'plants', 'fence'];
  // ---- under water only: slanted sunlight and bubbles
  const deepG = group(); deepG.visible = false; const rays = []; for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.PlaneGeometry(1, 1), rayM); m.frustumCulled = false; deepG.add(m); rays.push(m); }
  const bubN = 130, bub = new T.InstancedMesh(new T.SphereGeometry(1, 16, 12), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 n,e; void main(){ vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.); n=normalize(position); n=normalize((viewMatrix*vec4(n,0.)).xyz); e=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec3 n,e; void main(){ float f=1.-max(dot(normalize(n),normalize(e)),0.); float h=smoothstep(.93,.99,dot(normalize(n),normalize(vec3(-.35,.6,.72)))); gl_FragColor=vec4(vec3(.85,1.,1.),pow(f,2.2)*.75+h*.9+.05); }' }), bubN); bub.frustumCulled = false; deepG.add(bub); const bubs = Array.from({ length: bubN }, () => [rnd() - .5, rnd(), rnd() - .5, .005 + rnd() * rnd() * .022, rnd() * 6]);
  const shadowG = new T.Mesh(new T.PlaneGeometry(30, 22).rotateX(-Math.PI / 2), new T.ShadowMaterial({ opacity: .38 })); shadowG.position.y = -.012; const maskM = new T.MeshBasicMaterial({ colorWrite: false }); // hides the pool walls below the lawn without drawing a lawn
  shadowG.receiveShadow = true; shadowG.visible = false; S.add(shadowG);

  // ---- night lamps
  const pt = (c, d) => { const l = new T.PointLight(c, 0, d, 1.7); S.add(l); return l; }, pl = [pt('#fff', 11), pt('#fff', 11)], fl = [pt('#ff9440', 9), pt('#ff9440', 9)], hl = [pt('#ffb768', 13), pt('#ffb768', 13)], kl = pt('#ffb768', 8); hl[0].position.set(-7, 2.2, -7.6); hl[1].position.set(.8, 2.2, -7.6); kl.position.set(10.2, 2.1, -1.9);

  // ---- moving things. want.mv holds what the visitor moved. Things at the water's edge keep a place along the outline (0 to 1), so they follow it
  // into any shape or size. Things in the yard keep a spot on the ground. Whatever isn't in want.mv stands where it always did.
  let E = {}; const EDGE = { spa: { w: 1.3, o: .55, h: .6 }, fall: { w: 1.85, o: .22, h: 1 }, slide: { w: .5, o: .35, h: 1.5, f: 1 }, bar: { w: 1.1, o: .3, h: 1.1, f: 2 }, f1: { w: .35, o: .82, h: 1.1 }, f2: { w: .35, o: .82, h: 1.1 } };
  const YRD = { kitchen: { h: 1.6 }, pergola: { h: 1.6 }, pit: { h: .5 }, green: { h: .2 } }, KEY = [...Object.keys(EDGE), ...Object.keys(YRD)];
  const BODY = { spa: [[0, 0, 1.45]], sheer: [[-1.3, -.1, .6], [0, -.1, .6], [1.3, -.1, .6]], rock: [[-1.7, -.3, .8], [0, -.6, 1], [1.7, -.3, .8]], jets: [[-1.8, -.3, .2], [-.6, -.3, .2], [.6, -.3, .2], [1.8, -.3, .2]], slide: [[.15, 0, .6], [0, .9, .55], [0, 2, .5], [0, 3, .5]], bar: [[.4, -.7, .7], [.4, .7, .7]], f1: [[0, 0, .5]], f2: [[0, 0, .5]], kitchen: [[0, 0, 2.5]], pergola: [[0, 0, 2.5]], pit: [[.3, 0, 1.75]], green: [[-3, 0, 1.3], [-1, 0, 1.3], [1, 0, 1.3], [3, 0, 1.3]] };
  const TRUNK = [[-10.6, -4.6], [-11.4, -3.2], [-12.2, 4.6], [12.9, -6.6], [13.6, 3.4]], has = (k) => (k === 'spa' || k === 'fall' ? want[k] !== 'none' : k === 'f1' || k === 'f2' ? !!want.fire : !!want[k]);
  const turn = (k, nx, nz) => (EDGE[k].f === 1 ? Math.atan2(nx, nz) : EDGE[k].f === 2 ? Math.atan2(-nz, nx) : Math.atan2(-nx, -nz)), rotd = (x, z, a) => [x * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - x * Math.sin(a)];
  const edge = (p, len, u, k) => { const f = ((u % 1) + 1) % 1 * N, i = Math.floor(f) % N, a = p[i], b = p[(i + 1) % N], t = f - Math.floor(f), m = Math.max(2, Math.round(EDGE[k].w / len * N)), c = p[(i + N - m) % N], d = p[(i + m) % N], l = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1, nx = (d[1] - c[1]) / l, nz = -(d[0] - c[0]) / l; return [lerp(a[0], b[0], t) + nx * EDGE[k].o, lerp(a[1], b[1], t) + nz * EDGE[k].o, turn(k, nx, nz), nx, nz]; };
  const lenOf = (p) => p.reduce((t, a, i) => { const b = p[(i + 1) % N]; return t + Math.hypot(b[0] - a[0], b[1] - a[1]); }, 0), backish = (p, u) => edge(p, lenOf(p), u, 'slide')[4] < -.6;
  const side4 = (nx, nz) => (Math.abs(nx) > Math.abs(nz) ? (nx < 0 ? 'left' : 'right') : nz < 0 ? 'back' : 'front');
  const sideOf = (k) => { if (!has(k)) return ''; if (want.mv?.[k] === undefined && E[k] === undefined) return k === 'slide' ? 'front' : k === 'bar' ? 'right' : (k === 'f1' || k === 'f2') && want.mv?.fall !== undefined ? sideOf('fall') : 'back'; if (!P) return ''; const e = edge(P, PL, E[k] ?? want.mv[k], k); return side4(e[3], e[4]); };
  // where something stands: in ctx, which is either the pool as drawn now or the pool it is turning into
  const ctxOf = (p, a) => { const x = p.map((q) => q[0]), zf = Math.max(...p.map((q) => q[1])), x0 = Math.min(...x), x1 = Math.max(...x); return { p, a, len: lenOf(p), x0, x1, zf, d: deckFor(x0, x1, zf) }; };
  const pose = (k, c, E) => { const e = E[k], { a, x0, x1 } = c; if (EDGE[k]) { if (e !== undefined) return edge(c.p, c.len, e, k); if (k === 'spa') return [a[0], a[1] - .55, 0]; if (k === 'fall') return [a[2], a[3] - .22, 0]; if (k === 'slide') return [a[7], a[6] + .35, 0]; if (k === 'bar') return [x1 + .3, a[8], 0]; const f = pose('fall', c, E), [x, z] = rotd(k === 'f1' ? -2.28 : 2.28, -.6, f[2]); return [f[0] + x, f[1] + z, f[2]]; }
    const o = Math.max(0, x1 - 5.8); if (e) { const s = side4((e[0] - clamp(e[0], x0, x1)) || (e[0] - (x0 + x1) / 2) * .01, e[1] > c.zf ? e[1] - c.zf : e[1] < -2.5 ? e[1] + 2.5 : 0), r = { right: 0, left: Math.PI, front: -Math.PI / 2, back: Math.PI / 2 }[s]; return [e[0], e[1], k === 'pergola' ? r + Math.PI : k === 'green' ? (s === 'left' || s === 'right' ? Math.PI / 2 : 0) : r]; }
    return k === 'kitchen' ? [9.55 + o, -1.9, 0] : k === 'pergola' ? (photo ? [x0 - 4, 0, 0] : [-12 - Math.max(0, -8.7 - c.d.x0), 1.2, 0]) : k === 'pit' ? [9.35 + o, 3.2, 0] : [-.5, c.d.z1 + 1.9, 0]; };
  const body = (k, q) => BODY[k === 'fall' ? (want.fall === 'none' ? 'sheer' : want.fall) : k].map(([x, z, r]) => { const [a, b] = rotd(x, z, q[2]); return [q[0] + a, q[1] + b, r]; });
  const fixed = (c) => { const eL = Math.max(0, -8.7 - c.d.x0), eR = Math.max(0, c.x1 - 7), o = TRUNK.map(([x, z]) => [x + (x < 0 ? -eL : eR), z, .3]); if (want.plants) { for (let x = -8.2; x < 6.4; x += .9) o.push([x, -6.25, .42]); for (let z = -4.2; z < 5.4; z += .9) o.push([-9.3 - eL, z, .42]); } return o; };
  const meets = (a, b) => a.some((p) => b.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < p[2] + q[2] - .04));
  const inside = (p, x, z) => { let w = false; for (let i = 0, j = N - 1; i < N; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) w = !w; return w; };
  const onLedge = (k, c, x) => want.ledge && (k === 'slide' || k === 'bar') && (want.mv.ledge ? x > ledgeAt(want) - .7 : x < ledgeAt(want) + .7); // nobody should slide onto a shallow shelf
  let why = '';
  function near(k, c, taken, x, z) { // the closest place to (x, z) that works, or null
    why = ''; if (EDGE[k]) {
      const m = Math.max(2, Math.round(EDGE[k].w / c.len * N)), L = []; for (let i = 0; i < N; i++) { const q = c.p[i], a = c.p[(i + N - m) % N], b = c.p[(i + m) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, bend = Math.abs((q[0] - a[0]) * (b[1] - a[1]) - (q[1] - a[1]) * (b[0] - a[0])) / l + Math.max(0, 2 * m * c.len / N - l), e = edge(c.p, c.len, i / N, k); L.push([Math.hypot(e[0] - x, e[1] - z) + Math.max(0, bend - .08) * 7, i / N, e, q[0]]); }
      L.sort((a, b) => a[0] - b[0]); for (const [, u, e, ex] of L) { if (onLedge(k, c, ex)) { why ||= 'ledge'; continue; } if (!meets(body(k, e), taken)) return u; why ||= 'busy'; } return null; }
    const ok = (a, b) => { const q = pose(k, c, { [k]: [a, b] }), B = body(k, q), eL = Math.max(0, -8.7 - c.d.x0), eR = Math.max(0, c.x1 - 7), eZ = Math.max(0, c.zf - 6.5); return B.every(([s, t, r]) => s - r > -15.7 - eL && s + r < 15.7 + eR && t - r * .85 > -7.1 && t + r < 13.6 + eZ && !inside(c.p, s, t) && !c.p.some((p) => Math.hypot(p[0] - s, p[1] - t) < r * .93 + .5)) && !meets(B, taken); };
    if (ok(x, z)) return [x, z]; why = 'busy'; for (let r = .35; r < 26; r += .35) { const n = Math.ceil(r * 9); for (let i = 0; i < n; i++) { const a = i / n * 6.2832, p = [x + Math.cos(a) * r, z + Math.sin(a) * r]; if (ok(...p)) return p; } } return null;
  }
  function resolve() { // things that were moved step aside for things that weren't, and for each other
    const c = ctxOf(to, at), o = {}, T0 = fixed(c), on = KEY.filter(has); if (want.mv.fall !== undefined && has('fall')) { const e = edge(c.p, c.len, want.mv.fall, 'fall'); o.fall = near('fall', c, on.filter((k) => want.mv[k] === undefined && k !== 'f1' && k !== 'f2').flatMap((k) => body(k, pose(k, c, {}))).concat(T0), e[0], e[1]) ?? want.mv.fall; }
    const taken = [...T0]; const off2 = new Set(want.mv.ledge ? ['slide', 'bar'].filter((k) => has(k) && want.mv[k] === undefined) : []); // the ledge moved to where these stand, so they move over too
    on.forEach((k) => { if ((want.mv[k] === undefined && !off2.has(k)) || k === 'fall') taken.push(...body(k, pose(k, c, o))); }); on.forEach((k) => { if (off2.has(k)) { const q = pose(k, c, {}), u = k === 'bar' ? near(k, c, taken, c.x0 - .3, q[1]) : near(k, c, taken, c.x0 + 1.4, q[1]); if (u !== null) o[k] = u; taken.push(...body(k, pose(k, c, o))); return; } if (want.mv[k] === undefined || k === 'fall') return; const e = EDGE[k] ? edge(c.p, c.len, want.mv[k], k) : want.mv[k], same = EDGE[k] && !onLedge(k, c, e[0] - e[3] * EDGE[k].o) && !meets(body(k, e), taken); o[k] = same ? want.mv[k] : near(k, c, taken, e[0], e[1]) ?? want.mv[k]; taken.push(...body(k, pose(k, c, o))); }); why = ''; return o;
  }
  // each thing glides from where it was to where it belongs
  const now = {}, glide = {}; function settle(k, g, dt) { const t = pose(k, { p: P, a: A, len: PL, x0: X[0], x1: X[1], zf: Zf, d: DK }, E), id = JSON.stringify(E[k] ?? (k === 'f1' || k === 'f2' ? E.fall ?? '' : '')); let d = glide[k]; if (now[k] && now[k].id !== id) { const w = now[k].q; d = [w[0] - t[0], w[1] - t[1], ((w[2] - t[2]) % 6.28319 + 9.42478) % 6.28319 - 3.14159]; }
    let moving = false; if (d) { const f = reduced ? 0 : Math.exp(-dt * 11); d = d.map((n) => n * f); moving = true; if (Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]) < .004) d = null; } glide[k] = d; const q = d ? [t[0] + d[0], t[1] + d[1], t[2] + d[2]] : t; now[k] = { id, q }; if (g) { g.position.x = q[0]; g.position.z = q[1]; g.rotation.y = q[2]; if (g.rot) g.rot.value = q[2]; } return moving; }

  // ---- state. Each part eases toward what was picked.
  const want = { ...first }, v = { flip: want.mv?.ledge ? 1 : 0, morph: 1, ledge: want.ledge ? 1 : 0, fire: want.fire ? 1 : 0, kitchen: want.kitchen ? 1 : 0, hour: want.hour, deep: feet(want)[2], hip: 0, spa: {}, fall: {} }; for (const k of EX) v[k] = want[k] ? 1 : 0; for (const k in spas) v.spa[k] = want.spa === k ? 1 : 0; for (const k in F) v.fall[k] = want.fall === k ? 1 : 0;
  const ledgeAt = (s) => SHAPES[s.shape].ledge * scale(s).kx * (s.mv?.ledge ? -1 : 1); flip = !!want.mv?.ledge;
  const an = (s) => { const { q, kx, kz, oz } = scale(s), p = outline(s), x0 = q.x0 * kx, x1 = q.x1 * kx, tight = kx * q.w < 8.3, sx = tight ? x1 - 1.4 : q.spa[0] * kx, fx = tight ? x0 + 1.55 : q.fall[0] * kx, c = s.size === 'c', lz = span(p, (x0 + q.ledge * kx) / 2); return [sx, c ? span(p, sx)[0] : q.spa[1] * kz + oz, fx, c ? span(p, fx)[0] : q.fall[1] * kz + oz, x0, (lz[0] + lz[1]) / 2, span(p, x1 - 1.3)[1], x1 - 1.3, (span(p, x1 - .5)[0] + span(p, x1 - .5)[1]) / 2]; };
  want.mv ||= {}; want.back = want.mv.slide !== undefined && backish(outline(want), want.mv.slide); let from = outline(want), to = from, lf = ledgeAt(want), lt = lf, df = v.deep, dt1 = df; let af = an(want), at = af, A = af.slice();
  U.peb.value.set(WATER[want.water][0]); U.tint.value.set(WATER[want.water][1]); U.glow.value.set(LIGHT[want.light]); const dk = (s) => new V3(...[0, 1, 2].map((i) => +(DECK[s.deck] === i))); U.dk.value.copy(dk(want));
  const pebT = U.peb.value.clone(), tintT = U.tint.value.clone(), glowT = U.glow.value.clone(), dkT = U.dk.value.clone(), hwT = new V3(), tAT = new T.Color(), tBT = new T.Color(), cAT = new T.Color('#fff'), cBT = new T.Color('#fff'), roofT = new T.Color(), grT = new V2(), cwT = new V2(0, 1), capA = new T.Color('#e3d8c2'), capB = new T.Color('#4a5157'), W = new T.Color();
  const finish = () => { tAT.set(TILE[want.tile][0]); tBT.set(TILE[want.tile][1]); grT.set(...INNER[want.inter]); const c = COPE[want.cope]; if (c) { cAT.set(c[0]); cBT.set(c[1]); } cwT.set(+!!c, want.cope === 'brick' ? 2.6 : 1); hwT.set(...[0, 1, 2].map((i) => +(HOUSE[want.house] === i))); roofT.set(ROOF[want.roof]); };
  finish(); U.tA.value.copy(tAT); U.tB.value.copy(tBT); U.grain.value.copy(grT); U.cA.value.copy(cAT); U.cB.value.copy(cBT); U.cw.value.copy(cwT); U.hw.value.copy(hwT); roofM.color.copy(roofT); v.hip = +(want.house !== 'stucco' || want.roof !== 'char');
  lx = lf; pool(from, v.ledge); E = resolve();
  const SKY = [[6.5, '#27406f', '#f0a98a'], [7.4, '#4f8fc4', '#f6d5b4'], [9, '#3f94cc', '#dcecf0'], [16.6, '#3f94cc', '#dcecf0'], [18.6, '#4a86b8', '#f8d9a4'], [19.7, '#34568f', '#f79a5c'], [20.4, '#1a2a58', '#a75a74'], [21.3, '#040a1c', '#1c3157'], [24, '#030815', '#172a4d']].map(([h, a, b]) => [h, new T.Color(a), new T.Color(b)]), goldC = new T.Color('#ff9040'), hG = new T.Color('#ffd0b0'), dayC = new T.Color('#fff0d6'), moonC = new T.Color('#86a6e6'), hD = new T.Color('#d6ebff'), hN = new T.Color('#3c5690');

  // ---- camera: drag to look around, or pick a view
  const VIEWS = { yard: [.42, .30, .92], top: [0, 1.42, 1.06], water: [-.52, .135, .56], close: [.12, .27, .30], house: [.12, .16, .62], left: [.78, .24, .60], over: [0, 1.42, .92], move: [.12, 1.02, 1.32] }; const AIM = { close: () => [A[2] - .3, -.1, A[3] + .3], house: () => [-1, 2.4, -6], left: () => (E.pergola ? [E.pergola[0] * .6, .9, E.pergola[1] * .6] : [-7.5 - grown[0], .9, .4]) }; const big = () => Math.max(1, (X[1] - X[0]) / 14.2, (Zf + 2.95) / 9.6) ** .86; let zoomed = 1, aim = null, tg = new V3(), tgt0 = false, dive = null, under = false, ph = null; let eye = [...VIEWS.yard], goal = [...VIEWS.yard], idle = 0, W0 = 0, H0 = 0, pan = 0, panT = 0, lift = 0;
  const ref = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }), mrt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }); U.ref.value = ref.texture; U.mir.value = mrt.texture;
  let dpr = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.6 : 1.6);
  function size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h || (w === W0 && h === H0)) return; W0 = w; H0 = h; fitR(); }
  function fitR() { dpr = Math.min(dpr, 2700 / W0); R.setPixelRatio(dpr); R.setSize(W0, H0, false); const x = Math.round(W0 * dpr), y = Math.round(H0 * dpr); ref.setSize(Math.round(x * .7), Math.round(y * .7)); mrt.setSize(x >> 1, y >> 1); cam.aspect = W0 / H0; cam.updateProjectionMatrix(); }
  function shoot(time) { if (ph) return place(); orbit(time); if (dive) swim(); finishCam(); }
  function orbit(time) {
    const wide = W0 / H0, bk = zoomed = lerp(zoomed, aim ? 1 : big(), seen < 2 || reduced ? 1 : .08), r = eye[2] * 25.5 * bk * (wide < 1.5 ? 1 + (1.5 - wide) * .62 : 1), sway = reduced ? 0 : Math.sin(time * .16) * .035 * clamp(idle), a = eye[0] + sway, e = eye[1], tgt = aim ? new V3(...aim()) : new V3(lerp(.4, 0, e), lerp(1.25, -.1, clamp(e * .95)), lerp(-1.1, -.6, e) + (Zf - 2.5) * .3); if (!tgt0 || reduced) { tg.copy(tgt); tgt0 = true; } else tg.lerp(tgt, .07); tgt.copy(tg);
    cam.position.set(tgt.x + Math.sin(a) * Math.cos(e) * r, tgt.y + Math.sin(e) * r, tgt.z + Math.cos(a) * Math.cos(e) * r); cam.up.set(0, 1, 0); cam.lookAt(tgt); }
  function finishCam() { S.fog.near = 34 * zoomed; S.fog.far = 85 * zoomed; const sk = Math.max(1, zoomed); if (sky.scale.x !== sk) { sky.scale.setScalar(sk); cam.far = 320 * sk; cam.updateProjectionMatrix(); }
    if (pan || lift) cam.setViewOffset(W0, H0, pan * W0, lift * H0, W0, H0); else if (cam.view) cam.clearViewOffset(); cam.updateMatrixWorld();
    mir.position.copy(cam.position); mir.position.y = 2 * WL - cam.position.y; const f = new V3(); cam.getWorldDirection(f); f.y *= -1; const up = new V3(0, 1, 0).applyQuaternion(cam.quaternion); up.y *= -1; mir.up.copy(up); mir.lookAt(mir.position.clone().add(f)); mir.projectionMatrix.copy(cam.projectionMatrix); mir.projectionMatrixInverse.copy(cam.projectionMatrixInverse); mir.updateMatrixWorld();
    U.mm.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(mir.projectionMatrix).multiply(mir.matrixWorldInverse);
  }
  // the swim: along the deck at eye level, down into the shallow end, through the pool and out again
  const SWIM = 19; function swimPath() { const m = (x) => (flip ? X[0] + X[1] - x : x), mid = (x) => { const [a, b] = span(P, m(x)); return (a + b) / 2; }, w = X[1] - X[0], sx = Math.max(X[0] + 1.0, want.ledge ? m(lx) + .5 : X[0] + 1.3), fy = (x) => Math.max(yF(m(x)) + .55, -1.5), zf = Math.min(Zf + 1.15, DK.z1 - .2), a = X[0] + w * .52, b = X[1] - w * .16; const p = (x, y, z) => new V3(m(x), y, z);
    return [ // time, where, looking at
      [0, cam.position.clone(), tg.clone()], [3.2, p(X[1] * .75, 1.75, zf), p(-1, .5, -1.6)], [5.6, p(X[0] * .45, 1.62, zf), p(X[1] * .4, .3, -1.2)], [7.4, p(sx - .8, 1.15, mid(sx) + .5), p(a, -.35, mid(a))], [8.5, p(sx, .12, mid(sx) + .1), p(a, -.9, mid(a))], [9.5, p(sx + .55, -.62, mid(sx + .55)), p(b, -1.0, mid(b))],
      [11.6, p(a - w * .12, fy(a), mid(a) + .25), p(X[1], -.75, mid(b) - .3)], [13.6, p(a + w * .10, fy(a) - .1, mid(a) - .1), p(b, .5, mid(b) - .9)], [15.4, p(b, -.95, mid(b)), p(X[0], -.6, mid(X[0] + 1))], [16.6, p(b - .4, .25, mid(b) + .2), p(X[0], .2, -1)], [SWIM, null, null]]; }
  const V0 = new V3(), V1 = new V3(); function swim() {
    const K = dive.k, t = dive.t; K[K.length - 1][1] = cam.position.clone(); K[K.length - 1][2] = tg.clone(); let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], u = clamp((t - a[0]) / h), tan = (j, c) => { const p = K[Math.max(0, j - 1)], q = K[Math.min(K.length - 1, j + 1)]; return j === 0 || j === K.length - 1 ? new V3() : q[c].clone().sub(p[c]).multiplyScalar(1 / (q[0] - p[0])); };
    const H = (o, c) => { const u2 = u * u, u3 = u2 * u; return o.set(0, 0, 0).addScaledVector(a[c], 2 * u3 - 3 * u2 + 1).addScaledVector(tan(i, c), (u3 - 2 * u2 + u) * h).addScaledVector(b[c], -2 * u3 + 3 * u2).addScaledVector(tan(i + 1, c), (u3 - u2) * h); };
    cam.position.copy(H(V0, 1)); cam.lookAt(H(V1, 2)); cam.fov = 32 + 24 * ease(Math.min(t / 3, (SWIM - t) / 2.6)); cam.updateProjectionMatrix(); const w = cam.position.y < WL; if (w !== under) { under = w; api.onsplash?.(w); dive.in = t; }
  }
  // ---- standing in your own yard: the photo sets the horizon, so the pool sits on the ground at its real size
  function place() {
    const f = cam.fov * Math.PI / 360, pitch = -Math.atan((.5 - ph.hz) * 2 * Math.tan(f)); cam.position.set(ph.x + Math.sin(ph.yaw) * ph.r, ph.h, ph.z + Math.cos(ph.yaw) * ph.r); cam.rotation.set(pitch, ph.yaw, 0, 'YXZ'); finishCam();
  }
  const fogC = new T.Color(); function render() {
    if (under) { const n = U.night.value, d = 1 - n * .93; U.uw.value = 1; M.water.visible = false; M.under.visible = false; deepG.visible = false; cam.layers.set(0); R.setRenderTarget(ref); R.setClearColor(U.skyB.value, 1); R.clear(); R.render(S, cam); cam.layers.enable(1); cam.layers.enable(2);
      const { near, far } = S.fog; fogC.copy(S.fog.color); S.fog.near = .5; S.fog.far = 15; S.fog.color.set(0, 0, 0).add(U.tint.value).multiplyScalar(d * 1.05 + .05); S.fog.color.r += .05 * d; S.fog.color.g += .13 * d; S.fog.color.b += .15 * d; M.under.visible = deepG.visible = true; R.setRenderTarget(null); R.render(S, cam); S.fog.near = near; S.fog.far = far; S.fog.color.copy(fogC); M.water.visible = true; M.under.visible = deepG.visible = false; U.uw.value = 0; return; }
    if (ph) { const hid = world.filter((o) => o.visible), m = cam.layers.mask, fg = S.fog, vis = (f) => hid.forEach((o) => { o.visible = f(o); }); vis(() => false); cam.layers.set(1); R.setRenderTarget(ref); R.setClearColor(U.tint.value, 1); R.clear(); R.render(S, cam); cam.layers.mask = m;
      vis((o) => !house.has(o)); mir.layers.set(0); R.setRenderTarget(mrt); R.clear(); R.render(S, mir); vis(() => false); M.ground.material = maskM; M.ground.renderOrder = -1; shadowG.visible = true; S.fog = null; R.setRenderTarget(null); R.setClearColor('#000', 0); R.clear(); R.render(S, cam); S.fog = fg; M.ground.material = grassM; M.ground.renderOrder = 0; shadowG.visible = false; vis(() => true); return; }
    const m = cam.layers.mask; cam.layers.set(1); R.setRenderTarget(ref); R.setClearColor(U.tint.value, 1); R.clear(); R.render(S, cam); cam.layers.mask = m;
    mir.layers.set(0); R.setRenderTarget(mrt); R.clear(); R.render(S, mir); R.setRenderTarget(null); R.render(S, cam);
  }
  const show = (g, k, dy = 1.8) => { g.visible = k > .004; const e = ease(k); g.position.y = -(1 - e) * dy; return e; };
  function step(dt, time) { // returns true while something is still moving
    let busy = false; const go = (a, b, s) => { const d = b - a; if (Math.abs(d) < .0005) return b; busy = true; return reduced ? b : a + Math.sign(d) * Math.min(Math.abs(d), dt * s); };
    if (v.morph < 1) { v.morph = go(v.morph, 1, 1.05); const k = ease(v.morph); v.deep = lerp(df, dt1, k); const p = v.morph >= 1 ? to : from.map((a, i) => [lerp(a[0], to[i][0], k), lerp(a[1], to[i][1], k)]); lx = lerp(lf, lt, k); A = af.map((a, i) => lerp(a, at[i], k)); pool(p, v.ledge); }
    // the shelf sinks, the floor tips the other way, and it rises at the other end
    const wf = !!want.mv.ledge, l0 = v.ledge; v.ledge = go(v.ledge, +(want.ledge && flip === wf), flip === wf ? 1.5 : 3); if (flip !== wf && v.ledge < .002) { flip = wf; lx = lf = lt = ledgeAt(want); } if (v.flip !== +flip) { v.flip = go(v.flip, +flip, 2); pool(P, ease(v.ledge)); } else if (l0 !== v.ledge) shelf(ease(v.ledge)); v.fire = go(v.fire, +want.fire, 1.7); v.kitchen = go(v.kitchen, +want.kitchen, 1.4); v.hour = go(v.hour, want.hour, Math.max(1.5, Math.abs(want.hour - v.hour) * 3)); for (const k of EX) v[k] = go(v[k], +want[k], 1.4);
    settle('spa', null, dt); settle('fall', null, dt); for (const k in spas) { v.spa[k] = go(v.spa[k], +(want.spa === k), 1.5); show(spas[k], v.spa[k], 2.2); busy = settle('spa', spas[k], 0) || busy; } for (const k in F) { v.fall[k] = go(v.fall[k], +(want.fall === k), 1.5); show(F[k], v.fall[k], 2.4); busy = settle('fall', F[k], 0) || busy; }
    const c = clamp(v.ledge * 2 - 1); show(chairs, c, 1); chairs.position.y = lerp(3.5, -.34, ease(c)); { const m = flip ? (X[1] + lx) / 2 - .05 : (A[4] + lx) / 2 + .05, q = span(P, m); chairs.position.x = m; chairs.position.z = flip ? (q[0] + q[1]) / 2 : A[5]; chairs.rotation.y = flip ? Math.PI : 0; } fires.forEach((g, i) => { show(g, v.fire, 2); busy = settle(i ? 'f2' : 'f1', g, dt) || busy; }); show(kit, v.kitchen, 3.4); kit.position.y += .05; busy = settle('kitchen', kit, dt) || busy;
    show(X2.slide, v.slide, 3); busy = settle('slide', X2.slide, dt) || busy; X2.slide.position.y += .1; show(X2.bar, v.bar, 3.6); busy = settle('bar', X2.bar, dt) || busy; X2.bar.position.y += .05; show(X2.pergola, v.pergola, 3.2); busy = settle('pergola', X2.pergola, dt) || busy; if (E.pergola) X2.pergola.position.y += .035; show(X2.pit, v.pit, 2.4); busy = settle('pit', X2.pit, dt) || busy; X2.pit.position.y += .05;
    show(X2.green, v.green, .3); busy = settle('green', X2.green, dt) || busy; if (E.green) X2.green.position.y += .065; X2.plants.visible = v.plants > .004 && !photo; X2.plants.scale.setScalar(1); X2.plants.position.y = -(1 - ease(v.plants)) * 1.6; if (v.fence > .004) fenceAt(); show(X2.fence, v.fence, 1.6); X2.fence.position.y += .05; if (photo) X2.fence.visible = false;
    hips.forEach((h) => { v.hip = go(v.hip, +(want.house !== 'stucco' || want.roof !== 'char'), .8); h.visible = v.hip > .01; h.scale.y = Math.max(.01, ease(v.hip)); });
    const kf = 1 - Math.exp(-dt * 3.5), tw = (a, b) => { if (Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) > .004) { busy = true; a.lerp(b, reduced ? 1 : kf); } else a.copy(b); }; tw(U.peb.value, pebT); tw(U.tint.value, tintT); tw(U.tA.value, tAT); tw(U.tB.value, tBT); tw(U.cA.value, cAT); tw(U.cB.value, cBT); tw(roofM.color, roofT); for (const [a, b] of [[U.grain.value, grT], [U.cw.value, cwT], [U.hw.value, hwT]]) if (a.distanceTo(b) > .004) { busy = true; a.lerp(b, reduced ? 1 : kf); } else a.copy(b); if (U.cw.value.y !== cwT.y) U.cw.value.y = cwT.y;
    if (want.light === 'show' && !reduced) glowT.setHSL((time * .07) % 1, 1, .55); tw(U.glow.value, glowT); if (U.dk.value.distanceTo(dkT) > .004) { busy = true; U.dk.value.lerp(dkT, reduced ? 1 : kf); } else U.dk.value.copy(dkT); capM.color.lerpColors(capA, capB, U.dk.value.y);
    const hr = v.hour, th = Math.PI * (hr - 6.4) / 13.7, el = Math.sin(clamp(th, 0, Math.PI)), n = Math.max(ease((hr - 19.5) / 1.6), .45 * (1 - ease((hr - 6.5) / .9))), gd = Math.max(ease((hr - 17.2) / 2.2) * (1 - ease((hr - 20.3) / .8)), 1 - ease((hr - 6.6) / 2)); let i0 = 0; while (i0 < SKY.length - 2 && hr > SKY[i0 + 1][0]) i0++; const sk = clamp((hr - SKY[i0][0]) / (SKY[i0 + 1][0] - SKY[i0][0]));
    U.night.value = n; U.gold.value = gd; U.skyT.value.lerpColors(SKY[i0][1], SKY[i0 + 1][1], sk); U.skyB.value.lerpColors(SKY[i0][2], SKY[i0 + 1][2], sk); S.fog.color.copy(U.skyB.value); const moon = hr > 20.4; // sunrise on the right, sunset behind the house on the left
    if (moon) { U.sun.value.set(12, 22, 15).normalize(); sun.color.copy(moonC); sun.intensity = .42 * ease((hr - 20.4) / .8); } else { U.sun.value.set(Math.cos(th), Math.max(.07, .98 * el), th > 1.57 ? lerp(-.52, .64, el) : lerp(-.15, .64, el)).normalize(); sun.color.lerpColors(goldC, dayC, ease((el - .06) / .5)); sun.intensity = 3.1 * ease((el + .12) / .42) * (hr > 20.1 ? clamp((20.4 - hr) / .3) : 1); }
    U.sund.value.copy(U.sun.value); if (moon) U.sund.value.set(0, -1, 0); else if (th > 1.57) U.sund.value.y -= .05; sun.position.copy(U.sun.value).multiplyScalar(32 + grown[0] + grown[2]); sun.shadow.normalBias = lerp(.11, .035, ease(el / .5)); hemi.color.lerpColors(hD, hN, n).lerp(hG, gd * .5 * (1 - n)); hemi.intensity = lerp(lerp(1.25, 1.55, gd), .42, n); R.toneMappingExposure = lerp(1.02, 1.22, Math.max(n, gd * .4));
    const mid = (A[4] + X[1]) / 2; pl[0].position.set(mid - 2.3, .5, 0); pl[1].position.set(mid + 2.3, .5, 0); pl.forEach((q) => { q.color.copy(U.glow.value); q.intensity = n * 9; }); fl.forEach((q, i) => { v.pit > .5 && (i || !want.fire) ? q.position.set(X2.pit.position.x, 1.1, X2.pit.position.z) : q.position.set(fires[i].position.x + Math.sin(fires[i].rotation.y) * .3, 1.9, fires[i].position.z + Math.cos(fires[i].rotation.y) * .3); q.intensity = Math.max(v.fire, v.pit) * n * 11 * (.88 + Math.sin(time * 11 + i * 2) * .07 + Math.sin(time * 17.3) * .05); }); hl.forEach((q) => { q.intensity = n * 20; }); kl.intensity = n * v.kitchen * 10; { const o = rotd(.65, 0, kit.rotation.y); kl.position.set(kit.position.x + o[0], 2.1, kit.position.z + o[1]); } bulbM.emissiveIntensity = n * 3;
    const H = HITS[want.fall] || [], fk = v.fall[want.fall] || 0; U.hit.value.forEach((h, i) => { const fq = now.fall.q, sq = now.spa.q; if (H[i]) { const o = rotd(H[i][0], H[i][1], fq[2]); h.set(fq[0] + o[0], fq[1] + o[1], fk > .8 ? (fk - .8) * 5 * (want.fall === 'jets' ? .55 : 1) : 0); } else if (i === 3 && want.spa !== 'none' && want.fall !== 'jets') h.set(sq[0] + Math.sin(sq[2]) * 1.55, sq[1] + Math.cos(sq[2]) * 1.55, v.spa[want.spa] > .8 ? (v.spa[want.spa] - .8) * 4 : 0); else h.z = 0; });
    return busy;
  }
  // Prepare every material in the background first. Drawing straight away would freeze the page, and the loading logo, while the graphics chip builds them one by one.
  let warm = false; const ready = () => { if (warm) return; warm = true; if (live && !raf) { tl = performance.now(); raf = requestAnimationFrame(loop); } };
  setTimeout(async () => {
    const m = cam.layers.mask, pass = [() => { cam.layers.set(1); R.setRenderTarget(ref); return [S, cam]; }, () => { mir.layers.set(0); R.setRenderTarget(mrt); return [S, mir]; }, () => { cam.layers.mask = m; R.setRenderTarget(null); return [S, cam]; }];
    try { if (!warm) { setTimeout(ready, 7000); pass.forEach((f) => R.compile(...f())); for (const f of pass) { if (warm) break; const p = R.compileAsync(...f()); cam.layers.mask = m; R.setRenderTarget(null); await p; } } } catch (e) { console.warn('yard', e); } cam.layers.mask = m; ready();
  });
  let raf = 0, live = false, tl = 0, slow = 0, seen = 0, tm = 0;
  function loop(now) {
    raf = 0; if (!live || !warm) return; size(); if (!W0) { raf = requestAnimationFrame(loop); return; } const ms = now - tl; tl = now; const dt = Math.min(.05, ms / 1000); tm += dt; U.t.value = tm; idle += dt * .4;
    if (dive) { dive.t += dt; if (dive.t >= SWIM) { dive = null; under = false; cam.near = .3; cam.fov = 32; cam.updateProjectionMatrix(); api.ondone?.(); } else if (under) deepAt(dive.t - dive.in); } const b = step(dt, tm); if (b || seen < 3) { R.shadowMap.needsUpdate = true; } seen++; const k = 1 - Math.exp(-dt * 5); eye = eye.map((e, i) => lerp(e, goal[i], reduced ? 1 : k)); pan = lerp(pan, panT, reduced ? 1 : k);
    shoot(tm); if (seen === 1) for (const g of [...Object.values(spas), ...Object.values(F), ...fires, chairs, kit, ...EX.map((k) => X2[k])]) g.visible = true; /* draw everything once behind the cover, so nothing stutters the first time it is picked */ render(); if (seen === 3) { canvas.classList.add('on'); api.onready?.(); } api.onframe?.(); if (seen > 20 && ms < 200) { slow = slow * .95 + ms * .05; if (slow > 20 && dpr > .9) { dpr = Math.max(.9, dpr * .82); slow = 12; fitR(); } } // slower phones get a softer picture instead of a jerky one
    raf = requestAnimationFrame(loop);
  }
  function deepAt(age) { // rays hang across the pool, bubbles burst at the dive and then thin out
    const d = Math.abs(yF(flip ? X[0] : X[1])); rays.forEach((m, i) => { const x = lerp(X[0], X[1], (i + .5) / 6), [a, b] = span(P, x); m.rotation.y = Math.PI / 2; m.scale.set(b - a, d, 1); m.position.set(x, WL - d / 2, (a + b) / 2); });
    bubs.forEach((b, i) => { const l = ((b[1] + age * (.35 + b[3] * 14)) % 1), far = age > 2.2 && i % 4; D.position.copy(cam.position).add(V0.set(b[0] * 3.2 + Math.sin(age * 3 + b[4]) * .05, l * 2.2 - 1.2, b[2] * 3.2)); if (D.position.y > WL - .02 || D.position.distanceTo(cam.position) < .3) D.scale.setScalar(0); else D.scale.setScalar(far ? 0 : b[3]); D.rotation.set(0, 0, 0); D.updateMatrix(); bub.setMatrixAt(i, D.matrix); }); bub.instanceMatrix.needsUpdate = true;
  }
  const ground = (x, y, h = 0) => { ray.setFromCamera(new V2(x * 2 - 1, 1 - y * 2), cam); return ray.ray.intersectPlane(new T.Plane(new V3(0, 1, 0), -h), new V3()); };
  const spot = (x, y, z) => { const p = new V3(x, y, z).project(cam); return [p.x / 2 + .5, .5 - p.y / 2]; };
  const ray = new T.Raycaster(), hitP = new T.Plane(new V3(0, 1, 0), -WL); let ti = 0;
  const deckKey = () => ['slide', 'spa', 'fall', 'f1', 'f2'].map(sideOf).join();
  const spotOf = (k) => { if (k === 'ledge') return [chairs.position.x, .3, chairs.position.z]; const q = now[k].q, [x, z] = k === 'slide' ? rotd(0, 1.2, q[2]) : k === 'bar' ? rotd(.5, 0, q[2]) : [0, 0]; return [q[0] + x, (EDGE[k] || YRD[k]).h, q[1] + z]; };
  const api = {
    // moving things: marks() says where to draw the handles, place() finds the nearest spot that works and returns what to keep in mv, grab() says what is under the pointer
    marks() { return [...KEY.filter(has), ...(want.ledge ? ['ledge'] : [])].filter((k) => now[k] || k === 'ledge').map((k) => [k, ...spot(...spotOf(k))]); },
    place(k, x, y) { const h = spotOf(k)[1], g = ground(x, y, h); if (!g || g.distanceTo(cam.position) > 140) return; return api.near(k, g.x, g.z); },
    near(k, x, z) { if (k === 'ledge') { const f = x > (X[0] + X[1]) / 2; return f ? 1 : undefined; } const c = ctxOf(to, at), o = k === 'slide' ? rotd(0, 1.2, now[k].q[2]) : [0, 0], others = KEY.filter((j) => has(j) && j !== k && !(k === 'fall' && (j === 'f1' || j === 'f2') && want.mv[j] === undefined)).flatMap((j) => body(j, pose(j, c, E))); const w = near(k, c, [...fixed(c), ...others], x - o[0], z - o[1]); api.why = why; return w ?? want.mv[k]; },
    nudge(k, dx, dz) { const q = spotOf(k); return api.near(k, q[0] + dx, q[2] + dz); },
    side: (k) => (k === 'ledge' ? (want.mv.ledge ? 'right' : 'left') : EDGE[k] ? sideOf(k) : side4(now[k].q[0] - clamp(now[k].q[0], X[0], X[1]), now[k].q[1] > Zf ? now[k].q[1] - Zf : now[k].q[1] < -2.5 ? now[k].q[1] + 2.5 : 0)),
    grab(x, y) { ray.setFromCamera(new V2(x * 2 - 1, 1 - y * 2), cam); ray.layers.enableAll(); let b = null, bd = 1e9; const G = { fall: F[want.fall], spa: spas[want.spa], slide: X2.slide, bar: X2.bar, f1: fires[0], f2: fires[1], kitchen: kit, pergola: X2.pergola, pit: X2.pit, green: X2.green, ledge: chairs }; for (const k in G) { if (!G[k] || !(k === 'ledge' ? want.ledge : has(k))) continue; const i = ray.intersectObject(G[k], true)[0]; if (i && i.distance < bd) { bd = i.distance; b = k; } } return b; },
    set(s) { const o = { ...want }, d0 = deckKey(); Object.assign(want, s); want.mv ||= {}; want.back = want.mv.slide !== undefined && backish(to, want.mv.slide); const shifted = room(o) !== room(want); if (shifted || ['shape', 'size'].some((k) => o[k] !== want[k]) || (want.size === 'c' && ['L', 'W', 'D'].some((k) => o[k] !== want[k]))) { from = P; to = outline(want); lf = lx; lt = ledgeAt(want); df = v.deep; dt1 = feet(want)[2]; af = A.slice(); at = an(want); v.morph = s.snap && !shifted ? .999 : 0; } E = resolve(); if (v.morph >= 1 && d0 !== deckKey()) pool(P, ease(v.ledge)); finish(); pebT.set(WATER[want.water][0]); tintT.set(WATER[want.water][1]); if (want.light !== 'show') glowT.set(LIGHT[want.light]); dkT.copy(dk(want)); },
    view(n) { if (dive) { dive = null; under = false; cam.near = .3; cam.fov = 32; cam.updateProjectionMatrix(); } if (n === 'dive') { if (!live || !P) return; dive = { t: 0, k: swimPath(), in: 0 }; cam.near = .06; cam.updateProjectionMatrix(); goal = [...VIEWS.yard]; aim = null; return; } goal = [...VIEWS[n]]; if (n === 'move' && W0 < H0) goal[2] *= 1.42; aim = AIM[n] || null; idle = 0; },
    get diving() { return !!dive; },
    handles() { const m = span(P, X[1] - .5), e = span(P, clamp(0, X[0], X[1])); return { L: spot(X[1] + .1, .12, (m[0] + m[1]) / 2), W: spot(want.shape === 'ell' ? X[1] * .64 : 0, .12, (want.shape === 'ell' ? Zf : e[1]) + .1) }; },
    pull(k, x, y) { const p = ground(x, y, .12), q = SHAPES[want.shape]; if (!p) return 0; if (k === 'L') return (p.x - .1) / q.x1 * q.w * FT; const z = p.z - .1, z1 = want.shape === 'free' ? 1.8 : q.z1; let kz = z / z1; if (-q.z0 * kz > 2.95) kz = (z + 2.95) / (z1 - q.z0); return kz * q.h * FT; },
    plan: () => (P ? P.filter((_, i) => i % 4 === 0) : []),
    photo(o) { if (!!o !== photo) { photo = !!o; pool(P, ease(v.ledge)); seen = Math.min(seen, 2); } if (o) { if (dive) api.view('yard'); const wide = W0 / H0; ph = ph || { x: 0, z: 0, r: wide < 1.2 ? 16 : 12, yaw: .25, h: 2.1, hz: .4 }; Object.assign(ph, o); cam.fov = 50; } else { ph = null; cam.fov = 32; } cam.updateProjectionMatrix(); R.shadowMap.needsUpdate = true; },
    drag(x0, y0, x1, y1) { if (!ph) return; const a = ground(x0, y0), b = ground(x1, y1); if (a && b && a.distanceTo(cam.position) < 60 && b.distanceTo(cam.position) < 60) { ph.x -= b.x - a.x; ph.z -= b.z - a.z; } },
    spin(d) { if (!ph) return; const cx = ph.x + Math.sin(ph.yaw) * ph.r, cz = ph.z + Math.cos(ph.yaw) * ph.r, dx = Math.cos(d), dz = Math.sin(d), nx = cx * dx + cz * dz, nz = cz * dx - cx * dz; ph.yaw += d; ph.x = nx - Math.sin(ph.yaw) * ph.r; ph.z = nz - Math.cos(ph.yaw) * ph.r; },
    snap(w, h) { const a = [W0, H0, dpr, pan]; if (!ph) { pan = 0; W0 = w; H0 = h; dpr = 1; fitR(); } R.shadowMap.needsUpdate = true; shoot(tm); render(); const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height; c.getContext('2d').drawImage(canvas, 0, 0); if (!ph) { [W0, H0, dpr, pan] = a; fitR(); shoot(tm); render(); } return c; },
    turn(dx, dy) { goal[0] = clamp(goal[0] - dx * 3.4, -1.25, 1.25); goal[1] = clamp(goal[1] + dy * 2.2, .1, 1.45); idle = -2; },
    zoom(f) { goal[2] = clamp(goal[2] * f, .5, 1.25); },
    tap(x, y) { ray.setFromCamera(new V2(x * 2 - 1, 1 - y * 2), cam); const p = ray.ray.intersectPlane(hitP, new V3()); if (p) { U.tap.value[ti++ % 6].set(p.x, p.z, U.t.value, 1); } },
    pan(x) { panT = x; if (!seen) pan = x; }, up(x) { lift = x; },
    get live() { return live; }, set live(x) { live = x; if (x && warm && !raf) { tl = performance.now(); raf = requestAnimationFrame(loop); } },
    still(s, view = 'yard', time = 4, at) { api.set(s); const vn = AIM[view]; aim = vn || null; tgt0 = false; goal = eye = Array.isArray(view) ? view : [...VIEWS[view]]; size(); pan = panT; for (let i = 0; i < 60; i++) step(.1, time); zoomed = aim ? 1 : big(); U.t.value = time; R.shadowMap.needsUpdate = true; if (at !== undefined) { dive = null; under = false; shoot(0); dive = { t: at, k: swimPath(), in: 0 }; cam.near = .06; cam.updateProjectionMatrix(); shoot(0); if (under) deepAt(2.6); } else shoot(0); render(); if (at !== undefined) { dive = null; under = false; } }, // for tests and pictures
    dispose() { live = false; ref.dispose(); mrt.dispose(); R.dispose(); },
  };
  return api;
}
