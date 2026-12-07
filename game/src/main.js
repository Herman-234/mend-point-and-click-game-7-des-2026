// Main loop, input, dialogue engine and screenshot poses. One job: play the game.
import { W, H, ITEMS, NPCS } from './config.js';
import { createState, hotspots, talkTo, useHotspot, advanceDlg, npcById } from './world.js';
import { drawScene, drawPeople } from './render.js';
const cv = document.getElementById('c'), c = cv.getContext('2d');
const s = createState();
const q = new URLSearchParams(location.search);
const shot = q.get('shot');
if (shot === 'play') {
  s.screen = 'play'; s.flags = { sari: 1, kenanga: 1, darno: 1 }; s.helped = { sari: 1, kenanga: 1, darno: 1 };
  s.inv = ['lantern', 'tea', 'purse', 'watch', 'kite']; s.steps = 4; s.mira.x = 420; s.mira.tx = 420;
  s.dlg = { who: 'Nyi Kenanga', lines: ['Kancing ini pas. Sekarang aku ingat wajahku sendiri. (Ia tersenyum — kau sudah menolongnya tadi.)', 'Foto lama itu masih di peti Pak Darno. Kunci kuningannya ada pada Si Kucing.'], i: 0 };
} else if (shot === 'cover') {
  s.screen = 'play'; s.steps = 1; s.flags = {}; s.helped = {};
  s.inv = ['lantern', 'tea']; s.mira.x = 320; s.mira.tx = 320;
  s.dlg = { who: 'Mbak Sari', lines: ['Tehku dingin sejak subuh. Kalau ada Teh Melati hangat, aku bisa bernapas lagi.', 'Benang emas ini? Untuk Nyi Kenanga. Dia menjahit kenangan yang robek.'], i: 0 };
} else if (shot === 'end') {
  s.screen = 'play'; s.won = true; s.steps = 9; s.flags = { sari: 2, kenanga: 2, darno: 2, layang: 2, kucing: 1 };
  s.helped = { sari: 1, kenanga: 1, darno: 1, layang: 1, kucing: 1 }; s.inv = ['lantern', 'star', 'umbrella'];
}
let pending = null;
function pos(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
cv.addEventListener('mousemove', (e) => { const p = pos(e); s.hover = hotspots(s).find((h) => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) || null; cv.style.cursor = s.hover ? 'pointer' : 'default'; });
cv.addEventListener('click', (e) => {
  const p = pos(e);
  if (s.screen === 'title') { s.screen = 'play'; return; }
  if (s.won && s.screen === 'play') { return; }
  if (s.dlg) { advanceDlg(s); return; }
  if (p.y >= 648) { const i = Math.floor((p.x - 16) / 72); if (i >= 0 && i < s.inv.length) s.sel = s.sel === i ? -1 : i; return; }
  const h = hotspots(s).find((hh) => p.x >= hh.x && p.x <= hh.x + hh.w && p.y >= hh.y && p.y <= hh.y + hh.h);
  if (h) { s.mira.tx = Math.max(40, Math.min(W - 40, h.x + h.w / 2)); pending = h; }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') s.dlg = null;
  if (e.key === 'Enter' || e.key === ' ') advanceDlg(s);
  const n = parseInt(e.key, 10); if (n >= 1 && n <= s.inv.length) s.sel = n - 1;
  if ((e.key === 'r' || e.key === 'R') && s.won) location.reload();
});

// After winning, the first click handler returns early, so this one advances the final dialogue.
cv.addEventListener('click', () => { if (s.won && s.dlg) advanceDlg(s); });
function box(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function wrap(text, max) { const ws = text.split(' '), lines = []; let cur = ''; for (const w of ws) { if ((cur + ' ' + w).trim().length > max) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; } if (cur.trim()) lines.push(cur.trim()); return lines; }
function fire(h) {
  if (h.npc) {
    const n = npcById(h.npc), stage = s.flags[h.npc] || 0, need = stage === 0 ? n.need1 : n.need2;
    if (s.sel >= 0 && need && s.inv[s.sel] !== need) { s.dlg = { who: n.name, lines: ['Bukan itu. ' + n.name + ' butuh ' + ITEMS[need].name + '.'], i: 0 }; s.sel = -1; return; }
    talkTo(s, h.npc); s.sel = -1;
  } else useHotspot(s, h.act);
}
function drawUI(t) {
  c.fillStyle = 'rgba(10,6,20,.55)'; c.fillRect(16, 14, 320, 30);
  c.fillStyle = '#ffe9a8'; c.font = 'bold 15px sans-serif'; c.textAlign = 'left';
  c.fillText('Langkah ' + s.steps + '/9  •  Jiwa terbantu ' + Object.keys(s.helped).length + '/5', 28, 34);
  if (s.hover) { c.fillStyle = 'rgba(10,6,20,.85)'; c.fillRect(16, 52, c.measureText(s.hover.label).width + 24, 26); c.fillStyle = '#fff'; c.font = '14px sans-serif'; c.fillText(s.hover.label, 28, 70); }
  c.fillStyle = 'rgba(12,8,24,.94)'; c.fillRect(0, 640, W, 80);
  c.fillStyle = '#ffe9a8'; c.font = 'bold 13px sans-serif'; c.fillText('TAS — klik barang, lalu klik orangnya  (1-9 pilih, Esc tutup)', 16, 660);
  s.inv.forEach((id, i) => { const x = 16 + i * 72, it = ITEMS[id];
    c.fillStyle = it.c; box(x, 668, 60, 44, 8); c.fill();
    if (s.sel === i) { c.strokeStyle = '#ffd700'; c.lineWidth = 3; box(x, 668, 60, 44, 8); c.stroke(); }
    c.fillStyle = '#1c1230'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center'; c.fillText(it.s, x + 30, 696); c.textAlign = 'left'; });
  if (s.dlg) {
    c.fillStyle = 'rgba(16,8,28,.93)'; c.fillRect(40, 56, 1200, 122);
    c.strokeStyle = '#ffb347'; c.lineWidth = 2; c.strokeRect(40, 56, 1200, 122);
    c.fillStyle = '#ffb347'; c.font = 'bold 17px sans-serif'; c.fillText(s.dlg.who, 64, 86);
    c.fillStyle = '#fff'; c.font = '16px sans-serif';
    wrap(s.dlg.lines[s.dlg.i], 95).forEach((ln, i) => c.fillText(ln, 64, 116 + i * 22));
    c.fillStyle = '#c9b8e0'; c.font = '13px sans-serif'; c.fillText('klik untuk lanjut ▸', 1100, 164);
  }
  if (s.screen === 'title') {
    c.fillStyle = 'rgba(8,4,18,.72)'; c.fillRect(0, 0, W, H); c.textAlign = 'center';
    c.fillStyle = '#ffb347'; c.font = 'bold 52px sans-serif'; c.fillText('NIGHT MARKET', 640, 250); c.fillText('OF LOST THINGS', 640, 310);
    c.fillStyle = '#fff'; c.font = '22px sans-serif'; c.fillText('5 Customers  •  15 Lost Items  •  9 Puzzles', 640, 360);
    c.fillStyle = '#c9b8e0'; c.font = '17px sans-serif'; c.fillText('Mira menjaga lapak lentera neneknya di pasar tempat barang hilang berkumpul.', 640, 408);
    c.fillText('Bantu kelima jiwa menemukan barangnya sebelum fajar.', 640, 436);
    c.fillStyle = '#ffd700'; c.font = 'bold 20px sans-serif'; c.fillText('— KLIK UNTUK MULAI —', 640, 510); c.textAlign = 'left';
  }
  if (s.won && !s.dlg) {
    c.fillStyle = 'rgba(255,190,120,.14)'; c.fillRect(0, 0, W, H); c.textAlign = 'center';
    c.fillStyle = '#fff3a0'; c.font = 'bold 44px sans-serif'; c.fillText('FAJAR', 640, 240);
    c.fillStyle = '#fff'; c.font = '20px sans-serif'; c.fillText('Kelima jiwa menemukan barangnya. Pasar malam memudar bersama kabut.', 640, 292);
    c.fillText('Mira meniup lentera terakhir — dan untuk pertama kalinya, ia tidak takut gelap.', 640, 324);
    c.fillStyle = '#ffd700'; c.font = 'bold 18px sans-serif'; c.fillText('TAMAT — 9/9 langkah  •  tekan R untuk main lagi', 640, 382); c.textAlign = 'left';
  }
}
function frame(t) {
  const m = s.mira;
  if (m.x !== m.tx) { const d = m.tx - m.x; m.x += Math.abs(d) < 4 ? d : Math.sign(d) * 3.2; m.walk = 1; }
  else { m.walk = 0; if (pending) { const h = pending; pending = null; fire(h); } }
  drawScene(c, s, t); drawPeople(c, s, t); drawUI(t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
