// Data: Night Market of Lost Things — 5 customers, 15 lost items, 9 puzzles.
// One night market where lost things gather. Mira runs her grandmother's
// lantern stall; five lost souls each lost something. Help all five before dawn.
export const W = 1280, H = 720;
export const ITEMS = {
  lantern:  { name: 'Lentera',        c: '#ffb347', s: 'Le' },
  tea:      { name: 'Teh Melati',     c: '#c9e7a1', s: 'Te' },
  purse:    { name: 'Kantong Koin',   c: '#d4af37', s: 'Ko' },
  thread:   { name: 'Benang Emas',    c: '#ffd700', s: 'Be' },
  button:   { name: 'Kancing Giok',   c: '#7fe0a8', s: 'Ka' },
  watch:    { name: 'Jam Saku',       c: '#c0c8d8', s: 'Ja' },
  kite:     { name: 'Layang-layang',  c: '#ff6b6b', s: 'La' },
  key:      { name: 'Kunci Kuningan', c: '#e8c15a', s: 'Ku' },
  photo:    { name: 'Foto Lama',      c: '#e8dcc8', s: 'Fo' },
  letter:   { name: 'Surat',          c: '#fff8dc', s: 'Su' },
  umbrella: { name: 'Payung Kertas',  c: '#ff9fb2', s: 'Pa' },
  star:     { name: 'Bintang Kertas', c: '#fff3a0', s: 'Bi' },
  beads:    { name: 'Manik-manik',    c: '#b388ff', s: 'Ma' },
  broom:    { name: 'Sapu Lidi',      c: '#d8b36a', s: 'Sa' },
  coin:     { name: 'Koin Perak',     c: '#dfe6ee', s: 'Kp' },
};
// NPCs: x = stall position. need1/give1 = first help, need2/give2 = follow-up.
export const NPCS = [
  { id: 'sari',    name: 'Mbak Sari',   x: 185,  c: '#e07856', role: 'Penjual teh melati', need1: 'tea',      give1: 'thread',   need2: 'letter', give2: 'umbrella' },
  { id: 'darno',   name: 'Pak Darno',   x: 470,  c: '#7a9cc6', role: 'Tukang jam tua',      need1: 'button',   give1: 'watch',    need2: 'key',    give2: 'photo' },
  { id: 'kenanga', name: 'Nyi Kenanga', x: 750,  c: '#b388ff', role: 'Penjahit hantu',      need1: 'thread',   give1: 'button',   need2: 'photo',  give2: 'letter' },
  { id: 'layang',  name: 'Bocah Layang',x: 1010, c: '#ff6b6b', role: 'Anak penjual layang', need1: 'watch',    give1: 'kite',     need2: 'umbrella', give2: 'star' },
  { id: 'kucing',  name: 'Si Kucing',   x: 1150, c: '#8d99ae', role: 'Kucing penjaga sumur',need1: 'kite',     give1: 'key',      need2: null,     give2: null },
];

// Dialogue: each NPC remembers what you did (memory flags change their lines).
export const LINES = {
  sari:    ['Tehku dingin sejak subuh. Kalau ada Teh Melati hangat, aku bisa bernapas lagi.', 'Benang emas ini? Untuk Nyi Kenanga. Dia menjahit kenangan yang robek.', 'Surat ini... dari almarhum suamiku. Terima kasih. Payung ini untukmu — hujan di pasar malam itu rindu.', 'Teh hangatmu menyelamatkan pagiku. Nenekmu dulu menyeduh yang sama.', 'Kalau fajar tiba, sampaikan salamku pada nenekmu.'],
  darno:   ['Jam-jamku berhenti di angka yang sama. Kancing giok itu kunci putarannya.', 'Jam saku ini untuk anak layang-layang itu. Dia selalu menanyakan waktu.', 'Kunci kuningan! Peti di bawah mejaku akhirnya terbuka. Foto ini... istriku, 40 tahun lalu.', 'Jam saku itu berdetak lagi berkat kancingmu. Empat puluh tahun.', 'Istriku suka teh melati. Kau mengingatkanku pada masa muda kami.'],
  kenanga: ['Gaun pengantin ini robek di tengah. Benang emas, tolong... aku sudah menunggu seratus tahun.', 'Kancing ini pas. Sekarang aku ingat wajahku sendiri.', 'Foto ini — aku yang memotretnya. Surat balasan untuk Mbak Sari, tolong sampaikan.', 'Seratus tahun menjahit, akhirnya gaunku utuh. Kau pandai, Nak.', 'Foto itu kubawa sejak 1926. Kini kenanganku tidak lagi robek.'],
  layang:  ['Layang-layangku jatuh ke sumur. Tanpa jam, aku tak tahu kapan angin datang.', 'Jam saku! Sekarang aku tahu: angin datang pukul tiga pagi.', 'Payung kertas ini bisa terbang! Bintang kertas untukmu — pasang di pohon lentera.', 'Angin pukul tiga datang! Layang-layangku terbang setinggi bintang.', 'Bintang kertasmu sudah kupasang di pohon lentera.'],
  kucing:  ['Meong. (Kucing itu menatap layang-layangmu, lalu sumur.)', 'Meong! (Ia menjatuhkan kunci kuningan ke kakimu, lalu menghilang ke dalam kabut.)', 'Meong. (Kucing itu menggosokkan kepalanya ke kakimu, lalu menatap sumur.)', 'Meong! (Ia menjatuhkan koin perak di kakimu — upah penjaga sumur.)'],
};
export const HINTS = {
  board: 'Papan pengumuman: "Barang hilang malam ini: kantong koin, sapu lidi, manik-manik. Ambil di sumur." — Di bawahnya, coretan kapur: "Yang menemukan, tolong kembalikan. Pasar ini hidup dari kejujuran."',
  well: 'Sumur tua. Di dasarnya berkilau Kantong Koin — seseorang menjatuhkannya tadi. Airnya hitam dan dingin, tapi memantulkan bulan seperti cermin.',
  tree: 'Pohon lentera nenek. Cahayanya tidak pernah padam, bahkan setelah beliau tiada. Tujuh lentera, tujuh kenangan — satu untuk setiap jiwa yang hilang.',
};
// The 9 puzzle steps, in story order: give X to NPC, receive Y.
export const STEPS = [
  ['tea', 'sari', 'thread'], ['thread', 'kenanga', 'button'], ['button', 'darno', 'watch'],
  ['watch', 'layang', 'kite'], ['kite', 'kucing', 'key'], ['key', 'darno', 'photo'],
  ['photo', 'kenanga', 'letter'], ['letter', 'sari', 'umbrella'], ['umbrella', 'layang', 'star'],
];
