import * as THREE from 'three';
import { COMMON, PANE, type WorldUniforms } from './shaders';

export interface Quality {
  /** Share of the full internal resolution. */
  scale: number;
  samples: number;
  shadows: boolean;
  /** Haze is computed at 1/n of the resolution. */
  haze: number;
  blur: boolean;
}

/** From a good graphics card down to an old phone. */
export const QUALITY: Quality[] = [
  { scale: 1, samples: 4, shadows: true, haze: 3, blur: true },
  { scale: 0.82, samples: 4, shadows: true, haze: 4, blur: true },
  { scale: 0.7, samples: 2, shadows: true, haze: 4, blur: true },
  { scale: 0.58, samples: 2, shadows: true, haze: 5, blur: false },
  { scale: 0.46, samples: 0, shadows: false, haze: 6, blur: false },
];

const FULL = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

/** Light caught by the falling snow between us and whatever is behind it. */
function hazeMaterial(u: WorldUniforms, depth: THREE.Texture, inv: { value: THREE.Matrix4 }) {
  return new THREE.ShaderMaterial({
    uniforms: { ...u, tDepth: { value: depth }, uInv: inv },
    vertexShader: FULL,
    fragmentShader: /* glsl */ `
      ${COMMON}
      uniform sampler2D tDepth;
      uniform mat4 uInv;
      varying vec2 vUv;
      void main() {
        float z = texture2D(tDepth, vUv).r;
        vec4 q = uInv * vec4(vUv * 2. - 1., z * 2. - 1., 1.);
        vec4 o = uInv * vec4(vUv * 2. - 1., -1., 1.);
        vec3 eye = o.xyz / o.w;
        vec3 d = q.xyz / q.w - eye;
        float far = min(length(d), 170.);
        d = normalize(d);
        float mist = 2.1 / uFog;
        float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
        vec3 sum = vec3(0.);

        if (uHead > 0.) {
          // The beams, with the shadows of trees and posts standing in them.
          const int N = 14;
          float end = min(far, 75.), ratio = end / 2.2, prev = 2.2, acc = 0.;
          for (int i = 0; i < N; i++) {
            float t = 2.2 * pow(max(ratio, 1.), (float(i) + dither) / float(N));
            vec3 p = eye + d * t;
            acc += headlight(p) * beamShadow(p) * (t - prev + .02) * exp(-t * mist * .5);
            prev = t;
          }
          sum += HALOGEN * acc * mist * .16;
        }

        for (int i = 0; i < NL; i++) {
          if (uLC[i].r <= 0.) continue;
          vec3 L = uLP[i] - eye;
          float b = dot(L, d), h = sqrt(max(dot(L, L) - b * b, 0.) + .03);
          float I = (atan((far - b) / h) + atan(b / h)) / h;
          float tc = clamp(b, 0., far);
          vec3 dl = L - d * tc;
          float cone = smoothstep(uLD[i].w - .1, uLD[i].w + .5, dot(-normalize(dl), uLD[i].xyz));
          sum += uLC[i].rgb * I * (cone * .9 + .10) * exp(-tc * mist * .7) * mist * .055;
        }
        gl_FragColor = vec4(sum, 1.);
      }`,
    depthTest: false,
    depthWrite: false,
  });
}

/**
 * The view through the glass. Everything that lives on the windscreen happens
 * here: snow, meltwater, frost, road film with the arcs of the wipers, and the
 * veil that lamps throw across it.
 */
function glassMaterial(u: WorldUniforms, t: Record<string, { value: unknown }>) {
  return new THREE.ShaderMaterial({
    uniforms: { ...u, ...t } as Record<string, THREE.IUniform>,
    vertexShader: FULL,
    fragmentShader: /* glsl */ `
      ${COMMON}
      ${PANE}
      uniform sampler2D tWorld, tHaze, tDepth, tMask, tFrost;
      uniform mat4 uInv, uPrev;
      uniform mat3 uCabR, uCamR;
      uniform vec3 uCabP, uEyeW, uGlass, uWarm;
      uniform vec2 uTan;
      uniform vec4 uPiv;
      uniform vec2 uBlade;
      uniform float uBlur, uFrostK;
      varying vec2 vUv;

      vec3 outside(vec2 uv) {
        uv = clamp(uv, .001, .999);
        vec3 c;
        if (uBlur > 0.) {
          float z = texture2D(tDepth, uv).r;
          vec4 w = uInv * vec4(uv * 2. - 1., z * 2. - 1., 1.);
          vec4 q = uPrev * (w / w.w);
          vec2 v = (uv - (q.xy / q.w * .5 + .5)) * uBlur;
          float l = length(v);
          v *= min(1., .035 / max(l, 1e-5));
          float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          c = vec3(0.);
          for (int i = 0; i < 7; i++) c += min(textureLod(tWorld, uv - v * ((float(i) + j) / 7. - .5), 0.).rgb, 30.);
          c /= 7.;
        } else c = texture2D(tWorld, uv).rgb;
        return c + texture2D(tHaze, uv).rgb;
      }

      /** Beads of meltwater: slope in xy, coverage in z. They return as the film gets wet again. */
      vec3 beads(vec2 p, float wet) {
        vec3 s = vec3(0.);
        for (int k = 0; k < 2; k++) {
          vec2 q = p * (k == 0 ? 95. : 210.) + float(k) * 17.3;
          vec2 c = floor(q);
          float h = h21(c), g = h21(c + 7.7);
          vec2 v = fract(q) - .5 - (vec2(h21(c + 1.3), h21(c + 2.9)) - .5) * .55;
          v.y *= .86;
          float r = (.09 + .30 * g * g) * smoothstep(h, h + .3, wet * 1.05);
          float d = length(v), a = smoothstep(r, r * .7, d) * step(.02, r);
          s.xy += v / max(r, .02) * a;
          s.z = max(s.z, a);
        }
        return s;
      }

      /** Lamps seen through a dirty pane. */
      vec3 veil(vec3 dW) {
        vec3 s = vec3(0.);
        for (int i = 0; i < NL; i++) {
          vec3 L = uLP[i] - uEyeW;
          float q2 = dot(L, L);
          if (q2 > uLC[i].w * uLC[i].w * 9.) continue;
          L *= inversesqrt(q2);
          float cone = smoothstep(uLD[i].w - .5, uLD[i].w + .3, dot(-L, uLD[i].xyz));
          float a = max(dot(L, dW), 0.);
          s += uLC[i].rgb * cone * (pow(a, 26.) * 1.5 + pow(a, 5.) * .16) / (q2 + 12.);
        }
        return s;
      }

      void main() {
        vec3 d = normalize(uCabR * vec3((vUv * 2. - 1.) * uTan, -1.));
        vec3 dW = normalize(uCamR * vec3((vUv * 2. - 1.) * uTan, -1.));
        float t = dot(GB - uCabP, GN) / dot(d, GN);
        vec3 q = uCabP + d * t;
        vec2 g = vec2(q.x, dot(q - GB, GU));
        vec2 uv = vec2(g.x / 1.28 + .5, g.y / .574);
        float half2 = mix(.655, .575, clamp(uv.y, 0., 1.));
        vec3 c;
        if (t > 0. && abs(g.x) < half2 && uv.y > -.08 && uv.y < 1.06) {
          vec2 px = vec2(1. / 512., 1. / 230.);
          // A little noise breaks the grid of the simulated snow into natural clumps.
          vec2 wob = (vec2(vnoise(g * 420.), vnoise(g * 420. + 31.)) - .5) * px * 1.5;
          vec2 m = texture2D(tMask, uv + wob).rg;
          float mx = texture2D(tMask, uv + wob + vec2(px.x, 0.)).r - texture2D(tMask, uv + wob - vec2(px.x, 0.)).r;
          float my = texture2D(tMask, uv + wob + vec2(0., px.y)).r - texture2D(tMask, uv + wob - vec2(0., px.y)).r;
          float grit = vnoise(g * 900.) * .6 + vnoise(g * 260.) * .4;
          float snow = smoothstep(.20, .62, m.r + (grit - .5) * .28);
          float slush = smoothstep(.02, .30, m.r) * (1. - snow);

          vec3 b = beads(g, m.g);
          vec2 bend = -b.xy * b.z * .020 - vec2(mx, my) * slush * .055;

          // Swept arcs stay clear, the rest of the pane carries salt and frost.
          float film = 1., arc = 0.;
          for (int k = 0; k < 2; k++) {
            vec2 e = g - (k == 0 ? uPiv.xy : uPiv.zw);
            float r = length(e), a = atan(e.y, e.x);
            float in1 = smoothstep(uBlade.x - .006, uBlade.x + .006, r) * smoothstep(uBlade.y + .004, uBlade.y - .004, r) * smoothstep(.02, .05, a) * smoothstep(1.96, 1.93, a);
            film = min(film, 1. - in1);
            arc = max(arc, in1 * smoothstep(.80, .98, vnoise(vec2(r * 520., a * 1.4 + float(k) * 9.))));
          }
          float salt = .35 + .65 * vnoise(g * vec2(16., 11.)) * vnoise(g * 90. + 5.);
          float dirt = film * .30 * salt + arc * .018 + .012;

          // Only the corners and the lowest centimetres of the glass carry frost.
          vec2 corner = vec2(min(uv.x, 1. - uv.x) * 1.9, uv.y * 1.6);
          float rim = smoothstep(.04, .14, min(corner.x, corner.y));
          float fr = texture2D(tFrost, clamp(uv, 0., 1.)).r * (1. - rim * .88);
          float ice = smoothstep(.16, .8, fr) * uFrostK * mix(.35, 1., film) * .85;

          c = outside(vUv + bend);
          c = mix(c, outside(vUv + bend * 1.6) * 1.12 + uGlass * .02, b.z * .5);
          c *= vec3(.93, .965, .955);
          vec3 glare = veil(dW);
          c = c * (1. - dirt * .55) + (glare * 6. + uGlass * .55) * dirt;
          c += glare * (ice * 1.6 + slush * .5 + b.z * .10);
          c = mix(c, uGlass * (.55 + .6 * fr) + uWarm * .25, ice * .62);

          float relief = clamp(my * .9 + mx * .45, -.6, .6);
          vec3 flake = uGlass * (.62 + .5 * grit + relief) + uWarm * (.35 + .65 * (1. - uv.y)) + glare * .8;
          // Thin snow lets through some of the light behind it.
          vec3 through = c * .34;
          c = mix(c, flake + through, slush * .42);
          c = mix(c, flake * (.72 + .28 * snow) + through * (1. - m.r * .8), snow * .97);
          // The lit dash hangs faintly in the lower part of the pane.
          c += uWarm * .10 * smoothstep(.45, 0., uv.y);
        } else {
          c = outside(vUv) * vec3(.92, .955, .945);
          // Only a ray that really leaves through the side glass gets frost;
          // over the roof and the pillars the pane stays clean.
          float sx = d.x > 0. ? 1. : -1.;
          float ts = (.70 * sx - uCabP.x) / d.x;
          vec3 s = uCabP + d * ts;
          vec2 k = vec2((s.z + .86) / 1.52, (s.y - .93) / .48);
          float inWin = ts > 0. ? step(-.02, k.x) * step(k.x, 1.02) * step(-.02, k.y) * step(k.y, 1.02) : 0.;
          float fr = texture2D(tFrost, clamp(vec2(sx < 0. ? k.x : 1. - k.x, k.y), 0., 1.)).r;
          float ice = smoothstep(.12, .8, fr) * min(1., uFrostK * 1.15) * inWin;
          vec3 glare = veil(dW);
          c += (glare * 4. + uGlass * .5) * .035 * inWin;
          c = mix(c, uGlass * (.5 + .6 * fr) + glare, ice * .6);
        }
        gl_FragColor = vec4(c, 1.);
      }`,
    depthTest: false,
    depthWrite: false,
  });
}

const DOWN = /* glsl */ `
  uniform sampler2D tMap;
  uniform vec2 uPx;
  uniform float uFirst;
  varying vec2 vUv;
  vec3 tap(float x, float y) { return min(texture2D(tMap, vUv + vec2(x, y) * uPx).rgb, 60.); }
  vec3 calm(vec3 c) { return uFirst > .5 ? c / (1. + max(c.r, max(c.g, c.b)) * .35) : c; }
  void main() {
    vec3 a = tap(-1., -1.) + tap(1., -1.) + tap(-1., 1.) + tap(1., 1.);
    vec3 b = tap(-2., -2.) + tap(2., -2.) + tap(-2., 2.) + tap(2., 2.);
    vec3 e = tap(-2., 0.) + tap(2., 0.) + tap(0., -2.) + tap(0., 2.);
    gl_FragColor = vec4(calm(a * .125 + b * .03125 + e * .0625 + tap(0., 0.) * .125), 1.);
  }`;

const UP = /* glsl */ `
  uniform sampler2D tMap;
  uniform vec2 uPx;
  varying vec2 vUv;
  vec3 tap(float x, float y) { return texture2D(tMap, vUv + vec2(x, y) * uPx).rgb; }
  void main() {
    vec3 c = tap(0., 0.) * 4. + (tap(-1., 0.) + tap(1., 0.) + tap(0., -1.) + tap(0., 1.)) * 2. + tap(-1., -1.) + tap(1., -1.) + tap(-1., 1.) + tap(1., 1.);
    gl_FragColor = vec4(c / 16., 1.);
  }`;

const FINAL = /* glsl */ `
  uniform sampler2D tMap, tBloom;
  uniform vec2 uSize;
  uniform float uFade, uRetro, uLines, uTime, uExposure, uBloomK;
  varying vec2 vUv;
  float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
  float bayer4(vec2 a) { return bayer2(.5 * a) * .25 + bayer2(a); }
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  /** ACES as fitted by S. Hill: bright lamps go white instead of turning into flat colour. */
  vec3 aces(vec3 c) {
    c = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777) * c;
    vec3 a = c * (c + .0245786) - .000090537, b = c * (.983729 * c + .4329510) + .238081;
    return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * (a / b), 0., 1.);
  }
  void main() {
    vec2 px = floor(vUv * uSize);
    vec2 uv = uRetro > .5 ? (px + .5) / uSize : vUv;
    vec2 o = 1. / uSize;
    vec3 c = texture2D(tMap, uv).rgb;
    if (uRetro < .5) {
      vec3 n = (texture2D(tMap, uv + vec2(o.x, 0.)).rgb + texture2D(tMap, uv - vec2(o.x, 0.)).rgb + texture2D(tMap, uv + vec2(0., o.y)).rgb + texture2D(tMap, uv - vec2(0., o.y)).rgb) * .25;
      c = max(c + clamp((c - n) * .35, -.06 * (c + .02) * 4., .06 * (c + .02) * 4.), 0.);
    }
    c = mix(c, texture2D(tBloom, uv).rgb, uBloomK);
    vec2 q = vUv - .5;
    c *= uExposure * (1. - dot(q, q) * .62) * uFade;
    c = aces(c * 1.75);
    c = mix(12.92 * c, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c));
    float l = dot(c, vec3(.3, .59, .11));
    c = mix(vec3(l), c, .94);
    if (uRetro > .5) {
      c = floor(clamp(c, 0., 1.) * 31. + bayer4(px)) / 31.;
      float row = abs(fract(vUv.y * uSize.y) - .5) * 2.;
      c *= 1. - uLines * .12 * smoothstep(.45, 1., row);
    } else {
      // Sensor noise of a camera that struggles with the dark.
      vec2 f = gl_FragCoord.xy + fract(uTime * 7.13) * 311.;
      float g = hash(f) + hash(f + 71.7) - 1.;
      c += g * mix(.017, .006, smoothstep(.0, .45, l));
    }
    gl_FragColor = vec4(c, 1.);
  }`;

/** Owns every render target and draws one frame from the scenes to the screen. */
export class Pipeline {
  readonly mirror: THREE.WebGLRenderTarget;
  /** Backdrop of the cabin scene: the world as seen through the glass. */
  readonly pane: THREE.Mesh;
  readonly glass = {
    tWorld: { value: null as THREE.Texture | null },
    tHaze: { value: null as THREE.Texture | null },
    tDepth: { value: null as THREE.Texture | null },
    tMask: { value: null as THREE.Texture | null },
    tFrost: { value: null as THREE.Texture | null },
    uInv: { value: new THREE.Matrix4() },
    uPrev: { value: new THREE.Matrix4() },
    uCabR: { value: new THREE.Matrix3() },
    uCamR: { value: new THREE.Matrix3() },
    uCabP: { value: new THREE.Vector3() },
    uEyeW: { value: new THREE.Vector3() },
    uTan: { value: new THREE.Vector2(1, 1) },
    uPiv: { value: new THREE.Vector4() },
    uBlade: { value: new THREE.Vector2() },
    uGlass: { value: new THREE.Vector3() },
    uWarm: { value: new THREE.Vector3() },
    uBlur: { value: 0 },
    uFrostK: { value: 0.5 },
  };
  readonly final: THREE.ShaderMaterial;
  quality: Quality = QUALITY[0];

  private readonly type: THREE.TextureDataType;
  private world: THREE.WebGLRenderTarget | null = null;
  private main: THREE.WebGLRenderTarget | null = null;
  private haze: THREE.WebGLRenderTarget | null = null;
  private chain: THREE.WebGLRenderTarget[] = [];
  private readonly shadow: THREE.WebGLRenderTarget;
  private readonly sun = new THREE.PerspectiveCamera(38, 3.2, 0.5, 120);
  private readonly quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private readonly stage = new THREE.Scene();
  private readonly flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private hazeMat: THREE.ShaderMaterial | null = null;
  private readonly down: THREE.ShaderMaterial;
  private readonly up: THREE.ShaderMaterial;
  private readonly vp = new THREE.Matrix4();
  private started = false;

  constructor(private readonly r: THREE.WebGLRenderer, private readonly u: WorldUniforms) {
    const gl = r.getContext();
    this.type = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float') ? THREE.HalfFloatType : THREE.UnsignedByteType;
    this.mirror = new THREE.WebGLRenderTarget(640, 176, { type: this.type });

    const depth = new THREE.DepthTexture(1536, 480);
    depth.compareFunction = THREE.LessEqualCompare;
    depth.minFilter = depth.magFilter = THREE.LinearFilter;
    this.shadow = new THREE.WebGLRenderTarget(1536, 480, { depthTexture: depth, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.sun.layers.set(1);

    this.pane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glassMaterial(u, this.glass));
    this.pane.frustumCulled = false;
    this.pane.renderOrder = -100;

    const flat = { depthTest: false, depthWrite: false };
    this.down = new THREE.ShaderMaterial({ uniforms: { tMap: { value: null }, uPx: { value: new THREE.Vector2() }, uFirst: { value: 0 } }, vertexShader: FULL, fragmentShader: DOWN, ...flat });
    this.up = new THREE.ShaderMaterial({
      uniforms: { tMap: { value: null }, uPx: { value: new THREE.Vector2() } }, vertexShader: FULL, fragmentShader: UP, ...flat,
      transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    });
    this.final = new THREE.ShaderMaterial({
      uniforms: {
        tMap: { value: null }, tBloom: { value: null }, uSize: { value: new THREE.Vector2(640, 360) }, uFade: { value: 1 },
        uRetro: { value: 0 }, uLines: { value: 0 }, uTime: { value: 0 }, uExposure: { value: 1 }, uBloomK: { value: 0.09 },
      },
      vertexShader: FULL, fragmentShader: FINAL, ...flat,
    });
    this.quad.frustumCulled = false;
    this.stage.add(this.quad);
  }

  private drop() {
    this.world?.depthTexture?.dispose();
    for (const t of [this.world, this.main, this.haze, ...this.chain]) t?.dispose();
    this.hazeMat?.dispose();
    this.chain = [];
  }

  resize(w: number, h: number, retro: boolean) {
    this.drop();
    const q = this.quality;
    const filter = retro ? THREE.NearestFilter : THREE.LinearFilter;
    const depthTexture = new THREE.DepthTexture(w, h);
    this.world = new THREE.WebGLRenderTarget(w, h, { type: this.type, samples: q.samples, depthTexture });
    this.main = new THREE.WebGLRenderTarget(w, h, { type: this.type, samples: q.samples, minFilter: filter, magFilter: filter });
    this.haze = new THREE.WebGLRenderTarget(Math.ceil(w / q.haze), Math.ceil(h / q.haze), { type: this.type, depthBuffer: false });
    this.hazeMat = hazeMaterial(this.u, depthTexture, this.glass.uInv);
    for (let k = 1, a = w, b = h; k <= 6 && a > 8 && b > 8; k++) {
      a = Math.ceil(a / 2);
      b = Math.ceil(b / 2);
      this.chain.push(new THREE.WebGLRenderTarget(a, b, { type: this.type, depthBuffer: false }));
    }
    this.glass.tWorld.value = this.world.texture;
    this.glass.tHaze.value = this.haze.texture;
    this.glass.tDepth.value = depthTexture;
    this.final.uniforms.tMap.value = this.main.texture;
    this.final.uniforms.tBloom.value = this.chain[0].texture;
    this.final.uniforms.uSize.value.set(w, h);
    this.final.uniforms.uRetro.value = retro ? 1 : 0;
    this.started = false;
  }

  private pass(mat: THREE.Material, to: THREE.WebGLRenderTarget | null) {
    this.quad.material = mat;
    this.r.setRenderTarget(to);
    this.r.render(this.stage, this.flat);
  }

  render(o: {
    world: THREE.Scene;
    cabin: THREE.Scene;
    cam: THREE.PerspectiveCamera;
    cabinCam: THREE.PerspectiveCamera;
    rear: THREE.PerspectiveCamera | null;
    dt: number;
  }) {
    const { r, u, glass, quality } = this;
    const { world, main, haze } = this;
    if (!world || !main || !haze) return;

    // What the headlamps can see decides where their light ends.
    if (quality.shadows && u.uHead.value > 1) {
      const s = this.sun;
      s.position.copy(u.uHP.value);
      s.up.copy(u.uHU.value);
      s.lookAt(this.v.copy(u.uHP.value).add(u.uHF.value));
      s.updateMatrixWorld();
      u.uShadow.value = null;
      u.uPass.value = 1;
      r.setRenderTarget(this.shadow);
      r.clear();
      r.render(o.world, s);
      u.uPass.value = 0;
      u.uShadowM.value.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse);
      u.uShadow.value = this.shadow.depthTexture;
      u.uShadowOn.value = 1;
    } else u.uShadowOn.value = 0;

    if (o.rear) {
      u.uCover.value = 0;
      u.uRes.value.set(this.mirror.width, this.mirror.height);
      r.setRenderTarget(this.mirror);
      r.clear();
      r.render(o.world, o.rear);
    }

    u.uCover.value = quality.samples > 0 ? 1 : 0;
    u.uRes.value.set(world.width, world.height);
    r.setRenderTarget(world);
    r.clear();
    r.render(o.world, o.cam);

    this.vp.multiplyMatrices(o.cam.projectionMatrix, o.cam.matrixWorldInverse);
    glass.uInv.value.copy(this.vp).invert();
    if (!this.started) glass.uPrev.value.copy(this.vp);
    // Exposure of 1/90 s, whatever the frame rate.
    glass.uBlur.value = quality.blur && o.dt > 0 && this.started ? Math.min(1, 0.0115 / o.dt) : 0;
    glass.uCamR.value.setFromMatrix4(o.cam.matrixWorld);
    glass.uCabR.value.setFromMatrix4(o.cabinCam.matrixWorld);
    glass.uCabP.value.setFromMatrixPosition(o.cabinCam.matrixWorld);
    glass.uEyeW.value.setFromMatrixPosition(o.cam.matrixWorld);
    const f = Math.tan((o.cam.fov * Math.PI) / 360);
    glass.uTan.value.set(f * o.cam.aspect, f);
    this.pass(this.hazeMat!, haze);

    r.setRenderTarget(main);
    r.clear();
    r.render(o.cabin, o.cabinCam);
    glass.uPrev.value.copy(this.vp);
    this.started = true;

    let src: THREE.WebGLRenderTarget = main;
    this.chain.forEach((t, k) => {
      this.down.uniforms.tMap.value = src.texture;
      this.down.uniforms.uPx.value.set(1 / src.width, 1 / src.height);
      this.down.uniforms.uFirst.value = k === 0 ? 1 : 0;
      this.pass(this.down, t);
      src = t;
    });
    for (let k = this.chain.length - 1; k > 0; k--) {
      const a = this.chain[k];
      this.up.uniforms.tMap.value = a.texture;
      this.up.uniforms.uPx.value.set(1 / a.width, 1 / a.height);
      this.pass(this.up, this.chain[k - 1]);
    }
    this.final.uniforms.uBloomK.value = 0.1 / this.chain.length;
    this.pass(this.final, null);
  }

  private readonly v = new THREE.Vector3();

  dispose() {
    this.drop();
    this.mirror.dispose();
    this.shadow.dispose();
  }
}
