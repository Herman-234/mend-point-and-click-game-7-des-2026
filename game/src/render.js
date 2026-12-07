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
  // Distant rooftops behind the market.
  c.fillStyle = '#1a1030';
  for (let i = 0; i < 9; i++) { const x = i * 150 - 20, w = 120, h = 60 + ((i * 37) % 50); c.fillRect(x, 540 - h, w, h); c.beginPath(); c.moveTo(x - 8, 540 - h); c.lineTo(x + w / 2, 540 - h - 26); c.lineTo(x + w + 8, 540 - h); c.closePath(); c.fill(); c.fillStyle = '#ffd98a'; c.fillRect(x + 20, 540 - h + 18, 10, 12); c.fillStyle = '#1a1030'; }
  // Ground: cobbled market lane, wet with lantern light.
  c.fillStyle = '#4a3350'; c.fillRect(0, 540, W, 180);
  for (let i = 0; i < 120; i++) { const x = (i * 67) % W, y = 556 + (i % 6) * 26, sh = (i * 29) % 40; c.fillStyle = 'rgb(' + (70 + sh) + ',' + (52 + sh / 2) + ',' + (88 + sh / 2) + ')'; c.fillRect(x, y, 52, 20); c.fillStyle = 'rgba(255,220,150,.10)'; c.fillRect(x, y, 52, 3); }
  for (let i = 0; i < 2000; i++) { c.globalAlpha = 0.12 + ((i * 2654435761 % 1000) / 1000) * 0.2; c.fillStyle = (i % 2) ? '#ffd98a' : '#8a6d9a'; c.fillRect((i * 211) % W, 545 + (i * 137) % 170, 2, 2); }
  c.globalAlpha = 1;
  for (let i = 0; i < 5; i++) { const fx = ((i * 280 + t / 40) % (W + 300)) - 150; const fg = c.createRadialGradient(fx, 640, 10, fx, 640, 130); fg.addColorStop(0, 'rgba(200,170,220,.14)'); fg.addColorStop(1, 'rgba(200,170,220,0)'); c.fillStyle = fg; c.beginPath(); c.arc(fx, 640, 130, 0, 7); c.fill(); }
  for (const n of NPCS) { const rg = c.createRadialGradient(n.x, 600, 4, n.x, 600, 90); rg.addColorStop(0, 'rgba(255,190,90,.20)'); rg.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = rg; c.beginPath(); c.arc(n.x, 600, 90, 0, 7); c.fill(); }
}

function stall(c, n, t) {
  const x = n.x;
  c.fillStyle = '#241631'; c.fillRect(x - 62, 400, 124, 140);
  c.fillStyle = 'rgba(255,220,150,.08)'; for (let i = 0; i < 5; i++) c.fillRect(x - 62, 404 + i * 26, 124, 2);
  c.fillStyle = '#3d2350'; c.fillRect(x - 62, 470, 124, 14);
  c.fillStyle = '#c96f4a'; c.beginPath(); c.arc(x - 40, 462, 9, 0, 7); c.fill();
  c.fillStyle = '#7fae7a'; c.beginPath(); c.arc(x - 16, 462, 9, 0, 7); c.fill();
  c.fillStyle = '#e8c15a'; c.fillRect(x + 8, 452, 26, 18);
  const ag = c.createLinearGradient(x - 70, 362, x + 70, 400); ag.addColorStop(0, n.c); ag.addColorStop(1, '#2a1b3d');
  c.fillStyle = ag; c.beginPath(); c.moveTo(x - 70, 400); c.lineTo(x + 70, 400); c.lineTo(x + 58, 362); c.lineTo(x - 58, 362); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.28)'; for (let i = -2; i <= 2; i++) c.fillRect(x + i * 26 - 8, 366, 12, 32);
  c.fillStyle = ag; for (let i = -3; i <= 3; i++) { c.beginPath(); c.arc(x + i * 20, 400, 10, 0, Math.PI); c.fill(); }
  for (let i = 0; i < 3; i++) { const lx = x - 44 + i * 44, fl = 0.7 + 0.3 * Math.sin(t / 300 + i + x); const lg = c.createRadialGradient(lx, 420, 2, lx, 420, 24); lg.addColorStop(0, 'rgba(255,180,80,' + (0.5 * fl) + ')'); lg.addColorStop(1, 'rgba(255,180,80,0)'); c.fillStyle = lg; c.beginPath(); c.arc(lx, 420, 24, 0, 7); c.fill(); c.globalAlpha = fl; c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(lx, 420, 9, 0, 7); c.fill(); }
  c.globalAlpha = 1;
}
function figure(c, x, y, col, scarf, t, s, kind) {
  const b = Math.sin(t / 500 + x) * 2, u = s || 1.6;
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, y + 88 * u, 26 * u, 6 * u, 0, 0, 7); c.fill();
  c.fillStyle = '#2a1b3d'; c.fillRect(x - 12 * u, y + 58 * u + b, 9 * u, 28 * u); c.fillRect(x + 3 * u, y + 58 * u + b, 9 * u, 28 * u);
  c.fillStyle = col; c.beginPath(); c.moveTo(x - 17 * u, y + 60 * u + b); c.lineTo(x + 17 * u, y + 60 * u + b); c.lineTo(x + 11 * u, y + 22 * u + b); c.lineTo(x - 11 * u, y + 22 * u + b); c.closePath(); c.fill();
  c.strokeStyle = col; c.lineWidth = 7 * u; c.beginPath(); c.moveTo(x - 11 * u, y + 28 * u + b); c.lineTo(x - 21 * u, y + 50 * u + b); c.moveTo(x + 11 * u, y + 28 * u + b); c.lineTo(x + 21 * u, y + 50 * u + b); c.stroke();
  c.fillStyle = '#f2c89b'; c.beginPath(); c.arc(x, y + 10 * u + b, 13 * u, 0, 7); c.fill();
  c.fillStyle = scarf; c.beginPath(); c.arc(x, y + 4 * u + b, 13 * u, Math.PI, 0); c.fill();
  c.fillStyle = '#1c1230'; c.beginPath(); c.arc(x - 5 * u, y + 10 * u + b, 1.8 * u, 0, 7); c.arc(x + 5 * u, y + 10 * u + b, 1.8 * u, 0, 7); c.fill();
  c.strokeStyle = '#8a4a3a'; c.lineWidth = 1.6 * u; c.beginPath(); c.arc(x, y + 15 * u + b, 4 * u, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  if (kind === 'mira') { c.fillStyle = '#ffb347'; c.beginPath(); c.arc(x + 24 * u, y + 48 * u + b, 7 * u, 0, 7); c.fill(); }
  if (kind === 'kucing') { c.fillStyle = col; c.beginPath(); c.moveTo(x - 12 * u, y + 2 * u + b); c.lineTo(x - 6 * u, y - 10 * u + b); c.lineTo(x - 2 * u, y + 2 * u + b); c.moveTo(x + 12 * u, y + 2 * u + b); c.lineTo(x + 6 * u, y - 10 * u + b); c.lineTo(x + 2 * u, y + 2 * u + b); c.fill(); c.strokeStyle = col; c.lineWidth = 5 * u; c.beginPath(); c.moveTo(x - 16 * u, y + 56 * u + b); c.quadraticCurveTo(x - 30 * u, y + 40 * u + b, x - 24 * u, y + 22 * u + b); c.stroke(); }
}
export function drawPeople(c, s, t) {
  for (const n of NPCS) { stall(c, n, t); figure(c, n.x, 440, n.c, '#3d2350', t, 1.6, n.id); }
  const m = s.mira;
  figure(c, m.x, 460, '#d94f3d', '#e07856', t + 40, 1.9, 'mira');
  // Lantern tree with glowing lanterns.
  c.strokeStyle = '#3a2b1c'; c.lineWidth = 10; c.beginPath(); c.moveTo(640, 540); c.lineTo(640, 320); c.stroke();
  c.strokeStyle = '#2a1f14'; c.lineWidth = 5; c.beginPath(); c.moveTo(640, 430); c.lineTo(590, 380); c.moveTo(640, 400); c.lineTo(694, 356); c.stroke();
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, lx = 640 + Math.cos(a) * 46, ly = 320 + Math.sin(a) * 26; const lg = c.createRadialGradient(lx, ly, 2, lx, ly, 24); lg.addColorStop(0, 'rgba(255,190,90,.55)'); lg.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = lg; c.beginPath(); c.arc(lx, ly, 24, 0, 7); c.fill(); c.fillStyle = '#ffb347'; c.beginPath(); c.arc(lx, ly, 10, 0, 7); c.fill(); }
  // Old well: stone courses, bucket beam, glint.
  c.fillStyle = '#6b5a8a'; c.fillRect(1210, 480, 60, 60); c.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 3; i++) c.fillRect(1210, 492 + i * 16, 60, 2);
  c.fillStyle = '#241a33'; c.fillRect(1222, 492, 36, 36); c.fillStyle = 'rgba(255,240,200,.5)'; c.fillRect(1226, 496, 8, 8);
  c.strokeStyle = '#8a6d4b'; c.lineWidth = 3; c.beginPath(); c.moveTo(1210, 480); c.lineTo(1270, 480); c.stroke();
  // Notice board with pinned papers.
  c.fillStyle = '#8a6d4b'; c.fillRect(60, 420, 80, 100); c.fillStyle = '#fff8dc'; c.fillRect(68, 432, 64, 56);
  c.fillStyle = '#3a2b1c'; for (let i = 0; i < 4; i++) c.fillRect(74, 440 + i * 10, 52, 2);
  c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(100, 428, 4, 0, 7); c.fill();
}
