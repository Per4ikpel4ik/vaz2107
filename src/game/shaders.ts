import * as THREE from 'three';

/** Lamps the world can see at once: street lamps, windows, oncoming headlights, our own tail light. */
export const NL = 10;

const v3 = () => new THREE.Vector3();
const v4 = () => new THREE.Vector4(0, 0, 0, 1);

export function makeWorldUniforms() {
  return {
    uTime: { value: 0 },
    uFog: { value: 260 },
    uHead: { value: 0 },
    uBlow: { value: 0 },
    uAurora: { value: 0 },
    uDusk: { value: 1 },
    /** 1 while the headlight shadow map is being drawn. */
    uPass: { value: 0 },
    /** 1 when the target is multisampled, so leaf edges can be resolved by coverage. */
    uCover: { value: 1 },
    uTop: { value: v3() },
    uMid: { value: v3() },
    uHor: { value: v3() },
    uGlow: { value: v3() },
    uGlowDir: { value: new THREE.Vector3(-0.42, 0, -0.907) },
    uUp: { value: v3() },
    uDn: { value: v3() },
    uHP: { value: v3() },
    uHF: { value: v3() },
    uHR: { value: v3() },
    uHU: { value: v3() },
    uLP: { value: Array.from({ length: NL }, v3) },
    /** rgb intensity, reach in metres. */
    uLC: { value: Array.from({ length: NL }, v4) },
    /** Direction the lamp shines in, cosine of its cone (below -1: all round). */
    uLD: { value: Array.from({ length: NL }, () => new THREE.Vector4(0, -1, 0, -3)) },
    uShadowOn: { value: 0 },
    uShadowM: { value: new THREE.Matrix4() },
    uShadow: { value: null as THREE.Texture | null },
    uRes: { value: new THREE.Vector2(640, 360) },
    uRel: { value: v3() },
    uDrift: { value: v3() },
  };
}

export type WorldUniforms = ReturnType<typeof makeWorldUniforms>;

/** Sky, haze and lamps shared by everything outside the car. All of it is linear light. */
export const COMMON = /* glsl */ `
precision highp sampler2DShadow;
#define NL ${NL}
uniform float uTime, uFog, uHead, uBlow, uAurora, uDusk, uShadowOn;
uniform float uWild;
uniform vec3 uTop, uMid, uHor, uGlow, uGlowDir, uUp, uDn;
uniform vec3 uHP, uHF, uHR, uHU;
uniform vec3 uLP[NL];
uniform vec4 uLC[NL];
uniform vec4 uLD[NL];
uniform mat4 uShadowM;
uniform sampler2DShadow uShadow;

const vec3 HALOGEN = vec3(1., .82, .57);

float sq(float x) { return x * x; }
float h21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x),
             mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y);
}

vec3 skyAt(vec3 d) {
  float y = max(d.y, 0.);
  vec2 f = d.xz / max(length(d.xz), 1e-4);
  float az = max(dot(f, uGlowDir.xz), 0.);
  vec3 c = mix(uHor, uMid, 1. - exp(-y * 8.));
  c = mix(c, uTop, 1. - exp(-y * 2.1));
  float wide = .15 + .85 * az * az;
  c += uGlow * (pow(az, 5.) * exp(-y * 19.) + .16 * wide * exp(-y * 9.));
  c += uGlow.r * vec3(.09, .11, .13) * wide * exp(-y * 4.);
  return c;
}

/** Two H4 lamps: a hot spot just under the horizon, the kerb side lifted, some main beam on top. */
float headlight(vec3 p) {
  vec3 d = p - uHP;
  float f = dot(d, uHF);
  if (uHead <= 0. || f < .4) return 0.;
  float s = dot(d, uHR), ay = dot(d, uHU) / f;
  float a = (s + .55) / f, b = (s - .55) / f;
  float lift = clamp(max(a, b) * .26, 0., .075);
  float cut = smoothstep(.014 + lift, -.018 + lift, ay);
  float hot = exp(-sq((ay + .03) / .045)), body = exp(-sq((ay + .13) / .13)) * .2;
  float low = (exp(-a * a * 6.) + exp(-b * b * 6.)) * (hot + body) * cut;
  float wide = (exp(-a * a * 1.05) + exp(-b * b * 1.05)) * exp(-sq((ay + .2) / .2)) * .075 * cut;
  float high = (exp(-a * a * 18.) + exp(-b * b * 18.)) * exp(-sq((ay - .015) / .1)) * .55;
  return (low + wide + high) * uHead / (dot(d, d) + 9.);
}

float headShadow(vec3 P, float bias) {
  if (uShadowOn < .5) return 1.;
  vec4 s = uShadowM * vec4(P + normalize(uHP - P) * bias, 1.);
  if (s.w < .6) return 1.;
  s.xyz /= s.w;
  if (abs(s.x) > .985 || abs(s.y) > .97 || s.z > 1.) return 1.;
  s.xyz = s.xyz * .5 + .5;
  vec2 px = vec2(1. / 1536., 1. / 512.);
  float r = textureLod(uShadow, s.xyz, 0.) * 2.;
  r += textureLod(uShadow, vec3(s.xy + px * vec2(-1.1, -.4), s.z), 0.);
  r += textureLod(uShadow, vec3(s.xy + px * vec2(1.1, .4), s.z), 0.);
  r += textureLod(uShadow, vec3(s.xy + px * vec2(-.4, 1.1), s.z), 0.);
  r += textureLod(uShadow, vec3(s.xy + px * vec2(.4, -1.1), s.z), 0.);
  return r / 6.;
}
/** One tap is plenty inside haze. */
float beamShadow(vec3 P) {
  if (uShadowOn < .5) return 1.;
  vec4 s = uShadowM * vec4(P, 1.);
  if (s.w < .6) return 1.;
  s.xyz /= s.w;
  if (abs(s.x) > .985 || abs(s.y) > .97 || s.z > 1.) return 1.;
  return textureLod(uShadow, s.xyz * .5 + .5, 0.);
}

vec3 lamps(vec3 P, vec3 N, float wrap) {
  vec3 s = vec3(0.);
  for (int i = 0; i < NL; i++) {
    vec3 d = uLP[i] - P;
    float q2 = dot(d, d), rad = uLC[i].w;
    if (q2 > rad * rad) continue;
    d *= inversesqrt(q2);
    float win = 1. - q2 / (rad * rad);
    float cone = smoothstep(uLD[i].w, uLD[i].w + .35, dot(-d, uLD[i].xyz));
    s += uLC[i].rgb * (win * win * cone / (q2 + .5)) * mix(max(dot(N, d), 0.), 1., wrap);
  }
  return s;
}

/** Highlights of the same lamps on ice, water and lacquer. */
vec3 gleam(vec3 P, vec3 N, vec3 vd, vec2 n, vec2 k) {
  vec3 s = vec3(0.);
  for (int i = 0; i < NL; i++) {
    vec3 L = uLP[i] - P;
    float q2 = dot(L, L);
    if (q2 > uLC[i].w * uLC[i].w * 5.) continue;
    L *= inversesqrt(q2);
    float cone = smoothstep(uLD[i].w - .4, uLD[i].w + .2, dot(-L, uLD[i].xyz));
    vec3 H = normalize(L - vd);
    float fr = .04 + .9 * pow(1. - max(dot(L, H), 0.), 5.);
    s += uLC[i].rgb * cone * fr * dot(pow(vec2(max(dot(N, H), 1e-4)), n) * (n + 8.), k) * .04 / (q2 * .6 + 5.);
  }
  return s;
}

vec3 fogged(vec3 c, vec3 vd, float dist) {
  float q = dist / uFog;
  vec3 fc = skyAt(vec3(vd.x, max(vd.y, 0.) * .4 + .015, vd.z)) * .72;
  return mix(c, fc, 1. - exp(-q * q * 2.2 - q * .35));
}

vec3 light(vec3 alb, vec3 N, vec3 P, float wrap, float bias) {
  vec3 L = mix(uDn, uUp, N.y * .5 + .5);
  L += uGlow * sq(max(dot(N, normalize(uGlowDir + vec3(0., .12, 0.))), 0.)) * .1;
  float h = headlight(P);
  if (h > .002) L += HALOGEN * h * headShadow(P, bias) * mix(max(dot(N, normalize(uHP - P)), 0.), 1., wrap);
  return alb * (L + lamps(P, N, wrap));
}

/** Single snow crystals that happen to mirror the headlamps back at us. */
float sparkle(vec3 P, vec3 vd, float d) {
  if (d > 24.) return 0.;
  vec2 c = floor(P.xz * 60.);
  vec3 n = normalize(vec3(h21(c + 3.1) - .5, .5, h21(c + 8.7) - .5));
  return pow(max(dot(reflect(vd, n), normalize(uHP - P)), 0.), 160.) * step(.55, h21(c)) * smoothstep(24., 5., d);
}
`;

type Extra = Record<string, THREE.IUniform>;

const make = (u: WorldUniforms, extra: Extra, vertexShader: string, fragmentShader: string, o: THREE.ShaderMaterialParameters = {}) =>
  new THREE.ShaderMaterial({ uniforms: { ...u, ...extra }, vertexShader, fragmentShader, ...o });

export function skyMaterial(u: WorldUniforms) {
  return make(u, {}, /* glsl */ `
    varying vec3 vD;
    void main() {
      vD = position;
      vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
      gl_Position = p.xyww;
    }`, /* glsl */ `
    ${COMMON}
    varying vec3 vD;
    float fbm(vec2 p) {
      float s = 0., a = .5;
      for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; }
      return s;
    }
    void main() {
      vec3 d = normalize(vD);
      vec3 c = skyAt(d);
      if (d.y > 0.) {
        vec2 q = d.xz / (d.y + .12);
        vec2 w = vec2(fbm(q * .55 + uTime * .003), fbm(q * .55 + 11.));
        float n = fbm(q * .8 + w * 1.4 + uTime * .006);
        float cl = smoothstep(.40, .66, n) * smoothstep(.0, .10, d.y);
        float thin = smoothstep(.30, .52, n) * smoothstep(.0, .12, d.y);

        vec2 g = d.xz / (d.y + .5) * 150.;
        vec2 cell = floor(g);
        float st = h21(cell);
        vec2 at = fract(g) - .5 - (vec2(h21(cell + 4.), h21(cell + 9.)) - .5) * .7;
        float star = smoothstep(.16, .0, length(at)) * step(.965, st) * (.35 + 2.6 * sq(sq(fract(st * 91.7))));
        c += vec3(.80, .88, 1.) * star * .055 * (1. - thin) * smoothstep(.06, .4, d.y) * (1. - uDusk * .8);

        vec3 moon = normalize(vec3(.44, .36, -.82));
        float m = max(dot(d, moon), 0.);
        float disc = smoothstep(.99985, .99993, m);
        float veil = 1. - cl * .93;
        c += vec3(.86, .91, 1.) * (disc * .8 * (.7 + .3 * vnoise(d.xy * 260.)) + pow(m, 900.) * .06 + pow(m, 60.) * .010) * veil * (1. - uDusk * .4);

        // Clouds are darker than the clear gap behind them, only their edges towards the sunset still glow.
        vec2 f2 = d.xz / max(length(d.xz), 1e-4);
        float west = sq(max(dot(f2, uGlowDir.xz), 0.));
        vec3 body = mix(uMid, uHor, .35 + .3 * n) * .62;
        vec3 rim = uGlow * west * exp(-d.y * 6.) * .55 * (1. - smoothstep(.45, .8, n)) + vec3(.02, .025, .035) * pow(m, 14.) * (1. - uDusk * .5);
        c = mix(c, body + rim, cl * .86);

        if (uAurora > 0.) {
          float a = atan(d.x, -d.z);
          for (int i = 0; i < 3; i++) {
            float k = float(i);
            float base = .14 + k * .08 + sin(a * 2.6 + uTime * .05 + k * 2.1) * .055 + sin(a * 7. - uTime * .08 + k) * .02;
            float h = d.y - base;
            float band = smoothstep(-.012, .03, h) * exp(-max(h, 0.) * 7.);
            float rays = .35 + .65 * vnoise(vec2(a * 34. + k * 9. + uTime * .25, k * 3.)) * (.6 + .4 * vnoise(vec2(a * 90., uTime * .4)));
            c += mix(vec3(.012, .115, .05), vec3(.05, .018, .085), smoothstep(0., .24, h)) * band * rays * uAurora * (1. - cl * .8);
          }
        }
      }
      gl_FragColor = vec4(c, 1.);
    }`, { side: THREE.BackSide, depthWrite: false, depthTest: false });
}

const BLOWN = /* glsl */ `
  float blown(vec3 p) {
    if (uBlow <= .01) return 0.;
    float a = vnoise(vec2(p.x * .11 - uTime * 2.1, p.z * .8 + sin(p.x * .12) * 1.4));
    float b = vnoise(vec2(p.x * .4 - uTime * 5.5, p.z * 2.3));
    return smoothstep(.5, .85, a * .64 + b * .36) * uBlow;
  }`;

export function terrainMaterial(u: WorldUniforms, snow: THREE.Texture) {
  return make(u, { uSnow: { value: snow } }, /* glsl */ `
    varying vec3 vP, vN;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      vN = normal;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`, /* glsl */ `
    ${COMMON}
    ${BLOWN}
    uniform sampler2D uSnow;
    varying vec3 vP, vN;
    void main() {
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 vd = V / d;
      vec2 p = vP.xz;
      vec4 a = texture2D(uSnow, p * .71), b = texture2D(uSnow, p * .163 + .37);
      float e = vnoise(p * .8), e1 = vnoise(p * .8 + vec2(.14, 0.)), e2 = vnoise(p * .8 + vec2(0., .14));
      vec2 g = (a.xy - .5) * 1.9 + (b.xy - .5) * 2.4 + vec2(e - e1, e - e2) * 2.2;
      vec3 N = normalize(normalize(vN) + vec3(g.x, 0., g.y) * .8);
      vec3 alb = vec3(.76, .80, .86) * (.74 + .26 * a.z + .22 * b.z) * (.86 + .2 * vnoise(p * .045));
      float grass = smoothstep(.70, .78, vnoise(p * .09 + 40.)) * smoothstep(.72, .86, vnoise(p * vec2(5.1, 4.3)));
      alb = mix(alb, vec3(.085, .062, .040), grass * .85);
      alb = mix(alb, vec3(.86), blown(vP) * .5);
      vec3 c = light(alb, N, vP, .13, .12);
      c += HALOGEN * sparkle(vP, vd, d) * min(headlight(vP), 2.) * 2.2;
      gl_FragColor = vec4(fogged(c, vd, d), 1.);
    }`);
}

export function roadMaterial(u: WorldUniforms, road: THREE.Texture, relief: THREE.Texture, snow: THREE.Texture) {
  return make(u, { uSnow: { value: snow }, uRoad: { value: road }, uRoadN: { value: relief } }, /* glsl */ `
    attribute vec2 across;
    varying vec3 vP, vN;
    varying vec2 vR, vT;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      vN = normal;
      vR = uv;
      vT = across;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`, /* glsl */ `
    ${COMMON}
    ${BLOWN}
    uniform sampler2D uSnow, uRoad, uRoadN;
    varying vec3 vP, vN;
    varying vec2 vR, vT;
    void main() {
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 vd = V / d;
      float t = vR.x, s = vR.y;
      vec2 uv = vec2(t * .47 + .5, s / 9.4);
      // Two offsets of the same photograph hide its repeat.
      float alt = smoothstep(.38, .62, vnoise(vec2(s * .043, 3.)));
      vec3 alb = mix(texture2D(uRoad, uv).rgb, texture2D(uRoad, uv + vec2(0., .47)).rgb, alt);
      vec4 nh = mix(texture2D(uRoadN, uv), texture2D(uRoadN, uv + vec2(0., .47)), alt);
      vec4 sn = texture2D(uSnow, vP.xz * .71), sb = texture2D(uSnow, vP.xz * .19 + .2);
      vec3 fresh = vec3(.76, .80, .86) * (.74 + .30 * sn.z + .18 * sb.z);

      float edge = smoothstep(.93, 1.05, abs(t) + (sn.z - .5) * .16 + (vnoise(vP.xz * 1.7) - .5) * .12);
      float cover = smoothstep(.55, .88, vnoise(vec2(t * 2.3 + 9., s * .055)) * .72 + vnoise(vec2(t * 8., s * .7)) * .28);
      // Off-road: the whole strip is untouched snow, only a pressed single track.
      float wild = uWild;
      float track = wild * (1. - smoothstep(.10, .20, abs(t + (vnoise(vec2(s * .06, 5.)) - .5) * .07)));
      cover = max(cover, max(wild * .9, track));
      float k = max(edge * (1. - wild), mix(cover * .72, cover * .99, wild) * smoothstep(.02, .5, nh.b + .25));
      k = max(k, blown(vP) * .75);
      alb = mix(alb * 1.08, fresh, k);
      // Trodden snow beside the track is a little dirtier than the virgin field.
      alb = mix(alb, fresh * vec3(.95, .97, 1.02), wild * smoothstep(.12, .3, abs(t)) * .35);
      float bare = nh.a * (1. - k) * (1. - wild * .85);

      vec2 g = mix((nh.xy - .5) * 2.5, (sn.xy - .5) * 1.9 + (sb.xy - .5) * 2.2, k);
      g += (vec2(vnoise(vec2(t * 9., s * .8)), vnoise(vec2(t * 9. + 7., s * .8))) - .5) * .22;
      vec3 N = normalize(normalize(vN) + vec3(vT.x, 0., vT.y) * g.x + vec3(vT.y, 0., -vT.x) * g.y);
      vec3 c = light(alb, N, vP, .13, .12);

      if (bare > .02) {
        vec3 rn = normalize(mix(vec3(0., 1., 0.), N, .22));
        float fr = .03 + .75 * pow(1. - max(dot(-vd, rn), 0.), 5.);
        c += skyAt(reflect(vd, rn)) * fr * bare;
        c += gleam(vP, rn, vd, vec2(70., 14.), vec2(.8, .4)) * bare;
      }
      c += HALOGEN * sparkle(vP, vd, d) * min(headlight(vP), 2.) * 2. * k;
      gl_FragColor = vec4(fogged(c, vd, d), 1.);
    }`);
}

export function iceMaterial(u: WorldUniforms) {
  return make(u, {}, /* glsl */ `
    varying vec3 vP;
    varying vec2 vR;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      vR = uv;
      gl_Position = projectionMatrix * viewMatrix * w;
      gl_Position.z -= .0006 * gl_Position.w;
    }`, /* glsl */ `
    ${COMMON}
    varying vec3 vP;
    varying vec2 vR;
    void main() {
      vec2 e = abs(vR);
      vec2 p = vP.xz;
      float n = vnoise(p * 1.6) * .6 + vnoise(p * 5.) * .28 + vnoise(p * 17.) * .12;
      float edge = max(e.x, e.y) + (n - .5) * .55;
      float a = smoothstep(.92, .80, edge);
      if (a < .01) discard;
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 vd = V / d;
      vec3 N = normalize(vec3(vnoise(p * 2.2) + vnoise(p * 7.) * .8 - .9, 11., vnoise(p * 2.2 + 9.) + vnoise(p * 7. + 4.) * .8 - .9));
      vec3 R = reflect(vd, N);
      float fr = .04 + .9 * pow(1. - max(dot(-vd, N), 0.), 4.);
      float crack = smoothstep(.030, .0, abs(vnoise(p * 1.1 + vnoise(p * 3.) * .7) - .5)) * .5;
      float dust = smoothstep(.5, .85, vnoise(p * vec2(7., 6.)));
      vec3 c = light(mix(vec3(.030, .042, .058), vec3(.55, .60, .66), dust * .45 + crack * .3), vec3(0., 1., 0.), vP, .13, .12);
      c += skyAt(R) * fr * (1. - dust * .6);
      c += gleam(vP, N, vd, vec2(130., 22.), vec2(.7, .5)) * (1. - dust * .6);
      gl_FragColor = vec4(fogged(c, vd, d), a);
    }`, { transparent: true, depthWrite: false });
}

const VERT = /* glsl */ `
  attribute vec3 color;
  attribute float emit;
  varying vec3 vP, vN, vC;
  varying vec2 vUv;
  varying float vE;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.);
    vP = w.xyz;
    vN = mat3(modelMatrix) * normal;
    vC = color;
    vUv = uv;
    vE = emit;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;

/** Houses, signs, cars. GLOSS adds lacquer. */
export function propMaterial(u: WorldUniforms, map: THREE.Texture, gloss = false) {
  return make(u, { uMap: { value: map } }, VERT, /* glsl */ `
    ${gloss ? '#define GLOSS' : ''}
    ${COMMON}
    uniform float uPass;
    uniform sampler2D uMap;
    varying vec3 vP, vN, vC;
    varying vec2 vUv;
    varying float vE;
    void main() {
      vec4 t = texture2D(uMap, vUv);
      if (t.a < .5) discard;
      if (uPass > .5) { gl_FragColor = vec4(1.); return; }
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 vd = V / d;
      vec3 N = normalize(vN);
      if (dot(N, vd) > 0.) N = -N;
      vec3 alb = t.rgb * vC;
      vec3 c = light(alb, N, vP, .1, .1);
      if (vE < 0.) c += alb * HALOGEN * headlight(vP) * headShadow(vP, .25) * -vE;
      #ifdef GLOSS
        float fr = .04 + .8 * pow(1. - max(dot(-vd, N), 0.), 5.);
        c += skyAt(reflect(vd, N)) * fr;
        c += gleam(vP, N, vd, vec2(220., 30.), vec2(1., .15)) + HALOGEN * headlight(vP) * pow(max(dot(N, normalize(uHP - vP - vd)), 0.), 60.) * .5;
      #endif
      float g = clamp(vE, 0., 1.);
      vec3 own = alb;
      if (vE > 1.) own *= .12 + 1.2 * step(.45, fract(uTime * .8 + floor(vE) * .27));
      vec3 lit = fogged(mix(c, own, g), vd, d);
      gl_FragColor = vec4(mix(lit, own, g * exp(-d / uFog * 1.2)), 1.);
    }`, { side: THREE.DoubleSide });
}

export function lineMaterial(u: WorldUniforms) {
  return make(u, {}, /* glsl */ `
    varying vec3 vP;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`, /* glsl */ `
    ${COMMON}
    varying vec3 vP;
    void main() {
      vec3 V = vP - cameraPosition;
      float d = length(V);
      gl_FragColor = vec4(fogged(uDn * .5, V / d, d * 1.1), 1.);
    }`);
}

/** Photographed trees on upright cards that turn to the viewer (or to the lamp, for shadows). */
export function treeMaterial(u: WorldUniforms, atlas: THREE.Texture) {
  return make(u, { uMap: { value: atlas } }, /* glsl */ `
    attribute vec3 iPos;
    attribute vec2 iSize;
    attribute vec4 iUv;
    attribute float iTint;
    uniform float uTime;
    varying vec3 vP, vX, vF;
    varying vec3 vUv;
    varying float vT;
    void main() {
      vec2 d = cameraPosition.xz - iPos.xz;
      d /= max(length(d), .01);
      vX = vec3(d.y, 0., -d.x);
      vF = vec3(d.x, 0., d.y);
      vec3 p = iPos + vX * position.x * iSize.x + vec3(0., position.y * iSize.y, 0.);
      p += vX * sin(uTime * 1.1 + iPos.x) * .012 * position.y * position.y * iSize.y;
      vP = p;
      vUv = vec3(mix(iUv.xy, iUv.zw, vec2(position.x + .5, position.y)), position.x);
      vT = iTint;
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
    }`, /* glsl */ `
    ${COMMON}
    uniform float uPass, uCover;
    uniform sampler2D uMap;
    varying vec3 vP, vX, vF;
    varying vec3 vUv;
    varying float vT;
    void main() {
      vec4 t = texture2D(uMap, vUv.xy);
      if (uPass > .5) { if (t.a < .5) discard; gl_FragColor = vec4(1.); return; }
      // Up close the outline is cut sharp; further away thin twigs stay what they are, a veil.
      vec2 px = vUv.xy * 2048.;
      float lod = max(0., .5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))));
      float cut = clamp((t.a - .42) / max(fwidth(t.a), .25) + .5, 0., 1.);
      float a = mix(cut, min(1., t.a * mix(.72, 1.25, t.a)), smoothstep(.1, 1.5, lod));
      if (a < mix(.38, .05, uCover)) discard;
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 N = normalize(vF * .75 + vX * vUv.z * 1.7 + vec3(0., .28, 0.));
      vec3 c = light(t.rgb * vT * 1.45, N, vP, .25, 1.3) + t.rgb * vT * uUp * .95;
      gl_FragColor = vec4(fogged(c, V / d, d), a);
    }`, { side: THREE.DoubleSide, alphaToCoverage: true });
}

/** Snowfall: thin bright streaks in the beams, big soft blurs right in front of the glass. */
export function snowMaterial(u: WorldUniforms) {
  return make(u, {}, /* glsl */ `
    ${COMMON}
    attribute vec2 corner;
    attribute vec4 seed;
    uniform vec3 uDrift, uRel;
    uniform vec2 uRes;
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
      vec3 box = vec3(40., 15., 40.);
      vec3 ctr = cameraPosition + fwd * 14.;
      vec3 p = seed.xyz * box + uDrift * (.75 + seed.w * .5);
      p.x += sin(uTime * 1.7 + seed.w * 50.) * .26;
      p.z += cos(uTime * 1.3 + seed.w * 80.) * .26;
      p = ctr + mod(p - ctr + box * .5, box) - box * .5;
      vec3 q = p - uRel * .0145;
      vec4 a = projectionMatrix * viewMatrix * vec4(p, 1.);
      vec4 b = projectionMatrix * viewMatrix * vec4(q, 1.);
      if (a.w < .7 || b.w < .7) { gl_Position = vec4(3., 3., 3., 1.); return; }
      vec2 half2 = uRes * .5;
      vec2 sa = a.xy / a.w * half2, sb = b.xy / b.w * half2;
      vec2 dv = sa - sb;
      float len = length(dv);
      vec2 n = len > .01 ? dv / len : vec2(0., 1.);
      float f = half2.y * projectionMatrix[1][1];
      float dist = length(p - cameraPosition);
      float size = (.0035 + .0065 * seed.w * seed.w) * f / a.w;
      float soft = max(0., 2.6 - dist) * .0042 * f;
      float r = max(size, .7) + soft;
      vec2 s = mix(sb, sa, corner.y) + n * (corner.y * 2. - 1.) * r + vec2(-n.y, n.x) * corner.x * r;
      gl_Position = vec4(s / half2 * a.w, a.z, a.w);
      vQ = vec3(corner.x, corner.y * (len + 2. * r) / r - 1., len / r);
      vC = uUp * .9 + HALOGEN * headlight(p) * 1.25 + lamps(p, vec3(0., 1., 0.), 1.) * .9;
      float cover = clamp(size * size / (r * r), 0., 1.);
      vA = smoothstep(.9, 1.8, dist) * (1. - smoothstep(17., 27., dist)) * mix(.16, .95, cover) / (1. + len / r * .10);
    }`, /* glsl */ `
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      // Capsule: a disc dragged along its motion.
      float y = vQ.y - clamp(vQ.y, 0., vQ.z);
      float e = 1. - smoothstep(.35, 1., length(vec2(vQ.x, y)));
      float a = vA * e;
      if (a < .01) discard;
      gl_FragColor = vec4(vC, a);
    }`, { transparent: true, depthWrite: false, side: THREE.DoubleSide });
}

/** Powder thrown up by wheels and banks. */
export function sprayMaterial(u: WorldUniforms) {
  return make(u, {}, /* glsl */ `
    ${COMMON}
    attribute vec2 corner;
    attribute vec3 iPos;
    attribute vec2 iDat;
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      vec4 m = viewMatrix * vec4(iPos, 1.);
      m.xy += vec2(corner.x, corner.y * 2. - 1.) * iDat.x * 1.5;
      gl_Position = projectionMatrix * m;
      vA = iDat.y;
      vQ = vec3(corner.x, corner.y * 2. - 1., float(gl_InstanceID));
      vC = uUp * .8 + HALOGEN * headlight(iPos) * .7 + lamps(iPos, vec3(0., 1., 0.), 1.) * .8;
    }`, /* glsl */ `
    ${COMMON}
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      float n = vnoise(vQ.xy * 2.3 + vQ.z * 7.) * .6 + vnoise(vQ.xy * 6. + vQ.z * 3.) * .4;
      float a = smoothstep(1., .15, length(vQ.xy) + (n - .5) * .9);
      if (a < .01) discard;
      gl_FragColor = vec4(vC, vA * a * .8);
    }`, { transparent: true, depthWrite: false, side: THREE.DoubleSide });
}

/** Chimney smoke: every puff rises, leans with the wind and thins out, all in the vertex shader. */
export function smokeMaterial(u: WorldUniforms) {
  return make(u, {}, /* glsl */ `
    ${COMMON}
    attribute vec2 corner;
    attribute vec3 iPos;
    attribute vec2 iSeed;
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      float life = fract(uTime * .05 + iSeed.x);
      vec3 base = (modelMatrix * vec4(iPos, 1.)).xyz;
      vec2 wind = vec2(1., .35) * (.55 + uBlow * 5.);
      vec3 p = base + vec3(0., life * 8. * (1. - life * .4), 0.) + vec3(wind.x, 0., wind.y) * life * life * 10.;
      p.xz += vec2(sin(iSeed.y * 40. + uTime * .4), cos(iSeed.y * 31. + uTime * .3)) * life * 1.2;
      float size = .22 + life * 2.9;
      vec4 m = viewMatrix * vec4(p, 1.);
      vQ = vec3(corner.x, corner.y * 2. - 1., iSeed.y * 100.);
      m.xy += vQ.xy * size;
      gl_Position = projectionMatrix * m;
      float d = length(p - cameraPosition) / uFog;
      vA = smoothstep(0., .05, life) * (1. - life) * (1. - life) * .8 * exp(-d * d * 2.);
      // Lit from below by the windows and the street, and by whatever is left of the sunset.
      vC = (uUp * 2.1 + uGlow * .22 + lamps(p - vec3(0., 3., 0.), vec3(0., 1., 0.), 1.) * 1.1 + HALOGEN * headlight(p) * .35) * vec3(.62, .63, .66);
    }`, /* glsl */ `
    ${COMMON}
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      float n = vnoise(vQ.xy * 1.8 + vQ.z) * .6 + vnoise(vQ.xy * 5. + vQ.z * 3.) * .4;
      float a = smoothstep(1., .1, length(vQ.xy) + (n - .5) * 1.1);
      if (a * vA < .004) discard;
      gl_FragColor = vec4(vC, vA * a);
    }`, { transparent: true, depthWrite: false, side: THREE.DoubleSide });
}

/** Bulbs too small for a pixel: they keep their energy however far away they are. */
export function glowMaterial(u: WorldUniforms) {
  return make(u, {}, /* glsl */ `
    attribute vec2 corner;
    attribute vec4 iPos;
    attribute vec3 iCol;
    uniform float uFog;
    uniform vec2 uRes;
    varying vec3 vC;
    varying vec2 vQ;
    void main() {
      vec3 toCam = cameraPosition - iPos.xyz;
      float d = length(toCam);
      vec4 m = viewMatrix * vec4(iPos.xyz + toCam / d * min(.5, d * .2), 1.);
      float r = max(iPos.w, 1.6 * d / (uRes.y * .5 * projectionMatrix[1][1]));
      vQ = vec2(corner.x, corner.y * 2. - 1.);
      m.xy += vQ * r;
      gl_Position = projectionMatrix * m;
      float q = d / uFog;
      vC = iCol * min(1., iPos.w * iPos.w / (r * r) * 6.) * exp(-q * q * 1.6);
    }`, /* glsl */ `
    varying vec3 vC;
    varying vec2 vQ;
    void main() {
      float a = max(0., 1. - length(vQ));
      gl_FragColor = vec4(vC * a * a, 1.);
    }`, { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
}

// ---------------------------------------------------------------------------
// Cabin
// ---------------------------------------------------------------------------

/** Windscreen plane in car space, shared by every shader that needs to look through it. */
export const PANE = /* glsl */ `
  const vec3 GB = vec3(0., .93, -.8);
  const vec3 GU = vec3(0., .7493, .6622);
  const vec3 GN = vec3(0., .6622, -.7493);
`;

export function makeCabinUniforms() {
  return {
    /** What is outside each window: upper and lower half of the view, linear radiance. */
    uSkyF: { value: v3() },
    uRoadF: { value: v3() },
    uSkyS: { value: v3() },
    uRoadS: { value: v3() },
    uDark: { value: v3() },
    /** Open sky and ground light, for mirrors and wipers that stand outside. */
    uOutU: { value: v3() },
    uOutD: { value: v3() },
    /** Lamps outside, in car space. */
    uXP: { value: Array.from({ length: 4 }, v3) },
    uXC: { value: Array.from({ length: 4 }, v3) },
    /** Things that glow inside: gauges, radio, clock. */
    uGP: { value: Array.from({ length: 3 }, v3) },
    uGC: { value: Array.from({ length: 3 }, v4) },
    uWC: { value: v3() },
    uWN: { value: new THREE.Vector3(0, 0, 1) },
    uGrain: { value: null as THREE.Texture | null },
  };
}

export type CabinUniforms = ReturnType<typeof makeCabinUniforms>;

export function cabinMaterial(
  u: CabinUniforms, map: THREE.Texture,
  o: THREE.ShaderMaterialParameters & { skin?: THREE.Texture; cut?: boolean } = {},
) {
  const { skin, cut, ...rest } = o;
  return new THREE.ShaderMaterial({
    uniforms: { ...u, uMap: { value: map }, uNorm: { value: skin ?? null }, uLit: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      attribute float emit;
      attribute vec4 surf;
      varying vec3 vP, vO, vNo, vC;
      varying vec4 vS;
      varying vec2 vUv;
      varying float vE;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.);
        vP = w.xyz;
        vO = position;
        vNo = normal;
        vC = color;
        vUv = uv;
        vE = emit;
        vS = surf;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      ${skin ? '#define SKIN' : ''}
      ${cut ? '#define CUT' : ''}
      ${PANE}
      uniform mat4 modelMatrix;
      uniform sampler2D uMap, uGrain, uNorm;
      uniform float uLit;
      uniform vec3 uSkyF, uRoadF, uSkyS, uRoadS, uDark, uOutU, uOutD, uWC, uWN;
      uniform vec3 uXP[4];
      uniform vec3 uXC[4];
      uniform vec3 uGP[3];
      uniform vec4 uGC[3];
      varying vec3 vP, vO, vNo, vC;
      varying vec4 vS;
      varying vec2 vUv;
      varying float vE;

      float rim(float s, float v) { return smoothstep(-s, s, v); }

      /** Which window a ray leaves through: x windscreen, y left side, z right side. */
      vec3 windows(vec3 P, vec3 d, float far, float soft) {
        vec3 w = vec3(0.);
        float den = dot(d, GN), num = dot(GB - P, GN);
        if (den > 1e-4 && num > 0.) {
          float t = num / den;
          if (t < far) {
            vec3 q = P + d * t;
            float y = dot(q - GB, GU), s = .004 + soft * t;
            w.x = rim(s, mix(.62, .54, clamp(y / .574, 0., 1.)) - abs(q.x)) * rim(s, y - .012) * rim(s, .555 - y);
          }
        }
        if (abs(d.x) > 1e-4) {
          float sg = sign(d.x), t = (.69 * sg - P.x) / d.x;
          if (t > 0. && t < far) {
            vec3 q = P + d * t;
            float s = .004 + soft * t;
            float m = rim(s, q.y - .945) * rim(s, 1.35 - q.y) * rim(s, q.z + .72 - (q.y - .93) * .873) * rim(s, .3 - q.z);
            if (sg < 0.) w.y = m; else w.z = m;
          }
        }
        return w;
      }

      /** Light of a whole window falling on a point. */
      vec3 pane(vec3 c, vec3 n, float area, vec3 up, vec3 dn, vec3 P, vec3 N) {
        vec3 d = c - P;
        float q2 = dot(d, d);
        d *= inversesqrt(q2);
        float f = max(dot(N, d) * .82 + .18, 0.) * max(dot(d, n), 0.) * area / (q2 * 3.14 + area);
        return mix(dn, up, smoothstep(-.6, .7, d.y + N.y * .5)) * f;
      }

      vec3 ggx(vec3 I, vec3 N, vec3 V, vec3 L, float rough, vec3 F0) {
        float nl = dot(N, L);
        if (nl <= 0.) return vec3(0.);
        vec3 H = normalize(L - V);
        float a2 = rough * rough;
        a2 *= a2;
        float nh = max(dot(N, H), 0.), nv = max(dot(N, -V), .03), lh = max(dot(L, H), 0.);
        float q = nh * nh * (a2 - 1.) + 1.;
        float vis = .5 / (nl * sqrt(nv * nv * (1. - a2) + a2) + nv * sqrt(nl * nl * (1. - a2) + a2));
        return I * (F0 + (1. - F0) * pow(1. - lh, 5.)) * (a2 / (q * q) * vis * nl);
      }

      void main() {
        vec4 t = texture2D(uMap, vUv);
        #ifdef CUT
          if (t.a < .5) discard;
        #endif
        #ifdef SKIN
          if (t.a < .02) discard;
        #endif
        vec3 alb = t.rgb * vC;
        float rough = vS.x, ao = min(vS.w, 1.);
        bool open_air = vS.w > 1.5;
        vec3 P = vP;
        vec3 V = normalize(P - cameraPosition);
        vec3 no = normalize(vNo);
        #ifdef SKIN
          no = normalize(texture2D(uNorm, vUv).xyz * 2. - 1.);
        #else
        if (vS.z > 0.) {
          // Pebble grain, laid on along whichever axis the surface faces.
          vec3 an = abs(no);
          vec2 g = an.y > an.x && an.y > an.z ? vO.xz : an.x > an.z ? vO.zy : vO.xy;
          vec2 r = (texture2D(uGrain, g * 24.).xy * 2. - 1.) * vS.z;
          no += an.y > an.x && an.y > an.z ? vec3(r.x, 0., r.y) : an.x > an.z ? vec3(0., r.y, r.x) : vec3(r.x, r.y, 0.);
        }
        #endif
        vec3 N = normalize(mat3(modelMatrix) * no);
        if (dot(N, V) > 0.) N = normalize(N - V * dot(N, V) * 1.02);

        vec3 F0 = mix(vec3(.04), alb, vS.y);
        vec3 dif = uDark * (.75 + .25 * N.y);
        dif += pane(vec3(clamp(P.x, -.5, .5) * .5, 1.16, -.60), GN, .72, uSkyF, uRoadF, P, N) * 3.;
        dif += pane(vec3(-.69, 1.15, -.14), vec3(-1., 0., 0.), .42, uSkyS, uRoadS, P, N) * 3.;
        dif += pane(vec3(.69, 1.15, -.14), vec3(1., 0., 0.), .42, uSkyS, uRoadS, P, N) * 3.;
        dif *= ao;
        if (open_air) dif = mix(uOutD, uOutU, N.y * .5 + .5);

        // Windows mirrored in the plastic, blurred by its roughness.
        float nv = max(dot(N, -V), 0.);
        vec3 F = F0 + (max(vec3(1. - rough), F0) - F0) * pow(1. - nv, 5.);
        vec3 R = reflect(V, N);
        vec3 w = windows(P, R, 9., rough * rough * 1.1 + .004);
        vec3 spec = uDark * .6;
        spec += w.x * mix(uRoadF, uSkyF, smoothstep(-.14, .12, R.y)) + (w.y + w.z) * mix(uRoadS, uSkyS, smoothstep(-.14, .12, R.y));
        if (open_air) spec = mix(uRoadS, uSkyF, smoothstep(-.2, .2, R.y));
        spec *= F * mix(ao, 1., .25);

        for (int i = 0; i < 4; i++) {
          if (uXC[i].r + uXC[i].b <= 0.) continue;
          vec3 L = uXP[i] - P;
          float q = length(L);
          L /= q;
          vec3 o = windows(P, L, q, .018);
          float open = open_air ? 1. : min(1., o.x + o.y + o.z);
          if (open <= 0.) continue;
          // The rim and its shadow travel across the dash as lamps go by.
          float wn = dot(L, uWN);
          if (abs(wn) > .02) {
            float tw = dot(uWC - P, uWN) / wn;
            if (tw > .03) {
              float rr = length(P + L * tw - uWC);
              open *= 1. - .85 * smoothstep(.026, .010, abs(rr - .184));
            }
          }
          vec3 I = uXC[i] / (q * q) * open;
          #ifdef SKIN
            float nl = dot(N, L);
            dif += I * (max((nl + .3) / 1.3, 0.) + vec3(.22, .05, .02) * max(1. - abs(nl) * 2.2, 0.));
          #else
            dif += I * max(dot(N, L), 0.);
          #endif
          spec += ggx(I, N, V, L, rough, F0);
        }
        for (int i = 0; i < 3; i++) {
          vec3 L = uGP[i] - P;
          float q = length(L), k = max(0., 1. - q / uGC[i].w);
          if (k <= 0.) continue;
          L /= q;
          vec3 I = uGC[i].rgb * k * k;
          dif += I * max(dot(N, L) * .8 + .2, 0.);
          spec += ggx(I, N, V, L, max(rough, .35), F0) * .6;
        }

        vec3 c = alb * (1. - vS.y) * dif + spec;
        c = c * (1. - vE * .85) + alb * uLit * vE;
        #ifdef SKIN
          gl_FragColor = vec4(c, t.a);
        #else
          gl_FragColor = vec4(c, 1.);
        #endif
      }`,
    side: THREE.DoubleSide,
    ...rest,
  });
}

/** Looking glass: the rear view, plus everything a real mirror in a real car adds to it. */
export function mirrorMaterial(u: CabinUniforms, map: THREE.Texture, wing: boolean) {
  return new THREE.ShaderMaterial({
    uniforms: { uMap: { value: map }, uDark: u.uDark, uOutU: u.uOutU, uShake: { value: new THREE.Vector2() }, uFlip: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
      ${wing ? '#define WING' : ''}
      uniform sampler2D uMap;
      uniform vec3 uDark, uOutU;
      uniform vec2 uShake;
      uniform float uFlip;
      varying vec2 vUv;
      float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y);
      }
      float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
      void main() {
        vec2 uv = vUv;
        #ifdef WING
          if (uFlip > .5) uv.x = 1. - uv.x;
          vec2 t = vec2(mix(.95, .58, uv.x), mix(.04, .96, uv.y));
          if (uFlip > .5) t.x = 1. - t.x;
          t = clamp(t + uShake, .003, .997);
          vec3 c = texture2D(uMap, t).rgb * .86;
          // Our own flank fills the inner edge: paint, the bright strip under the windows, dark glass above.
          float line = uv.y + (uv.x - .8) * .25;
          float belt = smoothstep(.60, .63, line);
          vec3 body = mix(vec3(.2, .012, .013) * (uOutU * 1.4 + uDark * .5), uDark * .25 + uOutU * .12, belt);
          body += uOutU * .7 * smoothstep(.014, 0., abs(line - .615));
          c = mix(c, body, smoothstep(-.012, .012, uv.x - (.80 + (uv.y - .5) * .12)));
          float rim = min(min(uv.x, 1. - uv.x), min(uv.y, 1. - uv.y));
          // Frost keeps to the corners and the lower edge, where the wind does not reach.
          float fr = smoothstep(.13, 0., min(rim * 1.7, uv.y * .66 + .03) + (vnoise(uv * vec2(34., 22.)) - .5) * .13);
          c = mix(c, uOutU * .8 + c * .3, fr * .5);
        #else
          vec2 t = clamp(vec2(.5) + (vec2(1. - uv.x, uv.y) - .5) * vec2(.94, .88) + uShake, .003, .997);
          // Silver sits behind the glass, so every bright thing has a faint twin.
          vec3 c = texture2D(uMap, t).rgb * .86 + texture2D(uMap, t + vec2(0., .018)).rgb * .04;
          // The headrest between us and the rear glass eats the middle of the picture.
          float hr = box((uv - vec2(.5, .46)) * vec2(3.7, 1.), vec2(.56, .54), .34);
          c = mix(c, uDark * .6, smoothstep(-.05, .05, hr) * .8);
          // The rear window from the driver's seat: heater wires, frost creeping in from the rubber.
          vec2 p = (uv - vec2(.5, .54)) * vec2(4., 1.);
          float win = box(p, vec2(1.8, .42), .16);
          float wire = smoothstep(.07, 0., abs(fract(uv.y * 12. + .3) - .5)) * step(win, -.035) * step(abs(p.x), 1.6);
          c *= 1. - wire * .3;
          float fr = smoothstep(-.09, 0., win + (vnoise(uv * vec2(70., 18.)) - .5) * .1);
          c = mix(c, uOutU * .7 + c * .3, fr * .7);
          // Around it the dark of the cabin: roof lining, pillars, parcel shelf, the top of the back seat.
          vec3 cab = uDark * (.35 + .5 * uv.y);
          c = mix(c, cab, smoothstep(-.012, .012, win));
          c = mix(cab * .6, c, smoothstep(-.012, .012, uv.y - (.075 + .025 * cos((uv.x - .5) * 10.))));
        #endif
        vec2 e = uv - .5;
        c *= 1. - dot(e, e) * .55;
        gl_FragColor = vec4(c, 1.);
      }`,
  });
}

/** Our own bonnet: cherry lacquer, road salt, and whatever snow the wind has left on it. */
export function bonnetMaterial(u: WorldUniforms, snow: THREE.Texture, car: { value: THREE.Matrix4 }, eye: { value: THREE.Vector3 }) {
  return make(u, { uSnow: { value: snow }, uCar: car, uEye: eye }, /* glsl */ `
    varying vec3 vP, vN;
    void main() {
      vP = position;
      vN = normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`, /* glsl */ `
    ${COMMON}
    uniform sampler2D uSnow;
    uniform mat4 uCar;
    uniform vec3 uEye;
    varying vec3 vP, vN;
    void main() {
      vec3 W = (uCar * vec4(vP, 1.)).xyz;
      vec3 V = normalize(W - uEye);
      vec2 p = vP.xz;
      float n = vnoise(p * vec2(4.6, 3.) + 3.) * .52 + vnoise(p * vec2(12., 8.)) * .3 + vnoise(p * 34.) * .18;
      float lee = smoothstep(-1.08, -.92, vP.z) * .46 + smoothstep(.46, .70, abs(vP.x)) * .30 + smoothstep(-1.90, -2.06, vP.z) * .16;
      float sn = smoothstep(.62, .70, n + lee);
      vec4 st = texture2D(uSnow, p * 1.9);
      float dirt = .25 + .55 * vnoise(p * vec2(3., 9.)) + .3 * smoothstep(-1.4, -2.05, vP.z);
      vec3 N = normalize(mat3(uCar) * normalize(vN));
      float nv = max(dot(N, -V), 0.);

      vec3 amb = mix(uDn, uUp, N.y * .5 + .5);
      vec3 lac = mix(vec3(.235, .011, .012), vec3(.13, .115, .105), dirt * .24) * (amb + lamps(W, N, .0));
      float fr = .04 + .96 * pow(1. - nv, 5.);
      lac += skyAt(reflect(V, N)) * fr * (.72 - dirt * .42);
      lac += min(gleam(W, N, V, vec2(240., 26.), vec2((1. - dirt * .5) * .8, dirt * .5)), 3.);

      vec3 M = normalize(mat3(uCar) * normalize(normalize(vN) + vec3(st.x - .5, 0., st.y - .5) * 1.6));
      vec3 wh = vec3(.76, .80, .86) * (.7 + .4 * st.z) * (mix(uDn, uUp, M.y * .5 + .5) + lamps(W, M, .15));
      vec3 c = mix(lac, wh, sn);
      gl_FragColor = vec4(c, 1.);
    }`, { side: THREE.DoubleSide });
}
