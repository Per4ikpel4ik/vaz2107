import * as THREE from 'three';

/**
 * The VAZ oval badge, redrawn stroke by stroke from the driver's close-up
 * photograph: a gunmetal medallion inside a thin bright ring, and the silver
 * «ladya» — a tall hooked prow on the left, a full sail on the right and a
 * rounded foot beneath. Everything is one connected silver shape, as on the
 * real emblem, lit softly from the upper left.
 */
export function emblemTexture(): THREE.CanvasTexture {
  const W = 1024;
  const H = 640;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, W, H);
  const cx = W / 2;
  const cy = H / 2 + 6;

  // --- medallion -----------------------------------------------------------
  const disc = g.createRadialGradient(cx - 170, cy - 190, 30, cx, cy, 520);
  disc.addColorStop(0, '#5a616c');
  disc.addColorStop(0.45, '#343941');
  disc.addColorStop(1, '#15171b');
  g.fillStyle = disc;
  g.beginPath();
  g.ellipse(cx, cy, 400, 252, 0, 0, Math.PI * 2);
  g.fill();

  // Subtle turned-metal rings inside the medallion.
  for (const r of [0.9, 0.82]) {
    g.strokeStyle = 'rgba(255,255,255,.045)';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(cx, cy, 400 * r, 252 * r, 0, 0, Math.PI * 2);
    g.stroke();
  }

  // --- chrome ring ---------------------------------------------------------
  const ring = g.createLinearGradient(0, cy - 252, 0, cy + 252);
  ring.addColorStop(0, '#ffffff');
  ring.addColorStop(0.22, '#dfe5ee');
  ring.addColorStop(0.5, '#7f8792');
  ring.addColorStop(0.78, '#f3f6fb');
  ring.addColorStop(1, '#8b929c');
  g.strokeStyle = ring;
  g.lineWidth = 26;
  g.beginPath();
  g.ellipse(cx, cy, 386, 238, 0, 0, Math.PI * 2);
  g.stroke();

  // Dark gap between ring and medallion, as on the real plastic badge.
  g.strokeStyle = 'rgba(0,0,0,.55)';
  g.lineWidth = 8;
  g.beginPath();
  g.ellipse(cx, cy, 366, 218, 0, 0, Math.PI * 2);
  g.stroke();

  // --- the ladya -----------------------------------------------------------
  // Coordinates in a 1000 x 640 box centred on the medallion.
  const X = (x: number) => cx + (x - 500);
  const Y = (y: number) => cy + (y - 320);

  const silver = g.createLinearGradient(0, Y(150), 0, Y(500));
  silver.addColorStop(0, '#ffffff');
  silver.addColorStop(0.35, '#eef2f8');
  silver.addColorStop(0.7, '#c3cad6');
  silver.addColorStop(1, '#9ea7b5');

  g.fillStyle = silver;
  g.strokeStyle = silver;
  g.lineCap = 'round';
  g.lineJoin = 'round';

  // Drawn as the driver sees it: hooked prow on the left, sail on the right.
  g.save();
  g.translate(cx, cy);
  g.scale(-1, 1);
  g.translate(-cx, -cy);

  // The sail: a full crescent leaning right, its edge curling over at the top.
  g.beginPath();
  g.moveTo(X(548), Y(150));
  g.bezierCurveTo(X(632), Y(162), X(702), Y(240), X(716), Y(340));
  g.bezierCurveTo(X(722), Y(392), X(706), Y(440), X(676), Y(470));
  g.lineTo(X(560), Y(470));
  g.bezierCurveTo(X(586), Y(402), X(584), Y(300), X(560), Y(230));
  g.bezierCurveTo(X(552), Y(200), X(544), Y(172), X(548), Y(150));
  g.closePath();
  g.fill();

  // A shaded fold down the sail, so it reads as a curved surface.
  const fold = g.createLinearGradient(X(560), 0, X(716), 0);
  fold.addColorStop(0, 'rgba(20,24,30,0)');
  fold.addColorStop(0.55, 'rgba(20,24,30,.06)');
  fold.addColorStop(1, 'rgba(20,24,30,.34)');
  g.fillStyle = fold;
  g.fill();

  // The prow: a tall hook that rises from the foot and curls over to the left.
  g.strokeStyle = silver;
  g.lineWidth = 54;
  g.beginPath();
  g.moveTo(X(420), Y(468));
  g.bezierCurveTo(X(322), Y(452), X(272), Y(384), X(286), Y(306));
  g.bezierCurveTo(X(298), Y(238), X(352), Y(196), X(420), Y(204));
  g.stroke();

  // The foot: a long rounded keel joining prow and sail.
  g.lineWidth = 58;
  g.beginPath();
  g.moveTo(X(404), Y(474));
  g.bezierCurveTo(X(480), Y(498), X(600), Y(500), X(690), Y(476));
  g.stroke();

  // The mast knob between sail and prow, as on the photograph.
  g.fillStyle = silver;
  g.beginPath();
  g.arc(X(512), Y(466), 24, 0, Math.PI * 2);
  g.fill();

  // Highlight along the upper left of the ring and the sail.
  g.strokeStyle = 'rgba(255,255,255,.55)';
  g.lineWidth = 6;
  g.beginPath();
  g.ellipse(cx, cy, 372, 226, 0, Math.PI * 1.08, Math.PI * 1.46);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.7)';
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(X(566), Y(190));
  g.bezierCurveTo(X(552), Y(240), X(556), Y(320), X(546), Y(400));
  g.stroke();
  g.restore();

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
