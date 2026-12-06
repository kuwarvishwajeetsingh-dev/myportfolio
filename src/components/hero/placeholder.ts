export type Pose = { hx: number; hy: number; excite: number; hs: number; wave: number; point: number; type: number };
export const REST: Pose = { hx: 0, hy: 0, excite: 0, hs: 0, wave: 0, point: 0, type: 1 };
export const PH_W = 800;
export const PH_H = 660;

const SKIN = "#f2cbb4", HAIR = "#2a181d", TOP = "#8a3a50", DARK = "#4a1a29", LAP = "#dfe2e8", LAPD = "#b9bec9";
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type C = CanvasRenderingContext2D;

function limb(c: C, pts: number[][], w: number, col: string) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round";
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.stroke();
}
function dot(c: C, x: number, y: number, r: number, col: string) {
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
function rr(c: C, x: number, y: number, w: number, h: number, r: number, col: string) {
  c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}

export function drawPlaceholder(c: C, p: Pose, t: number) {
  c.clearRect(0, 0, PH_W, PH_H);
  c.save();
  c.translate(0, -100);
  const bob = Math.sin(t * 12) * 5 * p.excite + Math.sin(t * 1.6) * 2 + p.type * Math.sin(t * 9) * 1.2;
  const hx = 400 + p.hx * 16, hy = 318 + bob;

  c.fillStyle = "rgba(90,30,48,.16)"; c.beginPath(); c.ellipse(400, 742, 235, 13, 0, 0, 7); c.fill();
  rr(c, 296, 300, 208, 230, 70, HAIR);
  rr(c, 288, 468 + bob * 0.4, 224, 270, 64, TOP);
  rr(c, 372, 392 + bob * 0.6, 56, 92, 22, SKIN);
  c.fillStyle = DARK; c.beginPath(); c.moveTo(372, 470 + bob * 0.4); c.lineTo(428, 470 + bob * 0.4); c.lineTo(400, 512 + bob * 0.4); c.closePath(); c.fill();

  // head
  c.save();
  c.translate(hx, hy);
  c.rotate(p.hx * 0.05 + Math.sin(t * 10) * 0.025 * p.excite);
  dot(c, 0, 0, 94, SKIN);
  c.fillStyle = HAIR; c.beginPath(); c.arc(0, -4, 99, Math.PI, Math.PI * 2);
  c.quadraticCurveTo(40, -40, -20, -52); c.quadraticCurveTo(-70, -45, -99, -4); c.fill();
  const ey = 10 + (1 - p.hy) * 7;
  for (const sx of [-34, 34]) {
    c.fillStyle = "#fff"; c.beginPath(); c.ellipse(sx + p.hx * 6, ey, 14, 12 + p.excite * 3, 0, 0, 7); c.fill();
    dot(c, sx + p.hx * 11, ey + (1 - p.hy) * 4, 7, HAIR);
    dot(c, sx + p.hx * 11 + 2, ey + (1 - p.hy) * 4 - 2, 2, "#fff");
    c.strokeStyle = HAIR; c.lineWidth = 4; c.lineCap = "round"; c.beginPath();
    c.moveTo(sx - 14, ey - 24 - p.excite * 6); c.quadraticCurveTo(sx, ey - 30 - p.excite * 8, sx + 14, ey - 24 - p.excite * 6); c.stroke();
    dot(c, sx * 1.65, 40, 14, `rgba(224,110,130,${p.excite * 0.35})`);
  }
  if (p.excite > 0.3) { c.fillStyle = "#7a2438"; c.beginPath(); c.ellipse(0, 50, 16, 6 + p.excite * 9, 0, 0, 7); c.fill(); }
  else { c.strokeStyle = "#9a4457"; c.lineWidth = 4; c.beginPath(); c.arc(0, 38, 16, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
  c.restore();

  // headset: head -> neck (rotating semicircle with a lift)
  const hs = p.hs, lift = Math.sin(hs * Math.PI) * 80;
  const cx = lerp(hx, 400, hs), cy = lerp(hy + 4, 452 + bob * 0.5, hs) - lift, r = lerp(104, 60, hs);
  const a0 = Math.PI * (1 + hs), a1 = Math.PI * (2 + hs);
  c.strokeStyle = DARK; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
  for (const a of [a0, a1]) rr(c, cx + r * Math.cos(a) - 13, cy + r * Math.sin(a) - 26, 26, 52, 12, "#3b1421");
  if (hs < 0.5) {
    c.globalAlpha = 1 - hs * 2;
    limb(c, [[cx - r, cy + 14], [cx - r + 10, cy + 72], [cx - r + 44, cy + 86]], 5, DARK);
    dot(c, cx - r + 46, cy + 86, 7, DARK);
    c.globalAlpha = 1;
  }

  // arms: left waves, right points down
  const w = p.wave, pt = p.point, sy = 502 + bob * 0.4;
  const th = -0.15 + Math.sin(t * 10) * 0.5 * w;
  const E1 = [lerp(298, 222, w), lerp(612, 506, w)];
  const H1 = [lerp(338, E1[0] + Math.sin(th) * 104, w), lerp(664, E1[1] - Math.cos(th) * 104, w)];
  limb(c, [[308, sy], E1, H1], 40, TOP); dot(c, H1[0], H1[1], 23, SKIN);
  const E2 = [lerp(500, 588, pt), lerp(612, 548, pt)], H2 = [lerp(462, 612, pt), lerp(664, 642, pt)];
  limb(c, [[492, sy], E2, H2], 40, TOP); dot(c, H2[0], H2[1], 23, SKIN);
  if (pt > 0.05) { c.globalAlpha = Math.min(pt * 2, 1); limb(c, [[H2[0], H2[1] + 10], [H2[0], H2[1] + 50]], 12, SKIN); c.globalAlpha = 1; }

  // laptop (fully visible, in front)
  rr(c, 250, 520, 300, 184, 18, LAP);
  c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.roundRect(258, 528, 284, 10, 6); c.fill();
  dot(c, 400, 612, 15, "rgba(138,58,80,.35)");
  c.fillStyle = LAPD; c.beginPath(); c.moveTo(226, 702); c.lineTo(574, 702); c.lineTo(592, 726);
  c.quadraticCurveTo(592, 734, 582, 734); c.lineTo(218, 734); c.quadraticCurveTo(208, 734, 208, 726); c.closePath(); c.fill();
  c.restore();
}

// Laptop drawn in front of the real frames (frame space is 1000 x 800, k = canvas width / 1000)
export const LAPTOP_CLIP_Y = 552;
export function drawLaptop(c: C, k: number) {
  c.save();
  c.scale(k, k);
  c.fillStyle = "rgba(90,30,48,.16)"; c.beginPath(); c.ellipse(500, 791, 380, 8, 0, 0, 7); c.fill();
  rr(c, 190, 545, 620, 205, 26, LAP);
  c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.roundRect(202, 556, 596, 10, 6); c.fill();
  dot(c, 500, 648, 17, "rgba(138,58,80,.35)");
  c.fillStyle = LAPD; c.beginPath(); c.moveTo(160, 748); c.lineTo(840, 748); c.lineTo(862, 774);
  c.quadraticCurveTo(862, 784, 850, 784); c.lineTo(150, 784); c.quadraticCurveTo(138, 784, 138, 774); c.closePath(); c.fill();
  c.restore();
}
