// World state and puzzle logic. One job: what happened, what can happen next.
import { ITEMS, NPCS, LINES, HINTS, STEPS } from './config.js';
export function createState() {
  return {
    screen: 'title', mira: { x: 640, tx: 640, walk: 0 }, inv: ['lantern', 'tea'],
    sel: -1, dlg: null, flags: {}, helped: {}, steps: 0, won: false, log: [],
    hover: null, msg: 'Klik sebuah lapak untuk menghampiri. Klik barang di tas, lalu klik orangnya.',
  };
}
export function npcById(id) { return NPCS.find((n) => n.id === id); }
export function hasItem(s, id) { return s.inv.includes(id); }
export function addItem(s, id) { if (!hasItem(s, id)) s.inv.push(id); }
export function takeItem(s, id) { s.inv = s.inv.filter((i) => i !== id); }
// Hotspots the cursor can answer: stalls, well, board, lantern tree.
export function hotspots(s) {
  const hs = NPCS.map((n) => ({ x: n.x - 55, y: 380, w: 110, h: 170, label: n.name + ' — ' + n.role, npc: n.id }));
  hs.push({ x: 60, y: 400, w: 80, h: 150, label: 'Papan Pengumuman', act: 'board' });
  hs.push({ x: 1210, y: 470, w: 60, h: 90, label: 'Sumur Tua', act: 'well' });
  hs.push({ x: 600, y: 300, w: 80, h: 180, label: 'Pohon Lentera', act: 'tree' });
  return hs;
}

// Talk to an NPC: if you hold what they need, the trade fires (a puzzle step);
// otherwise they speak — and remember what you already did for them.
export function talkTo(s, id) {
  const n = npcById(id);
  const stage = (s.flags[id] || 0);
  const need = stage === 0 ? n.need1 : n.need2;
  const give = stage === 0 ? n.give1 : n.give2;
  if (need && hasItem(s, need)) {
    takeItem(s, need); addItem(s, give); s.flags[id] = stage + 1; s.steps++;
    s.helped[id] = true; s.log.push('Langkah ' + s.steps + '/9: ' + ITEMS[need].name + ' → ' + n.name + ' → ' + ITEMS[give].name);
    s.dlg = { who: n.name, lines: [LINES[id][stage], 'Kau menerima: ' + ITEMS[give].name + '. (' + s.steps + '/9 langkah selesai.)'], i: 0 };
    if (s.steps >= 9) { s.won = true; }
    return;
  }
  const mem = s.helped[id] ? ' (Ia tersenyum — kau sudah menolongnya tadi.)' : '';
  const pool = LINES[id], idx = stage < 2 ? stage : 2 + (s.steps % 3);
  s.dlg = { who: n.name, lines: [pool[Math.min(idx, pool.length - 1)] + mem], i: 0 };
}
export function useHotspot(s, act) {
  if (act === 'well' && !hasItem(s, 'purse')) { addItem(s, 'purse'); s.dlg = { who: 'Sumur Tua', lines: [HINTS.well], i: 0 }; return; }
  s.dlg = { who: act === 'board' ? 'Papan Pengumuman' : act === 'tree' ? 'Pohon Lentera' : 'Sumur Tua', lines: [HINTS[act]], i: 0 };
}
export function advanceDlg(s) {
  if (!s.dlg) return;
  if (s.dlg.i < s.dlg.lines.length - 1) s.dlg.i++;
  else s.dlg = null;
}
