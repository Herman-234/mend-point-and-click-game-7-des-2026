// Render: every pixel is drawn here — a painted night market, no image assets.
import { W, H, ITEMS, NPCS } from './config.js';
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
export function drawScene(c, s, t) {
  const sky = c.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, s.won ? '#3a2b5c' : '#141031'); sky.addColorStop(0.6, s.won ? '#b5654a' : '#241b4d'); sky.addColorStop(1, '#3d2350');
  c.fillStyle = sky; c.fillRect(0, 0, W, 560);
  c.fillStyle = '#fff';
  for (let i = 0; i < 70; i++) { const x = (i * 173) % W, y = (i * 97) % 260, a = 0.3 + 0.7 * Math.abs(Math.sin(t / 900 + i)); c.globalAlpha = a * 0.8; c.fillRect(x, y, 2, 2); }
  c.globalAlpha = 1;
  const mg = c.createRadialGradient(1080, 110, 10, 1080, 110, 90);
  mg.addColorStop(0, '#fff8dc'); mg.addColorStop(0.4, '#f5e6a8'); mg.addColorStop(1, 'rgba(245,230,168,0)');
  c.fillStyle = mg; c.beginPath(); c.arc(1080, 110, 90, 0, 7); c.fill();
  c.fillStyle = '#fdf6d8'; c.beginPath(); c.arc(1080, 110, 42, 0, 7); c.fill();
  c.fillStyle = '#2a1b3d'; c.beginPath(); c.arc(1066, 100, 38, 0, 7); c.fill();
  // Ground: cobbled market lane.
  c.fillStyle = '#4a3350'; c.fillRect(0, 540, W, 180);
  c.fillStyle = '#543c5c'; for (let i = 0; i < 24; i++) c.fillRect((i * 67) % W, 560 + (i % 5) * 28, 52, 20);
}

function stall(c, n, t) {
  const x = n.x;
  c.fillStyle = '#1c1230'; c.fillRect(x - 62, 400, 124, 140);
  c.fillStyle = n.c; c.beginPath(); c.moveTo(x - 70, 400); c.lineTo(x + 70, 400); c.lineTo(x + 58, 362); c.lineTo(x - 58, 362); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.25)'; for (let i = -2; i <= 2; i++) c.fillRect(x + i * 26 - 8, 366, 12, 32);
  c.fillStyle = '#ffd98a'; for (let i = 0; i < 3; i++) { const lx = x - 44 + i * 44, fl = 0.7 + 0.3 * Math.sin(t / 300 + i + x); c.globalAlpha = fl; c.beginPath(); c.arc(lx, 420, 9, 0, 7); c.fill(); }
  c.globalAlpha = 1;
}
function person(c, x, y, col, scarf, t) {
  const bob = Math.sin(t / 500 + x) * 2;
  c.fillStyle = '#241a33'; c.fillRect(x - 14, y + 34 + bob, 28, 52);
  c.fillStyle = col; c.beginPath(); c.arc(x, y + bob, 15, 0, 7); c.fill();
  c.fillStyle = scarf; c.beginPath(); c.arc(x, y - 6 + bob, 15, Math.PI, 0); c.fill();
  c.fillStyle = '#1c1230'; c.fillRect(x - 3, y + 4 + bob, 6, 8);
}
export function drawPeople(c, s, t) {
  for (const n of NPCS) { stall(c, n, t); person(c, n.x, 470, n.c, '#3d2350', t); }
  const m = s.mira, wob = m.walk ? Math.sin(t / 90) * 3 : Math.sin(t / 600) * 1.5;
  person(c, m.x, 520, '#d94f3d', '#e07856', t + 40);
  c.fillStyle = '#ffb347'; c.beginPath(); c.arc(m.x + 22, 540 + wob, 7, 0, 7); c.fill();
  // Lantern tree, well, board.
  c.strokeStyle = '#3a2b1c'; c.lineWidth = 10; c.beginPath(); c.moveTo(640, 540); c.lineTo(640, 320); c.stroke();
  c.fillStyle = '#ffb347'; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; c.beginPath(); c.arc(640 + Math.cos(a) * 46, 320 + Math.sin(a) * 26, 10, 0, 7); c.fill(); }
  c.fillStyle = '#6b5a8a'; c.fillRect(1210, 480, 60, 60); c.fillStyle = '#241a33'; c.fillRect(1222, 492, 36, 36);
  c.fillStyle = '#8a6d4b'; c.fillRect(60, 420, 80, 100); c.fillStyle = '#fff8dc'; c.fillRect(68, 432, 64, 56);
}
