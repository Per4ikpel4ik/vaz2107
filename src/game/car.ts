import { clamp, lerp, smooth, wrapPi } from './math';
import type { Road } from './road';

export interface Controls {
  /** -1 left .. 1 right */
  steer: number;
  gas: number;
  brake: number;
  hand: boolean;
}

const M = 1050;
const G = 9.81;
const IZ = 1380;
/** Centre of mass to the front and rear axle. */
const A = 1.14;
const B = 1.28;
const L = A + B;
const HCG = 0.52;
const HALF = 0.8;

const GEAR_TOP = [0, 11, 19, 28.5, 42];

/** Snow-tyre curve: rises gently, peaks near 16 degrees, then lets go softly. */
const tyre = (slip: number) => Math.sin(1.38 * Math.atan(7.4 * slip));

/**
 * Rear-wheel-drive saloon on packed snow. A two-axle slip model with weight
 * transfer and a friction circle at the driven wheels: power, the handbrake and
 * lifting off all break the tail loose the way they should.
 */
export class Car {
  x = 0;
  z = 0;
  h = 0;
  vx = 0;
  vz = 0;
  /** Yaw rate, positive to the left. */
  r = 0;
  /** Road-wheel angle, positive to the left. */
  steer = 0;
  /** Body-frame velocity: forward and leftward. */
  u = 0;
  v = 0;
  speed = 0;
  /** Angle between the nose and the direction of travel, positive to the left. */
  slip = 0;
  /** Body-frame acceleration, for the camera and loose things in the cabin. */
  ax = 0;
  ay = 0;
  s = 0;
  t = 0;
  gear = 1;
  /** Locked gear while the driver shifts by hand, null for the automatic. */
  manual: number | null = null;
  rpm = 850;
  spin = 0;
  onIce = false;
  /** Depth of the snowbank the car is ploughing through, 0 when clear. */
  bank = 0;
  /** Hardest snowbank contact since it was last read. */
  hit = 0;
  hitSide = 0;

  place(road: Road, s: number) {
    const p = road.at(s);
    this.x = p.x + Math.cos(p.h) * 1.6;
    this.z = p.z - Math.sin(p.h) * 1.6;
    this.h = p.h;
    this.vx = this.vz = this.r = this.steer = this.u = this.v = this.speed = this.slip = this.ax = this.ay = 0;
    this.s = s;
    this.t = 1.6;
    this.gear = 1;
    this.manual = null;
    this.rpm = 850;
    this.bank = this.hit = this.spin = 0;
  }

  step(dt: number, c: Controls, road: Road, wind: number, power: number) {
    const sh = Math.sin(this.h);
    const ch = Math.cos(this.h);
    const fx = -sh;
    const fz = -ch;
    const lx = -ch;
    const lz = sh;
    let u = this.vx * fx + this.vz * fz;
    let v = this.vx * lx + this.vz * lz;
    const speed = Math.hypot(u, v);
    const here = road.at(this.s);

    // --- steering -----------------------------------------------------------
    // Caster: a wheel the driver lets go of swings towards the direction of
    // travel, so a slide pulls on opposite lock by itself.
    const travel = Math.atan2(v + A * this.r, Math.max(2.5, Math.abs(u)));
    const range = lerp(0.52, 0.235, smooth(3, 24, speed));
    const caster = u > 0 ? smooth(4, 10, speed) * 0.92 * clamp(travel, -0.62, 0.62) : 0;
    const want = clamp(-c.steer * range + caster, -0.7, 0.7);
    const rate = 2.9 * dt;
    this.steer += clamp(want - this.steer, -rate, rate);

    // --- grip ---------------------------------------------------------------
    this.onIce = road.iceAt(this.s, this.t);
    const mu = this.onIce ? 0.34 : 0.7;
    const shift = clamp((M * this.ax * HCG) / L, -1500, 1500);
    const nf = (M * G * B) / L - shift;
    const nr = (M * G * A) / L + shift;

    // --- front axle ---------------------------------------------------------
    const cs = Math.cos(this.steer);
    const ss = Math.sin(this.steer);
    const vlf = v + A * this.r;
    const wlat = vlf * cs - u * ss;
    const wlon = u * cs + vlf * ss;
    const fPeak = mu * 1.04 * nf;
    const brakeDir = Math.abs(u) > 0.3 ? Math.sign(u) : 0;
    const reversing = c.brake > 0 && c.gas === 0 && u < 0.8;
    const braking = reversing ? 0 : c.brake;
    const fxf = -brakeDir * braking * fPeak * 0.62;
    const fyf = -fPeak * tyre(Math.atan2(wlat, Math.max(1.2, Math.abs(wlon)))) * Math.sqrt(1 - (braking * 0.62) ** 2);

    // --- rear axle ----------------------------------------------------------
    const rPeak = mu * 0.96 * nr;
    let demand = 0;
    if (reversing) demand = u > -5 ? -0.55 : 0;
    else if (c.gas > 0) {
      const f = Math.min(5600, 56000 / Math.max(3, u)) * c.gas * power;
      demand = clamp(f / rPeak, 0, 1);
    }
    let fxr = demand * rPeak * 1.2;
    let side = Math.sqrt(1 - (demand * 0.76) ** 2);
    if (braking > 0) {
      fxr = -brakeDir * braking * rPeak * 0.6;
      side = 0.74;
    }
    if (c.hand) {
      fxr = -brakeDir * rPeak * 0.5;
      side = 0.3;
    }
    const slipR = Math.atan2(v - B * this.r, Math.max(1.2, Math.abs(u)));
    const fyr = -rPeak * side * tyre(slipR);
    this.spin = demand * smooth(0.55, 1, demand) * (0.4 + Math.min(1, Math.abs(slipR) * 2));

    // --- sum of forces ------------------------------------------------------
    let Fu = fxf * cs - fyf * ss + fxr;
    let Fv = fxf * ss + fyf * cs + fyr;
    let torque = A * (fxf * ss + fyf * cs) - B * fyr;

    const sgn = Math.abs(u) > 0.05 ? Math.sign(u) : 0;
    Fu -= sgn * M * (0.32 + 0.016 * Math.abs(u) + 0.0009 * u * u);
    const slope = (road.at(this.s + 2).y - road.at(this.s - 2).y) / 4;
    Fu -= M * G * slope * Math.cos(this.h - here.h) * smooth(0.2, 2, speed + c.gas * 3);
    Fv += -M * wind;

    let wx = fx * Fu + lx * Fv;
    let wz = fz * Fu + lz * Fv;

    // The driver's own reflexes. Physics starts the slide; past that the car is
    // steered towards an angle: more lock and more throttle hold a wider slide,
    // letting go of the wheel brings the tail back without a pendulum swing.
    if (speed > 3 && u > 0) {
      const dx = this.vx / speed;
      const dz = this.vz / speed;
      const path = (wx * dz - wz * dx) / M / speed;
      const angle = Math.atan2(v, u);
      const hold = c.hand ? 0.86 : lerp(0.24, 0.7, c.gas);
      const goal = c.steer * hold;
      const sure = smooth(0.2, 0.62, Math.abs(angle)) * smooth(3, 8, speed);
      const turn = path - 2.5 * (goal - angle);
      torque += IZ * (sure * 4.6 * (turn - this.r) + (1 - sure) * 1.7 * (path - this.r));
    } else {
      torque -= this.r * IZ * 0.8;
    }

    // --- snowbanks ----------------------------------------------------------
    this.bank = 0;
    for (const arm of [1.55, -1.5]) {
      const px = this.x + fx * arm;
      const pz = this.z + fz * arm;
      const q = road.project(px, pz, this.s + arm);
      const p = road.at(q.s);
      const over = Math.abs(q.t) - (p.w - HALF);
      if (over <= 0) continue;
      const inx = -Math.sign(q.t) * Math.cos(p.h);
      const inz = Math.sign(q.t) * Math.sin(p.h);
      const pvx = this.vx + this.r * arm * lx;
      const pvz = this.vz + this.r * arm * lz;
      const vn = pvx * inx + pvz * inz;
      const tx = pvx - vn * inx;
      const tz = pvz - vn * inz;
      const deep = Math.min(over, 1.4);
      const push = M * 0.5 * (26 * deep + 34 * deep * deep - (vn < 0 ? 7.5 : 1.5) * vn);
      const drag = M * 0.5 * (0.16 + 0.42 * deep);
      const gx = inx * push - tx * drag;
      const gz = inz * push - tz * drag;
      wx += gx;
      wz += gz;
      torque += (fz * gx - fx * gz) * arm;
      this.bank = Math.max(this.bank, deep);
      // Ploughing along a bank turns the nose back down the road.
      const off = wrapPi(p.h - this.h);
      torque += IZ * clamp(off, -1, 1) * (1.6 + 2.2 * deep) * smooth(0.3, 2, speed + c.gas * 2);
      if (-vn > this.hit && over < 0.8) {
        this.hit = -vn;
        this.hitSide = Math.sign(q.t);
      }
      if (over > 1.5) {
        const fix = over - 1.5;
        this.x += inx * fix;
        this.z += inz * fix;
        if (vn < 0) {
          this.vx -= inx * vn;
          this.vz -= inz * vn;
        }
      }
    }

    // --- integrate ----------------------------------------------------------
    this.vx += (wx / M) * dt;
    this.vz += (wz / M) * dt;
    this.r += (torque / IZ) * dt;

    // At walking pace the slip model is meaningless: roll like a trolley.
    const roll = 1 - smooth(1.2, 4.2, speed);
    if (roll > 0) {
      u = this.vx * fx + this.vz * fz;
      v = this.vx * lx + this.vz * lz;
      const k = Math.min(1, 9 * dt) * roll;
      const kin = (u * Math.tan(this.steer)) / L;
      this.r += (kin - this.r) * k;
      v += ((kin * B) - v) * k;
      this.vx = fx * u + lx * v;
      this.vz = fz * u + lz * v;
      if (c.gas === 0 && c.brake === 0 && speed < 0.25) {
        this.vx *= 1 - Math.min(1, 6 * dt);
        this.vz *= 1 - Math.min(1, 6 * dt);
      }
    }

    this.h += this.r * dt;
    this.x += this.vx * dt;
    this.z += this.vz * dt;

    const nu = -Math.sin(this.h) * this.vx - Math.cos(this.h) * this.vz;
    const nv = -Math.cos(this.h) * this.vx + Math.sin(this.h) * this.vz;
    const aSmooth = Math.min(1, 9 * dt);
    this.ax += (Fu / M - this.ax) * aSmooth;
    this.ay += (Fv / M - this.ay) * aSmooth;
    this.u = nu;
    this.v = nv;
    this.speed = Math.hypot(nu, nv);
    this.slip = this.speed > 1.5 ? Math.atan2(nv, Math.max(0.5, nu)) : 0;

    const q = road.project(this.x, this.z, this.s + this.speed * dt);
    this.s = q.s;
    this.t = q.t;

    // --- gearbox ------------------------------------------------------------
    const au = Math.abs(nu);
    const free = (au / GEAR_TOP[this.gear]) * 5600;
    if (this.manual !== null) this.gear = this.manual;
    else if (free > 4350 && this.gear < 4 && nu > 0) this.gear++;
    else if (free < 1750 && this.gear > 1) this.gear--;
    const target = Math.max(850 + c.gas * 1300 * (1 - smooth(0, 5, au)), (au / GEAR_TOP[this.gear]) * 5600) + this.spin * 1100;
    this.rpm += (Math.min(5900, target) - this.rpm) * Math.min(1, 7 * dt);
  }
}
