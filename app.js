/* ---------- Petite boîte à dessins ---------- */
var gid = 0, pop = 0;
function render(a) { pop = 0; return a(); }
var P = {
  play: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1 L13 7 L2 13Z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="8.4" y="1" width="3.6" height="12" rx="1" fill="currentColor"/></svg>',
  redo: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M12 7a5 5 0 1 1-1.6-3.7M12 1.5V4.5H9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
function grad(c1, c2) {
  var id = 'g' + (++gid);
  return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs><rect width="400" height="300" fill="url(#' + id + ')"/>';
}
function it(inner) { return '<g class="it" style="--i:' + (pop++) + '">' + inner + '</g>'; }
function scene(label, bg, parts) {
  pop = 0;
  return '<svg viewBox="0 0 400 300" role="img" aria-label="' + label + '">' + bg + parts.join('') + '</svg>';
}
/* éléments */
function sparkle(x, y, r) { return '<path d="M' + x + ' ' + (y - 2 * r) + 'Q' + x + ' ' + y + ' ' + (x + 2 * r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + 2 * r) + 'Q' + x + ' ' + y + ' ' + (x - 2 * r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - 2 * r) + 'Z" fill="#FFF3B0"/>'; }
function stars(list) { return it(list.map(function (s) { return sparkle(s[0], s[1], s[2]); }).join('')); }
function moon(x, y, r) {
  return it('<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.35) + '" fill="#FFF1B8" opacity=".16"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFF1B8"/>' +
    '<circle cx="' + (x - r * .3) + '" cy="' + (y - r * .25) + '" r="' + (r * .2) + '" fill="#F2DC8F"/><circle cx="' + (x + r * .35) + '" cy="' + (y + r * .2) + '" r="' + (r * .26) + '" fill="#F2DC8F"/><circle cx="' + (x - r * .1) + '" cy="' + (y + r * .5) + '" r="' + (r * .12) + '" fill="#F2DC8F"/>');
}
function hills(c1, c2) {
  return '<path d="M0 235 Q90 175 200 215 T400 205 V300 H0Z" fill="' + c1 + '"/><path d="M0 262 Q120 220 230 252 T400 240 V300 H0Z" fill="' + c2 + '"/>';
}
function fox(x, y, s, rot) {
  return it('<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ')">' +
    '<path d="M-36 -2 Q-82 -4 -70 -48 Q-48 -34 -30 -18Z" fill="#E8702A"/><path d="M-70 -48 Q-60 -52 -57 -40 Q-64 -38 -70 -48Z" fill="#fff"/>' +
    '<rect x="-24" y="4" width="9" height="22" rx="4" fill="#7A3A12"/><rect x="14" y="4" width="9" height="22" rx="4" fill="#7A3A12"/>' +
    '<ellipse cx="0" cy="-4" rx="40" ry="25" fill="#E8702A"/><ellipse cx="4" cy="6" rx="26" ry="12" fill="#FFE9D0"/>' +
    '<path d="M26 -40 L30 -66 L44 -42Z" fill="#E8702A"/><path d="M30 -44 L32 -58 L38 -44Z" fill="#7A3A12"/><path d="M46 -42 L58 -62 L60 -34Z" fill="#E8702A"/>' +
    '<circle cx="42" cy="-26" r="21" fill="#E8702A"/><path d="M32 -16 Q48 -2 66 -16 Q56 -20 52 -28 Q42 -20 32 -16Z" fill="#fff"/>' +
    '<circle cx="64" cy="-17" r="4" fill="#2A1608"/><circle cx="44" cy="-30" r="3" fill="#2A1608"/><circle cx="45" cy="-31" r="1" fill="#fff"/></g>');
}
function whale(x, y, s, open) {
  var mouth = open ? '<ellipse cx="168" cy="12" rx="11" ry="9" fill="#14284B"/><ellipse cx="168" cy="17" rx="7" ry="4" fill="#FF8FA3"/>' : '<path d="M146 8 Q162 20 174 6" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round"/>';
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<path d="M4 8 C-22 0 -40 -22 -36 -52 C-18 -42 -2 -38 10 -22Z" fill="#7FA6F5"/>' +
    '<path d="M0 0 C0 -55 50 -75 110 -62 C165 -50 190 -10 174 26 C152 64 60 72 20 42 C5 30 0 15 0 0Z" fill="#7FA6F5"/>' +
    '<path d="M28 40 C70 62 140 58 170 24 C150 44 70 50 28 40Z" fill="#DCEBFF"/>' +
    '<circle cx="124" cy="-14" r="6" fill="#14284B"/><circle cx="126" cy="-16" r="2" fill="#fff"/><circle cx="138" cy="4" r="9" fill="#FF9FB5" opacity=".6"/>' + mouth + '</g>');
}
function fish(x, y, s) {
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-18 0 L-38 -14 L-38 14Z" fill="#FF9F1C"/><path d="M-6 -12 Q2 -26 12 -12Z" fill="#FF9F1C"/><ellipse rx="24" ry="14" fill="#FFC93C"/><circle cx="12" cy="-3" r="3.5" fill="#14284B"/><path d="M14 6 Q19 8 21 4" fill="none" stroke="#14284B" stroke-width="2" stroke-linecap="round"/></g>');
}
function starfish(x, y, s) {
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 -18 L5 -6 L18 -6 L8 2 L12 15 L0 8 L-12 15 L-8 2 L-18 -6 L-5 -6Z" fill="#FF7A6B" stroke="#E5584A" stroke-width="2" stroke-linejoin="round"/><circle cx="-3" cy="-2" r="1.6" fill="#14284B"/><circle cx="3" cy="-2" r="1.6" fill="#14284B"/></g>');
}
function bubbles(list) {
  return it(list.map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>'; }).join(''));
}
function note(x, y, c) { return '<g transform="translate(' + x + ' ' + y + ')" fill="' + c + '" stroke="' + c + '"><ellipse rx="7" ry="5" transform="rotate(-20)" stroke="none"/><path d="M6 -2 V-26 Q16 -22 15 -12" fill="none" stroke-width="3" stroke-linecap="round"/></g>'; }
function weed(x, y, c) { return '<path d="M' + x + ' ' + y + ' C' + (x - 14) + ' ' + (y - 22) + ' ' + (x + 14) + ' ' + (y - 40) + ' ' + x + ' ' + (y - 62) + ' C' + (x - 10) + ' ' + (y - 78) + ' ' + (x + 8) + ' ' + (y - 88) + ' ' + x + ' ' + (y - 100) + '" fill="none" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/>'; }
function snail(x, y, s) {
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<path d="M-58 0 Q-30 -16 40 -14 Q62 -14 66 -30 Q68 -42 78 -40 Q84 -20 76 -6 Q72 0 56 0Z" fill="#B9CC5C"/>' +
    '<path d="M68 -34 L63 -58 M77 -34 L84 -56" stroke="#B9CC5C" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="63" cy="-60" r="5.5" fill="#fff"/><circle cx="85" cy="-58" r="5.5" fill="#fff"/><circle cx="64" cy="-60" r="2.6" fill="#14284B"/><circle cx="86" cy="-58" r="2.6" fill="#14284B"/>' +
    '<path d="M70 -18 Q76 -13 82 -19" fill="none" stroke="#5E6D1E" stroke-width="2.5" stroke-linecap="round"/>' +
    '<circle cx="-8" cy="-34" r="28" fill="#E08E4F"/><path d="M-8 -34 a4 4 0 1 1 8 0 a9 9 0 1 1 -18 0 a15 15 0 1 1 30 0 a21 21 0 1 1 -42 0" fill="none" stroke="#A85E2C" stroke-width="3.5" stroke-linecap="round"/></g>');
}
function ladybug(x, y, s) {
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse rx="16" ry="12" fill="#E63946"/><path d="M-1 -12 V12" stroke="#222" stroke-width="2"/><circle cx="-7" cy="-4" r="3" fill="#222"/><circle cx="-6" cy="6" r="2.6" fill="#222"/><circle cx="6" cy="-3" r="3" fill="#222"/><circle cx="6" cy="6" r="2.6" fill="#222"/><circle cx="17" cy="0" r="7" fill="#222"/><circle cx="19" cy="-3" r="1.6" fill="#fff"/><path d="M20 -6 L26 -13 M22 -3 L29 -8" stroke="#222" stroke-width="1.8" stroke-linecap="round"/></g>');
}
function sunflower(x, y, s, face) {
  var petals = '';
  for (var k = 0; k < 12; k++) petals += '<ellipse cx="0" cy="-27" rx="8.5" ry="17" fill="#FFC93C" transform="rotate(' + (k * 30) + ')"/>';
  var f = face ? '<circle cx="-7" cy="-4" r="2.6" fill="#FFE9B0"/><circle cx="7" cy="-4" r="2.6" fill="#FFE9B0"/><path d="M-9 5 Q0 14 9 5" fill="none" stroke="#FFE9B0" stroke-width="2.6" stroke-linecap="round"/>' : '';
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 V-118" stroke="#3C9A4A" stroke-width="8" stroke-linecap="round"/>' +
    '<ellipse cx="-16" cy="-40" rx="16" ry="7" fill="#3C9A4A" transform="rotate(-25 -16 -40)"/><ellipse cx="16" cy="-62" rx="16" ry="7" fill="#3C9A4A" transform="rotate(25 16 -62)"/>' +
    '<g transform="translate(0 -128)">' + petals + '<circle r="21" fill="#8B5A2B"/>' + f + '</g></g>');
}
function cloud(x, y, s) { return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#fff" opacity=".92"><circle cx="0" cy="0" r="18"/><circle cx="22" cy="-8" r="22"/><circle cx="48" cy="2" r="16"/><rect x="-18" y="0" width="82" height="18" rx="9"/></g>'); }
function sun(x, y, r, c) { return it('<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.5) + '" fill="' + c + '" opacity=".25"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'); }
function rainbow(x, y) {
  var cols = ['#FF6B6B', '#FFC93C', '#5CC8A0', '#5B9BF0'], out = '';
  for (var k = 0; k < cols.length; k++) { var r = 80 - k * 9; out += '<path d="M' + (x - r) + ' ' + y + ' A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + '" fill="none" stroke="' + cols[k] + '" stroke-width="9"/>'; }
  return it(out);
}
function grass(c) { return '<path d="M0 255 Q100 235 200 252 T400 245 V300 H0Z" fill="' + c + '"/>'; }
function tufts(list, c) { return it(list.map(function (t) { return '<path d="M' + t[0] + ' ' + t[1] + ' l-5 -16 M' + t[0] + ' ' + t[1] + ' l1 -20 M' + t[0] + ' ' + t[1] + ' l7 -15" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round"/>'; }).join('')); }
function plop(x, y) { return it('<circle cx="' + x + '" cy="' + y + '" r="30" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-width="3"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-family="Fredoka, Trebuchet MS, sans-serif" font-weight="700" font-size="17" fill="#fff">plop</text>'); }

/* ---------- Les histoires ----------
   Pour utiliser un vrai fichier audio (ta propre voix, par exemple), ajoute à une histoire :
   audio: "mon-fichier.mp3"   puis, dans chaque scène, at: (seconde où le dessin doit apparaître)  */
var NIGHT = ['#17284F', '#3B3F7E'], SEA = ['#35B0E6', '#0B3A66'], DAY = ['#BFE8FF', '#EAF8D7'];
var STARS = [[40, 40, 3], [110, 70, 2.5], [180, 30, 3.5], [350, 50, 3], [260, 25, 2.5], [60, 110, 2]];
var STORIES = [
  {
    title: 'Le petit renard et la lune', cover: 1,
    scenes: [
      { text: "Il était une fois un petit renard roux qui regardait le ciel, un soir d'automne.", art: function () { return scene('Un renard sur une colline la nuit', grad(NIGHT[0], NIGHT[1]), [stars(STARS), moon(320, 70, 24), it(hills('#2B3A6E', '#1E2B57')), fox(170, 232, 1)]); } },
      { text: "Au-dessus de la colline, la lune brillait, ronde comme une grosse pièce d'argent.", art: function () { return scene('Une grosse lune au-dessus du renard', grad(NIGHT[0], NIGHT[1]), [stars(STARS), moon(255, 100, 62), it(hills('#2B3A6E', '#1E2B57')), fox(120, 232, 1)]); } },
      { text: "Le renard sauta, sauta, sauta, mais il n'arriva pas à toucher la lune.", art: function () { return scene('Le renard saute vers la lune', grad(NIGHT[0], NIGHT[1]), [stars(STARS), moon(265, 90, 62), it(hills('#2B3A6E', '#1E2B57')), it('<path d="M110 220 Q150 90 205 95" fill="none" stroke="#FFF3B0" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>'), fox(185, 150, 1, -28)]); } },
      { text: "Alors la lune se reflèta dans la mare, et le renard put enfin la caresser du bout de la patte. Bonne nuit, petit renard !", art: function () { return scene('La lune dans la mare', grad(NIGHT[0], NIGHT[1]), [stars(STARS), moon(310, 65, 26), it(hills('#2B3A6E', '#1E2B57')), it('<ellipse cx="225" cy="252" rx="112" ry="28" fill="#2F5C9E"/><ellipse cx="225" cy="252" rx="46" ry="9" fill="#FFF1B8"/><ellipse cx="225" cy="252" rx="70" ry="15" fill="none" stroke="#FFF1B8" stroke-opacity=".6" stroke-width="2"/>'), fox(95, 238, 1)]); } }
    ]
  },
  {
    title: 'La baleine qui voulait chanter', cover: 3,
    scenes: [
      { text: "Au fond de l'océan vivait une grande baleine bleue qui rêvait de chanter.", art: function () { return scene('Une baleine au fond de la mer', grad(SEA[0], SEA[1]), [it('<path d="M0 262 Q120 240 240 258 T400 250 V300 H0Z" fill="#E9CF94"/>'), it(weed(40, 262, '#2E9E6A') + weed(360, 258, '#2E9E6A')), whale(105, 150, .95), bubbles([[300, 90, 8], [320, 60, 5], [285, 55, 4]])]); } },
      { text: "Mais quand elle ouvrait la bouche, il ne sortait qu'une toute petite bulle : plop !", art: function () { return scene('Une bulle qui fait plop', grad(SEA[0], SEA[1]), [it('<path d="M0 262 Q120 240 240 258 T400 250 V300 H0Z" fill="#E9CF94"/>'), it(weed(40, 262, '#2E9E6A') + weed(360, 258, '#2E9E6A')), whale(60, 160, .95, true), bubbles([[285, 140, 5], [300, 120, 7]]), plop(335, 90)]); } },
      { text: "Un petit poisson jaune lui dit : respire un grand coup, et laisse sortir ta joie !", art: function () { return scene('Un poisson jaune parle à la baleine', grad(SEA[0], SEA[1]), [it('<path d="M0 262 Q120 240 240 258 T400 250 V300 H0Z" fill="#E9CF94"/>'), it(weed(40, 262, '#2E9E6A') + weed(360, 258, '#2E9E6A')), whale(40, 170, .9), fish(300, 95, 1.2), bubbles([[250, 70, 6], [268, 52, 4], [340, 60, 7]])]); } },
      { text: "La baleine chanta si fort que toutes les étoiles de mer se mirent à danser.", art: function () { return scene('La baleine chante, les étoiles de mer dansent', grad(SEA[0], SEA[1]), [it('<path d="M0 262 Q120 240 240 258 T400 250 V300 H0Z" fill="#E9CF94"/>'), it(weed(30, 262, '#2E9E6A') + weed(372, 258, '#2E9E6A')), whale(30, 170, .9, true), it(note(250, 100, '#FFF3B0') + note(285, 70, '#FFC93C') + note(320, 105, '#fff') + note(355, 60, '#FF9FB5')), starfish(255, 250, 1.1), starfish(305, 238, .9), starfish(350, 252, 1.2)]); } }
    ]
  },
  {
    title: 'Le jardin des escargots', cover: 3,
    scenes: [
      { text: "Dans le jardin, après la pluie, un petit escargot sortit de sa coquille.", art: function () { return scene('Un escargot après la pluie', grad(DAY[0], DAY[1]), [sun(60, 55, 24, '#FFD23F'), rainbow(300, 150), cloud(120, 60, 1), it(grass('#7CC36A')), it('<ellipse cx="150" cy="268" rx="70" ry="10" fill="#8FD0F0"/>'), tufts([[40, 262], [360, 255], [250, 270]], '#4E9E50'), snail(170, 258, 1)]); } },
      { text: "Il rencontra une coccinelle qui lui demanda : où vas-tu si doucement ?", art: function () { return scene('Une coccinelle parle à l’escargot', grad(DAY[0], DAY[1]), [sun(60, 55, 24, '#FFD23F'), cloud(240, 50, .9), it(grass('#7CC36A')), tufts([[40, 262], [360, 255]], '#4E9E50'), it('<ellipse cx="290" cy="215" rx="62" ry="22" fill="#3C9A4A" transform="rotate(-12 290 215)"/><path d="M235 224 Q290 205 345 200" stroke="#2C7A3A" stroke-width="3" fill="none"/>'), ladybug(285, 188, 1.2), snail(130, 258, 1)]); } },
      { text: "Je vais voir le grand tournesol, répondit l'escargot. Il me faudra toute la journée !", art: function () { return scene('Le grand tournesol au loin', grad(DAY[0], DAY[1]), [sun(60, 55, 24, '#FFD23F'), cloud(180, 60, 1), it(grass('#7CC36A')), tufts([[40, 265], [190, 270]], '#4E9E50'), it('<path d="M80 262 Q150 245 230 258 T310 255" fill="none" stroke="#5D8F44" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>'), sunflower(335, 256, 1), snail(70, 258, .85)]); } },
      { text: "Au coucher du soleil, il arriva enfin, et le tournesol lui fit un grand sourire.", art: function () { return scene('L’escargot arrive devant le tournesol qui sourit', grad('#FFB36B', '#FFE7A8'), [sun(60, 215, 44, '#FF8A3D'), cloud(250, 50, .9), it(grass('#6FB25F')), tufts([[40, 265], [200, 272]], '#3F8A45'), sunflower(285, 262, 1.15, true), snail(120, 262, .95)]); } }
    ]
  }
];

/* ---------- Histoire : l'Europe ---------- */
var FL = {
  uk: [90, 60, '<rect width="90" height="60" fill="#012169"/><path d="M0 0L90 60M90 0L0 60" stroke="#fff" stroke-width="12"/><path d="M0 0L90 60M90 0L0 60" stroke="#C8102E" stroke-width="4"/><path d="M45 0V60M0 30H90" stroke="#fff" stroke-width="20"/><path d="M45 0V60M0 30H90" stroke="#C8102E" stroke-width="12"/>'],
  ie: [90, 60, '<rect width="30" height="60" fill="#169B62"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#FF883E"/>'],
  is: [90, 60, '<rect width="90" height="60" fill="#02529C"/><path d="M30 0V60M0 30H90" stroke="#fff" stroke-width="16"/><path d="M30 0V60M0 30H90" stroke="#DC1E35" stroke-width="8"/>'],
  no: [90, 60, '<rect width="90" height="60" fill="#BA0C2F"/><path d="M30 0V60M0 30H90" stroke="#fff" stroke-width="18"/><path d="M30 0V60M0 30H90" stroke="#00205B" stroke-width="9"/>'],
  dk: [90, 60, '<rect width="90" height="60" fill="#C8102E"/><path d="M30 0V60M0 30H90" stroke="#fff" stroke-width="10"/>'],
  se: [90, 60, '<rect width="90" height="60" fill="#006AA7"/><path d="M30 0V60M0 30H90" stroke="#FECC02" stroke-width="10"/>'],
  fi: [90, 60, '<rect width="90" height="60" fill="#fff"/><path d="M30 0V60M0 30H90" stroke="#003580" stroke-width="14"/>'],
  de: [90, 60, '<rect width="90" height="20" fill="#000"/><rect y="20" width="90" height="20" fill="#DD0000"/><rect y="40" width="90" height="20" fill="#FFCE00"/>'],
  ch: [60, 60, '<rect width="60" height="60" fill="#DA291C"/><path d="M30 12V48M12 30H48" stroke="#fff" stroke-width="12"/>'],
  fr: [90, 60, '<rect width="30" height="60" fill="#0055A4"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#EF4135"/>'],
  it: [90, 60, '<rect width="30" height="60" fill="#009246"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#CE2B37"/>']
};
FL.pl = [90, 60, '<rect width="90" height="30" fill="#fff"/><rect y="30" width="90" height="30" fill="#DC143C"/>'];
FL.be = [90, 60, '<rect width="30" height="60" fill="#000"/><rect x="30" width="30" height="60" fill="#FDDA24"/><rect x="60" width="30" height="60" fill="#EF3340"/>'];
FL.es = [90, 60, '<rect width="90" height="60" fill="#AA151B"/><rect y="15" width="90" height="30" fill="#F1BF00"/><rect x="22" y="23" width="9" height="14" rx="2" fill="#AA151B" opacity=".85"/>'];
FL.gr = [90, 60, (function () { var t = ''; for (var i = 0; i < 9; i++) t += '<rect y="' + (i * 60 / 9).toFixed(2) + '" width="90" height="' + (60 / 9 + .05).toFixed(2) + '" fill="' + (i % 2 ? '#fff' : '#0D5EAF') + '"/>'; return t + '<rect width="33.4" height="33.4" fill="#0D5EAF"/><rect x="13.3" width="6.7" height="33.4" fill="#fff"/><rect y="13.3" width="33.4" height="6.7" fill="#fff"/>'; })()];
function flagArt(code, x, y, w) {
  var f = FL[code], h = w * f[1] / f[0];
  return '<g transform="translate(' + x + ' ' + y + ')"><rect x="6" y="7" width="' + w + '" height="' + h + '" rx="6" fill="#14284B" opacity=".22"/>' +
    '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + f[0] + ' ' + f[1] + '">' + f[2] + '</svg>' +
    '<rect width="' + w + '" height="' + h + '" rx="3" fill="none" stroke="#14284B" stroke-width="3"/></g>';
}
var FONT = 'font-family="Fredoka, Trebuchet MS, sans-serif" font-weight="700"';
function label(x, y, txt, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" ' + FONT + ' font-size="' + size + '" fill="' + (fill || '#14284B') + '">' + txt + '</text>'; }
function flagScene(code, name, c1, c2) {
  var w = code === 'ch' ? 160 : 240;
  return function () {
    return scene('Drapeau : ' + name, grad(c1, c2), [
      it('<path d="M0 262 Q110 236 220 256 T400 246 V300 H0Z" fill="#fff" opacity=".5"/>'),
      it('<rect x="58" y="36" width="8" height="206" rx="4" fill="#8A6B4A"/><circle cx="62" cy="34" r="7" fill="#FFC93C"/>'),
      it(flagArt(code, 66, 46, w)),
      it('<rect x="90" y="238" width="220" height="44" rx="22" fill="#14284B"/>' + label(200, 269, name, 24, '#fff'))
    ]);
  };
}
function flagTile(code) {
  return function () {
    var w = code === 'ch' ? 190 : 300, x = code === 'ch' ? 105 : 50, y = code === 'ch' ? 50 : 40;
    return '<svg viewBox="0 0 400 300" role="img" aria-label="Drapeau"><rect width="400" height="300" fill="#DCEBFA"/>' + flagArt(code, x, y, w) + '</svg>';
  };
}
var SKY = ['#A9D6F5', '#EAF4FB'], WARM = ['#FFE8B8', '#FFF6DC'];
var FONTLESS = '';
function waves(y, c, o) { return '<path d="M0 ' + y + ' q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="' + c + '" stroke-opacity="' + (o || .6) + '" stroke-width="3"/>'; }
function house(x, y, w, h, c, roof) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/><path d="M' + (x - 4) + ' ' + y + ' L' + (x + w / 2) + ' ' + (y - w * .5) + ' L' + (x + w + 4) + ' ' + y + 'Z" fill="' + (roof || '#5A3B2E') + '"/>' +
    '<rect x="' + (x + w * .2) + '" y="' + (y + h * .2) + '" width="' + (w * .22) + '" height="' + (h * .22) + '" fill="#FFF8E1"/><rect x="' + (x + w * .58) + '" y="' + (y + h * .2) + '" width="' + (w * .22) + '" height="' + (h * .22) + '" fill="#FFF8E1"/>' +
    '<rect x="' + (x + w * .4) + '" y="' + (y + h * .6) + '" width="' + (w * .2) + '" height="' + (h * .4) + '" fill="#5A3B2E"/>';
}
function fir(x, y, s, c) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-4" y="-6" width="8" height="12" fill="#5A3B2E"/><path d="M-22 -4 L0 -40 L22 -4Z" fill="' + c + '"/><path d="M-18 -26 L0 -62 L18 -26Z" fill="' + c + '"/><path d="M-13 -48 L0 -80 L13 -48Z" fill="' + c + '"/></g>';
}
function bike(x, y, s, c) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle cx="-26" cy="0" r="16" fill="none" stroke="#14284B" stroke-width="4"/><circle cx="26" cy="0" r="16" fill="none" stroke="#14284B" stroke-width="4"/>' +
    '<path d="M-26 0 L-4 -26 L22 -26 L26 0 M-4 -26 L-8 0 L10 0 L22 -26" fill="none" stroke="#14284B" stroke-width="3.5" stroke-linejoin="round"/><path d="M22 -26 L20 -38 H30" fill="none" stroke="#14284B" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M-8 -30 L4 -58 M6 -54 L28 -40 M-8 -30 L8 -10 L4 0" fill="none" stroke="' + c + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="-70" r="10" fill="#F2C9A0"/><path d="M-4 -74 Q6 -88 16 -74Z" fill="#14284B"/></g>';
}

/* Royaume-Uni */
function bigBenArt() {
  var win = ''; for (var i = 0; i < 11; i++) win += '<rect x="' + (46 + i * 29) + '" y="242" width="13" height="24" rx="6.5" fill="#8A6B3A"/>';
  return scene('Big Ben', grad(SKY[0], SKY[1]), [
    cloud(40, 60, .9), cloud(290, 50, .8),
    it('<rect x="30" y="228" width="340" height="52" fill="#C9A56A"/>' + win),
    it('<path d="M166 92 L200 20 L234 92Z" fill="#5F7A8A"/><circle cx="200" cy="16" r="5" fill="#FFC93C"/><rect x="164" y="90" width="72" height="14" fill="#B8923F"/><rect x="170" y="104" width="60" height="126" fill="#D9B26F"/><rect x="172" y="104" width="56" height="56" fill="#E6C487"/><circle cx="200" cy="132" r="23" fill="#FFF8E1" stroke="#8A6B3A" stroke-width="4"/><path d="M200 132 V116 M200 132 L212 138" stroke="#14284B" stroke-width="3.5" stroke-linecap="round"/><path d="M184 176 V226 M200 176 V226 M216 176 V226" stroke="#B8923F" stroke-width="3"/>'),
    it('<g fill="none" stroke="#14284B" stroke-width="4" stroke-linecap="round"><path d="M244 112 q14 20 0 40"/><path d="M258 100 q26 32 0 64"/><path d="M156 112 q-14 20 0 40"/><path d="M142 100 q-26 32 0 64"/></g>' + label(320, 140, '6 km', 30))
  ]);
}
function nationsArt() {
  function card(x, y, name, icon) { return it('<rect x="' + x + '" y="' + y + '" width="160" height="112" rx="18" fill="#fff" stroke="#14284B" stroke-width="3"/><g transform="translate(' + (x + 80) + ' ' + (y + 46) + ')">' + icon + '</g>' + label(x + 80, y + 100, name, 18)); }
  var rose = '<circle r="26" fill="#E63946"/><circle r="17" fill="none" stroke="#9E1B25" stroke-width="3"/><circle r="8" fill="none" stroke="#9E1B25" stroke-width="3"/>';
  var thistle = '<path d="M-18 -8 L-12 -30 L-6 -12 L0 -34 L6 -12 L12 -30 L18 -8Z" fill="#B565D8"/><path d="M-20 -8 H20 Q18 12 0 18 Q-18 12 -20 -8Z" fill="#6FB25F"/>';
  var daff = ''; for (var k = 0; k < 6; k++) daff += '<ellipse cx="0" cy="-16" rx="8" ry="13" fill="#FFD23F" transform="rotate(' + (k * 60) + ')"/>';
  daff += '<circle r="10" fill="#FF9F1C"/>';
  var clover = '<circle cx="-10" cy="-6" r="11" fill="#2FA84F"/><circle cx="10" cy="-6" r="11" fill="#2FA84F"/><circle cx="0" cy="-18" r="11" fill="#2FA84F"/><path d="M0 -4 Q4 14 12 22" fill="none" stroke="#2FA84F" stroke-width="5" stroke-linecap="round"/>';
  return scene('Les 4 pays du Royaume-Uni', grad('#CFE8FF', '#EAF5FF'), [
    card(30, 24, 'Angleterre', rose), card(210, 24, 'Écosse', thistle), card(30, 156, 'Pays de Galles', daff), card(210, 156, 'Irlande du Nord', clover)
  ]);
}
function fishChipsArt() {
  var fries = '', cols = ['#FFD23F', '#F7C531', '#FFDE63'], ang = [-24, -14, -5, 5, 14, 24, -9, 11];
  for (var i = 0; i < 8; i++) { var x = 132 + i * 19; fries += '<rect x="' + x + '" y="96" width="15" height="84" rx="6" fill="' + cols[i % 3] + '" transform="rotate(' + ang[i] + ' ' + (x + 7) + ' 180)"/>'; }
  return scene('Du fish and chips', grad(WARM[0], WARM[1]), [
    it(fries),
    it('<path d="M120 172 H280 L262 276 H138Z" fill="#F4EFE0" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M146 198 H254 M150 216 H246 M154 234 H240" stroke="#B9B2A0" stroke-width="5" stroke-linecap="round"/>'),
    it('<g transform="translate(200 160) rotate(-8)"><path d="M-66 0 L-96 -22 L-96 22Z" fill="#D88A24"/><ellipse rx="74" ry="26" fill="#E3A13C"/><path d="M-40 -10 q10 10 0 20 M-20 -14 q10 14 0 28 M0 -14 q10 14 0 28" fill="none" stroke="#C07A1E" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="-6" r="5" fill="#14284B"/><circle cx="48" cy="-8" r="1.8" fill="#fff"/><path d="M54 8 q8 4 14 -2" fill="none" stroke="#7A4A12" stroke-width="3" stroke-linecap="round"/></g>'),
    it('<g transform="translate(318 252)"><path d="M-26 0 A26 26 0 0 1 26 0Z" fill="#FFE45C"/><path d="M-26 0 A26 26 0 0 1 26 0" fill="none" stroke="#E6C418" stroke-width="4"/><path d="M0 0 V-24 M-14 0 L-12 -20 M14 0 L12 -20" stroke="#E6C418" stroke-width="2"/></g>')
  ]);
}
/* Irlande */
/* Islande */
function icelandArt() {
  var fl = [[40, 40, 3], [100, 100, 2.5], [330, 30, 3], [370, 110, 2.5], [260, 150, 2], [60, 170, 2.5], [300, 200, 2]];
  return scene('Un volcan en Islande', grad('#9CC7EE', '#E8F3FB'), [
    it('<path d="M0 100 Q60 40 140 90" fill="none" stroke="#6EE7B7" stroke-width="10" stroke-opacity=".6" stroke-linecap="round"/><path d="M220 70 Q300 10 400 76" fill="none" stroke="#A78BFA" stroke-width="10" stroke-opacity=".5" stroke-linecap="round"/>'),
    it('<path d="M90 252 L186 84 L222 84 L330 252Z" fill="#5A4A5E"/><path d="M174 108 L186 84 L222 84 L234 110 L218 100 L206 114 L192 100Z" fill="#fff"/><path d="M204 86 q-8 40 -28 70 q14 -6 20 20 q10 -40 8 -90Z" fill="#FF6B35"/><path d="M214 86 q10 30 24 62 q-12 -6 -14 14 q-14 -40 -10 -76Z" fill="#FF9F1C"/>'),
    it('<g fill="#B8B8C8" opacity=".9"><circle cx="206" cy="64" r="16"/><circle cx="228" cy="50" r="20"/><circle cx="198" cy="42" r="12"/></g>'),
    it('<path d="M0 252 Q120 228 220 250 T400 240 V300 H0Z" fill="#fff"/><path d="M0 278 Q140 260 260 276 T400 270 V300 H0Z" fill="#E1EEF8"/>'),
    it(fl.map(function (s) { return sparkle(s[0], s[1], s[2]).replace('#FFF3B0', '#fff'); }).join('')),
    it('<rect x="344" y="168" width="14" height="66" rx="7" fill="#fff" stroke="#14284B" stroke-width="3"/><circle cx="351" cy="240" r="12" fill="#4D96FF" stroke="#14284B" stroke-width="3"/><rect x="348" y="208" width="6" height="30" fill="#4D96FF"/>')
  ]);
}
/* Norvège */
function norwayHousesArt() {
  var cols = ['#E63946', '#F4A261', '#FFD23F', '#2A9D8F', '#4D96FF'], hs = '', xs = [24, 88, 152, 218, 284], hh = [70, 84, 66, 78, 72];
  for (var i = 0; i < 5; i++) hs += house(xs[i], 222 - hh[i], 58, hh[i], cols[i]);
  return scene('Des maisons colorées en Norvège', grad('#BFE3FF', '#F2F9FF'), [
    cloud(40, 50, .8), cloud(300, 40, .7),
    it('<path d="M0 150 L70 80 L130 140 L200 70 L270 140 L330 90 L400 150V230H0Z" fill="#8FA7C2"/><path d="M70 80 L84 94 L70 90 L58 96Z M200 70 L214 84 L200 80 L186 86Z M330 90 L344 104 L330 100 L318 106Z" fill="#fff"/>'),
    it('<rect y="222" width="400" height="78" fill="#3E9BD8"/>' + waves(244, '#fff', .55) + waves(272, '#fff', .35)),
    it(hs)
  ]);
}
function fjordArt() {
  return scene('Un fjord norvégien', grad('#CFE9FF', '#EAF6FF'), [
    sun(330, 52, 20, '#FFD23F'),
    it('<path d="M120 150 L170 104 L200 128 L240 98 L290 150Z" fill="#A9BED2"/>'),
    it('<path d="M150 150 L250 150 L400 300 L0 300Z" fill="#3E9BD8"/>' + '<path d="M170 170 H230 M150 200 H250 M120 236 H280 M80 270 H320" stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>'),
    it('<path d="M0 20 L40 60 L80 44 L150 150 L30 300 L0 300Z" fill="#5C6B7A"/><path d="M22 40 L40 60 L60 52 L52 38Z" fill="#fff"/><path d="M0 214 L70 190 L40 260Z" fill="#2F6B4A"/>'),
    it('<path d="M400 10 L350 56 L320 40 L250 150 L370 300 L400 300Z" fill="#4E5E6E"/><path d="M372 30 L350 56 L322 42 L338 24Z" fill="#fff"/><path d="M400 214 L330 190 L360 260Z" fill="#2F6B4A"/>'),
    it('<path d="M170 232 h60 l-8 16 h-44Z" fill="#E63946"/><rect x="198" y="210" width="5" height="22" fill="#14284B"/><path d="M203 212 l22 12 h-22Z" fill="#fff"/>')
  ]);
}
/* Danemark */
function cyclistsArt() {
  var cols = ['#E63946', '#F4A261', '#FFD23F', '#2A9D8F', '#4D96FF'], hs = '', xs = [10, 78, 146, 214, 282], hh = [60, 74, 56, 68, 62];
  for (var i = 0; i < 5; i++) hs += house(xs[i], 186 - hh[i], 56, hh[i], cols[i]);
  return scene('Des cyclistes au Danemark', grad('#BFE3FF', '#F2F9FF'), [
    cloud(300, 40, .8),
    it(hs + '<rect x="338" y="124" width="56" height="62" fill="#4D96FF"/>'),
    it('<rect y="190" width="400" height="110" fill="#8E9AAF"/><path d="M0 245 H400" stroke="#fff" stroke-width="4" stroke-dasharray="26 18"/>'),
    it(bike(80, 262, 1, '#E63946')), it(bike(200, 270, 1.05, '#4D96FF')), it(bike(320, 258, .95, '#FFC93C'))
  ]);
}
/* Suède */
/* Finlande */
/* Allemagne */
function coasterArt() {
  var path = 'M0 230 C60 120 100 120 140 230 S220 60 260 200 S340 100 400 180';
  return scene('Des montagnes russes', grad('#7FC8F8', '#F3F9E2'), [
    cloud(40, 50, .8), cloud(290, 40, .7),
    it('<rect y="262" width="400" height="38" fill="#7CC36A"/>'),
    it('<path d="' + path + '" fill="none" stroke="#5B3A29" stroke-width="12" stroke-dasharray="2 9"/><path d="' + path + '" fill="none" stroke="#E63946" stroke-width="5" stroke-linecap="round"/>'),
    it('<g transform="translate(78 138)"><rect x="-26" y="-6" width="52" height="18" rx="7" fill="#FFC93C"/><circle cx="-10" cy="-18" r="9" fill="#F2C9A0"/><circle cx="12" cy="-18" r="9" fill="#F2C9A0"/><path d="M-18 -8 L-24 -34 M20 -8 L26 -34" stroke="#4D96FF" stroke-width="5" stroke-linecap="round"/></g>'),
    it('<ellipse cx="190" cy="52" rx="64" ry="24" fill="#fff" stroke="#14284B" stroke-width="3"/><path d="M160 72 l-6 14 l18 -10Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>' + label(190, 60, 'Wouhou !', 22))
  ]);
}
function blackForestArt() {
  var t = '', xs = [20, 70, 120, 170, 225, 280, 335, 380], ys = [250, 270, 246, 274, 252, 272, 248, 268], cs = ['#0F3B2A', '#145238', '#0F3B2A', '#1A6445'];
  for (var i = 0; i < 8; i++) t += fir(xs[i], ys[i], 1.5 + (i % 3) * .2, cs[i % 4]);
  return scene('La Forêt-Noire et un soldat romain qui a peur', grad('#0B1F1A', '#1F4D3A'), [
    moon(330, 50, 22),
    it('<path d="M0 200 Q100 170 200 195 T400 185 V300 H0Z" fill="#0A2A20" opacity=".8"/>'),
    it(t),
    it('<g fill="#FFE08A"><circle cx="110" cy="150" r="6"/><circle cx="126" cy="150" r="6"/><circle cx="276" cy="130" r="6"/><circle cx="292" cy="130" r="6"/></g><g fill="#14284B"><circle cx="110" cy="150" r="2.6"/><circle cx="126" cy="150" r="2.6"/><circle cx="276" cy="130" r="2.6"/><circle cx="292" cy="130" r="2.6"/></g>'),
    it('<g transform="translate(200 270)"><rect x="-18" y="-58" width="36" height="48" rx="8" fill="#B5523B"/><rect x="-14" y="-12" width="10" height="16" fill="#8A6B4A"/><rect x="4" y="-12" width="10" height="16" fill="#8A6B4A"/><circle cx="0" cy="-74" r="16" fill="#F2C9A0"/><path d="M-17 -76 Q-17 -98 0 -98 Q17 -98 17 -76Z" fill="#C0C7D0"/><path d="M-4 -98 Q0 -112 4 -98Z M-8 -112 H8" fill="#D62828" stroke="#D62828" stroke-width="3" stroke-linejoin="round"/><circle cx="-6" cy="-72" r="4" fill="#fff"/><circle cx="6" cy="-72" r="4" fill="#fff"/><circle cx="-6" cy="-72" r="1.8" fill="#14284B"/><circle cx="6" cy="-72" r="1.8" fill="#14284B"/><ellipse cx="0" cy="-62" rx="3.5" ry="4.5" fill="#14284B"/><rect x="-44" y="-62" width="22" height="34" rx="6" fill="#D62828" stroke="#FFC93C" stroke-width="3"/></g>')
  ]);
}
/* Suisse */
/* France */
function montBlancArt() {
  return scene('Le Mont Blanc', grad('#9CC7EE', '#EAF4FB'), [
    sun(70, 56, 22, '#FFD23F'), cloud(280, 40, .6),
    it('<path d="M50 270 L150 150 L190 160 L240 52 L300 140 L330 156 L390 270Z" fill="#6F86A8"/><path d="M240 52 L220 96 L238 90 L252 106 L268 90 L284 112 L300 140 L276 126 L260 134 L244 120 L226 130 L212 110Z" fill="#fff"/>'),
    it('<path d="M0 262 Q120 238 240 258 T400 250 V300 H0Z" fill="#6FB25F"/>'),
    it('<path d="M350 56 V262" stroke="#14284B" stroke-width="4" stroke-linecap="round"/><path d="M340 70 L350 54 L360 70 M340 248 L350 264 L360 248" fill="none" stroke="#14284B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + label(350, 170, '4 807 m', 22).replace('text-anchor="middle"', 'text-anchor="end" transform="translate(-14 0)"'))
  ]);
}
function eiffelArt() {
  return scene('La tour Eiffel', grad('#FFC8A8', '#FFEBD6'), [
    cloud(40, 70, .8), cloud(300, 60, .7),
    it('<rect y="268" width="400" height="32" fill="#8FBF7A"/>'),
    it('<path d="M200 36 L192 96 L180 170 L160 270 L178 270 L190 208 Q200 192 210 208 L222 270 L240 270 L220 170 L208 96Z" fill="#5C4A3A"/><rect x="174" y="166" width="52" height="8" fill="#5C4A3A"/><rect x="186" y="92" width="28" height="6" fill="#5C4A3A"/><path d="M200 36 V18" stroke="#5C4A3A" stroke-width="3"/><path d="M186 120 L214 150 M214 120 L186 150 M178 190 L222 230 M222 190 L178 230" stroke="#7A6652" stroke-width="2.5"/>'),
    it(label(300, 150, '330 m', 28)),
    it('<g transform="translate(86 112) scale(1.2)"><ellipse rx="34" ry="9" fill="#fff" stroke="#14284B" stroke-width="3"/><path d="M-6 -2 L-20 -22 H-6 L12 -2Z" fill="#E63946" stroke="#14284B" stroke-width="2.5" stroke-linejoin="round"/><path d="M-26 -4 L-34 -16 H-24 L-18 -4Z" fill="#E63946" stroke="#14284B" stroke-width="2.5" stroke-linejoin="round"/><circle cx="18" cy="-1" r="2.5" fill="#14284B"/><circle cx="8" cy="-1" r="2.5" fill="#14284B"/></g>')
  ]);
}
/* Italie */
function italyFoodArt() {
  var pasta = '<path d="M-34 0 A34 26 0 0 0 34 0Z" fill="#fff" stroke="#14284B" stroke-width="3"/><path d="M-26 -2 q6 -22 12 -2 q6 -22 12 -2 q6 -22 12 -2 q6 -22 12 -2" fill="none" stroke="#F4C95D" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-14" r="8" fill="#D62828"/>';
  var pep = [[178, 138], [210, 134], [194, 166], [190, 196]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#C8302B"/>'; }).join('');
  return scene('Des pâtes, une pizza et une glace', grad('#FFE9C7', '#FFF6E4'), [
    it('<g transform="translate(78 216)">' + pasta + '</g>'),
    it('<path d="M150 120 Q200 96 250 120 L200 252Z" fill="#FFD27A" stroke="#E3A857" stroke-width="3"/><path d="M148 120 Q200 94 252 120" fill="none" stroke="#E3A857" stroke-width="12" stroke-linecap="round"/>' + pep),
    it('<path d="M286 196 H334 L310 262Z" fill="#E0A458"/><path d="M294 210 L316 204 M300 228 L322 220" stroke="#B87A32" stroke-width="3"/><circle cx="310" cy="186" r="24" fill="#FF9FB5"/><circle cx="310" cy="160" r="21" fill="#8FE3C0"/><circle cx="310" cy="140" r="6" fill="#D62828"/>'),
    it('<rect y="262" width="400" height="38" fill="#F4D9A6"/>')
  ]);
}
function pizzaArt() {
  var moz = [[160, 130, 18], [226, 120, 18], [250, 170, 17], [196, 190, 19], [150, 190, 16], [208, 156, 14]].map(function (m) { return '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="' + m[2] + '" fill="#FFF8EA"/>'; }).join('');
  var leaf = [[180, 156], [236, 144], [168, 214], [238, 200]].map(function (l) { return '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="10" ry="6" fill="#2FA84F" transform="rotate(-30 ' + l[0] + ' ' + l[1] + ')"/>'; }).join('');
  return scene('La pizza Margherita', grad('#FFE9C7', '#FFF6E4'), [
    it('<circle cx="200" cy="158" r="104" fill="#E3A857"/><circle cx="200" cy="158" r="90" fill="#D62828"/>'),
    it(moz), it(leaf),
    it('<g transform="translate(60 52)"><path d="M-22 18 L-26 -8 L-12 4 L0 -14 L12 4 L26 -8 L22 18Z" fill="#FFC93C" stroke="#C9971A" stroke-width="2.5" stroke-linejoin="round"/><rect x="-22" y="18" width="44" height="8" rx="3" fill="#E63946"/></g>'),
    it('<rect x="296" y="220" width="30" height="48" fill="#009246"/><rect x="326" y="220" width="30" height="48" fill="#fff" stroke="#14284B" stroke-width="2"/><rect x="356" y="220" width="30" height="48" fill="#CE2B37"/><rect x="296" y="220" width="90" height="48" fill="none" stroke="#14284B" stroke-width="3"/>')
  ]);
}
function colosseumArt() {
  var arches = '';
  for (var r = 0; r < 3; r++) for (var i = 0; i < 9; i++) arches += '<rect x="' + (62 + i * 31) + '" y="' + (112 + r * 46) + '" width="17" height="34" rx="8.5" fill="#8F6B3E"/>';
  return scene('Le Colisée', grad('#FFD8A8', '#FFE9CC'), [
    sun(340, 56, 20, '#FF9F1C'),
    it('<rect x="40" y="96" width="320" height="168" fill="#D9B88A"/><rect x="40" y="96" width="320" height="8" fill="#C79E68"/>' + arches),
    it('<path d="M270 86 L360 86 L360 140 L340 124 L322 134 L300 110 L280 114Z" fill="#FFD8A8"/>'),
    it('<rect y="262" width="400" height="38" fill="#CDB88E"/><g transform="translate(200 284)"><rect x="-12" y="-26" width="24" height="24" rx="6" fill="#B5523B"/><circle cx="0" cy="-36" r="11" fill="#F2C9A0"/><path d="M-12 -38 Q-12 -54 0 -54 Q12 -54 12 -38Z" fill="#C0C7D0"/><path d="M-3 -54 L0 -64 L3 -54Z" fill="#D62828"/></g>')
  ]);
}
/* Fin */
function finArt() {
  var codes = ['uk', 'is', 'dk', 'no', 'pl', 'de', 'be', 'fr', 'es', 'it', 'gr'], out = [];
  codes.forEach(function (c, i) {
    var row = i < 6 ? 0 : 1, col = i < 6 ? i : i - 6, w = 56;
    var x = (row ? 44 : 12) + col * 64, y = row ? 196 : 112;
    out.push(it('<rect x="' + (x + w / 2 - 2) + '" y="' + (y - 14) + '" width="4" height="14" fill="#8A6B4A"/>' + flagArt(c, x, y, w)));
  });
  return scene('Tous les drapeaux visités', grad('#BFE3F7', '#EAF6FB'), [
    it(label(200, 84, 'Fin', 64)),
    it('<path d="M0 98 H400 M0 182 H400" stroke="#14284B" stroke-width="3"/>')
  ].concat(out));
}
function coverArt() {
  var cs = [['uk', 30, 36, -8], ['fr', 150, 28, 5], ['de', 270, 40, -5], ['it', 36, 150, 6], ['no', 156, 160, -6], ['dk', 276, 148, 8]], g = '';
  cs.forEach(function (c) { g += '<g transform="rotate(' + c[3] + ' ' + (c[1] + 50) + ' ' + (c[2] + 33) + ')">' + flagArt(c[0], c[1], c[2], 100) + '</g>'; });
  return scene('Plein de drapeaux d’Europe', grad('#4D96FF', '#1F5FBF'), [sparkle(20, 20, 3), sparkle(380, 270, 3), sparkle(350, 20, 2.5), it(g)]);
}


/* nouveaux dessins : Europe */
function europeIntroArt() {
  return scene('La Terre et ses 7 continents', grad('#0B1F4D', '#1F3F8F'), [
    stars([[40, 40, 3], [350, 50, 3], [60, 250, 2.5], [340, 240, 3], [200, 24, 2]]),
    it('<circle cx="200" cy="146" r="98" fill="#3E9BD8" stroke="#14284B" stroke-width="4"/>'),
    it('<path d="M150 88 q30 -22 62 -8 q20 22 -6 42 q-30 14 -58 -4Z M214 150 q42 -10 58 22 q-4 42 -38 52 q-28 -32 -20 -74Z M134 164 q22 -6 36 10 q-6 28 -28 32 q-16 -18 -8 -42Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="3"/>'),
    it(label(182, 112, 'Europe', 22, '#fff')),
    it(label(200, 280, '7 continents', 30, '#fff'))
  ]);
}
function saltMineArt(withLabels) {
  var parts = [
    it('<path d="M0 0 H400 V74 Q200 24 0 74Z" fill="#DDE5EE" stroke="#14284B" stroke-width="3"/><path d="M60 40 l14 24 l14 -24 M300 36 l12 22 l12 -22" fill="none" stroke="#B9C7D8" stroke-width="3" stroke-linejoin="round"/>'),
    it('<path d="M0 74 V250 M400 74 V250" stroke="#14284B" stroke-width="3"/><path d="M0 250 H400 V300 H0Z" fill="#F4F7FB" stroke="#14284B" stroke-width="3"/>'),
    it('<path d="M30 250 l18 -44 l16 44Z M330 250 l16 -52 l20 52Z M70 250 l14 -26 l12 26Z" fill="#fff" stroke="#9FB3CC" stroke-width="3" stroke-linejoin="round"/>'),
    it('<path d="M200 38 V92" stroke="#14284B" stroke-width="3"/><g fill="#FFF3B0" stroke="#C9971A" stroke-width="3"><circle cx="200" cy="102" r="12"/><circle cx="170" cy="118" r="9"/><circle cx="230" cy="118" r="9"/></g>'),
    it(person(150, 214, '#E63946', '#F2C9A0') + person(250, 214, '#3A6FDB', '#C98E62'))
  ];
  if (withLabels) {
    parts.push(it(label(200, 40, 'Plafond', 22, '#14284B')), it(label(60, 150, 'Mur', 22, '#14284B')), it(label(340, 150, 'Mur', 22, '#14284B')), it(label(200, 282, 'Sol', 22, '#14284B')));
  } else {
    parts.push(it(label(200, 178, 'Tout est blanc !', 26, '#14284B')));
  }
  return scene('Une mine de sel toute blanche', grad('#EEF2F8', '#FFFFFF'), parts);
}
function concertArt() {
  var notes = '<g fill="#14284B"><circle cx="70" cy="64" r="6"/><rect x="74" y="34" width="3" height="30"/><circle cx="330" cy="80" r="6"/><rect x="334" y="50" width="3" height="30"/><circle cx="130" cy="40" r="5"/><rect x="134" y="14" width="3" height="26"/></g>';
  return scene('Un concert de musique classique', grad('#3B1F3A', '#7A3B4E'), [
    it('<rect x="0" y="236" width="400" height="64" fill="#5A3B1E"/><path d="M0 236 H400" stroke="#14284B" stroke-width="3"/>'),
    it('<path d="M20 0 H70 V200 H20Z M330 0 H380 V200 H330Z" fill="#A82A3C" stroke="#14284B" stroke-width="3"/>'),
    it('<g transform="translate(200 220)"><circle cx="0" cy="-60" r="12" fill="#F2C9A0"/><rect x="-14" y="-48" width="28" height="44" rx="8" fill="#14284B"/><path d="M14 -40 L46 -62" stroke="#F2F2F2" stroke-width="4" stroke-linecap="round"/></g>'),
    it(person(120, 222, '#FFD23F', '#F2C9A0') + person(150, 226, '#FF6B6B', '#C98E62') + person(250, 226, '#4D96FF', '#F2C9A0') + person(280, 222, '#6DBB5A', '#C98E62')),
    it(notes)
  ]);
}
function pianoArt() {
  var keys = '';
  for (var i = 0; i < 10; i++) keys += '<rect x="' + (110 + i * 18) + '" y="170" width="18" height="60" fill="#fff" stroke="#14284B" stroke-width="2"/>';
  for (var j = 0; j < 9; j++) if (j !== 2 && j !== 6) keys += '<rect x="' + (110 + j * 18 + 12) + '" y="170" width="12" height="36" fill="#14284B"/>';
  return scene('Beethoven au piano', grad('#E3D7F5', '#F7F1FD'), [
    it('<rect x="90" y="120" width="220" height="110" rx="10" fill="#3B2A3A" stroke="#14284B" stroke-width="3"/>'),
    it(keys),
    it('<g transform="translate(200 120)"><circle cx="0" cy="-24" r="20" fill="#F2C9A0" stroke="#14284B" stroke-width="3"/><path d="M-24 -30 q-10 -28 14 -30 q10 -16 26 -2 q22 4 8 30 q-8 -14 -22 -12 q-14 -2 -26 14Z" fill="#8A8A8A"/><circle cx="-7" cy="-24" r="2.6" fill="#14284B"/><circle cx="9" cy="-24" r="2.6" fill="#14284B"/></g>'),
    it(label(200, 275, 'Beethoven', 30, '#14284B')),
    it('<g fill="#14284B"><circle cx="50" cy="90" r="6"/><rect x="54" y="60" width="3" height="30"/><circle cx="350" cy="100" r="6"/><rect x="354" y="70" width="3" height="30"/></g>')
  ]);
}
function belgiumArt() {
  function house(x, w, h, c) {
    return '<rect x="' + x + '" y="' + (250 - h) + '" width="' + w + '" height="' + h + '" fill="' + c + '" stroke="#14284B" stroke-width="3"/><path d="M' + (x - 4) + ' ' + (250 - h) + ' L' + (x + w / 2) + ' ' + (250 - h - 36) + ' L' + (x + w + 4) + ' ' + (250 - h) + 'Z" fill="#FFD23F" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><rect x="' + (x + w / 2 - 7) + '" y="' + (250 - h + 14) + '" width="14" height="18" fill="#14284B" opacity=".5"/>';
  }
  return scene('Des belles maisons dorées en Belgique', grad('#FFE9A8', '#FFF8DC'), [
    sun(340, 56, 22, '#FFD23F'), cloud(60, 60, 1),
    it('<rect y="250" width="400" height="50" fill="#CFC3A6" stroke="#14284B" stroke-width="3"/>'),
    it(house(24, 70, 120, '#F2B8B8')), it(house(106, 84, 150, '#B8D4F2')), it(house(202, 70, 118, '#C6E8B8')), it(house(284, 84, 140, '#F2D49B')),
    it(label(200, 285, 'Bruxelles', 22))
  ]);
}
function sagradaArt() {
  function tower(x, h) {
    return '<path d="M' + (x - 12) + ' 250 L' + (x - 9) + ' ' + (250 - h) + ' L' + x + ' ' + (250 - h - 34) + ' L' + (x + 9) + ' ' + (250 - h) + ' L' + (x + 12) + ' 250Z" fill="#E3C79A" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><circle cx="' + x + '" cy="' + (250 - h - 40) + '" r="4" fill="#E63946"/>';
  }
  return scene('La Sagrada Familia à Barcelone', grad('#FFD6A8', '#FFF1DA'), [
    sun(60, 56, 22, '#FFC93C'), cloud(320, 60, .9),
    it('<rect y="250" width="400" height="50" fill="#D9C9A8" stroke="#14284B" stroke-width="3"/>'),
    it('<rect x="90" y="190" width="220" height="60" fill="#EBD5AA" stroke="#14284B" stroke-width="3"/><rect x="180" y="206" width="40" height="44" rx="20" fill="#8A6B4A"/>'),
    it(tower(110, 120) + tower(150, 150) + tower(200, 170) + tower(250, 150) + tower(290, 120)),
    it(label(200, 285, 'Barcelone', 22))
  ]);
}
function tomatinaArt() {
  function tom(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#E63946" stroke="#9B1C28" stroke-width="2.5"/><path d="M' + (x - r / 2) + ' ' + (y - r * .8) + ' l' + (r / 2) + ' ' + (r * .4) + ' l' + (r / 2) + ' ' + (-r * .4) + '" fill="none" stroke="#3C9A4A" stroke-width="3" stroke-linecap="round"/>'; }
  return scene('La Tomatina : un lancer de tomates', grad('#FFE3C2', '#FFF6E8'), [
    it('<rect y="240" width="400" height="60" fill="#E9A0A0" stroke="#14284B" stroke-width="3"/>'),
    it(person(80, 210, '#3A6FDB', '#F2C9A0') + person(130, 216, '#FFD23F', '#C98E62') + person(270, 212, '#6DBB5A', '#F2C9A0') + person(320, 218, '#FF8FA3', '#C98E62')),
    it(tom(150, 120, 16) + tom(210, 80, 18) + tom(260, 130, 14) + tom(110, 70, 12)),
    it(tom(60, 262, 14) + tom(200, 268, 16) + tom(340, 262, 14)),
    it(label(200, 40, 'Splash !', 30, '#B3242C'))
  ]);
}
function italyBootArt() {
  return scene('L’Italie, un pays en forme de botte', grad('#BFE3F7', '#EAF6FB'), [
    it(waves(40, '#fff', .5) + waves(280, '#fff', .5)),
    it('<path d="M150 30 L214 38 L240 84 L226 120 L252 150 L300 190 L330 224 L300 240 L276 214 L244 220 L246 186 L220 150 L200 176 L216 222 L226 262 L198 272 L176 224 L172 166 L150 116 L120 90Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="4" stroke-linejoin="round"/>'),
    it(label(100, 150, 'Italie', 30, '#14284B'))
  ]);
}
function pisaArt() {
  var rows = '';
  for (var i = 0; i < 6; i++) rows += '<rect x="-24" y="' + (-150 + i * 24) + '" width="48" height="4" fill="#C9BFAE"/>';
  return scene('La tour de Pise est penchée', grad('#BFE3F7', '#EAF6FB'), [
    sun(330, 56, 22, '#FFD23F'),
    it('<rect y="262" width="400" height="38" fill="#7CC36A" stroke="#14284B" stroke-width="3"/>'),
    it('<g transform="translate(190 262) rotate(8)"><rect x="-24" y="-150" width="48" height="150" fill="#F6F1E6" stroke="#14284B" stroke-width="3"/>' + rows + '<rect x="-18" y="-174" width="36" height="24" fill="#F6F1E6" stroke="#14284B" stroke-width="3"/></g>'),
    it(label(290, 150, 'Pise', 30, '#14284B'))
  ]);
}
function parthenonArt() {
  var cols = '';
  for (var i = 0; i < 6; i++) cols += '<rect x="' + (92 + i * 40) + '" y="124" width="16" height="104" fill="#F6F1E6" stroke="#14284B" stroke-width="3"/>';
  return scene('Le Parthénon à Athènes', grad('#9FD4F2', '#E3F3FD'), [
    sun(340, 54, 22, '#FFD23F'), cloud(60, 56, 1),
    it('<path d="M0 300 V250 Q100 226 200 236 T400 232 V300Z" fill="#C9B98E" stroke="#14284B" stroke-width="3"/>'),
    it('<rect x="70" y="228" width="260" height="16" fill="#F6F1E6" stroke="#14284B" stroke-width="3"/>'),
    it(cols),
    it('<path d="M72 124 L200 76 L328 124Z" fill="#F6F1E6" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><rect x="72" y="124" width="256" height="10" fill="#E3D9BF" stroke="#14284B" stroke-width="3"/>'),
    it(label(200, 280, 'Athènes', 22))
  ]);
}

function thamesArt() {
  return scene('La Tamise et un grand pont', grad('#BFE0F7', '#F3F8FB'), [
    cloud(300, 50, .8),
    it('<rect x="0" y="212" width="400" height="88" fill="#4FA3D6"/>' + waves(232, '#fff', .6) + waves(262, '#fff', .4)),
    it('<rect x="106" y="86" width="44" height="130" fill="#8FA3B8"/><path d="M104 88 L128 52 L152 88Z" fill="#5F7A8A"/><rect x="250" y="86" width="44" height="130" fill="#8FA3B8"/><path d="M248 88 L272 52 L296 88Z" fill="#5F7A8A"/><rect x="150" y="118" width="100" height="12" fill="#4D6E96"/><rect x="0" y="186" width="400" height="14" fill="#4D6E96"/><rect x="118" y="106" width="8" height="14" fill="#FFE08A"/><rect x="132" y="106" width="8" height="14" fill="#FFE08A"/><rect x="262" y="106" width="8" height="14" fill="#FFE08A"/><rect x="276" y="106" width="8" height="14" fill="#FFE08A"/><path d="M106 150 Q60 186 0 186 M294 150 Q340 186 400 186" fill="none" stroke="#4D6E96" stroke-width="4"/>'),
    it('<path d="M170 240 h70 l-10 18 h-50Z" fill="#E63946"/><rect x="198" y="216" width="6" height="24" fill="#14284B"/><path d="M204 218 l24 14 h-24Z" fill="#fff"/>'),
    it(label(200, 291, 'La Tamise', 22, '#fff'))
  ]);
}
function palaceArt() {
  var win = ''; for (var r = 0; r < 2; r++) for (var i = 0; i < 9; i++) win += '<rect x="' + (62 + i * 30) + '" y="' + (150 + r * 42) + '" width="14" height="24" rx="2" fill="#7A8CA8"/>';
  return scene('Buckingham Palace', grad('#BFE0F7', '#F3F8FB'), [
    cloud(40, 60, .8), cloud(300, 50, .7),
    it('<rect y="262" width="400" height="38" fill="#7CC36A"/><rect x="40" y="130" width="320" height="132" fill="#E9DCC0"/>' + win + '<rect x="160" y="110" width="80" height="152" fill="#F2E8D0"/><path d="M152 112 L200 78 L248 112Z" fill="#D8C9A6"/><rect x="176" y="150" width="48" height="30" rx="2" fill="#C9B88F"/><rect x="170" y="190" width="60" height="8" fill="#C9B88F"/><path d="M178 262 V214 a22 22 0 0 1 44 0 V262Z" fill="#7A8CA8"/>'),
    it('<g transform="translate(200 44)"><path d="M-22 18 L-26 -8 L-12 4 L0 -14 L12 4 L26 -8 L22 18Z" fill="#FFC93C" stroke="#C9971A" stroke-width="2.5" stroke-linejoin="round"/><rect x="-22" y="18" width="44" height="8" rx="3" fill="#E63946"/></g>'),
    it('<g transform="translate(335 270)"><rect x="-13" y="-62" width="26" height="46" rx="6" fill="#D62828"/><rect x="-11" y="-16" width="9" height="16" fill="#14284B"/><rect x="2" y="-16" width="9" height="16" fill="#14284B"/><circle cx="0" cy="-74" r="11" fill="#F2C9A0"/><path d="M-13 -78 Q-13 -102 0 -102 Q13 -102 13 -78Z" fill="#222"/></g>')
  ]);
}
function irelandArt() {
  return scene('L’Irlande, à l’ouest de la Grande-Bretagne', grad('#7CC4F0', '#CDEBFA'), [
    it('<path d="M270 36 C300 46 312 90 296 120 C322 142 332 182 302 216 C282 250 240 262 214 246 C236 226 226 206 242 186 C226 160 246 140 250 120 C244 90 250 52 270 36Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="3"/>' + waves(280, '#fff', .5)),
    it('<path d="M118 100 C150 94 172 122 166 154 C172 186 152 216 120 224 C88 228 72 196 78 166 C66 134 92 106 118 100Z" fill="#4FA848" stroke="#2F7A32" stroke-width="3"/><g transform="translate(122 164) scale(.9)"><circle cx="-10" cy="-6" r="11" fill="#fff"/><circle cx="10" cy="-6" r="11" fill="#fff"/><circle cx="0" cy="-18" r="11" fill="#fff"/><path d="M0 -4 Q4 14 12 22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>'),
    it('<path d="M246 64 H168" stroke="#14284B" stroke-width="5" stroke-linecap="round"/><path d="M180 52 L166 64 L180 76" fill="none" stroke="#14284B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + label(206, 46, 'Ouest', 22)),
    it(label(122, 252, 'Irlande', 20) + label(276, 288, 'Grande-Bretagne', 18))
  ]);
}
function copenhagenArt() {
  return scene('Copenhague sur une petite île', grad('#7CC4F0', '#BFE3F7'), [
    it(waves(60, '#fff', .5) + waves(270, '#fff', .5)),
    it('<path d="M100 160 C110 108 200 86 270 106 C330 126 322 196 280 226 C228 256 124 246 100 196Z" fill="#E9D8A6" stroke="#B89B5E" stroke-width="3"/>'),
    it(house(130, 170, 36, 34, '#E63946') + house(176, 160, 40, 44, '#FFD23F') + house(226, 168, 36, 36, '#4D96FF') + house(268, 176, 30, 28, '#2A9D8F')),
    it('<path d="M200 118 V150 M196 134 L200 106 L204 134" stroke="#5F7A8A" stroke-width="4" fill="none"/>' + fir(150, 150, .45, '#2F7A32') + fir(260, 150, .45, '#2F7A32')),
    it('<path d="M320 70 h50 l-8 14 h-34Z" fill="#E63946"/><rect x="343" y="46" width="5" height="24" fill="#14284B"/><path d="M348 48 l20 10 h-20Z" fill="#fff"/>'),
    it(label(200, 288, 'Copenhague', 22))
  ]);
}
function balticArt() {
  return scene('De la Suède à la mer Baltique', grad('#5FB3E8', '#BFE3F7'), [
    it('<path d="M30 10 C80 0 120 30 130 70 C140 110 120 140 130 180 C140 215 120 240 90 262 C60 270 40 230 50 190 C40 150 20 120 30 80Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="3"/>'),
    it('<path d="M262 220 C280 205 320 208 340 225 C350 245 320 265 290 262 C265 258 252 240 262 220Z" fill="#E9D8A6" stroke="#B89B5E" stroke-width="3"/>' + flagArt('dk', 280, 226, 40)),
    it(flagArt('se', 40, 26, 64)),
    it(waves(130, '#fff', .55) + label(260, 120, 'Mer Baltique', 22, '#fff')),
    it('<path d="M140 190 Q200 180 252 226" fill="none" stroke="#14284B" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/><path d="M180 176 h50 l-8 14 h-34Z" fill="#E63946"/><rect x="202" y="152" width="5" height="24" fill="#14284B"/><path d="M207 154 l22 12 h-22Z" fill="#fff"/>'),
    it('<path d="M360 100 V50" stroke="#14284B" stroke-width="5" stroke-linecap="round"/><path d="M348 62 L360 46 L372 62" fill="none" stroke="#14284B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + label(360, 124, 'Nord', 20))
  ]);
}
function laplandArt() {
  var tr = fir(40, 262, 1.1, '#1F6B4A') + fir(96, 270, .9, '#2A7F58') + fir(350, 266, 1.2, '#1F6B4A') + fir(310, 274, .8, '#2A7F58');
  return scene('Le père Noël en Laponie', grad('#16284F', '#3B3F7E'), [
    it('<path d="M0 90 Q90 30 190 80" fill="none" stroke="#6EE7B7" stroke-width="12" stroke-opacity=".55" stroke-linecap="round"/><path d="M180 50 Q290 0 400 70" fill="none" stroke="#C4A8FF" stroke-width="12" stroke-opacity=".5" stroke-linecap="round"/>'),
    stars([[60, 130, 2.5], [150, 40, 3], [330, 120, 2.5], [380, 40, 3], [250, 110, 2]]),
    it('<path d="M0 252 Q130 226 240 250 T400 240 V300 H0Z" fill="#fff"/>'),
    it(tr),
    it('<rect x="96" y="196" width="76" height="56" fill="#9A5B34"/><path d="M88 198 L134 160 L180 198Z" fill="#fff" stroke="#DDE8F2" stroke-width="3"/><rect x="108" y="212" width="20" height="20" fill="#FFD23F"/><rect x="144" y="222" width="16" height="30" fill="#5A3B2E"/>'),
    it('<g transform="translate(262 252)"><rect x="-26" y="-16" width="52" height="18" rx="6" fill="#14284B"/><ellipse cx="0" cy="-48" rx="26" ry="34" fill="#D62828"/><rect x="-26" y="-34" width="52" height="7" fill="#14284B"/><circle cx="0" cy="-92" r="15" fill="#F2C9A0"/><path d="M-17 -88 Q0 -62 17 -88 L17 -78 Q0 -50 -17 -78Z" fill="#fff"/><path d="M-17 -98 Q-14 -126 6 -118 L20 -98Z" fill="#D62828"/><circle cx="8" cy="-120" r="5" fill="#fff"/><circle cx="-5" cy="-94" r="2" fill="#14284B"/><circle cx="6" cy="-94" r="2" fill="#14284B"/><rect x="-44" y="-52" width="20" height="26" rx="5" fill="#FFC93C"/></g>')
  ]);
}
function tampereArt() {
  var win = ''; for (var r = 0; r < 3; r++) for (var i = 0; i < 6; i++) win += '<rect x="' + (50 + i * 34) + '" y="' + (150 + r * 30) + '" width="16" height="20" fill="#FFF3C4"/>';
  return scene('La ville de Tampere et son lac', grad('#BFE3FF', '#F6FBFF'), [
    cloud(290, 46, .8),
    it('<rect x="40" y="130" width="220" height="104" fill="#B5523B"/><rect x="40" y="124" width="220" height="10" fill="#8F3C2B"/>' + win),
    it('<rect x="290" y="60" width="26" height="176" fill="#A2472F"/><rect x="286" y="54" width="34" height="10" fill="#8F3C2B"/><rect x="332" y="100" width="22" height="136" fill="#A2472F"/><rect x="328" y="94" width="30" height="10" fill="#8F3C2B"/>'),
    it('<rect y="234" width="400" height="66" fill="#4FA3D6"/>' + waves(254, '#fff', .6) + waves(280, '#fff', .4)),
    it(fir(18, 236, .6, '#2F7A32') + fir(268, 236, .6, '#2F7A32')),
    it('<path d="M120 262 h60 l-8 14 h-44Z" fill="#E63946"/><rect x="146" y="240" width="5" height="22" fill="#14284B"/><path d="M151 242 l20 11 h-20Z" fill="#fff"/>'),
    it(label(330, 284, 'Tampere', 22, '#fff'))
  ]);
}
function lemanArt() {
  return scene('Le lac Léman et les Alpes', grad('#BFE3FF', '#F2F9FF'), [
    sun(60, 50, 20, '#FFD23F'),
    it('<path d="M0 170 L70 70 L110 120 L180 40 L250 130 L300 80 L400 170Z" fill="#8FA7C2"/><path d="M70 70 L88 96 L72 92 L58 98Z M180 40 L204 78 L186 72 L172 82 L158 70Z M300 80 L316 100 L300 96 L288 102Z" fill="#fff"/>'),
    it('<rect y="170" width="400" height="130" fill="#3E9BD8"/>' + waves(205, '#fff', .55) + waves(240, '#fff', .4)),
    it(house(250, 150, 24, 20, '#F4A261') + house(280, 146, 26, 24, '#E63946') + house(312, 152, 22, 18, '#FFD23F') + '<rect x="212" y="120" width="14" height="50" fill="#B5A58A"/><path d="M210 122 L219 100 L228 122Z" fill="#5F7A8A"/>'),
    it('<path d="M110 250 h90 l-14 20 h-62Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><rect x="154" y="190" width="5" height="60" fill="#14284B"/><path d="M158 192 L196 244 H158Z" fill="#FF6B6B"/><path d="M154 200 L120 244 H154Z" fill="#fff" stroke="#14284B" stroke-width="2"/>'),
    it(label(300, 288, 'Lac Léman', 22, '#fff'))
  ]);
}
function chamonixArt() {
  return scene('Chamonix et sa télécabine', grad('#BFE3FF', '#F2F9FF'), [
    sun(340, 50, 20, '#FFD23F'),
    it('<path d="M0 230 L90 90 L140 150 L210 60 L290 170 L340 120 L400 230Z" fill="#8FA7C2"/><path d="M90 90 L110 122 L92 116 L76 124Z M210 60 L234 100 L214 94 L196 104Z" fill="#fff"/>'),
    it('<path d="M0 232 Q120 208 240 230 T400 222 V300 H0Z" fill="#6FB25F"/>'),
    it('<path d="M0 50 L400 150" stroke="#14284B" stroke-width="3"/><path d="M200 100 V116" stroke="#14284B" stroke-width="3"/><rect x="180" y="116" width="40" height="30" rx="6" fill="#E63946" stroke="#14284B" stroke-width="3"/><rect x="186" y="122" width="12" height="14" fill="#FFF3C4"/><rect x="202" y="122" width="12" height="14" fill="#FFF3C4"/>'),
    it(fir(40, 262, 1.1, '#1F6B4A') + fir(90, 270, .9, '#2A7F58') + fir(330, 266, 1.2, '#1F6B4A') + fir(372, 274, .9, '#2A7F58'))
  ]);
}

STORIES.unshift({
  title: '1. Europe', coverArt: coverArt, mark: '?',
  tiles: ['uk', 'is', 'dk', 'no', 'pl', 'de', 'be', 'fr', 'es', 'it', 'gr'].map(flagTile),
  scenes: [
    { tile: -1, text: 'Salut ! On va faire un voyage extraordinaire à travers les 7 continents de la planète Terre. On va commencer en Europe. Let’s go !', art: europeIntroArt },

    { tile: 0, text: 'Voici le Royaume-Uni. Capitale : Londres. Langue principale : anglais. Monnaie : la livre.', art: flagScene('uk', 'Royaume-Uni', '#BFE0F7', '#EAF4FB') },
    { tile: 0, text: 'Voici Big Ben. C’est le nom de la grosse cloche de la tour de l’horloge, sur le palais de Westminster.', art: bigBenArt },
    { tile: 0, text: 'Le Royaume-Uni est divisé en 4 pays : l’Irlande du Nord, le Pays de Galles, l’Écosse et l’Angleterre.', art: nationsArt },
    { tile: 0, text: 'Voici du fish and chips, ou poisson et frites. Direction l’Islande.', art: fishChipsArt },

    { tile: 1, text: 'Bienvenue en Islande. Capitale : Reykjavik.', art: flagScene('is', 'Islande', '#C7DFF5', '#EEF6FC') },
    { tile: 1, text: 'L’Islande est une île avec plein de volcans. Direction : le Danemark.', art: icelandArt },

    { tile: 2, text: 'Voici le Danemark. Capitale : Copenhague. Langue principale : danois.', art: flagScene('dk', 'Danemark', '#F8D5D5', '#FDF1F1') },
    { tile: 2, text: 'Il y a des cyclistes ! Et les maisons sont colorées !', art: cyclistsArt },
    { tile: 2, text: 'Il y a des montagnes russes ! Ce sont les jardins de Tivoli. 2 billets, s’il vous plaît. Wah ! Youpi ! Trop bien. On va en Norvège.', art: coasterArt },

    { tile: 3, text: 'Nous voici maintenant en Norvège. Capitale : Oslo.', art: flagScene('no', 'Norvège', '#D3E6F8', '#F1F7FD') },
    { tile: 3, text: 'Voici un fjord norvégien. Un lac entouré de rochers.', art: fjordArt },
    { tile: 3, text: 'Les maisons sont colorées ! Direction : la Pologne.', art: norwayHousesArt },

    { tile: 4, text: 'Voici la Pologne. Capitale : Varsovie. Langue principale : polonais.', art: flagScene('pl', 'Pologne', '#F8D5D5', '#FDF1F1') },
    { tile: 4, text: 'Oh ! Tout est blanc ! Tout ici est en sel.', art: function () { return saltMineArt(false); } },
    { tile: 4, text: 'En sel ? Oui. Le plafond ? Oui. Le sol ? Oui. Les murs ? Oui. Direction l’Allemagne.', art: function () { return saltMineArt(true); } },

    { tile: 5, text: 'Bienvenue en Allemagne. Population : 83 millions d’habitants. Capitale : Berlin. Langue principale : allemand.', art: flagScene('de', 'Allemagne', '#FFE9A8', '#FFF8DC') },
    { tile: 5, text: 'C’est beau. On va voir de la musique ? Oui ! Regarde ! Voici un concert de musique classique.', art: concertArt },
    { tile: 5, text: 'C’est d’Allemagne que vient Beethoven. Chut ! C’était beau !!! Allons à la Forêt-Noire.', art: pianoArt },
    { tile: 5, text: 'Voici la Forêt-Noire. Autrefois, les Romains avaient peur parce qu’il y fait sombre.', art: blackForestArt },
    { tile: 5, text: 'Ah, ben ils avaient vraiment la frousse, ces Romains ! Hahahaha ! Direction : la Belgique.', art: blackForestArt },

    { tile: 6, text: 'Nous voici en Belgique. Capitale : Bruxelles. Langues principales : français, néerlandais et allemand.', art: flagScene('be', 'Belgique', '#FFF1B8', '#FFFBE6') },
    { tile: 6, text: 'C’est super beau, la Belgique ! Allons maintenant en France.', art: belgiumArt },

    { tile: 7, text: 'Voici la France. Capitale : Paris. Langue principale : français. Monnaie : l’euro.', art: flagScene('fr', 'France', '#D3E2F8', '#FBEDEE') },
    { tile: 7, text: 'Voici le Mont-Blanc. Avec 4 807 mètres d’altitude, c’est le plus haut sommet d’Europe de l’Ouest. On va voir la tour Eiffel.', art: montBlancArt },
    { tile: 7, text: 'Regarde ! C’est la tour Eiffel. Construite par Gustave Eiffel, elle mesure 330 mètres de haut. Direction : l’Espagne.', art: eiffelArt },

    { tile: 8, text: 'Bienvenue en Espagne. Capitale : Madrid. Langue principale : espagnol.', art: flagScene('es', 'Espagne', '#FFE9C7', '#FDF1F1') },
    { tile: 8, text: 'Nous voici à côté de la Sagrada Familia, à Barcelone. C’est beau, la Sagrada Familia.', art: sagradaArt },
    { tile: 8, text: 'J’ai un endroit à vous faire découvrir. Voici la tomatina, qui est un lancer de tomates. Direction : l’Italie.', art: tomatinaArt },

    { tile: 9, text: 'Bienvenue en Italie. Capitale : Rome. Langue principale : italien.', art: flagScene('it', 'Italie', '#D6EFD6', '#FBEDEE') },
    { tile: 9, text: 'L’Italie est un pays en forme de botte.', art: italyBootArt },
    { tile: 9, text: 'Regarde ! Une tour penchée ! C’est la tour de Pise. Elle est penchée parce que pendant sa construction, le sol a bougé.', art: pisaArt },
    { tile: 9, text: 'On a plein de choses à manger venant d’Italie : des pâtes, des glaces et des pizzas.', art: italyFoodArt },
    { tile: 9, text: 'On a inventé la pizza à Naples.', art: pizzaArt },
    { tile: 9, text: 'Voici le Colisée : un amphithéâtre. Direction : la Grèce.', art: colosseumArt },

    { tile: 10, text: 'Bienvenue en Grèce. Capitale : Athènes. Langue principale : grec.', art: flagScene('gr', 'Grèce', '#D3E2F8', '#F1F7FD') },
    { tile: 10, text: 'Voici le Parthénon. Un monument.', art: parthenonArt },
    { tile: 10, text: 'Fin', art: finArt }
  ]
});

/* ---------- Histoire : l'Afrique ---------- */
function starP(cx, cy, R, fill) {
  var pts = [];
  for (var i = 0; i < 10; i++) { var r = i % 2 ? R * 0.382 : R, a = -Math.PI / 2 + i * Math.PI / 5; pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); }
  return '<polygon points="' + pts.join(' ') + '" fill="' + fill + '"/>';
}
function pentagram(cx, cy, R, stroke, w) {
  var p = [];
  [0, 2, 4, 1, 3].forEach(function (k) { var a = -Math.PI / 2 + k * 2 * Math.PI / 5; p.push((cx + R * Math.cos(a)).toFixed(1) + ',' + (cy + R * Math.sin(a)).toFixed(1)); });
  return '<polygon points="' + p.join(' ') + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linejoin="miter"/>';
}
/* croissant : disque (cx,cy,R) moins disque (cx+d,cy,r), pointes tournées vers la droite */
function crescent(cx, cy, R, d, r, fill) {
  var a = (R * R - r * r + d * d) / (2 * d), h = Math.sqrt(R * R - a * a), large = a > d ? 1 : 0;
  var x = (cx + a).toFixed(2);
  return '<path d="M' + x + ' ' + (cy - h).toFixed(2) + ' A' + R + ' ' + R + ' 0 1 0 ' + x + ' ' + (cy + h).toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x + ' ' + (cy - h).toFixed(2) + 'Z" fill="' + fill + '"/>';
}

FL.tn = [90, 60, '<rect width="90" height="60" fill="#E70013"/><circle cx="45" cy="30" r="17" fill="#fff"/>' + crescent(43, 30, 11, 4, 9, '#E70013') + starP(48.5, 30, 6, '#E70013')];
FL.ma = [90, 60, '<rect width="90" height="60" fill="#C1272D"/>' + pentagram(45, 31, 15, '#006233', 2.6)];
FL.eg = [90, 60, '<rect width="90" height="20" fill="#CE1126"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#000"/>' +
  '<path d="M31 27 Q39 22 45 28 Q51 22 59 27 L57 33 Q51 29 45 34 Q39 29 33 33Z" fill="#C09300"/><rect x="41" y="28" width="8" height="10" rx="1.5" fill="#fff" stroke="#C09300" stroke-width="1.5"/><path d="M41 31 H49 M41 34 H49" stroke="#CE1126" stroke-width="1"/><path d="M42 40 H48" stroke="#C09300" stroke-width="2"/>'];
FL.sn = [90, 60, '<rect width="30" height="60" fill="#00853F"/><rect x="30" width="30" height="60" fill="#FDEF42"/><rect x="60" width="30" height="60" fill="#E31B23"/>' + starP(45, 31, 10, '#00853F')];
FL.za = [90, 60, '<rect width="90" height="30" fill="#E03C31"/><rect y="30" width="90" height="30" fill="#001489"/>' +
  '<path d="M0 0 L38 30 L0 60 M38 30 H90" fill="none" stroke="#fff" stroke-width="22"/><path d="M0 0 L38 30 L0 60 M38 30 H90" fill="none" stroke="#007749" stroke-width="12"/>' +
  '<path d="M0 0 L33 30 L0 60Z" fill="#FFB81C"/><path d="M0 7 L22 30 L0 53Z" fill="#000"/>'];

FL.ml = [90, 60, '<rect width="30" height="60" fill="#14B53A"/><rect x="30" width="30" height="60" fill="#FCD116"/><rect x="60" width="30" height="60" fill="#CE1126"/>'];
FL.ne = [90, 60, '<rect width="90" height="20" fill="#E05206"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#0DB02B"/><circle cx="45" cy="30" r="6.5" fill="#E05206"/>'];
FL.td = [90, 60, '<rect width="30" height="60" fill="#002664"/><rect x="30" width="30" height="60" fill="#FECB00"/><rect x="60" width="30" height="60" fill="#C60C30"/>'];
FL.ro = [90, 60, '<rect width="30" height="60" fill="#002B7F"/><rect x="30" width="30" height="60" fill="#FCD116"/><rect x="60" width="30" height="60" fill="#CE1126"/>'];
FL.dj = [90, 60, '<rect width="90" height="30" fill="#6AB2E7"/><rect y="30" width="90" height="30" fill="#12AD2B"/><path d="M0 0 L45 30 L0 60Z" fill="#fff"/>' + starP(13, 30, 7, '#D7141A')];
FL.gh = [90, 60, '<rect width="90" height="20" fill="#CE1126"/><rect y="20" width="90" height="20" fill="#FCD116"/><rect y="40" width="90" height="20" fill="#006B3F"/>' + starP(45, 31, 9, '#000')];
FL.ng = [90, 60, '<rect width="30" height="60" fill="#008751"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#008751"/>'];
FL.tz = [90, 60, '<rect width="90" height="60" fill="#1EB53A"/><path d="M90 0 V60 H0Z" fill="#00A3DD"/><path d="M0 60 L90 0" stroke="#FCD116" stroke-width="22"/><path d="M0 60 L90 0" stroke="#000" stroke-width="14"/>'];
FL.ke = [90, 60, '<rect width="90" height="60" fill="#fff"/><rect width="90" height="17" fill="#000"/><rect y="21" width="90" height="18" fill="#BB0000"/><rect y="43" width="90" height="17" fill="#006600"/><ellipse cx="45" cy="30" rx="8" ry="15" fill="#BB0000" stroke="#fff" stroke-width="1.6"/><ellipse cx="45" cy="30" rx="3.2" ry="7" fill="#000"/>'];
FL.cd = [90, 60, '<rect width="90" height="60" fill="#007FFF"/><path d="M0 60 L90 0" stroke="#F7D618" stroke-width="20"/><path d="M0 60 L90 0" stroke="#CE1021" stroke-width="14"/>' + starP(15, 13, 9, '#F7D618')];
FL.cg = [90, 60, '<rect width="90" height="60" fill="#009543"/><path d="M90 0 V60 H0Z" fill="#DC241F"/><path d="M0 60 L90 0" stroke="#FBDE4A" stroke-width="22"/>'];
FL.mg = [90, 60, '<rect width="90" height="60" fill="#fff"/><rect x="30" width="60" height="30" fill="#FC3D32"/><rect x="30" y="30" width="60" height="30" fill="#007E3A"/>'];
FL.sc = [90, 60, '<path d="M0 60 L0 0 L30 0Z" fill="#003F87"/><path d="M0 60 L30 0 L60 0Z" fill="#FCD856"/><path d="M0 60 L60 0 L90 0 L90 20Z" fill="#D62828"/><path d="M0 60 L90 20 L90 40Z" fill="#fff"/><path d="M0 60 L90 40 L90 60Z" fill="#007A3D"/>'];
FL.so = [90, 60, '<rect width="90" height="60" fill="#4189DD"/>' + starP(45, 31, 16, '#fff')];
FL.sd = [90, 60, '<rect width="90" height="20" fill="#D21034"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#000"/><path d="M0 0 L36 30 L0 60Z" fill="#007229"/>'];

/* éléments Afrique */
var AFR_D = 'M128 62 L170 52 L215 46 L252 62 L290 68 L320 74 L336 100 L350 128 L384 158 L362 182 L346 214 L322 250 L292 276 L262 288 L236 266 L226 232 L214 200 L198 176 L160 168 L122 156 L90 134 L76 104 L96 76Z';
function pin(x, y, txt, tx, ty) {
  return it('<path d="M' + x + ' ' + y + ' q-12 -17 -12 -28 a12 12 0 1 1 24 0 q0 11 -12 28z" fill="#E63946" stroke="#fff" stroke-width="2.5"/><circle cx="' + x + '" cy="' + (y - 28) + '" r="4.6" fill="#fff"/>' +
    '<rect x="' + (tx - 40) + '" y="' + (ty - 20) + '" width="80" height="28" rx="14" fill="#14284B"/>' + label(tx, ty, txt, 18, '#fff'));
}
function africaBase(extra) {
  return [it(waves(30, '#fff', .45) + waves(285, '#fff', .45)), it('<path d="' + AFR_D + '" fill="#F4C76A" stroke="#C99A3A" stroke-width="4" stroke-linejoin="round"/>')].concat(extra || []);
}
function introArt() {
  return scene('L’Europe au nord, l’Afrique au sud', grad('#5FB3E8', '#BFE3F7'), africaBase([
    it('<path d="M18 8 Q80 -2 170 12 L214 20 L196 36 L100 38 Q40 40 18 26Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="3"/>' + label(100, 30, 'Europe', 16, '#fff')),
    it(label(230, 140, 'Afrique', 40, '#7A4A12')),
    stars([[330, 30, 3], [60, 90, 2.5], [40, 220, 2.5], [360, 260, 3]]).replace(/#FFF3B0/g, '#fff')
  ]));
}
function tunisiaMapArt() {
  return scene('Tunis, au nord de l’Afrique', grad('#5FB3E8', '#BFE3F7'), africaBase([pin(226, 58, 'Tunis', 300, 40)]));
}
function penguin(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="-9" cy="-1" rx="8" ry="3.5" fill="#FF9F1C"/><ellipse cx="9" cy="-1" rx="8" ry="3.5" fill="#FF9F1C"/>' +
    '<ellipse cx="0" cy="-26" rx="17" ry="26" fill="#14284B"/><ellipse cx="0" cy="-22" rx="10.5" ry="19" fill="#fff"/><path d="M-17 -30 Q-26 -20 -20 -10Z M17 -30 Q26 -20 20 -10Z" fill="#14284B"/>' +
    '<circle cx="-5.5" cy="-42" r="3.4" fill="#fff"/><circle cx="5.5" cy="-42" r="3.4" fill="#fff"/><circle cx="-5" cy="-42" r="1.6" fill="#14284B"/><circle cx="6" cy="-42" r="1.6" fill="#14284B"/><path d="M-4 -37 L4 -37 L0 -31Z" fill="#FF9F1C"/></g>';
}
function palm(x, y, s) {
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 Q6 -40 -2 -80" fill="none" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/><g transform="translate(-2 -80)" fill="#2F9E4F"><path d="M0 0 Q-30 -26 -54 -8 Q-28 -12 0 0Z"/><path d="M0 0 Q30 -26 54 -8 Q28 -12 0 0Z"/><path d="M0 0 Q-24 -40 -42 -34 Q-18 -28 0 0Z"/><path d="M0 0 Q24 -40 42 -34 Q18 -28 0 0Z"/><path d="M0 0 Q0 -36 6 -46 Q8 -22 0 0Z"/></g></g>');
}
function pyramid(ax, ay, w, h) {
  var by = ay + h, l = ax - w / 2, r = ax + w / 2, m = ax + w * .14;
  return '<path d="M' + ax + ' ' + ay + ' L' + l + ' ' + by + ' L' + m + ' ' + by + 'Z" fill="#EBC477"/><path d="M' + ax + ' ' + ay + ' L' + m + ' ' + by + ' L' + r + ' ' + by + 'Z" fill="#C99A47"/>';
}
function felucca(x, y, s) {
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-44 0 Q0 16 44 0 L36 -10 Q0 2 -36 -10Z" fill="#8A5A2B"/><rect x="-2" y="-62" width="4" height="54" fill="#5A3B1E"/><path d="M2 -62 L40 -14 H2Z" fill="#fff" stroke="#14284B" stroke-width="2.5" stroke-linejoin="round"/></g>');
}
function pyramidsArt() {
  return scene('Les pyramides de Gizeh au bord du Nil', grad('#9ED8F5', '#FFE9C7'), [
    sun(60, 56, 24, '#FFD23F'),
    it('<rect y="196" width="400" height="104" fill="#F2D08A"/>'),
    it(pyramid(236, 60, 190, 140) + pyramid(130, 112, 120, 88) + pyramid(330, 130, 100, 70)),
    it('<path d="M0 238 Q100 220 200 242 T400 236 V300 H0Z" fill="#3E9BD8"/>' + waves(262, '#fff', .6) + waves(286, '#fff', .4)),
    palm(34, 250, .8), palm(372, 246, .7), felucca(190, 266, 1)
  ]);
}
function croc(x, y, s) {
  var teeth = '';
  for (var i = 0; i < 6; i++) teeth += '<path d="M' + (56 + i * 10) + ' -4 l4 8 l4 -8Z" fill="#fff"/><path d="M' + (56 + i * 10) + ' 8 l4 -8 l4 8Z" fill="#fff"/>';
  var bumps = ''; for (var j = 0; j < 7; j++) bumps += '<path d="M' + (-50 + j * 14) + ' -22 l6 -10 l6 10Z" fill="#3F7A2A"/>';
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-100 6 Q-70 -20 -40 -14 L-40 6Z" fill="#5E9B3A"/><ellipse cx="-8" cy="-8" rx="58" ry="17" fill="#5E9B3A"/>' + bumps +
    '<path d="M36 -16 L118 -12 Q124 -6 118 -2 L40 -2Z" fill="#6DAE45"/><path d="M40 4 L116 8 Q122 14 116 20 L42 16Z" fill="#6DAE45"/><path d="M42 -2 L118 -2 L116 8 L40 4Z" fill="#B3242C"/>' + teeth +
    '<circle cx="48" cy="-22" r="7" fill="#fff"/><circle cx="50" cy="-22" r="3" fill="#14284B"/></g>');
}
function acacia(x, y, s) {
  return it('<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 Q-4 -40 -16 -70 M-2 -36 Q10 -56 26 -76" fill="none" stroke="#6B4A2B" stroke-width="8" stroke-linecap="round"/><ellipse cx="4" cy="-84" rx="58" ry="18" fill="#3C9A4A"/><ellipse cx="24" cy="-98" rx="36" ry="14" fill="#4FB35A"/></g>');
}
function lion(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-44 -36 Q-68 -40 -64 -14" fill="none" stroke="#D9A25B" stroke-width="5" stroke-linecap="round"/><circle cx="-64" cy="-12" r="6" fill="#8A4B12"/>' +
    '<rect x="-34" y="-28" width="10" height="28" rx="4" fill="#E0A95A"/><rect x="-14" y="-28" width="10" height="28" rx="4" fill="#D29A4C"/><rect x="14" y="-28" width="10" height="28" rx="4" fill="#E0A95A"/><rect x="30" y="-28" width="10" height="28" rx="4" fill="#D29A4C"/>' +
    '<ellipse cx="-4" cy="-38" rx="42" ry="22" fill="#E8B060"/><circle cx="40" cy="-52" r="28" fill="#A9621F"/><circle cx="30" cy="-74" r="7" fill="#F0C070"/><circle cx="58" cy="-74" r="7" fill="#F0C070"/><circle cx="44" cy="-50" r="18" fill="#F0C070"/>' +
    '<circle cx="38" cy="-54" r="2.8" fill="#14284B"/><circle cx="52" cy="-54" r="2.8" fill="#14284B"/><path d="M41 -48 H49 L45 -43Z" fill="#5A2D0C"/><path d="M45 -43 v5 M45 -38 q-5 4 -9 1 M45 -38 q5 4 9 1" fill="none" stroke="#14284B" stroke-width="2" stroke-linecap="round"/></g>';
}
function elephant(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-54 -64 Q-68 -54 -62 -30" fill="none" stroke="#8994A1" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="-42" y="-36" width="16" height="36" rx="6" fill="#8994A1"/><rect x="-20" y="-36" width="16" height="36" rx="6" fill="#7F8995"/><rect x="8" y="-36" width="16" height="36" rx="6" fill="#8994A1"/><rect x="28" y="-36" width="16" height="36" rx="6" fill="#7F8995"/>' +
    '<ellipse cx="-6" cy="-56" rx="50" ry="36" fill="#9AA5B1"/><circle cx="50" cy="-66" r="26" fill="#9AA5B1"/><ellipse cx="32" cy="-62" rx="16" ry="24" fill="#8994A1"/><ellipse cx="32" cy="-62" rx="9" ry="16" fill="#C9AFAF"/>' +
    '<path d="M66 -58 Q88 -50 85 -18 Q84 -8 74 -10" fill="none" stroke="#9AA5B1" stroke-width="13" stroke-linecap="round"/><path d="M64 -48 q14 4 20 16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="-74" r="3.2" fill="#14284B"/></g>';
}
function rhino(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-48 -46 Q-60 -42 -58 -26" fill="none" stroke="#7C8491" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="-34" y="-26" width="14" height="26" rx="5" fill="#7C8491"/><rect x="-14" y="-26" width="14" height="26" rx="5" fill="#6E7683"/><rect x="14" y="-26" width="14" height="26" rx="5" fill="#7C8491"/><rect x="30" y="-26" width="14" height="26" rx="5" fill="#6E7683"/>' +
    '<ellipse cx="-4" cy="-42" rx="46" ry="28" fill="#8E96A3"/><ellipse cx="56" cy="-44" rx="26" ry="18" fill="#8E96A3" transform="rotate(20 56 -44)"/>' +
    '<path d="M66 -58 L80 -90 L84 -54Z" fill="#EADBC0"/><path d="M50 -60 L55 -76 L61 -58Z" fill="#EADBC0"/><ellipse cx="36" cy="-68" rx="6" ry="9" fill="#7C8491"/><circle cx="64" cy="-46" r="2.8" fill="#14284B"/></g>';
}
function buffalo(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-44 -46 Q-56 -40 -54 -24" fill="none" stroke="#3F2A1D" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="-30" y="-26" width="12" height="26" rx="4" fill="#3F2A1D"/><rect x="-12" y="-26" width="12" height="26" rx="4" fill="#33211A"/><rect x="14" y="-26" width="12" height="26" rx="4" fill="#3F2A1D"/><rect x="28" y="-26" width="12" height="26" rx="4" fill="#33211A"/>' +
    '<ellipse cx="0" cy="-42" rx="44" ry="28" fill="#5A3E2B"/><ellipse cx="46" cy="-30" rx="20" ry="16" fill="#3F2A1D"/><ellipse cx="62" cy="-22" rx="10" ry="9" fill="#6B4A33"/>' +
    '<path d="M36 -40 Q18 -66 42 -62 Q56 -58 60 -44" fill="none" stroke="#EADBC0" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="-34" r="2.6" fill="#fff"/></g>';
}
function lionArt() {
  return scene('Un lion dans la savane sud-africaine', grad('#FFD8A8', '#FFF0D2'), [
    sun(330, 66, 28, '#FF9F1C'),
    it('<path d="M0 232 Q120 212 240 234 T400 226 V300 H0Z" fill="#E5B466"/><path d="M0 268 Q140 248 260 268 T400 262 V300 H0Z" fill="#D49A48"/>'),
    acacia(80, 244, 1), it(lion(236, 262, 1.4))
  ]);
}

/* Afrique : nouveaux dessins */
function pinW(x, y, txt, tx, ty, w) {
  return it('<path d="M' + x + ' ' + y + ' q-12 -17 -12 -28 a12 12 0 1 1 24 0 q0 11 -12 28z" fill="#E63946" stroke="#fff" stroke-width="2.5"/><circle cx="' + x + '" cy="' + (y - 28) + '" r="4.6" fill="#fff"/>' +
    '<rect x="' + (tx - w / 2) + '" y="' + (ty - 20) + '" width="' + w + '" height="28" rx="14" fill="#14284B"/>' + label(tx, ty, txt, 18, '#fff'));
}
function afLoc(aria, x, y, txt, tx, ty, w, extra) {
  return function () { return scene(aria, grad('#5FB3E8', '#BFE3F7'), africaBase((extra || []).concat([pinW(x, y, txt, tx, ty, w)]))); };
}
var maliArt = afLoc('Le Mali, dans l’ouest de l’Afrique', 150, 116, 'Mali', 44, 64, 80);
var senegalArt = afLoc('Le Sénégal, tout à l’ouest de l’Afrique', 90, 114, 'Sénégal', 46, 176, 92);
var tanzaniaArt = afLoc('La Tanzanie, au sud-est de l’Afrique', 322, 204, 'Tanzanie', 346, 286, 104);
var madagascarArt = afLoc('Madagascar, une île à l’est de l’Afrique', 372, 226, 'Madagascar', 340, 292, 112,
  [it('<ellipse cx="372" cy="222" rx="10" ry="30" transform="rotate(12 372 222)" fill="#F4C76A" stroke="#C99A3A" stroke-width="4"/>')]);
var djiboutiArt = afLoc('Djibouti, un tout petit pays', 342, 130, 'Djibouti', 346, 60, 100);
var somaliaArt = afLoc('La Corne de l’Afrique, au nord-est de la Somalie', 374, 158, 'Somalie', 330, 52, 92);
function orangeJuiceArt() {
  function glass(x) {
    return '<path d="M' + x + ' 150 H' + (x + 64) + ' L' + (x + 56) + ' 236 H' + (x + 8) + 'Z" fill="#E8F6FF" fill-opacity=".7" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x + 3) + ' 168 H' + (x + 61) + ' L' + (x + 55) + ' 232 H' + (x + 9) + 'Z" fill="#FF9F1C"/><path d="M' + (x + 44) + ' 120 L' + (x + 36) + ' 190" stroke="#E63946" stroke-width="5" stroke-linecap="round"/>';
  }
  function orange(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="#FF9F1C" stroke="#D97706" stroke-width="3"/><path d="M' + x + ' ' + (y - 20) + ' q10 -10 18 -4 q-8 10 -18 4Z" fill="#3C9A4A"/>'; }
  return scene('Deux verres de jus d’orange', grad('#FFE0B0', '#FFF4DA'), [
    sun(50, 52, 24, '#FFC93C'),
    it('<rect y="236" width="400" height="64" fill="#C98A4B"/><rect y="236" width="400" height="8" fill="#A66A30"/>'),
    it(glass(112) + glass(226)),
    it(orange(66, 226) + orange(344, 222) + orange(36, 260) + orange(372, 262)),
    it('<ellipse cx="200" cy="64" rx="104" ry="30" fill="#fff" stroke="#14284B" stroke-width="3"/><path d="M178 88 l-10 18 l26 -12Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>' + label(200, 73, 'Assalamalékoum !', 24))
  ]);
}
function nileMapArt() {
  return scene('Le Nil se jette dans la mer Méditerranée', grad('#BFE3F7', '#F6E6B8'), [
    it('<rect width="400" height="96" fill="#3E9BD8"/>' + waves(40, '#fff', .5) + waves(74, '#fff', .35)),
    it('<path d="M0 96 Q100 84 200 100 T400 92 V300 H0Z" fill="#F2D08A"/>'),
    it('<path d="M200 300 V190 Q196 150 200 126 M200 126 Q176 112 150 100 M200 126 V100 M200 126 Q224 112 250 100" fill="none" stroke="#3E9BD8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'),
    it('<g fill="#3C9A4A"><circle cx="186" cy="214" r="9"/><circle cx="214" cy="230" r="9"/><circle cx="188" cy="256" r="9"/><circle cx="212" cy="184" r="8"/></g>'),
    it(label(200, 64, 'Méditerranée', 28, '#fff')),
    it('<rect x="238" y="214" width="102" height="34" rx="17" fill="#14284B"/>' + label(289, 239, 'Le Nil', 24, '#fff')),
    it(label(96, 190, 'Égypte', 30, '#7A4A12'))
  ]);
}
function afRiver(aria, d, texts) {
  return scene(aria, grad('#5FB3E8', '#BFE3F7'), africaBase([
    it('<path d="' + d + '" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="#2F7FD0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
    it(texts.map(function (t) { return label(t[0], t[1], t[2], t[3], t[4] || '#14284B'); }).join(''))
  ]));
}
function nigerRiverArt() {
  return afRiver('Le fleuve Niger, du Mali à l’océan Atlantique', 'M118 150 Q150 100 190 112 Q232 126 214 164 Q208 176 200 180', [[112, 128, 'Mali', 22, '#7A4A12'], [236, 100, 'Niger', 22, '#7A4A12'], [252, 168, 'Nigéria', 20, '#7A4A12'], [110, 226, 'Océan Atlantique', 15, '#fff']]);
}
function congoRiverArt() {
  return afRiver('Le fleuve Congo, entre la RDC et l’Angola', 'M286 216 Q276 176 244 168 Q216 168 222 192 L218 206', [[300, 160, 'RDC', 24, '#7A4A12'], [262, 248, 'Angola', 20, '#7A4A12'], [112, 226, 'Océan Atlantique', 15, '#fff']]);
}
function chadRomaniaArt() {
  return scene('Les drapeaux du Tchad et de la Roumanie sont presque identiques', grad('#D9ECFB', '#FFF6DC'), [
    it(flagArt('td', 22, 70, 150)), it(flagArt('ro', 232, 70, 150)),
    it(label(200, 150, '=', 56)),
    it(label(97, 212, 'Tchad', 26) + label(307, 212, 'Roumanie', 26)),
    it(label(97, 250, 'Afrique', 20, '#47608A') + label(307, 250, 'Europe', 20, '#47608A'))
  ]);
}
function afBlocks(aria, c1, c2, blocks) {
  return scene(aria, grad(c1, c2), blocks.map(function (b) {
    return it('<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="14" fill="' + b[4] + '" stroke="#14284B" stroke-width="3"/>' +
      b[5].map(function (l) { return label(l[0], l[1], l[2], l[3]); }).join(''));
  }));
}
function ghanaBordersArt() {
  return afBlocks('Le Ghana et ses voisins : Côte d’Ivoire, Burkina Faso et Togo', '#BFE3F7', '#F2F9FF', [
    [40, 80, 96, 150, '#FFB38A', [[88, 148, 'Côte', 20], [88, 172, 'd’Ivoire', 20]]],
    [146, 80, 108, 150, '#FFD23F', [[200, 160, 'Ghana', 28]]],
    [264, 80, 88, 150, '#9ED8A0', [[308, 160, 'Togo', 26]]],
    [40, 18, 312, 54, '#F4A0A0', [[196, 54, 'Burkina Faso', 28]]],
    [40, 238, 312, 46, '#6EC1F0', [[196, 270, 'Océan Atlantique', 20]]]
  ]);
}
function congosArt() {
  return afBlocks('La République du Congo, à l’ouest de la RDC', '#BFE3F7', '#F2F9FF', [
    [30, 50, 130, 200, '#A8D8A0', [[95, 138, 'République', 20], [95, 162, 'du Congo', 20]]],
    [170, 30, 200, 240, '#F7D774', [[270, 160, 'RDC', 44]]]
  ]);
}
function sudanSplitArt() {
  return scene('Avant, un seul grand Soudan ; aujourd’hui le Soudan et le Soudan du Sud', grad('#FFE9C7', '#FFF6E4'), [
    it('<rect x="50" y="52" width="300" height="104" rx="16" fill="#F0A8A8" stroke="#14284B" stroke-width="3"/><rect x="50" y="156" width="300" height="104" rx="16" fill="#A8D8A0" stroke="#14284B" stroke-width="3"/>'),
    it('<path d="M50 156 H350" stroke="#14284B" stroke-width="4" stroke-dasharray="10 8"/>'),
    it(label(200, 114, 'Soudan', 40) + label(200, 218, 'Soudan du Sud', 34)),
    it(label(200, 34, 'Avant : un seul grand pays', 24, '#47608A'))
  ]);
}
function lagosArt() {
  var bl = [[30, 120, 46], [82, 90, 40], [128, 140, 50], [186, 70, 44], [236, 110, 38], [280, 80, 50], [336, 130, 40]], s = '';
  bl.forEach(function (b, i) {
    s += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + (236 - b[1]) + '" fill="' + ['#8FA7C2', '#6F8BB0', '#A5B8D0'][i % 3] + '" stroke="#14284B" stroke-width="3"/>';
    for (var r = 0; r < 4; r++) s += '<rect x="' + (b[0] + 8) + '" y="' + (b[1] + 12 + r * 24) + '" width="9" height="12" fill="#FFF3C4"/><rect x="' + (b[0] + b[2] - 17) + '" y="' + (b[1] + 12 + r * 24) + '" width="9" height="12" fill="#FFF3C4"/>';
  });
  return scene('Lagos, une grande ville au bord de l’océan', grad('#FFC38A', '#FFF1D6'), [
    sun(350, 46, 24, '#FF8A3D'),
    it(s),
    it('<rect y="236" width="400" height="64" fill="#3E9BD8"/>' + waves(256, '#fff', .55) + waves(284, '#fff', .35)),
    it('<path d="M70 262 h60 l-8 14 h-44Z" fill="#E63946"/><rect x="96" y="238" width="5" height="24" fill="#14284B"/><path d="M101 240 l22 12 h-22Z" fill="#fff"/>'),
    it('<rect x="130" y="22" width="140" height="42" rx="21" fill="#14284B"/>' + label(200, 52, 'Lagos', 28, '#fff'))
  ]);
}
function kiliArt() {
  return scene('Le Kilimandjaro, 5 895 mètres', grad('#9ED8F5', '#FFF1D6'), [
    cloud(30, 56, .8), cloud(290, 40, .7),
    it('<path d="M20 232 L170 70 L220 70 L380 232Z" fill="#7B6A8A"/><path d="M148 96 L170 70 L220 70 L244 98 L222 88 L202 104 L184 88Z" fill="#fff"/><path d="M20 232 L100 150 L40 232Z" fill="#6A5A7A"/>'),
    it('<path d="M0 232 Q120 214 240 236 T400 226 V300 H0Z" fill="#E5B466"/><path d="M0 270 Q140 252 260 270 T400 264 V300 H0Z" fill="#D49A48"/>'),
    acacia(70, 268, .9),
    it('<path d="M312 70 V96 M300 82 L312 68 L324 82" fill="none" stroke="#14284B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + label(312, 126, '5 895 m', 26))
  ]);
}
function seychellesArt() {
  function isle(x, y, s) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (62 * s) + '" ry="' + (13 * s) + '" fill="#F2D08A" stroke="#C99A3A" stroke-width="3"/>'; }
  return scene('Les Seychelles, des îles dans l’océan Indien', grad('#7CD0F5', '#2F8FD0'), [
    sun(330, 50, 22, '#FFD23F'),
    it(waves(120, '#fff', .45) + waves(270, '#fff', .45)),
    it(isle(110, 232, 1) + isle(290, 206, .9) + isle(210, 160, .6)),
    it(naPalm(96, 228, 1) + naPalm(300, 202, .9) + naPalm(214, 156, .6)),
    it('<rect x="100" y="26" width="200" height="40" rx="20" fill="#14284B"/>' + label(200, 54, 'Océan Indien', 24, '#fff'))
  ]);
}
function leopard(x, y, s) {
  var spots = '';
  [[-26, -14], [-12, -18], [4, -14], [18, -18], [32, -12], [-18, -4], [8, -4], [26, -6]].forEach(function (p) { spots += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#6B3A12"/>'; });
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-44 -18 Q-76 -30 -66 -58" fill="none" stroke="#F2B544" stroke-width="8" stroke-linecap="round"/>' +
    '<rect x="-34" y="-8" width="9" height="22" rx="4" fill="#E0A238"/><rect x="26" y="-8" width="9" height="22" rx="4" fill="#E0A238"/>' +
    '<ellipse cx="0" cy="-18" rx="46" ry="19" fill="#F2B544"/>' + spots +
    '<circle cx="54" cy="-26" r="15" fill="#F2B544"/><path d="M46 -38 L50 -52 L58 -40Z M60 -38 L68 -50 L70 -36Z" fill="#F2B544"/><circle cx="58" cy="-28" r="2.6" fill="#14284B"/><circle cx="68" cy="-22" r="3" fill="#14284B"/></g>';
}
function safariArt() {
  return scene('Lions, buffles, léopards, rhinocéros et éléphants', grad('#FFD8A8', '#FFF0D2'), [
    sun(344, 56, 24, '#FF9F1C'),
    it('<path d="M0 214 Q120 196 240 216 T400 208 V300 H0Z" fill="#E5B466"/><path d="M0 258 Q140 240 260 258 T400 252 V300 H0Z" fill="#D49A48"/>'),
    it(buffalo(130, 236, .62)), it(rhino(336, 238, .62)),
    it(lion(66, 292, .75)), it(elephant(214, 292, .75)), it(leopard(352, 292, .8))
  ]);
}
function coverAfArt() {
  var cs = [['tn', 30, 36, -8], ['eg', 150, 28, 5], ['za', 270, 40, -5], ['ma', 36, 150, 6], ['sn', 156, 160, -6], ['ke', 276, 148, 8]], g = '';
  cs.forEach(function (c) { g += '<g transform="rotate(' + c[3] + ' ' + (c[1] + 50) + ' ' + (c[2] + 33) + ')">' + flagArt(c[0], c[1], c[2], 100) + '</g>'; });
  return scene('Plein de drapeaux d’Afrique', grad('#FF9F1C', '#E8590C'), [sparkle(20, 20, 3), sparkle(380, 270, 3), sparkle(350, 20, 2.5), it(g)]);
}
function finAfArt() {
  var codes = ['tn', 'ma', 'eg', 'ml', 'ne', 'td', 'dj', 'gh', 'ng', 'tz', 'ke', 'cd', 'cg', 'sn', 'za', 'mg', 'sc', 'so', 'sd'], out = [], w = 48;
  codes.forEach(function (c, i) {
    var row = i < 7 ? 0 : i < 13 ? 1 : 2, col = row === 0 ? i : row === 1 ? i - 7 : i - 13, n = row === 0 ? 7 : 6;
    var x = (400 - n * 54 + 6) / 2 + col * 54, y = 104 + row * 62;
    out.push(it('<rect x="' + (x + w / 2 - 2) + '" y="' + (y - 14) + '" width="4" height="14" fill="#8A6B4A"/>' + flagArt(c, x, y, w)));
  });
  return scene('Tous les drapeaux visités', grad('#FFE3B0', '#FFF5DC'), [it(label(200, 62, 'Fin', 52))].concat(out));
}

STORIES.splice(1, 0, {
  title: '2. Afrique', coverArt: coverAfArt, mark: '?',
  tiles: ['tn', 'ma', 'eg', 'ml', 'ne', 'td', 'dj', 'gh', 'ng', 'tz', 'ke', 'cd', 'cg', 'sn', 'za', 'mg', 'sc', 'so', 'sd'].map(flagTile),
  scenes: [
    { tile: -1, text: 'J’ai adoré l’Europe ! Maintenant, c’est l’Afrique !', art: introArt },

    { tile: 0, text: 'Voici la Tunisie. Capitale : Tunis.', art: flagScene('tn', 'Tunisie', '#F8D5D5', '#FDF1F1') },
    { tile: 0, text: 'La Tunisie est un petit pays se situant au nord de l’Afrique. Direction suivante : le Maroc.', art: tunisiaMapArt },

    { tile: 1, text: 'Bienvenue au Maroc. Capitale : Rabat. Langue principale : arabe.', art: flagScene('ma', 'Maroc', '#F8D5D5', '#FDF1F1') },
    { tile: 1, text: 'Oh ! Du jus d’orange ! J’en prendrais bien un peu. Assalamalékoum veut dire bonjour en arabe. D’accord ! Assalamalékoum. Deux jus d’orange, s’il vous plaît. Direction suivante : l’Égypte, de l’autre côté de l’Afrique du Nord.', art: orangeJuiceArt },

    { tile: 2, text: 'Voici l’Égypte. Capitale : Le Caire. Langue principale : arabe.', art: flagScene('eg', 'Égypte', '#FFE9C7', '#FFF6E4') },
    { tile: 2, text: 'Voici le fleuve du Nil, le plus grand fleuve du monde. Il se jette dans le nord de l’Égypte, dans la mer Méditerranée.', art: nileMapArt },
    { tile: 2, text: 'Regarde ! Les pyramides d’Égypte ! Les pyramides servaient à enterrer les pharaons, qui sont les rois d’Égypte. Allons au Mali.', art: pyramidsArt },

    { tile: 3, text: 'Bienvenue au Mali. Capitale : Bamako.', art: flagScene('ml', 'Mali', '#D6EFD6', '#FFF6C9') },
    { tile: 3, text: 'Le Mali est un pays se situant dans l’ouest de l’Afrique. Direction : le Niger.', art: maliArt },

    { tile: 4, text: 'Voici le pays du Niger. Capitale : Niamey.', art: flagScene('ne', 'Niger', '#FFE4CC', '#EAF8E4') },
    { tile: 4, text: 'Oh ! Le fleuve du Niger commence au Mali et traverse le Mali, le Niger et le Nigéria. Le Niger se jette dans l’Océan Atlantique au Nigéria. Allons au Tchad.', art: nigerRiverArt },

    { tile: 5, text: 'Voici le Tchad. Capitale : N’Djamena.', art: flagScene('td', 'Tchad', '#D3E2F8', '#FBEDEE') },
    { tile: 5, text: 'C’est joli, le Tchad. Et le Tchad a le même drapeau que la Roumanie, qui est un pays d’Europe. Direction : Djibouti.', art: chadRomaniaArt },

    { tile: 6, text: 'Bienvenue à Djibouti. Capitale : Djibouti.', art: flagScene('dj', 'Djibouti', '#CFE8FA', '#E4F5E0') },
    { tile: 6, text: 'C’est petit vraiment, Djibouti. C’est vrai. Direction : le Ghana.', art: djiboutiArt },

    { tile: 7, text: 'Voici le Ghana. Capitale : Accra.', art: flagScene('gh', 'Ghana', '#F8D5D5', '#E4F5E0') },
    { tile: 7, text: 'Le Ghana est un pays frontalier avec le Togo, le Burkina Faso et la Côte d’Ivoire. Direction : le Nigéria.', art: ghanaBordersArt },

    { tile: 8, text: 'Bienvenue au Nigéria. Capitale : Abuja.', art: flagScene('ng', 'Nigéria', '#D6EFD6', '#F4FBF4') },
    { tile: 8, text: 'Voici Lagos. C’est au Nigéria que se jette le Niger, le fleuve qui traverse le Mali, le Niger et le Nigéria. Direction : la Tanzanie.', art: lagosArt },

    { tile: 9, text: 'Voici la Tanzanie. Capitale : Dodoma.', art: flagScene('tz', 'Tanzanie', '#D6EFD6', '#CFE8FA') },
    { tile: 9, text: 'La Tanzanie est un pays au sud-est de l’Afrique. Direction suivante : le Kenya. Youpi ! On va voir le Kilimandjaro !', art: tanzaniaArt },

    { tile: 10, text: 'Bienvenue au Kenya. Capitale : Nairobi.', art: flagScene('ke', 'Kenya', '#E4F5E0', '#FBEDEE') },
    { tile: 10, text: 'C’est le Kilimandjaro. Avec 5 895 mètres de haut, c’est le point culminant du Kenya et de l’Afrique. Direction : la République Démocratique du Congo.', art: kiliArt },

    { tile: 11, text: 'Voici la République Démocratique du Congo, ou RDC. Capitale : Kinshasa.', art: flagScene('cd', 'RDC', '#CFE8FA', '#FFF6C9') },
    { tile: 11, text: 'Voici le Congo. C’est le fleuve le plus profond du monde. Il commence en RDC, traverse la RDC et forme une limite entre la République du Congo et la RDC. Il se jette entre la RDC et l’Angola, dans l’Océan Atlantique. Direction : la République du Congo.', art: congoRiverArt },

    { tile: 12, text: 'Bienvenue en République du Congo. Capitale : Brazzaville.', art: flagScene('cg', 'Rép. du Congo', '#D6EFD6', '#FFF6C9') },
    { tile: 12, text: 'C’était pas loin. La République du Congo est située à l’ouest de la RDC. Direction suivante : le Sénégal.', art: congosArt },

    { tile: 13, text: 'Voici le Sénégal. Capitale : Dakar.', art: flagScene('sn', 'Sénégal', '#D6EFD6', '#FFF6C9') },
    { tile: 13, text: 'Le Sénégal est un pays tout à l’ouest de l’Afrique. Direction : l’Afrique du Sud.', art: senegalArt },

    { tile: 14, text: 'Bienvenue en Afrique du Sud. Capitale : Pretoria.', art: flagScene('za', 'Afrique du Sud', '#FFE9C7', '#D6EFD6') },
    { tile: 14, text: 'Des lions !', art: lionArt },
    { tile: 14, text: 'Lions, buffles, léopards, rhinocéros et éléphants y vivent. Direction suivante : la grande île de Madagascar.', art: safariArt },

    { tile: 15, text: 'Voici l’île de Madagascar. Capitale : Antananarivo.', art: flagScene('mg', 'Madagascar', '#FFE4E4', '#E4F5E0') },
    { tile: 15, text: 'Madagascar est une île se trouvant à l’est de l’Afrique. Direction : les Seychelles.', art: madagascarArt },

    { tile: 16, text: 'Bienvenue aux Seychelles. Capitale : Victoria.', art: flagScene('sc', 'Seychelles', '#CFE8FA', '#FFF6C9') },
    { tile: 16, text: 'Les Seychelles sont des îles entourées par l’Océan Indien. Direction : la Somalie.', art: seychellesArt },

    { tile: 17, text: 'Voici la Somalie. Capitale : Mogadiscio.', art: flagScene('so', 'Somalie', '#CFE8FA', '#EAF4FB') },
    { tile: 17, text: 'Dans le nord-est de la Somalie se trouve la Corne de l’Afrique. Direction : le Soudan.', art: somaliaArt },

    { tile: 18, text: 'Bienvenue dans le Soudan. Capitale : Khartoum.', art: flagScene('sd', 'Soudan', '#F8D5D5', '#E4F5E0') },
    { tile: 18, text: 'Avant, le Soudan engloutissait le Soudan actuel et le Soudan du Sud.', art: sudanSplitArt },
    { tile: 18, text: 'Fin', art: finAfArt }
  ]
});

/* ---------- Histoire : l'Asie ---------- */
function starRot(cx, cy, R, fill, deg) { return '<g transform="rotate(' + deg.toFixed(1) + ' ' + cx + ' ' + cy + ')">' + starP(cx, cy, R, fill) + '</g>'; }
function branchLeaves(x0, y0, cx, cy, x1, y1, n, color, rx, ry) {
  var s = '';
  for (var i = 1; i < n; i++) {
    var t = i / n, u = 1 - t;
    var x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1;
    var dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
    var ang = Math.atan2(dy, dx) * 180 / Math.PI, side = i % 2 ? 1 : -1;
    var nx = -dy, ny = dx, len = Math.sqrt(nx * nx + ny * ny) || 1;
    var lx = x + side * ry * nx / len, ly = y + side * ry * ny / len;
    s += '<ellipse cx="' + lx.toFixed(2) + '" cy="' + ly.toFixed(2) + '" rx="' + rx + '" ry="' + ry + '" fill="' + color + '" transform="rotate(' + (ang + side * 35).toFixed(1) + ' ' + lx.toFixed(2) + ' ' + ly.toFixed(2) + ')"/>';
  }
  return s;
}
FL.tr = [90, 60, '<rect width="90" height="60" fill="#E30A17"/>' + crescent(34, 30, 15, 5, 12, '#fff') + starP(53, 30, 7.5, '#fff')];
FL.ae = [90, 60, '<rect width="90" height="20" fill="#00732F"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#000"/><rect width="22" height="60" fill="#FF0000"/>'];
FL['in'] = [90, 60, '<rect width="90" height="20" fill="#FF9933"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#138808"/><g stroke="#000080" stroke-width=".9">' +
  (function () { var s = ''; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 12; s += '<line x1="' + (45 - 8 * Math.cos(a)).toFixed(2) + '" y1="' + (30 - 8 * Math.sin(a)).toFixed(2) + '" x2="' + (45 + 8 * Math.cos(a)).toFixed(2) + '" y2="' + (30 + 8 * Math.sin(a)).toFixed(2) + '"/>'; } return s; })() +
  '</g><circle cx="45" cy="30" r="8" fill="none" stroke="#000080" stroke-width="1.6"/><circle cx="45" cy="30" r="1.6" fill="#000080"/>'];
FL.np = [60, 72, ''];
FL.cn = [90, 60, '<rect width="90" height="60" fill="#DE2910"/>' + starP(15, 15, 9, '#FFDE00') +
  [[30, 6], [36, 12], [36, 21], [30, 27]].map(function (p) { return starRot(p[0], p[1], 3, '#FFDE00', Math.atan2(15 - p[1], 15 - p[0]) * 180 / Math.PI + 90); }).join('')];
FL.jp = [90, 60, '<rect width="90" height="60" fill="#fff"/><circle cx="45" cy="30" r="18" fill="#BC002D"/>'];
FL.mn = [90, 60, '<rect width="30" height="60" fill="#C4272F"/><rect x="30" width="30" height="60" fill="#015197"/><rect x="60" width="30" height="60" fill="#C4272F"/><g fill="#F9CF02"><path d="M15 6 q-4 5 0 9 q4 -4 0 -9z"/><circle cx="15" cy="20" r="2.6"/><path d="M10.5 26 L19.5 26 L15 34Z"/><path d="M10.5 38 L19.5 38 L15 30Z"/><circle cx="15" cy="45" r="4"/><rect x="5.5" y="8" width="2.4" height="44"/><rect x="22.1" y="8" width="2.4" height="44"/></g>'];
FL.id = [90, 60, '<rect width="90" height="30" fill="#CE1126"/><rect y="30" width="90" height="30" fill="#fff"/>'];

/* le drapeau du Népal n'est ni carré ni rectangulaire */
var _flagArtBase = flagArt;
flagArt = function (code, x, y, w) {
  if (code !== 'np') return _flagArtBase(code, x, y, w);
  var s = w / 100, d = 'M2 2 L78 58 L36 58 L98 119 L2 119Z', rays = '';
  for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; rays += '<line x1="' + (30 + 9.5 * Math.cos(a)).toFixed(1) + '" y1="' + (92 + 9.5 * Math.sin(a)).toFixed(1) + '" x2="' + (30 + 13.5 * Math.cos(a)).toFixed(1) + '" y2="' + (92 + 13.5 * Math.sin(a)).toFixed(1) + '"/>'; }
  return '<g transform="translate(' + x + ' ' + y + ')"><path transform="translate(6 6) scale(' + s + ')" d="' + d + '" fill="#14284B" opacity=".22"/><g transform="scale(' + s + ')">' +
    '<path d="' + d + '" fill="#DC143C" stroke="#003893" stroke-width="4" stroke-linejoin="miter"/>' +
    '<g transform="rotate(-90 28 40)">' + crescent(28, 40, 9, 3.2, 7.4, '#fff') + '</g><circle cx="28" cy="35" r="2.8" fill="#fff"/>' +
    '<circle cx="30" cy="92" r="7" fill="#fff"/><g stroke="#fff" stroke-width="2.4" stroke-linecap="round">' + rays + '</g></g></g>';
};
function flagSceneA(code, name, c1, c2, fs, pw) {
  var w = code === 'np' ? 140 : 240;
  pw = pw || 220;
  return function () {
    return scene('Drapeau : ' + name, grad(c1, c2), [
      it('<path d="M0 262 Q110 236 220 256 T400 246 V300 H0Z" fill="#fff" opacity=".5"/>'),
      it('<rect x="58" y="36" width="8" height="206" rx="4" fill="#8A6B4A"/><circle cx="62" cy="34" r="7" fill="#FFC93C"/>'),
      it(flagArt(code, 66, 46, w)),
      it('<rect x="' + (200 - pw / 2) + '" y="238" width="' + pw + '" height="44" rx="22" fill="#14284B"/>' + label(200, 269, name, fs || 24, '#fff'))
    ]);
  };
}
function flagTileA(code) {
  if (code !== 'np') return flagTile(code);
  return function () { return '<svg viewBox="0 0 400 300" role="img" aria-label="Drapeau"><rect width="400" height="300" fill="#DCEBFA"/>' + flagArt('np', 146, 34, 112) + '</svg>'; };
}

/* éléments Asie */
var ASIA_D = 'M100 112 L130 84 L170 62 L220 40 L285 44 L340 72 L352 104 L326 128 L304 148 L296 186 L274 218 L256 190 L240 160 L226 190 L208 236 L190 190 L174 162 L140 158 L116 150 L100 138Z';
function asiaBase(extra) {
  return [it(waves(24, '#fff', .45) + waves(288, '#fff', .45)),
    it('<path d="M0 36 L70 28 L92 58 L66 104 L0 112Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="3" stroke-linejoin="round"/>' + label(34, 76, 'Europe', 15, '#fff')),
    it('<path d="M0 204 L74 192 L112 232 L88 300 L0 300Z" fill="#E9CF94" stroke="#C99A3A" stroke-width="3" stroke-linejoin="round"/>' + label(46, 266, 'Afrique', 15, '#7A4A12')),
    it('<path d="' + ASIA_D + '" fill="#F28C60" stroke="#C25A2B" stroke-width="4" stroke-linejoin="round"/><ellipse cx="372" cy="98" rx="9" ry="22" fill="#F28C60" stroke="#C25A2B" stroke-width="3" transform="rotate(20 372 98)"/><ellipse cx="270" cy="258" rx="26" ry="9" fill="#F28C60" stroke="#C25A2B" stroke-width="3"/><ellipse cx="318" cy="268" rx="20" ry="8" fill="#F28C60" stroke="#C25A2B" stroke-width="3"/><ellipse cx="354" cy="256" rx="14" ry="8" fill="#F28C60" stroke="#C25A2B" stroke-width="3"/>')].concat(extra || []);
}
function asiaIntroArt() {
  return scene('Après l’Afrique, l’Asie', grad('#5FB3E8', '#BFE3F7'), asiaBase([it(label(222, 118, 'Asie', 46, '#fff')), stars([[330, 20, 3], [60, 150, 2.5], [150, 276, 2.5], [380, 200, 3]]).replace(/#FFF3B0/g, '#fff')]));
}
function chimney(x, y, w, h, c, d) {
  return '<path d="M' + (x - w / 2) + ' ' + y + ' L' + (x - w * .16) + ' ' + (y - h) + ' Q' + x + ' ' + (y - h - 10) + ' ' + (x + w * .16) + ' ' + (y - h) + ' L' + (x + w / 2) + ' ' + y + 'Z" fill="' + c + '"/><path d="M' + (x - w * .16) + ' ' + (y - h) + ' Q' + x + ' ' + (y - h - 10) + ' ' + (x + w * .16) + ' ' + (y - h) + ' L' + (x + w * .1) + ' ' + (y - h + 12) + ' L' + (x - w * .1) + ' ' + (y - h + 12) + 'Z" fill="' + d + '"/>';
}
function balloon(x, y, s, c1, c2) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 C-36 -10 -44 -66 0 -94 C44 -66 36 -10 0 0Z" fill="' + c1 + '"/><path d="M0 0 C-12 -18 -17 -64 0 -94 C17 -64 12 -18 0 0Z" fill="' + c2 + '"/>' +
    '<path d="M-18 -6 L-8 12 M18 -6 L8 12" stroke="#5A3B1E" stroke-width="2"/><rect x="-9" y="12" width="18" height="12" rx="2" fill="#8A5A2B"/></g>';
}
function cappadociaArt() {
  return scene('Des montagnes de montgolfières au-dessus de la Cappadoce', grad('#FFB48A', '#FFE9C7'), [
    sun(70, 120, 30, '#FFE08A'),
    it(balloon(120, 118, 1.1, '#E63946', '#FFD23F') + balloon(250, 80, .9, '#4D96FF', '#fff') + balloon(330, 150, 1, '#2A9D8F', '#FFD23F') + balloon(190, 190, .7, '#FF9F1C', '#E63946')),
    it('<path d="M0 230 Q100 200 200 226 T400 214 V300 H0Z" fill="#D9A57A"/>'),
    it(chimney(60, 262, 44, 70, '#E3B88C', '#B98A5B') + chimney(130, 270, 36, 56, '#E3B88C', '#B98A5B') + chimney(280, 264, 46, 74, '#E3B88C', '#B98A5B') + chimney(350, 272, 36, 52, '#E3B88C', '#B98A5B'))
  ]);
}
function balloonBigArt() {
  return scene('Une montgolfière avec des touristes, en Cappadoce', grad('#FFB48A', '#FFE9C7'), [
    sun(330, 70, 28, '#FFE08A'),
    it('<path d="M0 252 Q100 226 200 250 T400 240 V300 H0Z" fill="#D9A57A"/>' + chimney(60, 280, 44, 60, '#E3B88C', '#B98A5B') + chimney(340, 282, 40, 54, '#E3B88C', '#B98A5B')),
    it(balloon(200, 190, 1.7, '#E63946', '#FFD23F')),
    it('<g transform="translate(200 190) scale(1.7)"><circle cx="-4" cy="8" r="4" fill="#F2C9A0"/><circle cx="5" cy="8" r="4" fill="#C98B5B"/></g>'),
    it('<rect x="116" y="14" width="168" height="38" rx="19" fill="#14284B"/>' + label(200, 41, 'Cappadoce', 24, '#fff'))
  ]);
}
function kebabArt() {
  return scene('Un kebab', grad('#FFE9C7', '#FFF6E4'), [
    it('<rect y="262" width="400" height="38" fill="#E8C898"/>'),
    it('<path d="M104 130 Q190 70 276 130 L252 262 Q190 282 128 262Z" fill="#F2D49B" stroke="#C99A47" stroke-width="3"/><path d="M118 200 Q190 224 266 200 L252 262 Q190 282 128 262Z" fill="#fff" stroke="#14284B" stroke-width="2.5"/><path d="M146 226 L152 262 M178 232 L180 270 M212 232 L212 270 M246 226 L242 262" stroke="#E63946" stroke-width="5" stroke-linecap="round"/>'),
    it('<path d="M118 130 Q130 100 160 108 Q176 90 200 106 Q226 94 246 112 Q268 112 266 134 Q190 150 118 130Z" fill="#6DBB5A"/><path d="M130 142 Q190 162 258 142 L254 170 Q190 190 134 170Z" fill="#8A4B2A"/><circle cx="160" cy="120" r="10" fill="#E63946"/><circle cx="222" cy="120" r="10" fill="#E63946"/>'),
    it('<path d="M326 70 V270" stroke="#9AA5B1" stroke-width="5" stroke-linecap="round"/><g fill="#8A4B2A"><rect x="308" y="96" width="36" height="34" rx="14"/><rect x="308" y="136" width="36" height="34" rx="14" fill="#A8603A"/><rect x="308" y="176" width="36" height="34" rx="14"/></g><circle cx="326" cy="66" r="7" fill="#9AA5B1"/>'),
    it(sparkle(60, 60, 4).replace('#FFF3B0', '#FFC93C') + sparkle(360, 40, 3).replace('#FFF3B0', '#FFC93C'))
  ]);
}
function burjArt() {
  var win = '';
  for (var i = 0; i < 9; i++) { var x = 14 + i * 28, h = 40 + (i * 37) % 70; win += '<rect x="' + x + '" y="' + (268 - h) + '" width="22" height="' + h + '" fill="' + (i % 2 ? '#A9BED2' : '#8FA7C2') + '"/>'; }
  return scene('Le Burj Khalifa, la plus haute tour du monde', grad('#7CC4F0', '#FFE9C7'), [
    sun(70, 70, 24, '#FFE08A'), cloud(290, 56, .8),
    it(win),
    it('<path d="M178 270 L186 206 L190 176 L194 140 L197 96 L199 54 L200 14 L201 54 L203 96 L206 140 L210 176 L214 206 L222 270Z" fill="#C9D6E4"/><path d="M200 14 L201 54 L203 96 L206 140 L210 176 L214 206 L222 270 L200 270Z" fill="#A9BED2"/><path d="M188 206 H212 M192 176 H208 M195 140 H205 M197 96 H203" stroke="#fff" stroke-width="3"/>'),
    it('<path d="M246 14 V270" stroke="#14284B" stroke-width="3"/><path d="M238 24 L246 12 L254 24 M238 260 L246 272 L254 260" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="262" y="120" width="104" height="40" rx="20" fill="#14284B"/>' + label(314, 149, '828 m', 24, '#fff')),
    it('<rect y="268" width="400" height="32" fill="#E9CF94"/>')
  ]);
}
function person(x, y, c, sk) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + sk + '"/><rect x="' + (x - 6) + '" y="' + (y + 7) + '" width="12" height="16" rx="5" fill="' + c + '"/>'; }
function dancer(x, y, s, c1, c2) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-6 -30 L-9 0 M6 -30 L9 0" stroke="#7A4A12" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M-24 -24 Q0 -40 24 -24 L32 -4 Q0 8 -32 -4Z" fill="' + c1 + '"/><rect x="-10" y="-64" width="20" height="40" rx="8" fill="' + c2 + '"/>' +
    '<path d="M-10 -58 L-28 -92 M10 -58 L28 -92" stroke="#C98B5B" stroke-width="5" stroke-linecap="round"/><circle cx="-28" cy="-94" r="4.5" fill="#C98B5B"/><circle cx="28" cy="-94" r="4.5" fill="#C98B5B"/>' +
    '<circle cx="0" cy="-76" r="12" fill="#C98B5B"/><path d="M-13 -78 Q-12 -92 0 -92 Q12 -92 13 -78 Q6 -86 0 -86 Q-6 -86 -13 -78Z" fill="#14284B"/><circle cx="0" cy="-82" r="1.8" fill="#E63946"/></g>';
}
function bollywoodArt() {
  return scene('Des danseurs de Bollywood', grad('#4B1D7A', '#C2185B'), [
    it('<path d="M70 0 L20 260 L120 260Z M200 0 L150 260 L250 260Z M330 0 L280 260 L380 260Z" fill="#FFF3B0" opacity=".18"/>'),
    it('<ellipse cx="200" cy="272" rx="210" ry="30" fill="#2B0F4A"/>'),
    it('<rect x="86" y="14" width="228" height="52" rx="16" fill="#FFD23F" stroke="#14284B" stroke-width="3"/>' + label(200, 51, 'Bollywood', 32)),
    it(dancer(90, 262, 1.2, '#FF9F1C', '#E63946') + dancer(200, 262, 1.3, '#2A9D8F', '#FFD23F') + dancer(310, 262, 1.2, '#4D96FF', '#FF8FA3')),
    stars([[40, 90, 3], [360, 100, 3], [150, 120, 2.5], [260, 100, 2.5]])
  ]);
}
function tajBuilding() {
  return '<rect x="60" y="206" width="280" height="30" fill="#F2EEE3"/><rect x="140" y="140" width="120" height="66" fill="#FBF8F0"/><path d="M186 206 V168 Q200 150 214 168 V206Z" fill="#C9BFAE"/>' +
    '<path d="M104 190 Q104 158 120 154 Q136 158 136 190Z M264 190 Q264 158 280 154 Q296 158 296 190Z" fill="#FBF8F0" stroke="#D9D2C2" stroke-width="2"/>' +
    '<path d="M158 140 Q158 80 200 70 Q242 80 242 140Z" fill="#FBF8F0" stroke="#D9D2C2" stroke-width="3"/><path d="M200 70 V46" stroke="#C9971A" stroke-width="4"/><circle cx="200" cy="44" r="4" fill="#C9971A"/>' +
    '<rect x="62" y="98" width="14" height="108" fill="#FBF8F0" stroke="#D9D2C2" stroke-width="2"/><path d="M60 98 Q69 80 78 98Z" fill="#FBF8F0" stroke="#D9D2C2" stroke-width="2"/><rect x="324" y="98" width="14" height="108" fill="#FBF8F0" stroke="#D9D2C2" stroke-width="2"/><path d="M322 98 Q331 80 340 98Z" fill="#FBF8F0" stroke="#D9D2C2" stroke-width="2"/>';
}
function heart(x, y, s, c) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 14 C-26 -2 -16 -26 0 -10 C16 -26 26 -2 0 14Z" fill="' + c + '"/>'; }
function tajArt(withHeart) {
  var parts = [
    sun(330, 56, 22, '#FFE08A'),
    it('<rect y="236" width="400" height="64" fill="#5FB3E8"/>'),
    it(tajBuilding()),
    it('<g transform="translate(0 472) scale(1 -1)" opacity=".3">' + tajBuilding() + '</g>' + waves(262, '#fff', .6) + waves(286, '#fff', .45))
  ];
  if (withHeart) parts.push(it(heart(60, 60, 1.8, '#E63946') + heart(112, 36, 1, '#FF8FA3') + heart(340, 120, 1.2, '#E63946')), it('<g transform="translate(200 20)"><path d="M-22 12 L-26 -10 L-12 0 L0 -16 L12 0 L26 -10 L22 12Z" fill="#FFC93C" stroke="#C9971A" stroke-width="2.5" stroke-linejoin="round"/></g>'));
  return scene(withHeart ? 'Le Taj Mahal, construit par amour' : 'Le Taj Mahal', grad('#FFC2A0', '#FFF1DA'), parts);
}
function prayerFlags(y0, y1) {
  var cols = ['#3A6FDB', '#fff', '#E63946', '#3C9A4A', '#FFD23F'], s = '<path d="M0 ' + y0 + ' Q200 ' + (y1 + 70) + ' 400 ' + y0 + '" fill="none" stroke="#14284B" stroke-width="2.5"/>';
  for (var i = 1; i < 14; i++) { var t = i / 14, u = 1 - t, x = t * 400, y = u * u * y0 + 2 * u * t * (y1 + 70) + t * t * y0; s += '<rect x="' + (x - 8) + '" y="' + (y + 1) + '" width="16" height="18" fill="' + cols[i % 5] + '" stroke="#14284B" stroke-width="1.2"/>'; }
  return s;
}
function himalayaArt() {
  return scene('Les montagnes de l’Himalaya', grad('#9CC7EE', '#EAF4FB'), [
    sun(330, 80, 24, '#FFE08A'),
    it('<path d="M0 250 L60 130 L110 180 L180 70 L250 170 L300 110 L400 250V300H0Z" fill="#8FA7C2"/><path d="M180 70 L204 106 L186 100 L170 112 L156 96Z M60 130 L78 156 L62 150 L46 158Z M300 110 L318 136 L302 130 L286 138Z" fill="#fff"/>'),
    it('<path d="M0 270 L90 190 L150 232 L230 160 L310 238 L400 190 V300 H0Z" fill="#6F86A8"/><path d="M230 160 L250 186 L234 182 L218 190Z" fill="#fff"/>'),
    it(prayerFlags(40, 30))
  ]);
}
function greatWallArt() {
  var d = 'M-10 262 Q40 214 84 222 T164 178 T244 156 T324 116 T410 92';
  function tower(x, y) { return '<rect x="' + (x - 11) + '" y="' + (y - 34) + '" width="22" height="34" fill="#B98A5B" stroke="#14284B" stroke-width="2"/><path d="M' + (x - 15) + ' ' + (y - 34) + ' L' + x + ' ' + (y - 50) + ' L' + (x + 15) + ' ' + (y - 34) + 'Z" fill="#B5523B" stroke="#14284B" stroke-width="2" stroke-linejoin="round"/><rect x="' + (x - 4) + '" y="' + (y - 26) + '" width="8" height="10" fill="#5A3B1E"/>'; }
  return scene('La Grande Muraille de Chine', grad('#BFE3FF', '#F2F9FF'), [
    sun(340, 50, 20, '#FFD23F'), cloud(40, 54, .8),
    it('<path d="M0 220 L60 140 L120 200 L190 110 L270 200 L330 150 L400 220V300H0Z" fill="#7FB07A"/><path d="M0 264 L80 200 L160 250 L260 190 L400 262V300H0Z" fill="#5E9B5A"/>'),
    it('<path d="' + d + '" fill="none" stroke="#14284B" stroke-width="18" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#C9A06B" stroke-width="14" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#8A6A3E" stroke-width="3" stroke-dasharray="7 7"/>'),
    it(tower(84, 222) + tower(164, 178) + tower(244, 156) + tower(324, 116)),
    it('<rect x="112" y="252" width="176" height="38" rx="19" fill="#14284B"/>' + label(200, 279, '2 000 ans', 24, '#fff'))
  ]);
}
function sakura(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 Q-4 -40 -14 -64 M-2 -40 Q16 -56 30 -80" fill="none" stroke="#6B4A2B" stroke-width="8" stroke-linecap="round"/><g fill="#FFB8D0"><circle cx="-20" cy="-74" r="22"/><circle cx="8" cy="-90" r="26"/><circle cx="34" cy="-80" r="20"/><circle cx="-4" cy="-62" r="18"/></g><g fill="#FF8FB5"><circle cx="-14" cy="-80" r="5"/><circle cx="14" cy="-96" r="5"/><circle cx="32" cy="-78" r="5"/></g></g>';
}
function fujiArt() {
  return scene('Le mont Fuji', grad('#FFC8D8', '#FFEFE0'), [
    sun(70, 70, 26, '#FF9F8A'), cloud(290, 50, .8),
    it('<path d="M20 240 L160 76 Q200 64 240 76 L380 240Z" fill="#6F86C2"/><path d="M160 76 Q200 64 240 76 L262 104 L240 98 L222 116 L200 96 L178 116 L160 98 L138 104Z" fill="#fff"/>'),
    it('<rect y="236" width="400" height="64" fill="#5FB3E8"/>' + waves(258, '#fff', .55) + waves(284, '#fff', .4)),
    sakura(70, 262, 1.2), sakura(350, 266, 1)
  ]);
}
function sushiArt() {
  return scene('Des sushis et des boulettes de riz', grad('#FFE9C7', '#FFF6E4'), [
    it('<ellipse cx="200" cy="200" rx="180" ry="80" fill="#5A3B1E"/><ellipse cx="200" cy="196" rx="170" ry="72" fill="#8A5A2B"/>'),
    it('<g transform="translate(86 196)"><path d="M-34 24 L0 -36 L34 24Z" fill="#fff" stroke="#C9D3DE" stroke-width="2.5" stroke-linejoin="round"/><path d="M-22 24 L-16 6 H16 L22 24Z" fill="#14284B"/></g><g transform="translate(160 214)"><path d="M-34 24 L0 -36 L34 24Z" fill="#fff" stroke="#C9D3DE" stroke-width="2.5" stroke-linejoin="round"/><path d="M-22 24 L-16 6 H16 L22 24Z" fill="#14284B"/></g>'),
    it('<g transform="translate(240 190)"><ellipse rx="34" ry="16" fill="#fff" stroke="#C9D3DE" stroke-width="2"/><path d="M-36 -2 Q0 -26 36 -2 Q0 8 -36 -2Z" fill="#FF8A5B"/><path d="M-20 -8 q10 -6 22 0 M0 -12 q10 -4 20 2" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/></g><g transform="translate(296 214)"><ellipse rx="30" ry="14" fill="#fff" stroke="#C9D3DE" stroke-width="2"/><path d="M-32 -2 Q0 -22 32 -2 Q0 8 -32 -2Z" fill="#D62839"/></g>'),
    it('<g transform="translate(206 236)"><circle r="20" fill="#14284B"/><circle r="13" fill="#fff"/><circle r="5" fill="#FF8A5B"/></g>'),
    it('<ellipse cx="318" cy="170" rx="18" ry="12" fill="#7CC36A" stroke="#4E9A43" stroke-width="2"/>'),
    sparkle(40, 50, 4).replace('#FFF3B0', '#FFC93C')
  ]);
}
function yurt(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-46" y="-40" width="92" height="40" fill="#F4EFE0" stroke="#14284B" stroke-width="3"/><path d="M-56 -40 L0 -90 L56 -40Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M-46 -40 H46" stroke="#E63946" stroke-width="6"/><rect x="-12" y="-30" width="24" height="30" rx="3" fill="#C2410C" stroke="#14284B" stroke-width="2.5"/><circle cx="0" cy="-88" r="5" fill="#14284B"/></g>';
}
function sheep(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-10" y="-4" width="4" height="10" fill="#14284B"/><rect x="6" y="-4" width="4" height="10" fill="#14284B"/><circle cx="-8" cy="-12" r="9" fill="#fff" stroke="#C9D3DE" stroke-width="2"/><circle cx="6" cy="-14" r="10" fill="#fff" stroke="#C9D3DE" stroke-width="2"/><circle cx="-2" cy="-18" r="9" fill="#fff"/><ellipse cx="18" cy="-12" rx="7" ry="6" fill="#3A3A4A"/></g>'; }
function yurtArt() {
  return scene('Des yourtes dans la steppe mongole', grad('#9CC7EE', '#EAF4FB'), [
    sun(330, 56, 22, '#FFE08A'), cloud(60, 60, .9),
    it('<path d="M0 190 L70 130 L140 180 L220 120 L300 180 L360 140 L400 190V300H0Z" fill="#A9BED2"/>'),
    it('<path d="M0 218 Q120 196 240 216 T400 208 V300 H0Z" fill="#9CCB6A"/><path d="M0 262 Q130 242 260 262 T400 254 V300 H0Z" fill="#7CB454"/>'),
    it(yurt(110, 250, 1.3)), it(yurt(290, 262, 1.1)), it(sheep(210, 276, 1)), it(sheep(350, 288, .9)), it(sheep(40, 288, .9))
  ]);
}
function jungleBg() {
  return it('<path d="M0 224 Q120 206 240 226 T400 216 V300 H0Z" fill="#2F8F46"/><path d="M0 266 Q140 250 260 266 T400 258 V300 H0Z" fill="#1F7A3A"/>') +
    it('<g fill="#1F7A3A"><ellipse cx="30" cy="190" rx="34" ry="14" transform="rotate(-30 30 190)"/><ellipse cx="60" cy="204" rx="30" ry="12" transform="rotate(20 60 204)"/><ellipse cx="370" cy="186" rx="34" ry="14" transform="rotate(30 370 186)"/><ellipse cx="344" cy="206" rx="30" ry="12" transform="rotate(-20 344 206)"/></g>');
}
function mango(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse rx="22" ry="17" fill="#FFB703" transform="rotate(-20)"/><path d="M-8 -16 Q14 -20 20 0 Q14 -6 -8 -16Z" fill="#EF476F" opacity=".7"/><path d="M-4 -18 Q4 -30 14 -24 Q8 -16 -4 -18Z" fill="#3C9A4A"/></g>'; }
function mangoArt() {
  return scene('Des mangues pour attirer les orangs-outans', grad('#BDE9B0', '#F0FADD'), [
    jungleBg(),
    it('<path d="M0 74 Q120 46 250 64 T400 50" fill="none" stroke="#6B4A2B" stroke-width="14" stroke-linecap="round"/><path d="M60 70 Q50 100 70 118 M150 62 Q142 96 160 112 M250 66 Q244 100 262 118 M330 56 Q324 90 342 106" fill="none" stroke="#3C9A4A" stroke-width="5"/>'),
    it(mango(70, 130, .9) + mango(160, 122, 1) + mango(262, 130, .95) + mango(342, 118, .9)),
    it('<ellipse cx="200" cy="262" rx="110" ry="22" fill="#8A5A2B"/><ellipse cx="200" cy="250" rx="100" ry="18" fill="#A8703A"/>'),
    it(mango(150, 238, 1.1) + mango(200, 232, 1.2) + mango(250, 240, 1.1) + mango(176, 220, 1) + mango(226, 218, 1))
  ]);
}
function orangutan(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<path d="M-24 -30 Q-52 -30 -56 -78" fill="none" stroke="#C1561B" stroke-width="12" stroke-linecap="round"/><path d="M24 -30 Q50 -22 70 -52" fill="none" stroke="#C1561B" stroke-width="12" stroke-linecap="round"/>' +
    '<rect x="-24" y="-8" width="14" height="26" rx="6" fill="#C1561B"/><rect x="10" y="-8" width="14" height="26" rx="6" fill="#C1561B"/>' +
    '<ellipse cx="0" cy="-34" rx="30" ry="32" fill="#D9682A"/><circle cx="0" cy="-86" r="26" fill="#C1561B"/><ellipse cx="0" cy="-82" rx="17" ry="16" fill="#E8A87C"/>' +
    '<circle cx="-7" cy="-86" r="2.8" fill="#14284B"/><circle cx="7" cy="-86" r="2.8" fill="#14284B"/><circle cx="-2" cy="-78" r="1.4" fill="#14284B"/><circle cx="2" cy="-78" r="1.4" fill="#14284B"/><path d="M-6 -73 Q0 -68 6 -73" fill="none" stroke="#14284B" stroke-width="2.2" stroke-linecap="round"/>' +
    '<g transform="translate(72 -56)"><ellipse rx="14" ry="11" fill="#FFB703" transform="rotate(-20)"/></g></g>';
}
function orangutanArt() {
  return scene('Un orang-outan', grad('#BDE9B0', '#F0FADD'), [
    jungleBg(),
    it('<path d="M0 190 Q100 170 220 184 T400 170" fill="none" stroke="#6B4A2B" stroke-width="16" stroke-linecap="round"/><path d="M280 170 q20 -30 50 -26 q-10 20 -50 26Z M60 184 q-20 -26 -50 -22 q8 20 50 22Z" fill="#3C9A4A"/>'),
    it(orangutan(180, 190, 1.6)), it(sparkle(330, 90, 4).replace('#FFF3B0', '#FFC93C') + sparkle(60, 80, 3).replace('#FFF3B0', '#FFC93C'))
  ]);
}

/* Asie : nouveaux drapeaux et dessins */
FL.am = [90, 60, '<rect width="90" height="20" fill="#D90012"/><rect y="20" width="90" height="20" fill="#0033A0"/><rect y="40" width="90" height="20" fill="#F2A800"/>'];
FL.sy = [90, 60, '<rect width="90" height="20" fill="#CE1126"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#000"/>' + starP(30, 30, 6.5, '#007A3D') + starP(60, 30, 6.5, '#007A3D')];
FL.il = [90, 60, '<rect width="90" height="60" fill="#fff"/><rect y="6" width="90" height="8" fill="#0038B8"/><rect y="46" width="90" height="8" fill="#0038B8"/><polygon points="45,17 55,34.5 35,34.5" fill="none" stroke="#0038B8" stroke-width="2.4"/><polygon points="45,43 55,25.5 35,25.5" fill="none" stroke="#0038B8" stroke-width="2.4"/>'];
FL.sa = [90, 60, '<rect width="90" height="60" fill="#006C35"/><path d="M18 22 q6 -9 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M28 31 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M22 43 H68 M62 39 L68 43 L62 47" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'];
FL.ir = [90, 60, '<rect width="90" height="20" fill="#239F40"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#DA0000"/><circle cx="45" cy="30" r="5.5" fill="none" stroke="#DA0000" stroke-width="2"/><path d="M45 23.5 v13 M38.5 30 h13" stroke="#DA0000" stroke-width="1.6"/>'];
FL.kz = [90, 60, '<rect width="90" height="60" fill="#00AFCA"/><circle cx="45" cy="24" r="8" fill="#FEC50C"/>' + (function () { var s = ''; for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8; s += '<path d="M' + (45 + 10 * Math.cos(a)).toFixed(1) + ' ' + (24 + 10 * Math.sin(a)).toFixed(1) + ' L' + (45 + 15 * Math.cos(a)).toFixed(1) + ' ' + (24 + 15 * Math.sin(a)).toFixed(1) + '" stroke="#FEC50C" stroke-width="1.8"/>'; } return s; })() + '<path d="M20 44 Q45 54 70 44 Q45 48 20 44Z" fill="#FEC50C"/><path d="M14 8 v44" stroke="#FEC50C" stroke-width="2" opacity=".0"/>'];

function rankArt(aria, rows) {
  var out = '';
  rows.forEach(function (r, i) {
    var y = 40 + i * 52;
    out += '<rect x="24" y="' + y + '" width="' + r[2] + '" height="42" rx="21" fill="' + (r[3] ? '#FF6B4A' : '#fff') + '" stroke="#14284B" stroke-width="3"/>' +
      '<text x="46" y="' + (y + 29) + '" ' + FONT + ' font-size="22" fill="#14284B">' + r[0] + '. ' + r[1] + '</text>';
  });
  return scene(aria, grad('#FFE9C7', '#FFF6E4'), [it(out)]);
}
function armeniaBordersArt() {
  return afBlocks('L’Arménie et ses voisins : la Géorgie, l’Azerbaïdjan et la Turquie', '#FFE9C7', '#FFF6E4', [
    [110, 18, 200, 50, '#F4A0A0', [[210, 52, 'Géorgie', 26]]],
    [24, 80, 110, 160, '#FFB38A', [[79, 168, 'Turquie', 24]]],
    [144, 80, 112, 160, '#F2A800', [[200, 168, 'Arménie', 26]]],
    [266, 80, 110, 160, '#9ED8A0', [[321, 168, 'Azerbaïdjan', 17]]]
  ]);
}
function baklavaArt() {
  function piece(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 -34 L58 0 L0 34 L-58 0Z" fill="#E8A93A" stroke="#B9791C" stroke-width="3" stroke-linejoin="round"/><path d="M0 -34 L0 34 M-29 -17 L29 17 M29 -17 L-29 17" stroke="#C98A28" stroke-width="2.5"/><path d="M-58 0 L0 34 L58 0 L58 12 L0 46 L-58 12Z" fill="#C98A28" stroke="#B9791C" stroke-width="3" stroke-linejoin="round"/>' +
      '<g fill="#8FC24A"><circle cx="-8" cy="-4" r="4"/><circle cx="12" cy="4" r="4"/><circle cx="0" cy="12" r="3.4"/><circle cx="-18" cy="6" r="3.4"/><circle cx="20" cy="-8" r="3.4"/></g></g>';
  }
  return scene('Du baklava, une pâtisserie aux noix, au sirop et aux pistaches', grad('#FFE0B0', '#FFF4DA'), [
    it('<ellipse cx="200" cy="224" rx="160" ry="30" fill="#fff" stroke="#14284B" stroke-width="3"/>'),
    it(piece(130, 188) + piece(270, 188) + piece(200, 160)),
    it('<g fill="#8FC24A"><circle cx="64" cy="244" r="4"/><circle cx="338" cy="246" r="4"/><circle cx="96" cy="252" r="3.4"/></g>'),
    it(ocPill(200, 62, 150, 'Baklava', 26))
  ]);
}
function eblaArt() {
  var tabs = '';
  [[84, 232, -6], [150, 238, 4], [216, 230, -3], [282, 238, 7], [118, 262, 3], [188, 266, -5], [256, 264, 4]].forEach(function (t) {
    tabs += '<g transform="translate(' + t[0] + ' ' + t[1] + ') rotate(' + t[2] + ')"><rect x="-30" y="-22" width="60" height="44" rx="9" fill="#C98A5A" stroke="#8F5A30" stroke-width="3"/><path d="M-18 -10 l5 5 l-5 5 M-6 -10 l5 5 l-5 5 M6 -10 l5 5 l-5 5 M-18 6 l5 5 M-6 6 l5 5 M6 6 l5 5" fill="none" stroke="#6B3F1C" stroke-width="2.5" stroke-linecap="round"/></g>';
  });
  return scene('Les ruines d’Ebla et ses tablettes d’argile', grad('#FFD8A8', '#FFF0D2'), [
    sun(334, 54, 24, '#FF9F1C'),
    it('<path d="M0 150 L40 150 L40 110 L70 110 L70 150 L130 150 L130 124 L168 124 L168 150 L400 150 V300 H0Z" fill="#D9B27A" stroke="#A67C3D" stroke-width="3" stroke-linejoin="round"/><path d="M20 190 H380 M60 170 H340" stroke="#A67C3D" stroke-width="3" opacity=".5"/>'),
    it('<rect y="210" width="400" height="90" fill="#E5B466"/>'),
    it(tabs),
    it(ocPill(200, 60, 230, '1 800 tablettes', 26))
  ]);
}
function damascusMosqueArt() {
  return scene('La grande mosquée des Omeyyades à Damas', grad('#BFE3FF', '#F2F9FF'), [
    cloud(40, 50, .8), cloud(300, 40, .7),
    it('<rect x="48" y="92" width="34" height="140" fill="#E9DCC0" stroke="#8A6B4A" stroke-width="3"/><path d="M44 94 L65 60 L86 94Z" fill="#7A8CA8" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><rect x="318" y="92" width="34" height="140" fill="#E9DCC0" stroke="#8A6B4A" stroke-width="3"/><path d="M314 94 L335 60 L356 94Z" fill="#7A8CA8" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it('<rect x="110" y="140" width="180" height="92" fill="#F2E8D0" stroke="#8A6B4A" stroke-width="3"/><path d="M130 140 a70 70 0 0 1 140 0Z" fill="#9FB4C8" stroke="#14284B" stroke-width="3"/><rect x="197" y="62" width="6" height="22" fill="#14284B"/><circle cx="200" cy="58" r="6" fill="#FFC93C"/>'),
    it('<path d="M124 232 V186 a14 14 0 0 1 28 0 V232 M186 232 V186 a14 14 0 0 1 28 0 V232 M248 232 V186 a14 14 0 0 1 28 0 V232" fill="#7A8CA8" stroke="#14284B" stroke-width="2.5"/>'),
    it('<rect y="232" width="400" height="68" fill="#E5D3AE"/><path d="M0 264 H400" stroke="#C9B88F" stroke-width="3"/>')
  ]);
}
function israelStarArt() {
  return scene('Une étoile de David', grad('#CFE3FA', '#F4F9FF'), [
    it('<rect x="40" y="34" width="320" height="16" fill="#0038B8"/><rect x="40" y="250" width="320" height="16" fill="#0038B8"/>'),
    it('<polygon points="200,76 262,184 138,184" fill="none" stroke="#0038B8" stroke-width="12" stroke-linejoin="miter"/><polygon points="200,224 262,116 138,116" fill="none" stroke="#0038B8" stroke-width="12" stroke-linejoin="miter"/>')
  ]);
}
function kaabaArt() {
  var crowd = '';
  for (var i = 0; i < 28; i++) { var a = i * Math.PI * 2 / 28, x = 200 + 150 * Math.cos(a), y = 214 + 40 * Math.sin(a); crowd += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.4" fill="' + (i % 3 ? '#fff' : '#F4F1E6') + '" stroke="#8A8A8A" stroke-width="1"/>'; }
  return scene('La Kaaba, le grand bâtiment noir de La Mecque', grad('#FFD8A8', '#FFF0D2'), [
    sun(340, 50, 22, '#FF9F1C'),
    it('<ellipse cx="200" cy="214" rx="176" ry="48" fill="#EFE3C8" stroke="#C9B88F" stroke-width="3"/>'),
    it('<g transform="translate(200 150)"><path d="M-54 -50 L54 -50 L54 40 L-54 40Z" fill="#1E1E24" stroke="#000" stroke-width="3"/><path d="M-54 -26 H54" stroke="#E5B33A" stroke-width="9"/><rect x="-14" y="-4" width="28" height="44" rx="4" fill="#E5B33A"/></g>'),
    it(crowd)
  ]);
}
function kazakhArt() {
  return scene('La grande steppe du Kazakhstan, avec un aigle', grad('#BFE8FF', '#EAF8D7'), [
    sun(320, 56, 26, '#FFD23F'),
    it('<path d="M0 170 L70 110 L120 150 L190 96 L260 160 L330 120 L400 168V300H0Z" fill="#9FB4C8" stroke="#6F8BB0" stroke-width="3" stroke-linejoin="round"/><path d="M70 110 L84 124 L70 120 L58 126Z M190 96 L206 114 L190 108 L176 116Z" fill="#fff"/>'),
    it('<path d="M0 196 Q120 176 240 198 T400 190 V300 H0Z" fill="#9ED76A"/><path d="M0 250 Q140 232 260 250 T400 244 V300 H0Z" fill="#6DBB5A"/>'),
    it('<g transform="translate(150 70)"><path d="M-70 -6 Q-36 -34 0 -2 Q36 -34 70 -6 Q36 -8 12 16 L0 34 L-12 16 Q-36 -8 -70 -6Z" fill="#E5B33A" stroke="#8F6A12" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-2" r="8" fill="#E5B33A" stroke="#8F6A12" stroke-width="3"/><path d="M6 -2 L16 2 L6 4Z" fill="#14284B"/></g>')
  ]);
}
function coverAsiaArt() {
  var cs = [['jp', 30, 36, -8], ['in', 150, 28, 5], ['cn', 270, 40, -5], ['tr', 36, 150, 6], ['ae', 156, 160, -6], ['id', 276, 148, 8]], g = '';
  cs.forEach(function (c) { g += '<g transform="rotate(' + c[3] + ' ' + (c[1] + 50) + ' ' + (c[2] + 33) + ')">' + flagArt(c[0], c[1], c[2], 100) + '</g>'; });
  return scene('Plein de drapeaux d’Asie', grad('#FF5D8F', '#B0124F'), [sparkle(20, 20, 3), sparkle(380, 270, 3), sparkle(350, 20, 2.5), it(g)]);
}
function finAsiaArt() {
  var codes = ['am', 'tr', 'sy', 'il', 'sa', 'ae', 'ir', 'kz', 'in', 'np', 'cn', 'jp', 'mn', 'id'], out = [];
  codes.forEach(function (c, i) {
    var row = i < 5 ? 0 : i < 10 ? 1 : 2, col = row === 0 ? i : row === 1 ? i - 5 : i - 10, n = row === 2 ? 4 : 5, w = c === 'np' ? 26 : 48;
    var x = (400 - n * 70) / 2 + 11 + col * 70 + (c === 'np' ? 11 : 0), y = 104 + row * 62;
    out.push(it('<rect x="' + (x + w / 2 - 2) + '" y="' + (y - 14) + '" width="4" height="14" fill="#8A6B4A"/>' + flagArt(c, x, y, w)));
  });
  return scene('Tous les drapeaux visités', grad('#FFD6E8', '#FFF1F7'), [it(label(200, 62, 'Fin', 52))].concat(out));
}

STORIES.splice(2, 0, {
  title: '3. Asie', coverArt: coverAsiaArt, mark: '?',
  tiles: ['am', 'tr', 'sy', 'il', 'sa', 'ae', 'ir', 'kz', 'in', 'np', 'cn', 'jp', 'mn', 'id'].map(flagTileA),
  scenes: [
    { tile: -1, text: 'J’ai adoré l’Afrique ! Maintenant c’est l’Asie !', art: asiaIntroArt },

    { tile: 0, text: 'Bienvenue en Arménie. Capitale : Erevan.', art: flagSceneA('am', 'Arménie', '#FFE9C7', '#FFF6E4') },
    { tile: 0, text: 'L’Arménie est frontalière avec la Géorgie, l’Azerbaïdjan et la Turquie. Allons dans la Turquie.', art: armeniaBordersArt },

    { tile: 1, text: 'Voici la Turquie. Capitale : Ankara. Langue principale : turc.', art: flagSceneA('tr', 'Turquie', '#F8D5D5', '#FDF1F1') },
    { tile: 1, text: 'Oh ! Il y a une montgolfière ! Et une autre ! Encore une autre ! Pourquoi il y a des montgolfières partout ?', art: cappadociaArt },
    { tile: 1, text: 'On est dans une région de Turquie appelée la Cappadoce. Les touristes adorent y faire des tours en montgolfières pour admirer les paysages magnifiques.', art: balloonBigArt },
    { tile: 1, text: 'Le kebab est une nourriture turque très bonne signifiant viande grillée.', art: kebabArt },
    { tile: 1, text: 'Le baklava est une pâtisserie turque très bonne. C’est une viennoiserie faite de pâte très fine avec des noix à l’intérieur et recouverte de sirop sucré et de pistaches écrasées. Miam ! Miam ! Miam ! Direction : la Syrie.', art: baklavaArt },

    { tile: 2, text: 'Bienvenue en Syrie. Capitale : Damas.', art: flagSceneA('sy', 'Syrie', '#F8D5D5', '#E4F5E0') },
    { tile: 2, text: 'Voici la vieille ville d’Ebla. C’est ici qu’on a trouvé 1 800 tablettes en argile. Les tablettes sont des sortes de livres en argile.', art: eblaArt },
    { tile: 2, text: 'Allons faire un tour à Damas, une très vieille ville. Voici Damas. C’est quoi, ce grand bâtiment ? Voici la grande mosquée des Omeyyades. C’est quoi, une mosquée ? Une mosquée est un lieu de prière et de rassemblement pour les musulmans. Direction : Israël.', art: damascusMosqueArt },

    { tile: 3, text: 'Voici Israël. Capitale : Jérusalem.', art: flagSceneA('il', 'Israël', '#CFE3FA', '#F4F9FF') },
    { tile: 3, text: 'Israël est le seul État juif au monde. Direction : l’Arabie Saoudite.', art: israelStarArt },

    { tile: 4, text: 'Voici l’Arabie Saoudite. Capitale : Ryad. Langue principale : arabe.', art: flagSceneA('sa', 'Arabie Saoudite', '#D6EFD6', '#F4FBF4') },
    { tile: 4, text: 'Voici La Mecque. Cette ville est le lieu de naissance du prophète Mohammad, fondateur de l’islam. Ils font un pèlerinage. Voici le grand bâtiment noir de la Kaaba. Direction : les Émirats Arabes Unis.', art: kaabaArt },

    { tile: 5, text: 'Bienvenue aux Émirats Arabes Unis. Capitale : Abou Dhabi.', art: flagSceneA('ae', 'Émirats arabes unis', '#D6EFD6', '#F4FBF4', 19, 270) },
    { tile: 5, text: 'Voici le Burj Khalifa. Mesurant 828 mètres de haut, c’est la plus grande construction du monde. C’est méga gigantesque ! Direction : l’Iran.', art: burjArt },

    { tile: 6, text: 'Voici l’Iran. Capitale : Téhéran.', art: flagSceneA('ir', 'Iran', '#E4F5E0', '#FBEDEE') },
    { tile: 6, text: 'L’Iran est grand ! L’Iran est le deuxième plus grand pays du Moyen-Orient après l’Arabie Saoudite. Direction : le Kazakhstan.', art: function () { return rankArt('Le classement des plus grands pays du Moyen-Orient : l’Iran est deuxième', [['1', 'Arabie saoudite', 340], ['2', 'Iran', 280, true]]); } },

    { tile: 7, text: 'Bienvenue au Kazakhstan. Capitale : Astana.', art: flagSceneA('kz', 'Kazakhstan', '#CFEFFB', '#FFF6C9') },
    { tile: 7, text: 'Le Kazakhstan est un grand pays. Direction : l’Inde.', art: kazakhArt },

    { tile: 8, text: 'Voici l’Inde. 1,4 milliard d’habitants. Capitale : New Delhi. Langues principales : hindi et anglais. Monnaie : la roupie.', art: flagSceneA('in', 'Inde', '#FFE9C7', '#E4F5E0') },
    { tile: 8, text: 'Bienvenue à la ville de Mumbai. Voici Bollywood. Bollywood est un mélange des mots Bombay, l’ancien nom de Mumbai et Hollywood. En plus d’être un quartier de Los Angeles, Hollywood est le nom que l’on donne généralement au cinéma des États-Unis.', art: bollywoodArt },
    { tile: 8, text: 'Allons au Taj Mahal ! Correct. Le Taj Mahal est l’une des 7 merveilles modernes du monde. C’est trop beau ! Direction suivante : le Népal.', art: function () { return tajArt(false); } },

    { tile: 9, text: 'Bienvenue au Népal. Capitale : Katmandou.', art: flagSceneA('np', 'Népal', '#D3E2F8', '#FBEDEE', 26, 200) },
    { tile: 9, text: 'Voici l’Everest. Se trouvant dans la chaîne de montagnes de l’Himalaya, il mesure 8 849 mètres de haut. C’est le point le plus haut de la Terre. Direction : la Chine.', art: himalayaArt },

    { tile: 10, text: 'Voici la Chine. Capitale : Pékin. Langue principale : mandarin.', art: flagSceneA('cn', 'Chine', '#F8D5D5', '#FFF6C9') },
    { tile: 10, text: 'La Chine est le quatrième pays le plus grand au monde après les États-Unis, le Canada et la Russie.', art: function () { return rankArt('Le classement des plus grands pays : la Chine est quatrième', [['1', 'Russie', 340], ['2', 'Canada', 300], ['3', 'États-Unis', 260], ['4', 'Chine', 220, true]]); } },
    { tile: 10, text: 'Allons voir… la Grande Muraille de Chine. Il a fallu 2 000 ans pour construire tout le mur. Direction : le Japon.', art: greatWallArt },

    { tile: 11, text: 'Bienvenue au Japon. Capitale : Tokyo. Langue principale : japonais. Monnaie : le yen.', art: flagSceneA('jp', 'Japon', '#F8D5E0', '#FDF1F5') },
    { tile: 11, text: 'Regarde ! Voici le mont Fuji, un volcan de 3 kilomètres de haut.', art: fujiArt },
    { tile: 11, text: 'Miam ! Des sushis ! Direction : la Mongolie.', art: sushiArt },

    { tile: 12, text: 'Voici la Mongolie. Capitale : Oulan-Bator.', art: flagSceneA('mn', 'Mongolie', '#F8D5D5', '#D3E2F8') },
    { tile: 12, text: 'Voici la yourte mongole faite en laine. Direction : l’Indonésie.', art: yurtArt },

    { tile: 13, text: 'Bienvenue en Indonésie. Capitale : Jakarta. Langue principale : indonésien.', art: flagSceneA('id', 'Indonésie', '#F8D5D5', '#FDF1F1') },
    { tile: 13, text: 'Voici des mangues.', art: mangoArt },
    { tile: 13, text: 'Des orangs-outans ! Il est trop beau !', art: orangutanArt },
    { tile: 13, text: 'Fin', art: finAsiaArt }
  ]
});

/* ---------- Histoire : l'Amérique du Nord ---------- */
FL.us = [90, 60, (function () { var t = '<rect width="90" height="60" fill="#fff"/>'; for (var i = 0; i < 13; i += 2) t += '<rect y="' + (i * 60 / 13).toFixed(2) + '" width="90" height="' + (60 / 13 + .05).toFixed(2) + '" fill="#B22234"/>'; t += '<rect width="36" height="' + (7 * 60 / 13).toFixed(2) + '" fill="#3C3B6E"/>'; for (var r = 0; r < 4; r++) for (var c = 0; c < 5; c++) t += '<circle cx="' + (4.5 + c * 6.8).toFixed(1) + '" cy="' + (4.5 + r * 7.4).toFixed(1) + '" r="1.5" fill="#fff"/>'; return t; })()];
FL.ca = [90, 60, '<rect width="90" height="60" fill="#fff"/><rect width="22.5" height="60" fill="#D80621"/><rect x="67.5" width="22.5" height="60" fill="#D80621"/><path d="M45 10 L49 20 L56 17 L54 28 L62 24 L59 33 L64 36 L47 43 L47 52 L43 52 L43 43 L26 36 L31 33 L28 24 L36 28 L34 17 L41 20Z" fill="#D80621"/>'];
FL.mx = [90, 60, '<rect width="30" height="60" fill="#006847"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#CE1126"/><circle cx="45" cy="30" r="7" fill="#8C6B2F"/><path d="M39 33 q6 6 12 0" fill="none" stroke="#006847" stroke-width="2"/>'];
FL.pa = [90, 60, '<rect width="90" height="60" fill="#fff"/><rect x="45" width="45" height="30" fill="#D21034"/><rect y="30" width="45" height="30" fill="#005293"/>' + starP(22.5, 15, 9, '#005293') + starP(67.5, 45, 9, '#D21034')];
FL.jm = [90, 60, '<rect width="90" height="60" fill="#009B3A"/><path d="M0 0 L45 30 L0 60Z M90 0 L45 30 L90 60Z" fill="#000"/><path d="M0 0 L90 60 M90 0 L0 60" stroke="#FED100" stroke-width="9"/>'];
FL.cu = [90, 60, '<rect width="90" height="60" fill="#002A8F"/><rect y="12" width="90" height="12" fill="#fff"/><rect y="36" width="90" height="12" fill="#fff"/><path d="M0 0 L52 30 L0 60Z" fill="#CF142B"/>' + starP(17, 30, 10, '#fff')];
FL.bs = [90, 60, '<rect width="90" height="60" fill="#00ABC9"/><rect y="20" width="90" height="20" fill="#FAE042"/><path d="M0 0 L38 30 L0 60Z" fill="#000"/>'];
FL.tt = [90, 60, '<rect width="90" height="60" fill="#CE1126"/><path d="M0 0 L90 60" stroke="#fff" stroke-width="22"/><path d="M0 0 L90 60" stroke="#000" stroke-width="12"/>'];
FL.cr = [90, 60, '<rect width="90" height="60" fill="#002B7F"/><rect y="10" width="90" height="40" fill="#fff"/><rect y="20" width="90" height="20" fill="#CE1126"/>'];

function naPalm(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 Q-8 -50 4 -96" fill="none" stroke="#8A5A2B" stroke-width="9" stroke-linecap="round"/><g fill="#3C9A4A" stroke="#2F7A32" stroke-width="2"><path d="M4 -96 q-40 -14 -62 14 q36 -6 62 -14Z"/><path d="M4 -96 q40 -14 62 14 q-36 -6 -62 -14Z"/><path d="M4 -96 q-26 -36 -58 -30 q30 6 58 30Z"/><path d="M4 -96 q26 -36 58 -30 q-30 6 -58 30Z"/><path d="M4 -96 q0 -40 6 -50 q-4 24 -6 50Z"/></g><circle cx="2" cy="-92" r="4" fill="#6B4A2B"/></g>';
}
function naIntroArt() {
  return scene('L’Amérique du Nord', grad('#5FB3E8', '#BFE3F7'), [
    it(waves(30, '#fff', .45) + waves(285, '#fff', .45)),
    it('<path d="M60 70 L130 46 L200 54 L270 40 L338 64 L320 108 L296 132 L262 160 L252 190 L270 226 L246 236 L222 206 L190 176 L146 156 L104 130 L74 100Z" fill="#F4C76A" stroke="#C99A3A" stroke-width="4" stroke-linejoin="round"/>'),
    it(label(190, 112, 'Amérique du Nord', 26, '#7A4A12')),
    stars([[340, 200, 3], [60, 220, 2.5], [340, 260, 2.5]]).replace(/#FFF3B0/g, '#fff')
  ]);
}
function naFlagBigArt() {
  return scene('Le drapeau des États-Unis', grad('#D3E2F8', '#FBEDEE'), [
    it('<rect x="50" y="26" width="8" height="250" rx="4" fill="#8A6B4A"/><circle cx="54" cy="24" r="7" fill="#FFC93C"/>'),
    it(flagArt('us', 62, 34, 280)),
    it('<rect x="66" y="240" width="130" height="38" rx="19" fill="#B22234"/>' + label(131, 267, '13 bandes', 22, '#fff')),
    it('<rect x="206" y="240" width="130" height="38" rx="19" fill="#3C3B6E"/>' + label(271, 267, '50 étoiles', 22, '#fff'))
  ]);
}
function naLibertyArt() {
  return scene('La Statue de la Liberté à New York', grad('#BFE3F7', '#EAF6FB'), [
    sun(60, 56, 22, '#FFD23F'), cloud(320, 54, 1),
    it('<rect y="252" width="400" height="48" fill="#3E9BD8"/>' + waves(270, '#fff', .5)),
    it('<rect x="162" y="196" width="76" height="58" fill="#D9D2C2" stroke="#14284B" stroke-width="3"/><rect x="150" y="244" width="100" height="14" fill="#C9BFAE" stroke="#14284B" stroke-width="3"/>'),
    it('<path d="M176 196 L184 124 L216 124 L224 196Z" fill="#7FC8A9" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><circle cx="200" cy="110" r="15" fill="#7FC8A9" stroke="#14284B" stroke-width="3"/><path d="M186 100 L176 86 M193 96 L189 80 M200 94 V76 M207 96 L211 80 M214 100 L224 86" stroke="#14284B" stroke-width="4" stroke-linecap="round"/>'),
    it('<path d="M212 130 L240 94 L246 66" fill="none" stroke="#7FC8A9" stroke-width="11" stroke-linecap="round"/><path d="M246 62 q-12 -18 0 -34 q12 16 0 34Z" fill="#FFC93C" stroke="#E8923A" stroke-width="3"/><rect x="236" y="62" width="20" height="8" rx="3" fill="#C9971A"/><rect x="178" y="136" width="14" height="22" rx="2" fill="#5FA88A" stroke="#14284B" stroke-width="2"/>'),
    it('<rect x="120" y="14" width="160" height="38" rx="19" fill="#14284B"/>' + label(200, 41, 'New York', 22, '#fff'))
  ]);
}
function naCanadaNorthArt() {
  return scene('Le nord du Canada sous la neige', grad('#6E9FD8', '#DDEBFA'), [
    it('<path d="M0 70 Q100 20 200 60 T400 40 V100 Q300 70 200 100 T0 110Z" fill="#6DE0A8" opacity=".5"/>'),
    stars([[60, 40, 2.5], [330, 30, 3], [200, 24, 2]]),
    it('<path d="M0 170 L70 100 L120 150 L190 80 L260 160 L320 110 L400 170 V300 H0Z" fill="#8FA7C2"/><path d="M70 100 L88 122 L72 118 L58 126Z M190 80 L212 112 L194 106 L178 118Z M320 110 L336 132 L320 128 L306 134Z" fill="#fff"/>'),
    it('<path d="M0 230 Q120 200 240 226 T400 214 V300 H0Z" fill="#fff" stroke="#B9C7D8" stroke-width="3"/>'),
    it(fir(60, 236, 1, '#2F7A32') + fir(110, 244, .8, '#2A7F58') + fir(340, 240, 1, '#2F7A32')),
    it('<path d="M190 262 A40 34 0 0 1 270 262Z" fill="#fff" stroke="#14284B" stroke-width="3"/><path d="M218 262 A12 14 0 0 1 242 262Z" fill="#14284B"/>'),
    it(label(200, 292, 'Nord du Canada', 20, '#14284B'))
  ]);
}
function naMontrealArt() {
  var flakes = '';
  [[40, 40], [110, 70], [180, 30], [260, 60], [330, 36], [370, 90], [70, 120], [300, 120]].forEach(function (p) { flakes += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#fff"/>'; });
  return scene('Montréal sous la neige', grad('#9FB7D8', '#E3EDF8'), [
    it('<rect y="250" width="400" height="50" fill="#fff" stroke="#B9C7D8" stroke-width="3"/>'),
    it('<rect x="20" y="120" width="70" height="130" fill="#A9BED2" stroke="#14284B" stroke-width="3"/><rect x="100" y="80" width="80" height="170" fill="#8FA7C2" stroke="#14284B" stroke-width="3"/><rect x="190" y="140" width="70" height="110" fill="#B7C6D8" stroke="#14284B" stroke-width="3"/><path d="M16 120 H94 L55 96Z M96 80 H184 L140 54Z M186 140 H264 L225 116Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it('<g fill="#FFD23F"><rect x="34" y="144" width="14" height="14"/><rect x="62" y="144" width="14" height="14"/><rect x="114" y="104" width="14" height="14"/><rect x="146" y="104" width="14" height="14"/><rect x="114" y="150" width="14" height="14"/><rect x="146" y="150" width="14" height="14"/><rect x="204" y="164" width="14" height="14"/><rect x="232" y="164" width="14" height="14"/></g>'),
    it('<rect x="300" y="70" width="26" height="150" rx="13" fill="#fff" stroke="#14284B" stroke-width="3"/><circle cx="313" cy="232" r="22" fill="#E63946" stroke="#14284B" stroke-width="3"/><rect x="309" y="150" width="8" height="80" fill="#E63946"/>'),
    it(label(358, 160, '−25 °C', 24, '#14284B')),
    it(flakes)
  ]);
}
function naMuertosArt() {
  var flags = '', cols = ['#E63946', '#FFD23F', '#4D96FF', '#6DBB5A', '#FF8FA3', '#F28C28'];
  for (var i = 0; i < 8; i++) { var x = 10 + i * 50; flags += '<path d="M' + x + ' 20 h40 v26 l-8 -8 l-8 8 l-8 -8 l-8 8 l-8 -8Z" fill="' + cols[i % 6] + '" stroke="#14284B" stroke-width="2"/>'; }
  function mg(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#F28C28" stroke="#C9640A" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * .45) + '" fill="#FFD23F"/>'; }
  return scene('La fête des Morts au Mexique', grad('#3B1F5A', '#7A3B8E'), [
    it('<path d="M0 20 H400" stroke="#FFD23F" stroke-width="3"/>' + flags),
    it('<ellipse cx="200" cy="170" rx="70" ry="80" fill="#fff" stroke="#14284B" stroke-width="4"/>'),
    it('<circle cx="170" cy="152" r="20" fill="#14284B"/><circle cx="230" cy="152" r="20" fill="#14284B"/><circle cx="170" cy="152" r="9" fill="#FF8FA3"/><circle cx="230" cy="152" r="9" fill="#4D96FF"/><path d="M200 174 L190 194 L210 194Z" fill="#14284B"/><path d="M160 208 H240 M172 200 V224 M186 204 V226 M200 205 V227 M214 204 V226 M228 200 V224" stroke="#14284B" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    it(mg(150, 104, 14) + mg(200, 92, 16) + mg(250, 104, 14) + mg(122, 134, 10) + mg(278, 134, 10)),
    it(mg(60, 250, 16) + mg(340, 250, 16) + mg(100, 272, 12) + mg(300, 272, 12)),
    stars([[50, 90, 3], [350, 90, 3], [30, 180, 2.5], [370, 180, 2.5]])
  ]);
}
function naTacosArt() {
  function taco(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-46 0 A46 46 0 0 1 46 0Z" fill="#F2C56B" stroke="#14284B" stroke-width="3"/><path d="M-38 -4 q8 -20 15 -2 q8 -20 15 -2 q8 -20 15 -2 q8 -20 15 -2" fill="none" stroke="#3C9A4A" stroke-width="7" stroke-linecap="round"/><circle cx="-14" cy="-16" r="6" fill="#E63946"/><circle cx="12" cy="-18" r="6" fill="#E63946"/><circle cx="28" cy="-10" r="5" fill="#FFD23F"/></g>';
  }
  return scene('Des tacos', grad('#FFE3C2', '#FFF6E8'), [
    it('<ellipse cx="200" cy="232" rx="170" ry="40" fill="#fff" stroke="#14284B" stroke-width="3"/>'),
    it(taco(110, 220)), it(taco(200, 190)), it(taco(290, 220)),
    it(label(200, 70, 'Tacos !', 40, '#B3242C'))
  ]);
}
function naCanalArt() {
  return scene('Le canal de Panama', grad('#BFE3F7', '#EAF6FB'), [
    sun(340, 50, 22, '#FFD23F'), cloud(60, 56, 1),
    it('<rect y="130" width="400" height="170" fill="#3C9A4A"/><path d="M165 130 L235 130 L330 300 L70 300Z" fill="#3E9BD8" stroke="#14284B" stroke-width="3"/>'),
    it('<rect x="146" y="186" width="108" height="10" rx="3" fill="#8E9AAF" stroke="#14284B" stroke-width="3"/><rect x="126" y="226" width="148" height="10" rx="3" fill="#8E9AAF" stroke="#14284B" stroke-width="3"/>'),
    it('<g transform="translate(200 270)"><path d="M-64 0 L64 0 L50 22 L-50 22Z" fill="#14284B"/><rect x="-48" y="-18" width="22" height="18" fill="#E63946" stroke="#14284B" stroke-width="2"/><rect x="-24" y="-18" width="22" height="18" fill="#FFD23F" stroke="#14284B" stroke-width="2"/><rect x="0" y="-18" width="22" height="18" fill="#4D96FF" stroke="#14284B" stroke-width="2"/><rect x="26" y="-30" width="22" height="30" fill="#fff" stroke="#14284B" stroke-width="2"/></g>'),
    it('<rect x="110" y="14" width="180" height="38" rx="19" fill="#14284B"/>' + label(200, 41, 'Canal de Panama', 20, '#fff'))
  ]);
}
function naShortcutArt() {
  return scene('Le canal : un grand raccourci', grad('#5FB3E8', '#9FD4F2'), [
    it('<path d="M120 20 L290 20 L290 70 L240 100 L214 108 L214 130 L262 150 L268 205 L220 268 L196 285 L190 205 L176 140 L150 116 L150 100 L120 80Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="3" stroke-linejoin="round"/>'),
    it('<path d="M120 112 Q50 200 100 280 Q190 312 300 250 Q336 190 300 120" fill="none" stroke="#FF8A5D" stroke-width="5" stroke-dasharray="12 9" stroke-linecap="round"/>'),
    it('<path d="M112 118 H312" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'),
    it('<g transform="translate(112 118)"><path d="M-14 -2 L14 -2 L9 8 L-9 8Z" fill="#14284B"/><rect x="-4" y="-12" width="10" height="10" fill="#E63946"/></g>'),
    it('<rect x="20" y="226" width="100" height="36" rx="18" fill="#FF8A5D"/>' + label(70, 252, 'Long !', 22, '#fff')),
    it('<rect x="296" y="86" width="96" height="36" rx="18" fill="#14284B"/>' + label(344, 112, 'Court !', 22, '#fff'))
  ]);
}
function naForestArt() {
  return scene('Une forêt au Costa Rica', grad('#BDE9B0', '#F0FADD'), [
    jungleBg(),
    it(naPalm(90, 230, 1.2) + naPalm(310, 236, 1.4)),
    it('<g transform="translate(200 60)"><ellipse cx="0" cy="0" rx="26" ry="20" fill="#fff" stroke="#14284B" stroke-width="3"/></g>' + label(200, 70, '?', 30, '#14284B'))
  ]);
}
function naCrocArt() {
  return scene('Un crocodile dans les eaux de la Jamaïque', grad('#BFE8F7', '#FFF6C9'), [
    sun(330, 50, 22, '#FFD23F'),
    it('<rect y="130" width="400" height="170" fill="#35B0E6"/>' + waves(160, '#fff', .5) + waves(285, '#fff', .3)),
    it('<ellipse cx="48" cy="154" rx="46" ry="9" fill="#F2D08A"/><ellipse cx="356" cy="160" rx="50" ry="9" fill="#F2D08A"/>' + naPalm(48, 150, 1.1) + naPalm(356, 156, 1.2)),
    croc(200, 226, 1.25),
    it('<rect x="132" y="24" width="136" height="42" rx="21" fill="#fff" stroke="#14284B" stroke-width="3"/>' + label(200, 54, 'Croc !', 26))
  ]);
}
function naJaguarArt() {
  return scene('Un jaguar dans la forêt', grad('#BDE9B0', '#F0FADD'), [
    jungleBg(),
    it('<circle cx="140" cy="108" r="22" fill="#F2B544" stroke="#14284B" stroke-width="4"/><circle cx="260" cy="108" r="22" fill="#F2B544" stroke="#14284B" stroke-width="4"/><circle cx="140" cy="108" r="10" fill="#8A5A2B"/><circle cx="260" cy="108" r="10" fill="#8A5A2B"/>'),
    it('<circle cx="200" cy="172" r="80" fill="#F2B544" stroke="#14284B" stroke-width="4"/>'),
    it('<g fill="#14284B"><circle cx="150" cy="134" r="6"/><circle cx="172" cy="120" r="5"/><circle cx="228" cy="120" r="5"/><circle cx="250" cy="134" r="6"/><circle cx="138" cy="172" r="6"/><circle cx="262" cy="172" r="6"/><circle cx="160" cy="206" r="5"/><circle cx="240" cy="206" r="5"/></g>'),
    it('<ellipse cx="170" cy="160" rx="16" ry="14" fill="#fff" stroke="#14284B" stroke-width="3"/><ellipse cx="230" cy="160" rx="16" ry="14" fill="#fff" stroke="#14284B" stroke-width="3"/><circle cx="172" cy="162" r="6" fill="#14284B"/><circle cx="228" cy="162" r="6" fill="#14284B"/>'),
    it('<path d="M190 184 L210 184 L200 196Z" fill="#E8798F" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M168 210 Q200 252 232 210 Q200 222 168 210Z" fill="#8F1D2C" stroke="#14284B" stroke-width="3"/><path d="M180 216 l5 10 l5 -8 M210 216 l5 8 l5 -10" fill="#fff" stroke="#14284B" stroke-width="2"/>'),
    it('<rect x="132" y="22" width="136" height="42" rx="21" fill="#E63946"/>' + label(200, 53, 'Grrr !', 28, '#fff'))
  ]);
}
function naCubaArt() {
  return scene('Cuba et ses voitures colorées', grad('#FFD6A8', '#9FD4F2'), [
    sun(60, 56, 24, '#FFC93C'),
    it('<rect x="20" y="120" width="90" height="116" fill="#FFB3C1" stroke="#14284B" stroke-width="3"/><rect x="120" y="96" width="100" height="140" fill="#B8E0F2" stroke="#14284B" stroke-width="3"/><rect x="230" y="130" width="90" height="106" fill="#FFE29A" stroke="#14284B" stroke-width="3"/><g fill="#14284B" opacity=".55"><rect x="36" y="140" width="16" height="22"/><rect x="70" y="140" width="16" height="22"/><rect x="138" y="116" width="16" height="22"/><rect x="186" y="116" width="16" height="22"/><rect x="250" y="150" width="16" height="22"/><rect x="284" y="150" width="16" height="22"/></g>'),
    it('<rect y="232" width="400" height="68" fill="#CFC3A6"/><path d="M0 232 H400" stroke="#14284B" stroke-width="3"/>'),
    it(naPalm(356, 240, 1.1)),
    it('<g transform="translate(180 262)"><path d="M-80 0 L-80 -26 Q-70 -34 -50 -34 L-34 -56 Q-30 -62 -20 -62 L30 -62 Q40 -62 46 -54 L62 -34 Q82 -32 84 -20 L84 0Z" fill="#1FB5A8" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M-28 -54 L-40 -34 H-4 V-54Z M6 -54 V-34 H52 L38 -54Z" fill="#D6F0FA" stroke="#14284B" stroke-width="2"/><rect x="-84" y="-8" width="170" height="6" fill="#E8E8EE" stroke="#14284B" stroke-width="2"/><circle cx="-48" cy="2" r="15" fill="#14284B"/><circle cx="-48" cy="2" r="6" fill="#C9D0DA"/><circle cx="56" cy="2" r="15" fill="#14284B"/><circle cx="56" cy="2" r="6" fill="#C9D0DA"/></g>')
  ]);
}
function naPigsArt() {
  function pig(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="34" ry="22" fill="#FFB3C1" stroke="#14284B" stroke-width="3"/><path d="M-22 -16 L-30 -34 L-12 -22Z M6 -20 L16 -36 L22 -16Z" fill="#FFB3C1" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><ellipse cx="34" cy="4" rx="14" ry="11" fill="#FF8FA3" stroke="#14284B" stroke-width="3"/><circle cx="30" cy="4" r="2.4" fill="#14284B"/><circle cx="38" cy="4" r="2.4" fill="#14284B"/><circle cx="14" cy="-8" r="3" fill="#14284B"/></g>'; }
  return scene('Des gens nagent avec des cochons aux Bahamas', grad('#7FE0F0', '#2FB5D8'), [
    it('<path d="M250 130 Q300 96 372 108 L400 120 V170 Q330 186 270 168Z" fill="#F2D49B" stroke="#14284B" stroke-width="3"/>' + naPalm(340, 120, .8)),
    it(pig(100, 178, 1)), it(pig(220, 206, .9)), it(pig(300, 190, .8)),
    it('<circle cx="170" cy="150" r="11" fill="#F2C9A0" stroke="#14284B" stroke-width="3"/><path d="M158 148 q12 -12 24 0" fill="#6B4A2B" stroke="#14284B" stroke-width="2"/>'),
    it('<path d="M0 190 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V300 H0Z" fill="#2FB5D8" opacity=".78"/>' + waves(240, '#fff', .55) + waves(276, '#fff', .45)),
    it('<rect x="120" y="22" width="160" height="42" rx="21" fill="#14284B"/>' + label(200, 53, 'Plouf !', 28, '#fff'))
  ]);
}
function naIslandsArt() {
  return scene('Les deux îles de Trinité-et-Tobago', grad('#7FE0F0', '#2FB5D8'), [
    it(waves(40, '#fff', .5) + waves(274, '#fff', .5)),
    it('<path d="M34 176 Q54 134 130 144 Q196 142 216 176 Q226 226 164 244 Q80 258 44 220Z" fill="#F2D49B" stroke="#14284B" stroke-width="3"/><path d="M58 178 Q78 154 130 158 Q180 158 194 180 Q200 214 156 226 Q92 238 62 210Z" fill="#6DBB5A"/>'),
    it('<path d="M262 66 Q292 46 342 58 Q374 86 342 120 Q298 136 264 108Z" fill="#F2D49B" stroke="#14284B" stroke-width="3"/><path d="M280 76 Q300 62 334 70 Q352 88 332 104 Q304 112 284 98Z" fill="#6DBB5A"/>'),
    it(label(126, 200, 'Trinité', 28, '#14284B')),
    it(label(308, 94, 'Tobago', 22, '#14284B'))
  ]);
}
function naToucanArt() {
  return scene('Un toucan dans la forêt du Costa Rica', grad('#BDE9B0', '#F0FADD'), [
    jungleBg(),
    it('<path d="M0 190 Q100 170 220 184 T400 170" fill="none" stroke="#6B4A2B" stroke-width="16" stroke-linecap="round"/>'),
    it('<g transform="translate(200 160)"><path d="M-8 24 l-4 24 M8 24 l4 24" stroke="#F28C28" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="-20" rx="34" ry="46" fill="#14284B"/><ellipse cx="6" cy="-14" rx="18" ry="28" fill="#FFF3B0"/><circle cx="12" cy="-70" r="22" fill="#14284B"/><circle cx="18" cy="-74" r="6" fill="#fff"/><circle cx="20" cy="-74" r="3" fill="#14284B"/><path d="M26 -78 Q80 -86 84 -60 Q70 -54 28 -58Z" fill="#F28C28" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M62 -80 Q84 -78 84 -60 Q76 -57 66 -58Z" fill="#E63946"/></g>'),
    it(naPalm(340, 250, 1.1))
  ]);
}
function naFinArt() {
  var codes = ['us', 'ca', 'mx', 'pa', 'jm', 'cu', 'bs', 'tt', 'cr'], out = [];
  codes.forEach(function (c, i) {
    var row = i < 5 ? 0 : 1, col = i % 5, w = 56, x = 32 + col * 70 + (row ? 35 : 0), y = row ? 196 : 112;
    out.push(it('<rect x="' + (x + w / 2 - 2) + '" y="' + (y - 14) + '" width="4" height="14" fill="#8A6B4A"/>' + flagArt(c, x, y, w)));
  });
  return scene('Tous les drapeaux visités', grad('#FFE3C2', '#FFF6E8'), [it(label(200, 84, 'Fin', 64)), it('<path d="M0 98 H400 M0 182 H400" stroke="#14284B" stroke-width="3"/>')].concat(out));
}
function naCoverArt() {
  var cs = [['us', 30, 36, -8], ['ca', 150, 28, 5], ['mx', 270, 40, -5], ['cu', 36, 150, 6], ['jm', 156, 160, -6], ['cr', 276, 148, 8]], g = '';
  cs.forEach(function (c) { g += '<g transform="rotate(' + c[3] + ' ' + (c[1] + 50) + ' ' + (c[2] + 33) + ')">' + flagArt(c[0], c[1], c[2], 100) + '</g>'; });
  return scene('Plein de drapeaux d’Amérique du Nord', grad('#2EC4B6', '#0B7A75'), [sparkle(20, 20, 3), sparkle(380, 270, 3), sparkle(350, 20, 2.5), it(g)]);
}

STORIES.splice(3, 0, {
  title: '4. Amérique du Nord', coverArt: naCoverArt, mark: '?',
  tiles: ['us', 'ca', 'mx', 'pa', 'jm', 'cu', 'bs', 'tt', 'cr'].map(flagTile),
  scenes: [
    { tile: -1, text: 'Asie, puis Amérique du Nord !', art: naIntroArt },

    { tile: 0, text: 'Voici les États-Unis d’Amérique. Capitale : Washington D.C. Langue principale : anglais.', art: flagSceneA('us', 'États-Unis', '#D3E2F8', '#FBEDEE', 24, 200) },
    { tile: 0, text: 'Regarde ! Le drapeau des États-Unis a 13 bandes blanches et rouges, symbolisant les 13 premiers États. Les 50 étoiles représentent les 50 États d’aujourd’hui.', art: naFlagBigArt },
    { tile: 0, text: 'On est au-dessus de New York. Voici l’élégante Statue de la Liberté. Direction : le Canada.', art: naLibertyArt },

    { tile: 1, text: 'Bienvenue au Canada. Capitale : Ottawa. Langues principales : anglais et français.', art: flagSceneA('ca', 'Canada', '#F8D5D5', '#FDF1F1') },
    { tile: 1, text: 'On est au nord du Canada. Le Canada est aussi le deuxième plus grand pays du monde, après la Russie.', art: naCanadaNorthArt },
    { tile: 1, text: 'Direction la ville de Montréal. Montréal est une ville froide et, dehors, des fois, il fait moins 25 degrés. Prochain pays : le Mexique.', art: naMontrealArt },

    { tile: 2, text: 'Voici le Mexique. Capitale : Mexico. Mexico est la plus grande ville du monde.', art: flagSceneA('mx', 'Mexique', '#D6EFD6', '#FBEDEE') },
    { tile: 2, text: 'Regarde ! Il y a une fête là-bas ! C’est la fête des Morts. On y va ? Oui ! C’est beau ! Lalalalalalalalalalalala !', art: naMuertosArt },
    { tile: 2, text: 'Oh ! Des tacos ! Miam ! Miam ! Allons au Panama.', art: naTacosArt },

    { tile: 3, text: 'Voici Panama. Capitale : Panama City.', art: flagSceneA('pa', 'Panama', '#D3E2F8', '#FBEDEE') },
    { tile: 3, text: 'Regarde ! C’est le canal de Panama.', art: naCanalArt },
    { tile: 3, text: 'Avant, les bateaux devaient faire un tour par le sud de l’Amérique du Sud, ce qui était long. Après l’ouverture du canal de Panama, le canal ouvre ses grandes portes pour laisser passer les bateaux. Direction suivante : la Jamaïque.', art: naShortcutArt },

    { tile: 4, text: 'Voici la Jamaïque. Capitale : Kingston.', art: flagSceneA('jm', 'Jamaïque', '#D6EFD6', '#FFF6C9') },
    { tile: 4, text: 'Dans les eaux de la Jamaïque, il y a des crocodiles. D’accord… On va maintenant sur Cuba.', art: naCrocArt },

    { tile: 5, text: 'Voici Cuba. Capitale : La Havane.', art: flagSceneA('cu', 'Cuba', '#D3E2F8', '#FBEDEE') },
    { tile: 5, text: 'C’est tellement, tellement beau, Cuba ! Direction suivante : les Bahamas.', art: naCubaArt },

    { tile: 6, text: 'Bienvenue aux Bahamas. Capitale : Nassau.', art: flagSceneA('bs', 'Bahamas', '#C7F0F5', '#FFF6C9') },
    { tile: 6, text: 'Oh ! Voici une île des Bahamas où des gens nagent avec des cochons. Allons-y ! Plouf ! Bllll ! Plouf ! Direction : Trinité-et-Tobago.', art: naPigsArt },

    { tile: 7, text: 'Voici Trinité-et-Tobago. Capitale : Port d’Espagne.', art: flagSceneA('tt', 'Trinité-et-Tobago', '#F8D5D5', '#FDF1F1', 19, 270) },
    { tile: 7, text: 'Trinité-et-Tobago est fait de deux îles : l’île de Trinité et l’île de Tobago. Prochaine destination : Costa Rica. Let’s go !', art: naIslandsArt },

    { tile: 8, text: 'Bienvenue au Costa Rica. Capitale : San José.', art: flagSceneA('cr', 'Costa Rica', '#D3E2F8', '#FBEDEE') },
    { tile: 8, text: 'Regarde ! Une forêt. C’est une forêt. C’est ce que je viens de dire !', art: naToucanArt },
    { tile: 8, text: 'C’est quoi, ce qu’on entend ?', art: naForestArt },
    { tile: 8, text: 'C’est… C’est un jaguar. Au secours !', art: naJaguarArt },
    { tile: 8, text: 'Fin', art: naFinArt }
  ]
});

/* ---------- Histoire : l'Amérique du Sud ---------- */
FL.co = [90, 60, '<rect width="90" height="30" fill="#FCD116"/><rect y="30" width="90" height="15" fill="#003893"/><rect y="45" width="90" height="15" fill="#CE1126"/>'];
FL.ec = [90, 60, '<rect width="90" height="30" fill="#FFDD00"/><rect y="30" width="90" height="15" fill="#034EA2"/><rect y="45" width="90" height="15" fill="#ED1C24"/><ellipse cx="45" cy="30" rx="8" ry="10" fill="#8C6B2F" stroke="#fff" stroke-width="1.5"/><path d="M40 28 q5 -6 10 0 M40 34 q5 4 10 0" fill="none" stroke="#3C9A4A" stroke-width="2"/>'];
FL.pe = [90, 60, '<rect width="90" height="60" fill="#D91023"/><rect x="30" width="30" height="60" fill="#fff"/><circle cx="45" cy="30" r="8" fill="#6DBB5A" stroke="#8C6B2F" stroke-width="2"/><circle cx="45" cy="30" r="3" fill="#8C6B2F"/>'];
FL.bo = [90, 60, '<rect width="90" height="20" fill="#D52B1E"/><rect y="20" width="90" height="20" fill="#F9E300"/><rect y="40" width="90" height="20" fill="#007934"/><circle cx="45" cy="30" r="7" fill="#8C6B2F" stroke="#fff" stroke-width="1.5"/><path d="M40 33 q5 -9 10 0" fill="none" stroke="#3C9A4A" stroke-width="2"/>'];
FL.ar = [90, 60, '<rect width="90" height="60" fill="#74ACDF"/><rect y="20" width="90" height="20" fill="#fff"/><circle cx="45" cy="30" r="6" fill="#F6B40E"/><circle cx="45" cy="30" r="9" fill="none" stroke="#F6B40E" stroke-width="1.6" stroke-dasharray="2 2.4"/>'];
FL.uy = [90, 60, (function () { var t = ''; for (var i = 0; i < 9; i++) t += '<rect y="' + (i * 60 / 9).toFixed(2) + '" width="90" height="' + (60 / 9 + .05).toFixed(2) + '" fill="' + (i % 2 ? '#0038A8' : '#fff') + '"/>'; return t + '<rect width="30" height="' + (4 * 60 / 9).toFixed(2) + '" fill="#fff"/><circle cx="15" cy="13.3" r="6" fill="#FCD116"/><circle cx="15" cy="13.3" r="9" fill="none" stroke="#FCD116" stroke-width="1.6" stroke-dasharray="2 2.4"/>'; })()];
FL.br = [90, 60, '<rect width="90" height="60" fill="#009C3B"/><path d="M45 6 L82 30 L45 54 L8 30Z" fill="#FFDF00"/><circle cx="45" cy="30" r="14" fill="#002776"/><path d="M32 27 Q46 22 58 33" fill="none" stroke="#fff" stroke-width="2.6"/>'];

function saSea() { return it('<rect y="150" width="400" height="150" fill="#3E9BD8"/>' + waves(166, '#fff', .55)); }
function saIntroArt() {
  return scene('L’Amérique du Sud', grad('#5FB3E8', '#BFE3F7'), [
    it(waves(30, '#fff', .45) + waves(285, '#fff', .45)),
    it('<path d="M120 50 L190 40 L250 64 L322 96 L330 132 L282 172 L262 214 L228 258 L206 282 L190 240 L176 188 L132 148 L110 100Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="4" stroke-linejoin="round"/>'),
    it(label(222, 130, 'Amérique', 26, '#fff') + label(222, 160, 'du Sud', 26, '#fff')),
    stars([[340, 40, 3], [50, 220, 2.5], [60, 80, 2.5]]).replace(/#FFF3B0/g, '#fff')
  ]);
}
function saBeachArt() {
  return scene('Une plage en Colombie', grad('#BFE3F7', '#EAF6FB'), [
    sun(330, 54, 24, '#FFD23F'), cloud(70, 56, 1),
    it('<rect y="130" width="400" height="90" fill="#3E9BD8"/>' + waves(150, '#fff', .55) + waves(180, '#fff', .45)),
    it('<path d="M0 214 Q120 180 240 206 T400 196 V300 H0Z" fill="#F2D49B"/>'),
    it(naPalm(70, 250, 1.1)),
    it('<g transform="translate(240 236)"><ellipse rx="40" ry="26" fill="#2B9BD6" stroke="#14284B" stroke-width="3"/><circle cx="-14" cy="-4" r="11" fill="#D6F0FA" stroke="#14284B" stroke-width="3"/><circle cx="14" cy="-4" r="11" fill="#D6F0FA" stroke="#14284B" stroke-width="3"/><path d="M-3 -4 H3 M24 -8 Q50 -30 58 -6 Q60 14 46 22" fill="none" stroke="#E63946" stroke-width="6" stroke-linecap="round"/></g>'),
    it('<rect x="150" y="14" width="110" height="38" rx="19" fill="#14284B"/>' + label(205, 41, 'Plouf !', 24, '#fff'))
  ]);
}
function saPufferArt() {
  return scene('Un poisson-globe', grad('#7FE0F0', '#1F8FC8'), [
    it('<path d="M0 262 Q120 240 240 258 T400 250 V300 H0Z" fill="#E9CF94"/>'),
    it(weed(40, 262, '#2E9E6A') + weed(360, 258, '#2E9E6A')),
    it('<g transform="translate(200 150)"><path d="M-76 0 L-112 -24 L-112 24Z" fill="#E8A02A" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><circle r="72" fill="#F7D55C" stroke="#14284B" stroke-width="4"/><ellipse cy="26" rx="52" ry="30" fill="#FFF3B0"/><g stroke="#14284B" stroke-width="3" stroke-linecap="round"><path d="M0 -72 V-90 M-36 -62 L-46 -78 M36 -62 L46 -78 M-62 -36 L-78 -46 M62 -36 L78 -46 M-70 0 H-86 M70 0 H86"/></g><circle cx="26" cy="-12" r="13" fill="#fff" stroke="#14284B" stroke-width="3"/><circle cx="29" cy="-11" r="6" fill="#14284B"/><ellipse cx="52" cy="22" rx="8" ry="6" fill="#14284B"/></g>'),
    bubbles([[320, 80, 8], [340, 52, 5], [70, 90, 6]])
  ]);
}
function saOctopusArt() {
  return scene('Une pieuvre', grad('#7FE0F0', '#1F8FC8'), [
    it('<path d="M0 262 Q120 240 240 258 T400 250 V300 H0Z" fill="#E9CF94"/>'),
    it(weed(40, 262, '#2E9E6A') + weed(360, 258, '#2E9E6A')),
    it('<g stroke="#14284B" stroke-width="3" fill="#E8798F" stroke-linecap="round"><path d="M140 200 Q100 240 120 262 Q140 270 150 240 Q160 226 168 214Z"/><path d="M172 214 Q150 262 180 272 Q196 270 192 236Z"/><path d="M228 214 Q210 262 230 272 Q252 272 244 236Z"/><path d="M260 200 Q300 240 280 262 Q260 270 250 240Z"/></g>'),
    it('<ellipse cx="200" cy="150" rx="68" ry="72" fill="#E8798F" stroke="#14284B" stroke-width="4"/><circle cx="174" cy="156" r="14" fill="#fff" stroke="#14284B" stroke-width="3"/><circle cx="226" cy="156" r="14" fill="#fff" stroke="#14284B" stroke-width="3"/><circle cx="176" cy="158" r="6" fill="#14284B"/><circle cx="224" cy="158" r="6" fill="#14284B"/><path d="M182 190 Q200 204 218 190" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round"/><circle cx="170" cy="112" r="7" fill="#F5A3B3"/><circle cx="208" cy="100" r="9" fill="#F5A3B3"/>'),
    bubbles([[320, 80, 8], [340, 52, 5], [70, 90, 6]])
  ]);
}
function saEquatorArt() {
  return scene('L’Équateur, la ligne autour de la Terre', grad('#0B2A55', '#1B4F8F'), [
    stars([[50, 50, 3], [350, 60, 3], [60, 250, 2.5], [345, 250, 2.5], [200, 24, 2]]),
    it('<circle cx="200" cy="150" r="104" fill="#3E9BD8" stroke="#14284B" stroke-width="4"/><path d="M130 90 Q160 70 190 96 Q200 130 176 150 Q150 150 134 124Z M214 150 Q252 140 276 166 Q270 214 236 232 Q216 200 214 150Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="3"/>'),
    it('<ellipse cx="200" cy="150" rx="104" ry="18" fill="none" stroke="#E63946" stroke-width="6"/>'),
    it('<rect x="120" y="266" width="160" height="30" rx="15" fill="#E63946"/>' + label(200, 288, 'L’équateur', 20, '#fff'))
  ]);
}
function saTortoiseArt() {
  return scene('Une tortue géante aux îles Galapagos', grad('#BFE3F7', '#EAF6FB'), [
    sun(60, 56, 22, '#FFD23F'), cloud(320, 54, 1),
    it('<path d="M0 232 Q120 206 240 226 T400 216 V300 H0Z" fill="#CFC3A6"/>'),
    it('<path d="M36 220 q10 -28 20 -4 q4 -30 16 -2" fill="none" stroke="#6B8E4E" stroke-width="5" stroke-linecap="round"/>'),
    it('<g transform="translate(200 220)"><path d="M70 -4 L98 -2 L72 6Z" fill="#9DB07A" stroke="#14284B" stroke-width="3"/><rect x="-56" y="-6" width="26" height="30" rx="10" fill="#9DB07A" stroke="#14284B" stroke-width="3"/><rect x="26" y="-6" width="26" height="30" rx="10" fill="#9DB07A" stroke="#14284B" stroke-width="3"/><path d="M-84 8 A84 70 0 0 1 84 8Z" fill="#8A6B2E" stroke="#14284B" stroke-width="4"/><path d="M-40 6 L-24 -36 L24 -36 L40 6 M-24 -36 L-8 6 M24 -36 L8 6 M-62 6 L-52 -22 M62 6 L52 -22" fill="none" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M78 -8 Q108 -50 124 -56" fill="none" stroke="#9DB07A" stroke-width="16" stroke-linecap="round"/><circle cx="126" cy="-58" r="15" fill="#9DB07A" stroke="#14284B" stroke-width="3"/><circle cx="132" cy="-62" r="3.5" fill="#14284B"/><path d="M130 -50 Q136 -48 140 -52" fill="none" stroke="#14284B" stroke-width="2.5" stroke-linecap="round"/></g>'),
    it('<rect x="90" y="14" width="220" height="38" rx="19" fill="#14284B"/>' + label(200, 41, 'îles Galapagos', 20, '#fff'))
  ]);
}
function saMachuArt() {
  return scene('Le Machu Picchu et ses ruines incas', grad('#BFE3F7', '#EAF6FB'), [
    sun(330, 54, 22, '#FFD23F'), cloud(70, 56, 1),
    it('<path d="M0 170 L90 90 L170 150 L250 70 L340 150 L400 120 V300 H0Z" fill="#6E8F6A" stroke="#4E6E4C" stroke-width="3" stroke-linejoin="round"/>'),
    it('<path d="M20 266 H380 V236 H340 V210 H290 V184 H236 V160 H176 V184 H120 V210 H70 V236 H20Z" fill="#B8B09C" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M20 236 H340 M70 210 H290 M120 184 H236" fill="none" stroke="#14284B" stroke-width="2" opacity=".5"/>'),
    it('<path d="M150 266 V226 H178 V266Z M240 266 V220 H268 V266Z" fill="#8F8878" stroke="#14284B" stroke-width="3"/><path d="M196 160 L206 138 L216 160Z" fill="#B8B09C" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it('<rect x="90" y="14" width="220" height="38" rx="19" fill="#14284B"/>' + label(200, 41, 'Machu Picchu', 22, '#fff'))
  ]);
}
function saLlamaArt() {
  return scene('Un lama', grad('#BFE3F7', '#EAF6FB'), [
    sun(60, 56, 22, '#FFD23F'), cloud(320, 54, 1),
    it('<path d="M0 232 Q120 206 240 226 T400 216 V300 H0Z" fill="#7CC36A"/>'),
    it('<g transform="translate(200 250)"><rect x="-52" y="-30" width="14" height="42" rx="6" fill="#E9D8B8" stroke="#14284B" stroke-width="3"/><rect x="26" y="-30" width="14" height="42" rx="6" fill="#E9D8B8" stroke="#14284B" stroke-width="3"/><ellipse cx="-6" cy="-52" rx="62" ry="38" fill="#F3E6C9" stroke="#14284B" stroke-width="4"/><path d="M34 -72 L50 -150" stroke="#F3E6C9" stroke-width="30" stroke-linecap="round"/><path d="M34 -72 L50 -150" stroke="#14284B" stroke-width="3" fill="none" opacity=".25"/><ellipse cx="62" cy="-160" rx="22" ry="18" fill="#F3E6C9" stroke="#14284B" stroke-width="3"/><path d="M52 -176 L48 -198 L62 -178Z M70 -176 L78 -196 L82 -174Z" fill="#F3E6C9" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><circle cx="66" cy="-164" r="3.5" fill="#14284B"/><ellipse cx="78" cy="-154" rx="5" ry="4" fill="#E8798F"/><rect x="-44" y="-70" width="76" height="14" fill="#E63946" opacity=".9"/><path d="M-44 -70 L-30 -56 L-16 -70 L-2 -56 L12 -70 L26 -56 L32 -64" fill="none" stroke="#FFD23F" stroke-width="3"/></g>'),
    it('<g fill="#fff" stroke="#14284B" stroke-width="2"><circle cx="302" cy="106" r="6"/><circle cx="322" cy="94" r="4"/><circle cx="318" cy="118" r="3"/></g>')
  ]);
}
function saCapitalsArt() {
  return scene('La Bolivie a deux capitales', grad('#BFE3F7', '#EAF6FB'), [
    sun(340, 50, 20, '#FFD23F'),
    it('<path d="M0 250 L70 190 L110 214 L190 120 L250 190 L300 150 L400 230 V300 H0Z" fill="#8FA7C2" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M190 120 L212 148 L194 144 L176 152Z" fill="#fff"/>'),
    it('<rect y="262" width="400" height="38" fill="#7CC36A"/>'),
    pin(190, 124, 'La Paz', 190, 82),
    pin(300, 262, 'Sucre', 300, 224),
    it('<rect x="30" y="14" width="150" height="34" rx="17" fill="#E63946"/>' + label(105, 38, '2 capitales', 20, '#fff'))
  ]);
}
function saMysteryArt() {
  return scene('Un endroit mystère', grad('#2E1B5A', '#6A3FA0'), [
    stars([[50, 50, 3], [350, 60, 3], [60, 240, 2.5], [345, 250, 2.5], [200, 24, 2], [320, 130, 2]]),
    it('<circle cx="200" cy="150" r="96" fill="#FFF3B0" opacity=".2"/><circle cx="200" cy="150" r="78" fill="#FFD23F" stroke="#14284B" stroke-width="4"/>' + label(200, 192, '?', 120, '#14284B')),
    it('<rect x="110" y="260" width="180" height="32" rx="16" fill="#fff"/>' + label(200, 284, 'Let’s go !', 22, '#14284B'))
  ]);
}
function saSalarArt() {
  return scene('Le désert de sel de Salar d’Uyuni', grad('#7FC4F0', '#E3F3FC'), [
    cloud(80, 50, 1), cloud(300, 70, .9),
    it('<path d="M0 140 L60 116 L130 134 L200 108 L280 136 L340 118 L400 138 V150 H0Z" fill="#9DB0C8"/>'),
    it('<rect y="150" width="400" height="150" fill="#F4F8FB"/><path d="M0 220 H400 M0 262 H400 M130 150 L40 300 M270 150 L360 300 M200 150 V300 M70 150 L-40 300 M330 150 L440 300" stroke="#C7D5E2" stroke-width="3" fill="none"/>'),
    it('<g opacity=".5"><path d="M0 160 L60 184 L130 166 L200 192 L280 164 L340 182 L400 162 V200 H0Z" fill="#BFD3E6"/><g fill="#fff"><circle cx="80" cy="190" r="14"/><circle cx="320" cy="210" r="12"/></g></g>'),
    it('<rect x="90" y="248" width="220" height="38" rx="19" fill="#14284B"/>' + label(200, 274, 'Désert de sel', 20, '#fff'))
  ]);
}
function saAndesArt() {
  return scene('La cordillère des Andes', grad('#9FD4F2', '#EAF6FB'), [
    sun(330, 54, 22, '#FFD23F'), cloud(80, 56, 1),
    it('<path d="M0 220 L60 150 L110 190 L190 80 L260 170 L320 110 L400 200 V300 H0Z" fill="#8FA7C2" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M190 80 L214 116 L196 110 L176 122Z M320 110 L340 140 L322 134 L304 142Z M60 150 L76 172 L62 168 L46 176Z" fill="#fff"/>'),
    it('<path d="M0 252 Q100 226 200 246 T400 236 V300 H0Z" fill="#7CC36A"/>'),
    it(fir(60, 262, .9, '#2F7A32') + fir(340, 262, 1, '#2F7A32')),
    it('<rect x="90" y="14" width="220" height="38" rx="19" fill="#14284B"/>' + label(200, 41, 'Cordillère des Andes', 19, '#fff'))
  ]);
}
function saFootArt() {
  var houses = '', cols = ['#E63946', '#FFD23F', '#4D96FF', '#6DBB5A', '#FF8FA3'];
  for (var i = 0; i < 5; i++) houses += '<rect x="' + (10 + i * 76) + '" y="' + (96 + (i % 2) * 14) + '" width="70" height="' + (80 - (i % 2) * 14) + '" fill="' + cols[i] + '" stroke="#14284B" stroke-width="3"/><rect x="' + (28 + i * 76) + '" y="' + (116 + (i % 2) * 14) + '" width="16" height="20" fill="#FFF8E1" stroke="#14284B" stroke-width="2"/>';
  return scene('Un match de foot au quartier de La Boca', grad('#BFE3F7', '#EAF6FB'), [
    it(houses),
    it('<rect y="176" width="400" height="124" fill="#4FAF4F"/><path d="M0 238 H400 M200 176 V300" stroke="#fff" stroke-width="4" opacity=".8"/><circle cx="200" cy="238" r="30" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>'),
    it('<path d="M20 266 V210 H80 V266 M20 210 L8 200 M80 210 L92 200" fill="none" stroke="#fff" stroke-width="5"/>'),
    it('<g transform="translate(240 250)"><circle r="20" fill="#fff" stroke="#14284B" stroke-width="3"/><path d="M0 -8 L8 -2 L5 8 H-5 L-8 -2Z" fill="#14284B"/></g>'),
    it('<rect x="130" y="14" width="140" height="42" rx="21" fill="#E63946"/>' + label(200, 44, 'Buuuut !', 26, '#fff'))
  ]);
}
function saUruguayArt() {
  return scene('L’Uruguay entre l’Argentine et le Brésil, au bord de l’océan Atlantique', grad('#BFE3F7', '#EAF6FB'), [
    it('<rect x="230" width="170" height="300" fill="#3E9BD8"/>' + waves(60, '#fff', .55) + waves(250, '#fff', .45)),
    it('<path d="M0 0 H230 L170 120 L140 170 L0 190Z" fill="#8FD4A8" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it('<path d="M170 120 L230 0 H250 L290 60 L250 130 L214 126Z" fill="#F4C76A" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it('<path d="M140 170 L170 120 L214 126 L250 130 L240 190 L200 232 L150 224 L120 196Z" fill="#6DBB5A" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>'),
    it(label(70, 100, 'Argentine', 22) + label(240, 50, 'Brésil', 18) + label(190, 184, 'Uruguay', 20, '#fff') + label(330, 160, 'Océan', 20, '#fff') + label(330, 184, 'Atlantique', 20, '#fff'))
  ]);
}
function saBrazilBigArt() {
  return scene('Le Brésil, cinquième plus grand pays du monde', grad('#D6EFD6', '#FFF6C9'), [
    it(flagArt('br', 40, 30, 200)),
    it('<circle cx="320" cy="90" r="46" fill="#FFD23F" stroke="#14284B" stroke-width="4"/>' + label(320, 108, '5', 52, '#14284B')),
    it('<rect x="20" y="214" width="170" height="34" rx="17" fill="#14284B"/>' + label(105, 238, 'Chine', 20, '#fff') + '<rect x="210" y="214" width="170" height="34" rx="17" fill="#14284B"/>' + label(295, 238, 'États-Unis', 20, '#fff')),
    it('<rect x="20" y="256" width="170" height="34" rx="17" fill="#14284B"/>' + label(105, 280, 'Canada', 20, '#fff') + '<rect x="210" y="256" width="170" height="34" rx="17" fill="#14284B"/>' + label(295, 280, 'Russie', 20, '#fff'))
  ]);
}
function saCarnavalArt() {
  var conf = '', cols = ['#E63946', '#FFD23F', '#4D96FF', '#6DBB5A', '#FF8FA3', '#F28C28'];
  for (var i = 0; i < 18; i++) conf += '<rect x="' + (14 + (i * 67) % 380) + '" y="' + (20 + (i * 41) % 150) + '" width="9" height="14" rx="2" fill="' + cols[i % 6] + '" transform="rotate(' + (i * 37 % 90) + ' ' + (18 + (i * 67) % 380) + ' ' + (27 + (i * 41) % 150) + ')"/>';
  return scene('Le carnaval de Rio de Janeiro', grad('#3B1F5A', '#B04A8E'), [
    it('<path d="M0 0 Q100 40 200 10 T400 20" fill="none" stroke="#FFD23F" stroke-width="4"/>' + conf),
    it('<path d="M0 262 Q140 240 260 258 T400 250 V300 H0Z" fill="#14284B"/>'),
    it('<g transform="translate(130 250)"><path d="M-24 -86 Q-40 -150 -10 -140 M-8 -90 Q-10 -158 16 -144 M8 -88 Q24 -156 40 -130 M22 -82 Q50 -140 58 -108" fill="none" stroke="#FFD23F" stroke-width="7" stroke-linecap="round"/><path d="M-24 -30 L-30 0 H30 L24 -30Z" fill="#E63946"/><rect x="-22" y="-86" width="44" height="58" rx="14" fill="#4D96FF"/><circle cx="0" cy="-102" r="16" fill="#C98A5A" stroke="#14284B" stroke-width="3"/><path d="M-14 -108 Q0 -126 14 -108Z" fill="#14284B"/><path d="M-22 -70 L-46 -92 M22 -70 L46 -92" stroke="#C98A5A" stroke-width="9" stroke-linecap="round"/></g>'),
    it('<g transform="translate(270 250)"><rect x="-30" y="-60" width="60" height="60" rx="8" fill="#F28C28" stroke="#14284B" stroke-width="4"/><path d="M-30 -30 H30 M0 -60 V0" stroke="#14284B" stroke-width="3" opacity=".5"/><ellipse cx="0" cy="-62" rx="32" ry="8" fill="#FFE29A" stroke="#14284B" stroke-width="3"/></g>'),
    it(note(330, 120, '#FFF3B0') + note(360, 80, '#FFC93C') + note(60, 110, '#fff') + note(200, 90, '#FF9FB5'))
  ]);
}
function saChristArt() {
  return scene('Le Christ Rédempteur à Rio de Janeiro', grad('#7FC4F0', '#E3F3FC'), [
    sun(60, 56, 22, '#FFD23F'), cloud(320, 54, 1),
    it('<rect y="240" width="400" height="60" fill="#3E9BD8"/>' + waves(256, '#fff', .55)),
    it('<path d="M70 250 Q130 130 200 150 T330 250Z" fill="#4E9A58" stroke="#2F7A32" stroke-width="3"/>'),
    it('<g transform="translate(200 160)"><path d="M-22 0 H22 L18 -14 H-18Z" fill="#D9D2C2" stroke="#14284B" stroke-width="3"/><path d="M-12 -14 L-16 -78 H16 L12 -14Z" fill="#EAE4D6" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><rect x="-62" y="-80" width="124" height="14" rx="7" fill="#EAE4D6" stroke="#14284B" stroke-width="3"/><circle cx="0" cy="-96" r="13" fill="#EAE4D6" stroke="#14284B" stroke-width="3"/></g>'),
    it('<rect x="80" y="14" width="240" height="38" rx="19" fill="#14284B"/>' + label(200, 41, 'Christ Rédempteur', 20, '#fff')),
    it('<rect x="110" y="256" width="180" height="34" rx="17" fill="#FFD23F"/>' + label(200, 280, '7 merveilles', 20, '#14284B'))
  ]);
}
function saFinArt() {
  var codes = ['co', 'ec', 'pe', 'bo', 'ar', 'uy', 'br'], out = [];
  codes.forEach(function (c, i) {
    var row = i < 4 ? 0 : 1, col = row ? i - 4 : i, w = 66, x = (row ? 56 : 14) + col * 94, y = row ? 196 : 112;
    out.push(it('<rect x="' + (x + w / 2 - 2) + '" y="' + (y - 14) + '" width="4" height="14" fill="#8A6B4A"/>' + flagArt(c, x, y, w)));
  });
  return scene('Tous les drapeaux visités', grad('#FFE3C2', '#FFF6E8'), [it(label(200, 84, 'Fin', 64)), it('<path d="M0 98 H400 M0 182 H400" stroke="#14284B" stroke-width="3"/>')].concat(out));
}
function saCoverArt() {
  var cs = [['co', 30, 36, -8], ['pe', 150, 28, 5], ['ar', 270, 40, -5], ['br', 36, 150, 6], ['bo', 156, 160, -6], ['ec', 276, 148, 8]], g = '';
  cs.forEach(function (c) { g += '<g transform="rotate(' + c[3] + ' ' + (c[1] + 50) + ' ' + (c[2] + 33) + ')">' + flagArt(c[0], c[1], c[2], 100) + '</g>'; });
  return scene('Plein de drapeaux d’Amérique du Sud', grad('#F28C28', '#C2410C'), [sparkle(20, 20, 3), sparkle(380, 270, 3), sparkle(350, 20, 2.5), it(g)]);
}

STORIES.splice(4, 0, {
  title: '5. Amérique du Sud', coverArt: saCoverArt, mark: '?',
  tiles: ['co', 'ec', 'pe', 'bo', 'ar', 'uy', 'br'].map(flagTile),
  scenes: [
    { tile: -1, text: 'C’était bien, l’Amérique du Nord. Maintenant, c’est l’Amérique du Sud.', art: saIntroArt },

    { tile: 0, text: 'Voici la Colombie. Capitale : Bogota. Langue principale : espagnol.', art: flagSceneA('co', 'Colombie', '#FFF3B0', '#FBEDEE') },
    { tile: 0, text: 'Oh ! Une plage ! Prenons nos masques et nos tubas, pour aller voir ce qui se passe dans la mer ! Plouf ! Plouf !', art: saBeachArt },
    { tile: 0, text: 'J’ai vu un poisson-globe. Moi aussi ! Je replonge ! Plouf ! Plouf !', art: saPufferArt },
    { tile: 0, text: 'J’ai vu une pieuvre ! Moi aussi. Direction : l’Équateur.', art: saOctopusArt },

    { tile: 1, text: 'Bienvenue en Équateur. Capitale : Quito. Langues principales : espagnol et quitchoa. Monnaie : le peso.', art: flagSceneA('ec', 'Équateur', '#FFF3B0', '#D3E2F8') },
    { tile: 1, text: 'On est en Équateur, j’imagine qu’on est près de l’équateur. Correct. Allons faire un tour aux îles Galapagos.', art: saEquatorArt },
    { tile: 1, text: 'Voici les îles Galapagos. Oh ! Une tortue géante ! Direction : le Pérou.', art: saTortoiseArt },

    { tile: 2, text: 'Voici le Pérou. Capitale : Lima. Langues principales : espagnol et quitchoa.', art: flagSceneA('pe', 'Pérou', '#F8D5D5', '#FDF1F1') },
    { tile: 2, text: 'Oh ! Voici le Machu Picchu, de grandes ruines incas. C’est tellement beau, le Machu Picchu.', art: saMachuArt },
    { tile: 2, text: 'Voici un lama. Les lamas crachent, quand ils sont en colère. Direction : la Bolivie.', art: saLlamaArt },

    { tile: 3, text: 'Bienvenue en Bolivie. Capitales : La Paz et Sucre. Langue principale : espagnol.', art: flagSceneA('bo', 'Bolivie', '#FFF3B0', '#D6EFD6') },
    { tile: 3, text: 'Attends… La Bolivie a 2 capitales ? Correct. Il faut aussi savoir que La Paz est la capitale la plus haute du monde.', art: saCapitalsArt },
    { tile: 3, text: 'J’ai un endroit mystère. Allons-y ! Let’s go !', art: saMysteryArt },
    { tile: 3, text: 'On a atterri sur une autre planète ? Non. Voici le grand désert de sel de Salar d’Uyuni. Hein ? Direction suivante : l’Argentine.', art: saSalarArt },

    { tile: 4, text: 'Bienvenue en Argentine. Capitale : Buenos Aires. Langue principale : espagnol.', art: flagSceneA('ar', 'Argentine', '#D3E2F8', '#FFF6C9') },
    { tile: 4, text: 'Oh ! Des montagnes ! Voici la cordillère des Andes, longeant la côte ouest de l’Amérique du Sud. C’est vrai que depuis qu’on est arrivé dans l’Équateur, j’ai vu plein de montagnes.', art: saAndesArt },
    { tile: 4, text: 'Allons faire un tour au quartier de La Boca. Oh ! Un match de foot ! Buuuuuuuut ! Allons dans le pays de l’Uruguay.', art: saFootArt },

    { tile: 5, text: 'Voici l’Uruguay. Capitale : Montevideo.', art: flagSceneA('uy', 'Uruguay', '#D3E2F8', '#FBEDEE') },
    { tile: 5, text: 'L’Uruguay est un pays entre l’Argentine et le Brésil et touche l’Océan Atlantique, deuxième océan le plus grand du monde après l’Océan Pacifique. Direction : le Brésil.', art: saUruguayArt },

    { tile: 6, text: 'Bienvenue au Brésil. Capitale : Brasilia. Langue principale : portugais.', art: flagSceneA('br', 'Brésil', '#D6EFD6', '#FFF6C9') },
    { tile: 6, text: 'Le Brésil est le cinquième pays le plus grand du monde après la Chine, les États-Unis, le Canada et la Russie.', art: saBrazilBigArt },
    { tile: 6, text: 'Voici Rio de Janeiro. Allons au carnaval ! Lalalalalalalala !', art: saCarnavalArt },
    { tile: 6, text: 'Allons regarder le Christ Rédempteur, l’une des 7 merveilles modernes du monde. Voici le Christ Rédempteur.', art: saChristArt },
    { tile: 6, text: 'Fin', art: saFinArt }
  ]
});

/* ---------- Histoire : l'Océanie ---------- */
FL.au = [90, 60, '<rect width="90" height="60" fill="#012169"/><svg width="45" height="30" viewBox="0 0 90 60">' + FL.uk[2] + '</svg>' + starP(22.5, 45, 8, '#fff') +
  [[67, 10, 4], [55, 26, 4], [79, 24, 4], [67, 50, 4], [72, 34, 2.4]].map(function (s) { return starP(s[0], s[1], s[2], '#fff'); }).join('')];
FL.nz = [90, 60, '<rect width="90" height="60" fill="#00247D"/><svg width="45" height="30" viewBox="0 0 90 60">' + FL.uk[2] + '</svg>' +
  [[67, 12], [56, 28], [78, 26], [67, 48]].map(function (p) { return starP(p[0], p[1], 7, '#fff') + starP(p[0], p[1], 5, '#CC142B'); }).join('')];
FL.to = [90, 60, '<rect width="90" height="60" fill="#C10000"/><rect width="38" height="32" fill="#fff"/><rect x="15" y="4" width="8" height="24" fill="#C10000"/><rect x="7" y="12" width="24" height="8" fill="#C10000"/>'];
FL.tv = [90, 60, '<rect width="90" height="60" fill="#2EA3D8"/><svg width="45" height="30" viewBox="0 0 90 60">' + FL.uk[2] + '</svg>' +
  [[58, 10], [74, 12], [50, 24], [68, 24], [82, 28], [58, 38], [74, 40], [64, 50], [80, 50]].map(function (p) { return starP(p[0], p[1], 4.2, '#FFD100'); }).join('')];
FL.fj = [90, 60, '<rect width="90" height="60" fill="#68BFE5"/><svg width="45" height="30" viewBox="0 0 90 60">' + FL.uk[2] + '</svg>' +
  '<path d="M52 12 H82 V34 Q82 46 67 52 Q52 46 52 34Z" fill="#fff" stroke="#999" stroke-width="1"/><path d="M52 12 H82 V22 H52Z" fill="#CE1126"/><path d="M67 22 V50 M52 34 H82" stroke="#CE1126" stroke-width="3"/>'];
FL.pg = [90, 60, '<rect width="90" height="60" fill="#000"/><path d="M0 0 H90 V60Z" fill="#CE1126"/><ellipse cx="62" cy="24" rx="13" ry="5" transform="rotate(30 62 24)" fill="#FCD116"/><path d="M52 30 L40 44" stroke="#FCD116" stroke-width="2.5"/>' +
  [[18, 34, 4.5], [8, 44, 4.5], [28, 44, 4.5], [18, 54, 4.5], [20, 43, 2.4]].map(function (s) { return starP(s[0], s[1], s[2], '#fff'); }).join('')];
FL.nr = [90, 60, '<rect width="90" height="60" fill="#002B7F"/><rect y="26" width="90" height="8" fill="#FFC61E"/>' + (function () {
  var pts = []; for (var i = 0; i < 24; i++) { var r = i % 2 ? 5.6 : 8, a = -Math.PI / 2 + i * Math.PI / 12; pts.push((22 + r * Math.cos(a)).toFixed(1) + ',' + (45 + r * Math.sin(a)).toFixed(1)); }
  return '<polygon points="' + pts.join(' ') + '" fill="#fff"/>'; })()];
FL.vu = [90, 60, '<rect width="90" height="30" fill="#D21034"/><rect y="30" width="90" height="30" fill="#009543"/><path d="M0 0 L36 30 L0 60 M36 30 H90" fill="none" stroke="#000" stroke-width="27"/><path d="M0 0 L36 30 L0 60 M36 30 H90" fill="none" stroke="#FDCE12" stroke-width="17"/><path d="M0 0 L26 30 L0 60Z" fill="#000"/>'];

function ocPill(x, y, w, txt, size) { return '<rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="32" rx="16" fill="#14284B"/>' + label(x, y, txt, size || 20, '#fff'); }
var OCSEA = ['#7CD0F5', '#2F8FD0'];
function oceaniaIntroArt() {
  return scene('L’Océanie', grad('#5FB3E8', '#BFE3F7'), [
    it(waves(30, '#fff', .45) + waves(285, '#fff', .45)),
    it('<path d="M60 120 Q100 86 176 96 Q232 94 252 130 Q266 172 224 198 Q170 216 108 198 Q54 172 60 120Z" fill="#F4C76A" stroke="#C99A3A" stroke-width="4"/>'),
    it('<path d="M300 176 q22 -10 26 12 q-6 22 -26 18z M284 214 q24 -4 20 22 q-18 18 -30 8z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="3"/><g fill="#F4C76A" stroke="#C99A3A" stroke-width="2"><circle cx="340" cy="100" r="6"/><circle cx="362" cy="120" r="5"/><circle cx="330" cy="140" r="5"/><circle cx="36" cy="236" r="5"/></g>'),
    it(label(156, 160, 'Océanie', 34, '#7A4A12')),
    stars([[340, 36, 3], [60, 60, 2.5], [360, 266, 3]]).replace(/#FFF3B0/g, '#fff')
  ]);
}
function auRankArt() {
  var rows = [['1', 'Russie', 330], ['2', 'Canada', 290], ['3', 'États-Unis', 260], ['4', 'Chine', 230], ['5', 'Brésil', 200], ['6', 'Australie', 170]], out = '';
  rows.forEach(function (r, i) {
    var y = 22 + i * 44, hi = i === 5;
    out += '<rect x="24" y="' + y + '" width="' + r[2] + '" height="36" rx="18" fill="' + (hi ? '#FF6B4A' : '#fff') + '" stroke="#14284B" stroke-width="3"/>' +
      '<text x="44" y="' + (y + 26) + '" ' + FONT + ' font-size="22" fill="#14284B">' + r[0] + '. ' + r[1] + '</text>';
  });
  return scene('Le classement des plus grands pays : l’Australie est sixième', grad('#FFE9C7', '#FFF6E4'), [it(out)]);
}
function uluruArt() {
  return scene('Oulourou, l’immense rocher rouge', grad('#FFC38A', '#FFF1D6'), [
    sun(330, 56, 26, '#FF8A3D'),
    it('<path d="M30 236 Q60 170 130 160 Q210 150 280 166 Q340 182 374 236Z" fill="#C8553D" stroke="#8F3A28" stroke-width="3"/><path d="M110 176 Q120 210 112 236 M180 164 Q192 204 186 236 M250 172 Q262 206 256 236" fill="none" stroke="#9E3F2A" stroke-width="4" stroke-linecap="round"/>'),
    it('<rect y="232" width="400" height="68" fill="#E5B466"/><path d="M0 268 Q140 248 260 268 T400 262 V300 H0Z" fill="#D49A48"/>'),
    it('<path d="M44 262 q-4 -16 -14 -20 M44 262 q2 -20 8 -26 M44 262 q8 -12 18 -14" stroke="#4E7A3A" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M350 270 q-4 -14 -12 -18 M350 270 q2 -18 8 -22" stroke="#4E7A3A" stroke-width="3.5" fill="none" stroke-linecap="round"/>'),
    it(ocPill(200, 62, 150, 'Oulourou', 26))
  ]);
}
function operaArt() {
  return scene('L’opéra de Sydney, aux formes de voiles', grad('#BFE3FF', '#F2F9FF'), [
    cloud(40, 50, .8), cloud(300, 40, .7),
    it('<rect y="222" width="400" height="78" fill="#3E9BD8"/>' + waves(244, '#fff', .55) + waves(272, '#fff', .35)),
    it('<rect x="40" y="206" width="230" height="22" fill="#D9CFC0" stroke="#14284B" stroke-width="3"/>'),
    it('<path d="M56 206 Q62 130 120 96 Q110 150 124 206Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M118 206 Q124 118 190 82 Q176 150 196 206Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M190 206 Q196 136 250 110 Q240 160 254 206Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it('<g transform="translate(330 236)"><path d="M-30 0 H30 L20 14 H-20Z" fill="#E63946"/><rect x="-2" y="-62" width="4" height="62" fill="#14284B"/><path d="M4 -62 Q34 -30 4 -8Z" fill="#fff" stroke="#14284B" stroke-width="2.5" stroke-linejoin="round"/><path d="M-4 -52 Q-26 -26 -4 -8Z" fill="#fff" stroke="#14284B" stroke-width="2.5" stroke-linejoin="round"/></g>')
  ]);
}
function tasmaniaArt() {
  return scene('La Tasmanie et sa ville Hobart', grad(OCSEA[0], OCSEA[1]), [
    it(waves(150, '#fff', .45) + waves(280, '#fff', .45)),
    it('<path d="M0 0 H400 V64 Q300 92 200 70 Q100 56 0 84Z" fill="#F4C76A" stroke="#C99A3A" stroke-width="3"/>' + label(200, 40, 'Australie', 26, '#7A4A12')),
    it('<path d="M150 176 Q182 142 232 156 Q262 178 240 216 Q206 238 176 220 Q146 204 150 176Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="4"/>'),
    it(label(110, 200, 'Tasmanie', 24, '#fff')),
    pinW(224, 224, 'Hobart', 316, 256, 92)
  ]);
}
function nzMapArt() {
  return scene('Les deux îles de la Nouvelle-Zélande', grad(OCSEA[0], OCSEA[1]), [
    it(waves(30, '#fff', .45) + waves(285, '#fff', .45)),
    it('<path d="M212 30 Q256 22 268 60 Q276 96 248 122 Q224 142 202 122 Q220 96 208 72Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="4"/>'),
    it('<path d="M170 150 Q224 148 230 190 Q216 242 156 274 Q120 284 102 262 Q144 228 170 190Z" fill="#6DBB5A" stroke="#3E8E3E" stroke-width="4"/>'),
    it(ocPill(330, 84, 124, 'Île du Nord', 20) + ocPill(70, 206, 112, 'Île du Sud', 20))
  ]);
}
function kiwiBirdArt() {
  return scene('Le kiwi, un oiseau rare et unique', grad('#BDE9B0', '#F0FADD'), [
    it('<path d="M0 232 Q120 212 240 234 T400 224 V300 H0Z" fill="#6DBB5A"/><path d="M0 268 Q140 250 260 268 T400 262 V300 H0Z" fill="#4E9E50"/>'),
    it('<path d="M150 240 v22 M190 244 v20" stroke="#E8C07A" stroke-width="7" stroke-linecap="round"/><ellipse cx="190" cy="196" rx="72" ry="56" fill="#8B5E3C"/><path d="M140 176 q18 -12 36 0 M170 160 q22 -12 44 0 M200 190 q20 -10 40 2 M150 206 q22 -8 44 2" fill="none" stroke="#6B4528" stroke-width="3.5" stroke-linecap="round"/>'),
    it('<circle cx="262" cy="160" r="20" fill="#8B5E3C"/><path d="M278 162 Q320 178 354 214" fill="none" stroke="#E8C07A" stroke-width="7" stroke-linecap="round"/><circle cx="266" cy="154" r="3.6" fill="#14284B"/>'),
    it('<g transform="translate(64 232)"><circle r="28" fill="#7BBF4A" stroke="#14284B" stroke-width="3"/><circle r="19" fill="#C9E88F"/><g fill="#14284B"><circle cx="-8" cy="-6" r="2"/><circle cx="6" cy="-8" r="2"/><circle cx="9" cy="5" r="2"/><circle cx="-3" cy="9" r="2"/><circle cx="-11" cy="4" r="2"/></g><path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke="#E63946" stroke-width="7" stroke-linecap="round"/></g>'),
    it(ocPill(200, 56, 110, 'Kiwi', 26))
  ]);
}
function aucklandArt() {
  var bl = [[30, 160, 40], [76, 140, 36], [120, 176, 44], [268, 150, 40], [312, 170, 44], [358, 190, 34]], s = '';
  bl.forEach(function (b, i) { s += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + (232 - b[1]) + '" fill="' + ['#8FA7C2', '#6F8BB0', '#A5B8D0'][i % 3] + '" stroke="#14284B" stroke-width="3"/><rect x="' + (b[0] + 8) + '" y="' + (b[1] + 12) + '" width="8" height="12" fill="#FFF3C4"/><rect x="' + (b[0] + b[2] - 16) + '" y="' + (b[1] + 12) + '" width="8" height="12" fill="#FFF3C4"/>'; });
  return scene('Auckland et sa grande tour', grad('#BFE3FF', '#F2F9FF'), [
    cloud(50, 46, .8),
    it(s),
    it('<rect x="192" y="104" width="16" height="128" fill="#9AA9BD" stroke="#14284B" stroke-width="3"/><ellipse cx="200" cy="108" rx="28" ry="10" fill="#C7D3E3" stroke="#14284B" stroke-width="3"/><rect x="198" y="48" width="4" height="56" fill="#14284B"/>'),
    it('<rect y="232" width="400" height="68" fill="#3E9BD8"/>' + waves(254, '#fff', .55) + waves(282, '#fff', .35)),
    it(ocPill(200, 36, 140, 'Auckland', 22))
  ]);
}
function pavlovaArt() {
  return scene('Une pavlova', grad('#FFE0E8', '#FFF6DC'), [
    it('<ellipse cx="200" cy="234" rx="150" ry="22" fill="#fff" stroke="#14284B" stroke-width="3"/>'),
    it('<path d="M80 226 Q86 140 200 128 Q314 140 320 226Q200 250 80 226Z" fill="#FFF8EC" stroke="#14284B" stroke-width="3"/><path d="M110 200 Q120 160 150 150 M290 200 Q282 160 250 150" fill="none" stroke="#EAD9BD" stroke-width="4" stroke-linecap="round"/>'),
    it('<circle cx="140" cy="154" r="13" fill="#fff" stroke="#EAD9BD" stroke-width="2"/><circle cx="170" cy="140" r="14" fill="#fff" stroke="#EAD9BD" stroke-width="2"/><circle cx="204" cy="134" r="14" fill="#fff" stroke="#EAD9BD" stroke-width="2"/><circle cx="238" cy="140" r="14" fill="#fff" stroke="#EAD9BD" stroke-width="2"/><circle cx="266" cy="154" r="13" fill="#fff" stroke="#EAD9BD" stroke-width="2"/>'),
    it('<circle cx="156" cy="132" r="11" fill="#E63946"/><circle cx="222" cy="122" r="11" fill="#E63946"/><g stroke="#14284B" stroke-width="2"><circle cx="188" cy="124" r="12" fill="#9ED76A"/><circle cx="250" cy="128" r="12" fill="#9ED76A"/></g><circle cx="188" cy="124" r="5" fill="#D9F2B0"/><circle cx="250" cy="128" r="5" fill="#D9F2B0"/>'),
    it(ocPill(200, 60, 140, 'Pavlova', 26))
  ]);
}
function whaleSwimArt() {
  return scene('Une baleine à bosse dans l’eau', grad(OCSEA[0], '#0B3A66'), [
    it(waves(40, '#fff', .45)),
    whale(60, 170, .95),
    it('<g transform="translate(320 110)"><circle r="14" fill="#F2C9A0" stroke="#14284B" stroke-width="3"/><rect x="-14" y="-6" width="28" height="9" rx="4" fill="#4D96FF" stroke="#14284B" stroke-width="2"/><path d="M12 -2 L26 -22" stroke="#E63946" stroke-width="5" stroke-linecap="round"/><path d="M-12 14 L-30 46 M12 14 L30 46" stroke="#F2C9A0" stroke-width="7" stroke-linecap="round"/><path d="M-10 14 H10 V48 H-10Z" fill="#E63946"/></g>'),
    bubbles([[280, 70, 7], [262, 48, 5], [348, 70, 6]]),
    it(ocPill(300, 36, 100, 'Flouf !', 22))
  ]);
}
function whaleSongArt() {
  return scene('Une baleine à bosse qui chante', grad(OCSEA[0], '#0B3A66'), [
    it(waves(40, '#fff', .45)),
    whale(40, 170, .9, true),
    it(note(250, 100, '#FFF3B0') + note(285, 70, '#FFC93C') + note(320, 105, '#fff') + note(355, 60, '#FF9FB5')),
    bubbles([[250, 200, 7], [270, 222, 5], [336, 214, 6]])
  ]);
}
function tuvaluArt() {
  var out = '';
  for (var i = 0; i < 9; i++) {
    var x = 80 + (i % 3) * 120, y = 76 + Math.floor(i / 3) * 70;
    out += '<ellipse cx="' + x + '" cy="' + (y + 22) + '" rx="34" ry="8" fill="#F2D08A" stroke="#C99A3A" stroke-width="2.5"/>' + starP(x, y - 2, 15, '#FFD100');
  }
  return scene('Neuf étoiles pour neuf îles', grad(OCSEA[0], OCSEA[1]), [it(waves(30, '#fff', .4) + waves(285, '#fff', .4)), it(out)]);
}
function archipelArt() {
  var isl = [[70, 190, 1], [170, 220, .8], [262, 180, 1.1], [340, 230, .7], [130, 130, .6], [330, 140, .6], [226, 120, .5]], s = '';
  isl.forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (44 * p[2]) + '" ry="' + (10 * p[2]) + '" fill="#F2D08A" stroke="#C99A3A" stroke-width="3"/>' + naPalm(p[0], p[1] - 2, p[2] * .9); });
  return scene('Un archipel : plein d’îles', grad(OCSEA[0], OCSEA[1]), [it(waves(280, '#fff', .45)), it(s), it(ocPill(200, 54, 200, 'Ar-chi-pel', 28))]);
}
function rugbyDanceArt() {
  function dancer(x, c) {
    return '<g transform="translate(' + x + ' 236)"><path d="M-8 -48 L-30 -86 M8 -48 L30 -86" stroke="#E0B088" stroke-width="8" stroke-linecap="round"/><rect x="-16" y="-62" width="32" height="40" rx="10" fill="' + c + '"/><rect x="-14" y="-24" width="10" height="26" rx="4" fill="#14284B"/><rect x="4" y="-24" width="10" height="26" rx="4" fill="#14284B"/><circle cy="-78" r="13" fill="#E0B088"/><path d="M-6 -82 h3 M3 -82 h3" stroke="#14284B" stroke-width="2.5"/></g>';
  }
  return scene('Une équipe de rugby qui danse', grad('#BDE9B0', '#F0FADD'), [
    it('<rect y="226" width="400" height="74" fill="#4E9E50"/><path d="M0 262 H400" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>'),
    it(dancer(90, '#fff') + dancer(200, '#14284B') + dancer(310, '#fff')),
    it('<ellipse cx="350" cy="268" rx="22" ry="13" fill="#8B5A2B" stroke="#14284B" stroke-width="3"/><path d="M340 268 H360" stroke="#fff" stroke-width="2.5"/>'),
    it(ocPill(200, 46, 150, 'Simbé !', 26))
  ]);
}
function newGuineaArt() {
  var d = 'M50 150 Q104 108 170 120 Q212 98 256 128 Q310 148 360 192 Q316 204 276 198 Q244 218 204 198 Q150 204 116 192 Q74 192 50 150Z';
  return scene('La Nouvelle-Guinée : deux pays', grad(OCSEA[0], OCSEA[1]), [
    it(waves(40, '#fff', .45) + waves(285, '#fff', .45)),
    it('<defs><clipPath id="ngw"><rect width="200" height="300"/></clipPath><clipPath id="nge"><rect x="200" width="200" height="300"/></clipPath></defs><path d="' + d + '" fill="#F7B8A8" stroke="#14284B" stroke-width="3" clip-path="url(#ngw)"/><path d="' + d + '" fill="#F7D774" stroke="#14284B" stroke-width="3" clip-path="url(#nge)"/><path d="M200 100 V220" stroke="#14284B" stroke-width="4" stroke-dasharray="8 7"/>'),
    it(label(120, 86, 'Indonésie', 22, '#fff') + label(290, 96, 'Papouasie-', 18, '#fff') + label(290, 116, 'Nouvelle-Guinée', 18, '#fff')),
    it(label(120, 240, 'ouest', 20, '#fff') + label(290, 240, 'est', 20, '#fff'))
  ]);
}
function butterflyArt() {
  return scene('Le papillon de la reine Alexandra, le plus grand du monde', grad('#BDE9B0', '#F0FADD'), [
    it('<path d="M0 252 Q120 232 240 254 T400 244 V300 H0Z" fill="#4E9E50"/>'),
    it('<g transform="translate(200 150)"><path d="M0 -6 Q-90 -90 -150 -40 Q-130 10 -22 12Z" fill="#14284B" stroke="#14284B" stroke-width="3"/><path d="M0 -6 Q90 -90 150 -40 Q130 10 22 12Z" fill="#14284B" stroke="#14284B" stroke-width="3"/><path d="M0 14 Q-70 20 -100 76 Q-60 100 -16 40Z" fill="#14284B"/><path d="M0 14 Q70 20 100 76 Q60 100 16 40Z" fill="#14284B"/><path d="M-12 -4 Q-70 -62 -112 -36 Q-96 -6 -18 6Z" fill="#6DDB7A"/><path d="M12 -4 Q70 -62 112 -36 Q96 -6 18 6Z" fill="#6DDB7A"/><path d="M-10 22 Q-50 34 -74 66 Q-46 80 -14 44Z" fill="#FFD23F"/><path d="M10 22 Q50 34 74 66 Q46 80 14 44Z" fill="#FFD23F"/><ellipse cx="0" cy="14" rx="7" ry="42" fill="#3B2A1A"/><circle cy="-34" r="8" fill="#3B2A1A"/><path d="M-3 -40 Q-14 -64 -26 -66 M3 -40 Q14 -64 26 -66" stroke="#3B2A1A" stroke-width="3" fill="none" stroke-linecap="round"/></g>'),
    it('<g stroke="#4E9E50" stroke-width="4" stroke-linecap="round"><path d="M44 262 V220 M356 262 V216"/></g><circle cx="44" cy="214" r="12" fill="#FF9FB5"/><circle cx="356" cy="210" r="12" fill="#FFC93C"/>')
  ]);
}
function languesArt() {
  var b = [[70, 80, '#fff'], [320, 76, '#FFE08A'], [56, 210, '#C7F0F5'], [336, 212, '#FFC2C2'], [200, 40, '#D6EFD6'], [200, 264, '#E3D6F8']], out = '';
  b.forEach(function (p) { out += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="46" ry="24" fill="' + p[2] + '" stroke="#14284B" stroke-width="3"/>' + label(p[0], p[1] + 8, '…', 26); });
  return scene('850 langues en Papouasie-Nouvelle-Guinée', grad('#D9ECFB', '#FFF6DC'), [it(out), it('<circle cx="200" cy="152" r="62" fill="#FF6B4A" stroke="#14284B" stroke-width="4"/>' + label(200, 156, '850', 44, '#fff') + label(200, 182, 'langues', 20, '#fff'))]);
}
function nauruEquatorArt() {
  return scene('Le drapeau de Nauru : une étoile au-dessous de l’équateur', grad('#D3E2F8', '#FFF6DC'), [
    it(flagArt('nr', 40, 34, 270)),
    it('<path d="M355 124 H320" stroke="#14284B" stroke-width="4" stroke-linecap="round"/><path d="M330 114 L318 124 L330 134" fill="none" stroke="#14284B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + label(362, 112, 'équateur', 15)),
    it('<path d="M121 236 V204" stroke="#14284B" stroke-width="4" stroke-linecap="round"/><path d="M111 214 L121 202 L131 214" fill="none" stroke="#14284B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
    it(ocPill(200, 262, 330, 'une étoile au-dessous de l’équateur', 19))
  ]);
}
function vanuatuNearArt() {
  return scene('Le Vanuatu, près de l’Australie, des îles Fidji et des îles Salomon', grad(OCSEA[0], OCSEA[1]), [
    it(waves(30, '#fff', .4) + waves(285, '#fff', .4)),
    it('<path d="M0 60 Q40 36 110 46 Q150 60 146 110 Q132 160 70 170 Q10 166 0 130Z" fill="#F4C76A" stroke="#C99A3A" stroke-width="3"/>' + label(64, 114, 'Australie', 20, '#7A4A12')),
    it('<g fill="#F4C76A" stroke="#C99A3A" stroke-width="2.5"><ellipse cx="300" cy="62" rx="22" ry="8"/><ellipse cx="338" cy="80" rx="16" ry="6"/><ellipse cx="350" cy="206" rx="20" ry="7"/><ellipse cx="376" cy="226" rx="12" ry="5"/></g>'),
    it(ocPill(310, 40, 128, 'Îles Salomon', 17) + ocPill(342, 250, 80, 'Fidji', 17)),
    pinW(228, 176, 'Vanuatu', 228, 226, 104)
  ]);
}
function coverOcArt() {
  var cs = [['au', 30, 36, -8], ['nz', 150, 28, 5], ['fj', 270, 40, -5], ['to', 36, 150, 6], ['vu', 156, 160, -6], ['pg', 276, 148, 8]], g = '';
  cs.forEach(function (c) { g += '<g transform="rotate(' + c[3] + ' ' + (c[1] + 50) + ' ' + (c[2] + 33) + ')">' + flagArt(c[0], c[1], c[2], 100) + '</g>'; });
  return scene('Plein de drapeaux d’Océanie', grad('#38BDF8', '#0B6BA8'), [sparkle(20, 20, 3), sparkle(380, 270, 3), sparkle(350, 20, 2.5), it(g)]);
}
function finOcArt() {
  var codes = ['au', 'nz', 'to', 'tv', 'fj', 'pg', 'nr', 'vu'], out = [], w = 70;
  codes.forEach(function (c, i) {
    var row = i < 4 ? 0 : 1, col = i % 4, x = 24 + col * 92, y = 120 + row * 82;
    out.push(it('<rect x="' + (x + w / 2 - 2) + '" y="' + (y - 14) + '" width="4" height="14" fill="#8A6B4A"/>' + flagArt(c, x, y, w)));
  });
  return scene('Tous les drapeaux visités', grad('#FFE3B0', '#FFF5DC'), [it(label(200, 82, 'Fin', 64))].concat(out));
}

STORIES.splice(5, 0, {
  title: '6. Océanie', coverArt: coverOcArt, mark: '?',
  tiles: ['au', 'nz', 'to', 'tv', 'fj', 'pg', 'nr', 'vu'].map(flagTile),
  scenes: [
    { tile: -1, text: 'J’ai adoré l’Amérique du Sud ! C’est vrai, mais maintenant c’est l’Océanie !', art: oceaniaIntroArt },

    { tile: 0, text: 'Bienvenue dans l’Australie. Capitale : Canberra. Langue principale : anglais.', art: flagScene('au', 'Australie', '#FFE9C7', '#FFF6E4') },
    { tile: 0, text: 'L’Australie est le sixième pays le plus grand du monde après le Brésil, la Chine, les États-Unis, le Canada et la Russie.', art: auRankArt },
    { tile: 0, text: 'Voici le parc d’Oulourou Catadjouta. Oh ! Voici l’immense rocher rouge s’appelant Oulourou. Direction la ville de Sydney !', art: uluruArt },
    { tile: 0, text: 'Bienvenue dans la ville de Sydney. Je connais ce bâtiment ! C’est l’opéra de Sydney. Ça ressemble… aux voiles d’un bateau ! Direction : l’île australienne de la Tasmanie.', art: operaArt },
    { tile: 0, text: 'Voici la Tasmanie. Voici la ville de Hobart. Direction : la Nouvelle-Zélande.', art: tasmaniaArt },

    { tile: 1, text: 'Voici la Nouvelle-Zélande. Capitale : Wellington. Langues principales : anglais et maori.', art: flagSceneA('nz', 'Nouvelle-Zélande', '#D3E2F8', '#FBEDEE', 22) },
    { tile: 1, text: 'La Nouvelle-Zélande est composée de deux îles : l’île du Nord, au nord et l’île du Sud, au sud.', art: nzMapArt },
    { tile: 1, text: 'Les gens en Nouvelle-Zélande sont surnommés les kiwis, non ? Comme le fruit ? Incorrect. Les Néo-Zélandais sont surnommés « les kiwis » à cause d’un oiseau rare et unique, symbole du pays appelé le kiwi.', art: kiwiBirdArt },
    { tile: 1, text: 'Voici la ville d’Auckland, sur l’île du Nord.', art: aucklandArt },
    { tile: 1, text: 'Voici le dessert de la pavlova. Oh ! En plus, j’avais faim ! Miam ! Miam ! Trop bon ! Direction : les Tongas.', art: pavlovaArt },

    { tile: 2, text: 'Voici les Tongas. Capitale : Nuku’alofa.', art: flagScene('to', 'Tonga', '#F8D5D5', '#FDF1F1') },
    { tile: 2, text: 'Flouf ! Wah ! C’était quoi, dans l’eau ? C’était une baleine à bosse. On peut nager avec des baleines à bosses. On peut y aller ? Oui ! Plouf !', art: whaleSwimArt },
    { tile: 2, text: 'Les baleines à bosses sont connues pour leur chant magique. Plouf ! Elles étaient proches ! Direction : les Tuvalu.', art: whaleSongArt },

    { tile: 3, text: 'Bienvenue au Tuvalu. Capitale : Funafuti. Langue principale : anglais.', art: flagScene('tv', 'Tuvalu', '#CFE8FA', '#FFF6C9') },
    { tile: 3, text: 'Les 9 étoiles du drapeau des Tuvalu symbolisent les 9 îles du pays. Allons aux îles Fidji.', art: tuvaluArt },

    { tile: 4, text: 'Voici les îles Fidji. Capitale : Suva. Langues principales : fidjien (hindi des îles Fidji) et anglais.', art: flagScene('fj', 'Îles Fidji', '#CFE8FA', '#EAF4FB') },
    { tile: 4, text: 'Les îles Fidji sont un archipel. Ar-chi-pel… J’adore ce mot !', art: archipelArt },
    { tile: 4, text: 'Les Fidji sont forts au rugby. Euh… Ils ne jouent pas au rugby ! Ils dansent ! L’équipe de rugby des îles Fidji danse une danse de guerre appelée « simbé ». Direction : la Papouasie-Nouvelle-Guinée.', art: rugbyDanceArt },

    { tile: 5, text: 'Bienvenue en Papouasie-Nouvelle-Guinée. Capitale : Port Moresby.', art: flagSceneA('pg', 'Papouasie-Nouvelle-Guinée', '#F8D5D5', '#FFF6C9', 17, 310) },
    { tile: 5, text: 'La Papouasie-Nouvelle-Guinée est située sur l’île de la Nouvelle-Guinée. La Nouvelle-Guinée est faite de 2 pays : la Papouasie-Nouvelle-Guinée à l’est et l’Indonésie (qui est un pays asiatique) à l’ouest.', art: newGuineaArt },
    { tile: 5, text: 'T’as vu la taille de ce papillon ? Il est é-norme ! C’est le papillon de la Reine Alexandra. L’espèce de papillon la plus grande au monde.', art: butterflyArt },
    { tile: 5, text: 'La Papouasie-Nouvelle-Guinée est le pays avec le plus de langues : 850 langues ! Allons sur Nauru.', art: languesArt },

    { tile: 6, text: 'Voici Nauru. Capitale : aucune. Plus grande ville : Yaren.', art: flagScene('nr', 'Nauru', '#CFE8FA', '#FFF6C9') },
    { tile: 6, text: 'Donc, Nauru n’a pas de capitale ? Vrai. Le drapeau de Nauru montre la position de Nauru en mettant une étoile au-dessous de l’équateur. Direction suivante : Vanuatu.', art: nauruEquatorArt },

    { tile: 7, text: 'Bienvenue en Vanuatu. Capitale : Port-Vila.', art: flagScene('vu', 'Vanuatu', '#D6EFD6', '#FFF6C9') },
    { tile: 7, text: 'Les Vanuatu sont des îles près de l’Australie, des îles Fidji et les îles Salomon.', art: vanuatuNearArt },
    { tile: 7, text: 'Fin', art: finOcArt }
  ]
});

/* ---------- Histoire : l'Antarctique ---------- */
var ANT_LAND = 'M40 300 Q50 232 120 214 Q150 190 200 200 Q250 186 290 214 Q356 226 366 300Z';
function emperor(x, y, s) {
  return penguin(x, y, s) + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-9 -38 Q0 -30 9 -38 Q4 -30 0 -28 Q-4 -30 -9 -38Z" fill="#FFC93C"/></g>';
}
function iceberg(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-70 0 L-44 -56 L-20 -30 L10 -86 L50 -24 L72 -44 L90 0Z" fill="#fff" stroke="#9CC7EE" stroke-width="4" stroke-linejoin="round"/><path d="M10 -86 L50 -24 L30 0 L0 0Z" fill="#D9ECFA"/><path d="M-70 0 H90 L70 28 H-50Z" fill="#B8DAF5"/></g>';
}
function antIntroArt() {
  return scene('Direction l’Antarctique, tout en bas du monde', grad('#7CD0F5', '#2F8FD0'), [
    it(waves(40, '#fff', .45) + waves(120, '#fff', .3)),
    it('<path d="' + ANT_LAND + '" fill="#fff" stroke="#9CC7EE" stroke-width="4" stroke-linejoin="round"/>'),
    it(iceberg(70, 190, .7) + iceberg(334, 180, .5)),
    it(ocPill(200, 262, 220, 'Antarctique', 28)),
    stars([[340, 40, 3], [60, 60, 2.5], [200, 30, 3]]).replace(/#FFF3B0/g, '#fff')
  ]);
}
function antCardArt() {
  return scene('L’Antarctique : 1 500 habitants', grad('#CFE8FA', '#F4FAFF'), [
    it('<circle cx="200" cy="130" r="96" fill="#7CD0F5" stroke="#14284B" stroke-width="4"/>'),
    it('<path d="M118 150 Q132 98 186 92 Q244 90 280 128 Q290 170 244 190 Q190 206 140 188 Q116 174 118 150Z" fill="#fff" stroke="#9CC7EE" stroke-width="4"/>'),
    it(ocPill(200, 40, 220, 'Antarctique', 26)),
    it(ocPill(200, 260, 250, '1 500 habitants', 26))
  ]);
}
function antNoneArt() {
  function card(x, title, icon) {
    return '<rect x="' + x + '" y="40" width="116" height="170" rx="16" fill="#fff" stroke="#14284B" stroke-width="3"/><g transform="translate(' + (x + 58) + ' 112)">' + icon + '</g>' +
      '<path d="M' + (x + 20) + ' 70 L' + (x + 96) + ' 150 M' + (x + 96) + ' 70 L' + (x + 20) + ' 150" stroke="#E63946" stroke-width="8" stroke-linecap="round"/>' + label(x + 58, 190, title, 20);
  }
  var building = '<rect x="-30" y="-30" width="60" height="60" fill="#9AA9BD" stroke="#14284B" stroke-width="3"/><path d="M-36 -30 L0 -52 L36 -30Z" fill="#7A8CA8" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><rect x="-8" y="6" width="16" height="24" fill="#5A3B2E"/>';
  var bubble = '<path d="M-34 -26 H34 Q42 -26 42 -18 V10 Q42 18 34 18 H0 L-18 34 L-16 18 H-34 Q-42 18 -42 10 V-18 Q-42 -26 -34 -26Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M-22 -10 H22 M-22 4 H10" stroke="#14284B" stroke-width="4" stroke-linecap="round"/>';
  var coin = '<circle r="34" fill="#FFC93C" stroke="#C9971A" stroke-width="4"/><circle r="24" fill="none" stroke="#C9971A" stroke-width="3"/><path d="M-6 -12 H6 M0 -12 V12" stroke="#C9971A" stroke-width="5" stroke-linecap="round"/>';
  return scene('Pas de capitale, pas de langue principale, pas de monnaie', grad('#FFE9C7', '#FFF6E4'), [
    it(card(24, 'Capitale', building)), it(card(142, 'Langue', bubble)), it(card(260, 'Monnaie', coin)),
    it(ocPill(200, 262, 150, 'aucune', 26))
  ]);
}
function icyDesertArt() {
  return scene('Un désert chaud et un désert de glace', grad('#BFE8FF', '#F2F9FF'), [
    sun(70, 54, 24, '#FF9F1C'),
    it('<path d="M0 300 V190 Q50 160 110 184 Q160 206 200 188 V300Z" fill="#F2C97D"/><path d="M0 300 V240 Q60 220 120 238 Q170 252 200 242 V300Z" fill="#E5B466"/>'),
    it('<path d="M200 190 Q250 166 300 188 Q350 208 400 180 V300 H200Z" fill="#fff"/><path d="M200 246 Q260 226 320 244 Q370 256 400 240 V300 H200Z" fill="#DCEBFA"/>'),
    it('<g transform="translate(110 214)"><rect x="-8" y="-52" width="16" height="56" rx="8" fill="#3C9A4A"/><path d="M-8 -26 Q-26 -26 -26 -44 M8 -34 Q26 -34 26 -52" fill="none" stroke="#3C9A4A" stroke-width="9" stroke-linecap="round"/></g>'),
    it('<path d="M200 0 V300" stroke="#14284B" stroke-width="3" stroke-dasharray="8 7"/>'),
    it(ocPill(100, 40, 140, 'Désert chaud', 20) + ocPill(300, 40, 150, 'Antarctique', 20))
  ]);
}
function emperorsArt() {
  return scene('Des manchots empereurs sur la glace', grad('#CFE8FA', '#F4FAFF'), [
    cloud(40, 56, .8), cloud(300, 44, .7),
    it('<path d="M0 300 V190 Q100 170 200 188 T400 180 V300Z" fill="#fff"/><path d="M0 300 V250 Q120 234 240 250 T400 244 V300Z" fill="#DCEBFA"/>'),
    it(emperor(90, 262, 1.25) + emperor(180, 270, 1.4) + emperor(280, 262, 1.25) + emperor(236, 232, .7) + emperor(332, 236, .8)),
    it(ocPill(200, 40, 280, 'Manchots empereurs', 22))
  ]);
}
function orcaArt() {
  return scene('Une orque près de manchots sur la glace', grad('#7CD0F5', '#0B3A66'), [
    it(waves(70, '#fff', .45) + waves(280, '#fff', .3)),
    it('<path d="M0 70 H150 Q130 110 100 120 H0Z" fill="#fff" stroke="#9CC7EE" stroke-width="3"/>'),
    it(penguin(40, 74, .8) + penguin(96, 80, .7)),
    it('<g transform="translate(250 190)"><path d="M-96 0 Q-64 -40 0 -46 Q70 -42 100 -8 L132 -34 L126 4 L136 34 L98 10 Q50 38 -20 36 Q-70 32 -96 0Z" fill="#14284B"/><path d="M-70 8 Q-30 30 20 28 Q60 26 80 8 Q40 14 -10 14 Q-50 14 -70 8Z" fill="#fff"/><ellipse cx="-50" cy="-12" rx="14" ry="8" fill="#fff" transform="rotate(-14 -50 -12)"/><circle cx="-56" cy="-12" r="4" fill="#14284B"/><path d="M-4 -46 L22 -90 L36 -42Z" fill="#14284B"/><path d="M-90 6 Q-72 14 -50 12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>'),
    bubbles([[330, 110, 6], [346, 90, 4]]),
    it(ocPill(300, 40, 120, 'Orque', 22))
  ]);
}
function poleSouthArt() {
  var flags = '', cols = ['#E63946', '#4D96FF', '#FFC93C', '#2FA84F', '#E63946', '#4D96FF', '#FFC93C'];
  cols.forEach(function (c, i) { var x = 40 + i * 53; flags += '<rect x="' + (x - 1.5) + '" y="206" width="3" height="40" fill="#8A6B4A"/><path d="M' + x + ' 206 h22 v14 h-22Z" fill="' + c + '"/>'; });
  return scene('Le pôle Sud, au fin fond du monde', grad('#CFE8FA', '#F4FAFF'), [
    cloud(300, 44, .7),
    it('<path d="M0 300 V210 Q100 196 200 208 T400 204 V300Z" fill="#fff"/><path d="M0 300 V256 Q120 240 240 256 T400 250 V300Z" fill="#DCEBFA"/>'),
    it(flags),
    it('<rect x="192" y="76" width="16" height="170" fill="#fff" stroke="#14284B" stroke-width="3"/><path d="M192 106 H208 M192 136 H208 M192 166 H208 M192 196 H208 M192 226 H208" stroke="#E63946" stroke-width="10"/><circle cx="200" cy="66" r="18" fill="#C9D0DA" stroke="#14284B" stroke-width="3"/><circle cx="194" cy="60" r="5" fill="#fff"/>'),
    it(ocPill(200, 276, 150, 'Pôle Sud', 24))
  ]);
}
function northArrowArt() {
  var ticks = '';
  for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8; ticks += '<path d="M' + (200 + 88 * Math.sin(a)).toFixed(1) + ' ' + (150 - 88 * Math.cos(a)).toFixed(1) + ' L' + (200 + 100 * Math.sin(a)).toFixed(1) + ' ' + (150 - 100 * Math.cos(a)).toFixed(1) + '" stroke="#14284B" stroke-width="' + (i % 4 ? 3 : 5) + '"/>'; }
  return scene('Tous les chemins partent vers le nord', grad('#FFE9C7', '#FFF6E4'), [
    it('<circle cx="200" cy="150" r="104" fill="#fff" stroke="#14284B" stroke-width="5"/>' + ticks),
    it('<path d="M200 56 L226 150 L200 138 L174 150Z" fill="#E63946" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M200 244 L226 150 L200 162 L174 150Z" fill="#C9D0DA" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it(label(200, 44, 'Nord', 34)),
    it(penguin(330, 262, 1.1) + '<path d="M300 220 q-24 -30 -50 -42" fill="none" stroke="#14284B" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>')
  ]);
}
function coverAntArt() {
  return scene('Des manchots devant un iceberg', grad('#38BDF8', '#0B6BA8'), [
    sparkle(30, 30, 3), sparkle(370, 56, 3), sparkle(340, 20, 2.5),
    it(waves(210, '#fff', .45) + waves(260, '#fff', .3)),
    it(iceberg(250, 230, 1.5)),
    it(penguin(110, 262, 1.7) + penguin(60, 270, 1.2))
  ]);
}
function finAntArt() {
  return scene('Fin du voyage', grad('#CFE8FA', '#F4FAFF'), [
    it(label(200, 100, 'Fin', 72)),
    it('<path d="M0 300 V210 Q100 196 200 208 T400 204 V300Z" fill="#fff"/>'),
    it(emperor(130, 270, 1.4) + penguin(280, 272, 1.2) + penguin(330, 262, .8))
  ]);
}
function creditsArt() {
  var names = [['Europe', '#6DBB5A'], ['Afrique', '#FF9F1C'], ['Asie', '#FF5D8F'], ['Amérique du Nord', '#4D96FF'], ['Amérique du Sud', '#2FA84F'], ['Océanie', '#38BDF8'], ['Antarctique', '#9CC7EE']], out = '';
  names.forEach(function (n, i) {
    var col = i % 2, row = Math.floor(i / 2), w = 176, x = 18 + col * 188, y = 98 + row * 42;
    if (i === 6) x = 112;
    out += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="17" fill="' + n[1] + '" stroke="#14284B" stroke-width="3"/>' + label(x + w / 2, y + 24, n[0], 19, '#14284B');
  });
  return scene('Crédits : voix de Paul, vous avez écouté les 7 continents', grad('#CFE8FA', '#F4FAFF'), [
    it(label(200, 46, 'Crédits', 38)), it(label(200, 80, 'Voix : Paul', 24, '#47608A')),
    it(out)
  ]);
}
function antTile(kind) {
  return function () {
    var inner = kind === 0 ? '<circle cx="200" cy="150" r="104" fill="#7CD0F5" stroke="#14284B" stroke-width="5"/><path d="M118 156 Q132 100 190 94 Q252 92 288 132 Q298 176 248 196 Q192 212 140 194 Q114 180 118 156Z" fill="#fff"/>'
      : kind === 1 ? '<ellipse cx="200" cy="268" rx="130" ry="20" fill="#fff"/>' + emperor(200, 262, 3)
      : '<rect x="190" y="76" width="20" height="170" fill="#fff" stroke="#14284B" stroke-width="4"/><path d="M190 110 H210 M190 150 H210 M190 190 H210" stroke="#E63946" stroke-width="12"/><circle cx="200" cy="64" r="22" fill="#C9D0DA" stroke="#14284B" stroke-width="4"/><path d="M0 250 H400" stroke="#fff" stroke-width="40"/>';
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + ['L’Antarctique', 'Les manchots', 'Le pôle Sud'][kind] + '"><rect width="400" height="300" fill="#DCEBFA"/>' + inner + '</svg>';
  };
}

STORIES.splice(6, 0, {
  title: '7. Antarctique', coverArt: coverAntArt, mark: '?',
  tiles: [antTile(0), antTile(1), antTile(2)],
  scenes: [
    { tile: -1, text: 'J’ai adoré l’Océanie ! Ouais, direction l’Antarctique !', art: antIntroArt },

    { tile: 0, text: 'Voici le désert de l’Antarctique. 1 500 habitants. Capitale : aucune. Langue principale : aucune. Monnaie : aucune.', art: antCardArt },
    { tile: 0, text: 'D’accord. Donc il y a pas de capitale ici. Ni de langue principale, ni de monnaie ? Oui.', art: antNoneArt },
    { tile: 0, text: 'Voici le désert de l’Antarctique. Ce n’est pas un désert. Un désert n’est pas toujours chaud. L’Antarctique est bien un désert.', art: icyDesertArt },

    { tile: 1, text: 'Oh ! Des manchots ! Voici des manchots empereurs.', art: emperorsArt },
    { tile: 1, text: 'Un orque ! Que mangent les orques ? Par exemple, des manchots. Oh, non !', art: orcaArt },

    { tile: 2, text: 'Allons au… pôle Sud. Voici le pôle Sud. OK. On est au fin fond du monde ? Oui.', art: poleSouthArt },
    { tile: 2, text: 'Maintenant, où vous irez, ce sera vers le nord. Hein !', art: northArrowArt },
    { tile: 2, text: 'Fin', art: finAntArt },
    { tile: 2, text: 'Crédits, voix de Paul. Vous avez écouté les 7 continents.', art: creditsArt }
  ]
});

/* ---------- Histoire : gravité et magnétisme ---------- */
function magnet(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<ellipse cx="0" cy="2" rx="62" ry="8" fill="#14284B" opacity=".18"/>' +
    '<path d="M-40 0 V-60 A40 40 0 0 1 40 -60 V0" fill="none" stroke="#14284B" stroke-width="32"/>' +
    '<path d="M-40 0 V-60 A40 40 0 0 1 40 -60 V0" fill="none" stroke="#E63946" stroke-width="26"/>' +
    '<path d="M-47 -58 A47 47 0 0 1 -20 -86" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>' +
    '<rect x="-53" y="-26" width="26" height="26" fill="#DCE3EC" stroke="#14284B" stroke-width="3"/><rect x="27" y="-26" width="26" height="26" fill="#DCE3EC" stroke="#14284B" stroke-width="3"/></g>';
}
function robot(x, y, s, c, mode) {
  var arms = mode === 'up' ? '<path d="M-24 -60 L-44 -90 M24 -60 L44 -90" stroke="#14284B" stroke-width="6" stroke-linecap="round" fill="none"/>' :
    mode === 'out' ? '<path d="M-24 -56 L-50 -56 M24 -56 L50 -56" stroke="#14284B" stroke-width="6" stroke-linecap="round" fill="none"/>' :
    '<path d="M-24 -56 L-40 -34 M24 -56 L40 -34" stroke="#14284B" stroke-width="6" stroke-linecap="round" fill="none"/>';
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<rect x="-16" y="-22" width="10" height="22" rx="4" fill="#47608A"/><rect x="6" y="-22" width="10" height="22" rx="4" fill="#47608A"/>' + arms +
    '<rect x="-24" y="-74" width="48" height="56" rx="12" fill="' + c + '" stroke="#14284B" stroke-width="3"/><circle cx="0" cy="-46" r="7" fill="#FFE08A" stroke="#14284B" stroke-width="2"/>' +
    '<path d="M0 -110 V-122" stroke="#14284B" stroke-width="3"/><circle cx="0" cy="-124" r="5" fill="' + c + '" stroke="#14284B" stroke-width="2"/>' +
    '<rect x="-21" y="-110" width="42" height="34" rx="10" fill="#E6EEF7" stroke="#14284B" stroke-width="3"/>' +
    '<circle cx="-9" cy="-94" r="5" fill="#14284B"/><circle cx="9" cy="-94" r="5" fill="#14284B"/><circle cx="-8" cy="-95" r="1.6" fill="#fff"/><circle cx="10" cy="-95" r="1.6" fill="#fff"/>' +
    '<path d="M-8 -83 Q0 -77 8 -83" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round"/></g>';
}
var RC = { r: '#FF6B4A', e: '#FF8FB8', a: '#4D96FF' };
function pill(x, y, w, txt, size, bg) {
  return '<rect x="' + (x - w / 2) + '" y="' + (y - size - 4) + '" width="' + w + '" height="' + (size + 18) + '" rx="' + ((size + 18) / 2) + '" fill="' + (bg || '#FFE08A') + '" stroke="#14284B" stroke-width="3"/>' + label(x, y + 4, txt, size, '#14284B');
}
function tableBg() {
  return '<rect y="206" width="400" height="94" fill="#C98B4B"/><path d="M0 206 H400" stroke="#8A5A2B" stroke-width="5"/><path d="M0 238 H400 M0 270 H400" stroke="#A8703E" stroke-width="3"/>';
}
function gravCoverArt() {
  return scene('Un aimant posé sur une table', grad('#CFE8FA', '#F4FAFF'), [
    it('<rect x="0" y="0" width="400" height="206" fill="#F2F8FD"/><path d="M30 40 H120 M280 70 H370" stroke="#D3E6F3" stroke-width="10" stroke-linecap="round"/>'),
    it(tableBg()),
    it(magnet(200, 238, 1.55)),
    it('<g fill="#9AA6B5" stroke="#14284B" stroke-width="2"><rect x="96" y="222" width="30" height="5" rx="2.5" transform="rotate(-12 111 224)"/><rect x="278" y="226" width="26" height="5" rx="2.5" transform="rotate(10 291 228)"/></g>'),
    stars([[60, 60, 3], [340, 40, 3], [310, 120, 2.5], [80, 130, 2.5]])
  ]);
}
function gravIntroArt() {
  return scene('Les Super Robots : Roméo, Emma et Arthur', grad('#CFE8FA', '#EAF8D7'), [
    it(pill(200, 64, 270, 'Super Robots', 34)),
    it(robot(90, 252, 1.15, RC.r, 'up') + label(90, 282, 'Roméo', 18)),
    it(robot(200, 252, 1.15, RC.e, 'up') + label(200, 282, 'Emma', 18)),
    it(robot(310, 252, 1.15, RC.a, 'up') + label(310, 282, 'Arthur', 18)),
    stars([[40, 50, 3], [360, 50, 3], [330, 130, 2.5], [60, 130, 2.5]])
  ]);
}
function gravByeArt() {
  return scene('Au revoir les enfants, à demain', grad('#4B5FA8', '#9AA9E8'), [
    it('<circle cx="330" cy="60" r="34" fill="#FFF1B8"/>'),
    it(label(200, 70, 'À demain !', 40, '#fff')),
    it(robot(100, 262, 1.1, RC.r, 'up') + robot(200, 262, 1.1, RC.e, 'up') + robot(300, 262, 1.1, RC.a, 'up')),
    stars([[50, 40, 3], [150, 30, 2.5], [260, 28, 3]])
  ]);
}
function gravStuckArt() {
  return scene('Arthur et Roméo collés à un aimant', grad('#CFE8FA', '#F4FAFF'), [
    it(tableBg()),
    it(magnet(200, 250, 1.5)),
    it(robot(100, 270, .9, RC.a, 'out')),
    it(robot(300, 270, .9, RC.r, 'out') + robot(370, 270, .5, RC.e, 'side')),
    it(label(100, 70, 'Au secours !', 24, '#4D96FF') + label(300, 70, 'Ha ha !', 26, '#FF6B4A')),
    stars([[200, 36, 3], [40, 150, 2.5], [360, 150, 2.5]])
  ]);
}
function gravMetalArt() {
  var nails = '';
  [[60, 200, -20], [100, 232, 15], [300, 210, 25], [340, 236, -10], [150, 252, 5], [250, 252, -15]].forEach(function (n) {
    nails += '<g transform="translate(' + n[0] + ' ' + n[1] + ') rotate(' + n[2] + ')"><rect x="-16" y="-3" width="32" height="6" rx="3" fill="#B9C3D0" stroke="#14284B" stroke-width="2"/><circle cx="-16" cy="0" r="5" fill="#B9C3D0" stroke="#14284B" stroke-width="2"/></g>';
  });
  return scene('Le métal est attiré par l’aimant', grad('#EAF2FA', '#F9FCFF'), [
    it(tableBg()),
    it(magnet(200, 236, 1.35)),
    it(nails),
    it(label(200, 50, 'Aimant + fer : ils s’attirent !', 24))
  ]);
}
function gravSwingArt() {
  return scene('Dans un parc, trois robots et une balançoire', grad('#BFE8FF', '#EAF8D7'), [
    sun(340, 50, 24, '#FFD23F'),
    it('<path d="M0 240 Q100 215 200 235 T400 228 V300 H0Z" fill="#6DBB5A"/>'),
    it('<path d="M104 64 L76 246 M296 64 L324 246" stroke="#8A5A2B" stroke-width="9" stroke-linecap="round"/><rect x="96" y="56" width="208" height="13" rx="6" fill="#8A5A2B"/>'),
    it('<path d="M170 68 V172 M230 68 V172" stroke="#14284B" stroke-width="3"/>' + robot(200, 190, .62, RC.e, 'side') + '<rect x="156" y="172" width="88" height="10" rx="5" fill="#E8B84A" stroke="#14284B" stroke-width="3"/>'),
    it(robot(46, 270, .8, RC.r, 'up') + robot(354, 270, .8, RC.a, 'up')),
    it(pill(46, 106, 70, 'Moi !', 22, '#fff') + pill(354, 106, 70, 'Moi !', 22, '#fff'))
  ]);
}
function gravFrictionArt() {
  var zig = 'M0 220';
  for (var k = 0; k < 20; k++) zig += ' l10 -9 l10 9';
  return scene('Frotter, pousser et tirer : la friction', grad('#E6F3FB', '#FFF3DC'), [
    it(label(200, 50, 'Friction', 40)),
    it('<rect y="220" width="400" height="80" fill="#B9A58A"/><path d="' + zig + '" fill="none" stroke="#8A7556" stroke-width="5" stroke-linejoin="round"/>'),
    it('<rect x="150" y="150" width="100" height="68" rx="8" fill="#FF9F1C" stroke="#14284B" stroke-width="4"/>'),
    it('<path d="M40 184 H140" stroke="#E63946" stroke-width="8" stroke-linecap="round"/><path d="M40 172 l-14 12 l14 12Z" fill="#E63946"/>' + label(88, 160, 'poussée', 20, '#E63946')),
    it('<path d="M260 184 H360" stroke="#4D96FF" stroke-width="8" stroke-linecap="round"/><path d="M360 172 l14 12 l-14 12Z" fill="#4D96FF"/>' + label(312, 160, 'traction', 20, '#4D96FF'))
  ]);
}
function gravBoardArt(lines) {
  return function () {
    var out = '';
    lines.forEach(function (l, i) { out += label(200, 92 + i * 46, l, 16, '#fff'); });
    return scene('Le tableau avec les infos apprises', grad('#CFE8FA', '#F4FAFF'), [
      it('<rect x="22" y="22" width="356" height="196" rx="10" fill="#2F6B4F" stroke="#8A5A2B" stroke-width="9"/>' + label(200, 56, 'Infos', 26, '#FFE08A') + out),
      it(robot(90, 292, .5, RC.r, 'up') + robot(200, 292, .5, RC.e, 'up') + robot(310, 292, .5, RC.a, 'up'))
    ]);
  };
}
function gravAppleArt() {
  return scene('Isaac Newton et la pomme qui tombe d’un pommier', grad('#BFE8FF', '#EAF8D7'), [
    it('<path d="M0 240 Q100 218 200 236 T400 228 V300 H0Z" fill="#6DBB5A"/>'),
    it('<rect x="60" y="100" width="26" height="140" fill="#8A5A2B"/><circle cx="74" cy="80" r="52" fill="#3C9A4A"/><circle cx="36" cy="100" r="34" fill="#4CAF50"/><circle cx="112" cy="98" r="36" fill="#4CAF50"/>'),
    it('<circle cx="112" cy="112" r="9" fill="#E63946" stroke="#14284B" stroke-width="2"/><circle cx="56" cy="64" r="9" fill="#E63946" stroke="#14284B" stroke-width="2"/>'),
    it(robot(150, 270, .85, RC.a, 'up') + '<circle cx="150" cy="150" r="10" fill="#E63946" stroke="#14284B" stroke-width="2"/>' + label(196, 150, 'Aïe !', 22, '#E63946')),
    it('<circle cx="300" cy="170" r="26" fill="#F0C9A0" stroke="#14284B" stroke-width="3"/><path d="M272 170 Q268 138 300 138 Q332 138 328 170 Q316 152 300 152 Q284 152 272 170Z" fill="#fff" stroke="#14284B" stroke-width="3"/><rect x="278" y="196" width="44" height="62" rx="12" fill="#8A5A2B" stroke="#14284B" stroke-width="3"/><path d="M292 178 Q300 186 308 178" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round"/><circle cx="291" cy="166" r="3" fill="#14284B"/><circle cx="309" cy="166" r="3" fill="#14284B"/>'),
    it(pill(300, 116, 150, 'Isaac Newton', 20))
  ]);
}
function gravClassArt() {
  return scene('Dans une classe, les têtes des robots sont des aimants', grad('#FFF3DC', '#FFE9C7'), [
    it('<rect y="230" width="400" height="70" fill="#D9B98C"/><rect x="40" y="26" width="320" height="86" rx="8" fill="#2F6B4F" stroke="#8A5A2B" stroke-width="7"/>' + label(200, 82, 'Aimants !', 36, '#fff')),
    it(robot(90, 270, 1, RC.e, 'out') + robot(310, 270, 1, RC.a, 'out')),
    it('<rect x="150" y="150" width="50" height="22" fill="#E63946" stroke="#14284B" stroke-width="3"/><rect x="200" y="150" width="50" height="22" fill="#4D96FF" stroke="#14284B" stroke-width="3"/>' + label(175, 167, 'N', 16, '#fff') + label(225, 167, 'S', 16, '#fff')),
    it('<path d="M140 190 H160 M260 190 H240" stroke="#14284B" stroke-width="5" stroke-linecap="round"/>'),
    stars([[200, 130, 3], [130, 140, 2.5], [270, 140, 2.5]])
  ]);
}
function gravDrawerArt() {
  return scene('Une pomme est dans le tiroir', grad('#E6F3FB', '#FFF3DC'), [
    it('<rect x="40" y="130" width="320" height="30" rx="6" fill="#8A5A2B" stroke="#14284B" stroke-width="3"/><rect x="60" y="160" width="280" height="110" fill="#A8703E" stroke="#14284B" stroke-width="3"/>'),
    it('<rect x="100" y="186" width="200" height="58" rx="6" fill="#6B4423" stroke="#14284B" stroke-width="3"/><circle cx="200" cy="224" r="22" fill="#E63946" stroke="#14284B" stroke-width="3"/><path d="M200 204 q4 -10 12 -12" stroke="#3C9A4A" stroke-width="4" fill="none" stroke-linecap="round"/>'),
    it(robot(50, 262, .6, RC.r, 'side') + robot(350, 262, .6, RC.a, 'side')),
    it(label(200, 96, '?', 70, '#E63946'))
  ]);
}
function gravTile(kind) {
  return function () {
    var inner = kind === 0 ? magnet(200, 250, 1.7)
      : kind === 1 ? '<path d="M110 60 L84 250 M290 60 L316 250" stroke="#8A5A2B" stroke-width="11" stroke-linecap="round"/><rect x="100" y="52" width="200" height="14" rx="7" fill="#8A5A2B"/><path d="M170 66 V170 M230 66 V170" stroke="#14284B" stroke-width="4"/><rect x="152" y="170" width="96" height="12" rx="6" fill="#E8B84A" stroke="#14284B" stroke-width="3"/>'
      : kind === 2 ? '<rect x="186" y="150" width="28" height="120" fill="#8A5A2B"/><circle cx="200" cy="120" r="72" fill="#3C9A4A"/><circle cx="170" cy="150" r="9" fill="#E63946"/><circle cx="236" cy="110" r="9" fill="#E63946"/><circle cx="200" cy="222" r="12" fill="#E63946" stroke="#14284B" stroke-width="3"/>'
      : '<rect x="40" y="50" width="320" height="190" rx="12" fill="#2F6B4F" stroke="#8A5A2B" stroke-width="10"/><path d="M80 110 H320 M80 160 H280 M80 205 H300" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/>';
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + ['Un aimant', 'Une balançoire', 'Un pommier', 'Un tableau'][kind] + '"><rect width="400" height="300" fill="' + (kind === 3 ? '#F4FAFF' : '#DCEBFA') + '"/>' + inner + '</svg>';
  };
}

STORIES.splice(7, 0, {
  title: '1. Gravité et magnétisme', coverArt: gravCoverArt, mark: '?',
  tiles: [gravTile(0), gravTile(1), gravTile(2), gravTile(3)],
  scenes: [
    { tile: -1, text: 'Bonjour. On est des robots et on s’appelle Roméo, Emma et Arthur. On est les Super Robots ! On va apprendre plein de choses sur la science. Commençons avec la gravité et le magnétisme.', art: gravIntroArt },
    { tile: -1, text: 'Au revoir les enfants ! Demain nous allons commencer à explorer la science et on va se pencher sur la gravité et le magnétisme. Au revoir ! Oh ! Je connais notre première destination. Let’s go !', art: gravByeArt },

    { tile: 0, text: 'Regarde ! Alors, Arthur recule de 3 pas. Oh, je suis collé ! Roméo, aide-moi ! Ha ha ha ha ! Hi hi ha ha ! Euh… Oh non ! Je suis coincé moi aussi ! Emma, sauve-nous !', art: gravStuckArt },
    { tile: 0, text: 'Ha ha ha ha ! Bah, pourquoi tu rigoles ? Rien de grave, les garçons ! Vous êtes coincés sur un aimant ! Quand un aimant rencontre un métal comme le fer, ils s’attirent ! Et alors ! On est des robots, on est fait de métal ! Ça veut dire qu’on est attirés par les aimants ! Zut, j’avais pas pensé à ça ! Allez, allons voyager autre part ! Super Robots, connectez-vous !', art: gravMetalArt },

    { tile: 1, text: 'Oh ! On est dans un parc ! Youpi ! J’adore les parcs ! Une balançoire ! Roméo, pousse-moi s’il te plaît ! Pourquoi moi ? Quand c’est mon tour, il n’y a plus personne ! Donc en premier c’est moi ! Non, c’est moi ! Moi ! Moi !', art: gravSwingArt },
    { tile: 1, text: 'Aha ! Je sens quelques frictions entre vous ! C’est quoi une friction ? C’est quand quelque chose se frotte contre quelque chose d’autre ! Quand on pousse, on parle de poussée, et quand on tire on parle de traction. Il faut savoir que quand deux choses peu lisses se rencontrent, on bouge difficilement. Cela crée plus de friction.', art: gravFrictionArt },
    { tile: 1, text: 'Emma, charge ces informations sur le réseau et on pourra continuer. Info numéro 1 : Quand un aimant rencontre un métal comme le fer, ils s’attirent en créant du magnétisme. Info numéro 2 : Une friction, c’est quand deux choses se frottent l’une contre l’autre. Quand on pousse, on parle de poussée et quand on tire, on parle de traction. Info numéro 3 : Quand deux choses peu lisses se rencontrent, elles bougent difficilement. Super Robots, connectez-vous !', art: gravBoardArt(['1. Aimant + fer : magnétisme', '2. Friction : frotter, pousser, tirer', '3. Peu lisse + peu lisse : ça bouge mal']) },

    { tile: 2, text: 'Alors… On est en Angleterre dans les années 1600. Un pommier. Qui c’est ce monsieur ? C’est Isaac Newton. Aïe ! Une pomme m’est tombée sur la tête ! Oh ! Pourquoi Isaac Newton est si heureux ? Arthur… L’humain vient juste de découvrir la gravité ! Il a aussi compris que plus un objet est lourd, plus il attire les autres objets. Super Robots, connectez-vous !', art: gravAppleArt },

    { tile: 3, text: 'On est… dans une classe ! Je vous transforme en aimants ! Ah ! Arthur, rapproche ta tête de celle d’Emma ! Elles se retirent ! Maintenant, Emma, rapproche ta tête des pieds d’Arthur. Ils se rapprochent ! Oh ! On est collés ! Je voulais faire ça sans avoir à toucher les pieds puants d’Arthur. Hé ! Je vais utiliser la force pour vous séparer. Voilà ! Dans 5 secondes vous ne serez plus des aimants. 5, 4, 3, 2, 1 et 0 ! Super Robots, connectez-vous !', art: gravClassArt },
    { tile: 3, text: 'On est là ! Je vais télécharger ces infos sur le réseau. Écrivez tout ce que l’on a appris aujourd’hui au tableau. Info numéro 1 : Isaac Newton a découvert la gravité en Angleterre dans les années 1600. Info numéro 2 : Si deux pôles identiques sont à côté, ils se retirent et s’éloignent. Info numéro 3 : Si deux pôles non identiques sont l’un à côté de l’autre, ils se rapprochent.', art: gravBoardArt(['1. Newton : la gravité (Angleterre)', '2. Pôles identiques : ils s’éloignent', '3. Pôles différents : ils se rapprochent']) },
    { tile: 3, text: 'Vite ! Les enfants sont là ! Bonjour les enfants ! Vous avez fait des recherches sur la gravité et le magnétisme ? Bien. Mais, qui a déjà écrit tout ça ? Hé ! Est-ce que c’est une pomme qui est dans le tiroir ?', art: gravDrawerArt }
  ]
});

/* ---------- Histoire : la lumière ---------- */
function lumCoverArt() {
  var rays = '';
  for (var k = 0; k < 9; k++) rays += '<path d="M200 150 L' + (200 + 150 * Math.cos(k * Math.PI / 4.5 - 3.3)).toFixed(1) + ' ' + (150 + 150 * Math.sin(k * Math.PI / 4.5 - 3.3)).toFixed(1) + '" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>';
  return scene('Un bouton pour allumer la lumière sur un mur violet clair', grad('#E2D0F6', '#CDB4EC'), [
    it('<path d="M0 262 H400" stroke="#B79AE0" stroke-width="10"/>' + rays),
    it('<rect x="132" y="52" width="136" height="196" rx="22" fill="#fff" stroke="#14284B" stroke-width="5"/><circle cx="200" cy="68" r="5" fill="#B9C3D0" stroke="#14284B" stroke-width="2"/><circle cx="200" cy="232" r="5" fill="#B9C3D0" stroke="#14284B" stroke-width="2"/>'),
    it('<rect x="160" y="88" width="80" height="104" rx="14" fill="#F4F6FA" stroke="#14284B" stroke-width="4"/><rect x="166" y="94" width="68" height="46" rx="10" fill="#FFD23F" stroke="#14284B" stroke-width="3"/><path d="M176 104 H224" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M172 164 H228" stroke="#DCE3EC" stroke-width="6" stroke-linecap="round"/>'),
    stars([[60, 70, 3], [340, 60, 3], [330, 210, 2.5], [70, 200, 2.5]])
  ]);
}
function lumByeArt() {
  return scene('Les enfants sont partis de la classe', grad('#E9DAF8', '#D5C0F0'), [
    it('<rect y="236" width="400" height="64" fill="#CBB1E8"/><rect x="40" y="28" width="320" height="84" rx="8" fill="#2F6B4F" stroke="#8A5A2B" stroke-width="7"/>' + label(200, 82, 'Les enfants sont partis', 26, '#fff')),
    it('<rect x="40" y="170" width="70" height="8" fill="#8A5A2B"/><rect x="290" y="170" width="70" height="8" fill="#8A5A2B"/><path d="M52 178 V228 M98 178 V228 M302 178 V228 M348 178 V228" stroke="#8A5A2B" stroke-width="5"/>'),
    it(robot(110, 270, .85, RC.r, 'up') + robot(200, 270, .85, RC.e, 'side') + robot(290, 270, .85, RC.a, 'up'))
  ]);
}
function bulb(x, y, s, on) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (on ? '<circle r="84" fill="#FFF1B8" opacity=".35"/><circle r="64" fill="#FFF1B8" opacity=".45"/>' : '') +
    '<path d="M-26 34 Q-52 4 -46 -26 Q-40 -62 0 -62 Q40 -62 46 -26 Q52 4 26 34Z" fill="' + (on ? '#FFE066' : '#E8EEF5') + '" stroke="#14284B" stroke-width="4"/>' +
    '<path d="M-10 34 V-6 L0 6 L10 -6 V34" fill="none" stroke="#E08E00" stroke-width="3"/><path d="M-24 -30 Q-20 -48 -4 -52" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>' +
    '<rect x="-26" y="34" width="52" height="12" fill="#B9C3D0" stroke="#14284B" stroke-width="3"/><rect x="-22" y="46" width="44" height="12" fill="#9AA6B5" stroke="#14284B" stroke-width="3"/><rect x="-14" y="58" width="28" height="10" rx="4" fill="#47608A" stroke="#14284B" stroke-width="3"/></g>';
}
function lumReadyArt() {
  return scene('Les robots se préparent : bouclier de chaleur', grad('#E9DAF8', '#D5C0F0'), [
    it(bulb(200, 108, .9, true)),
    it(robot(90, 276, .8, RC.r, 'up') + robot(200, 276, .8, RC.e, 'up') + robot(310, 276, .8, RC.a, 'up')),
    it('<g fill="#FF9F1C" fill-opacity=".22" stroke="#FF9F1C" stroke-width="3"><circle cx="90" cy="226" r="58"/><circle cx="200" cy="226" r="58"/><circle cx="310" cy="226" r="58"/></g>'),
    it(label(200, 40, 'Bouclier de chaleur !', 26))
  ]);
}
function lumSunArt() {
  return scene('Les robots sur le Soleil, la Terre vue d’en haut', grad('#0B1233', '#3B2A7A'), [
    stars([[40, 40, 3], [120, 90, 2.5], [260, 40, 3], [180, 24, 2.5]]),
    it('<circle cx="200" cy="330" r="160" fill="#FFB02E" opacity=".35"/><circle cx="200" cy="330" r="146" fill="#FF8A00"/><circle cx="150" cy="212" r="12" fill="#FFB02E"/><circle cx="260" cy="226" r="16" fill="#FFB02E"/><circle cx="210" cy="250" r="9" fill="#FFB02E"/>'),
    it(robot(120, 198, .62, RC.r, 'up') + robot(200, 190, .62, RC.e, 'up') + robot(280, 198, .62, RC.a, 'up')),
    it('<path d="M236 160 Q300 110 332 74" fill="none" stroke="#FFE066" stroke-width="4" stroke-dasharray="8 8"/><circle cx="346" cy="58" r="24" fill="#4D96FF" stroke="#fff" stroke-width="2"/><path d="M334 50 q10 -8 18 2 q-2 10 -12 10Z M342 68 q8 -2 10 6" fill="#6DBB5A"/>'),
    it(pill(316, 112, 92, '8 minutes', 18))
  ]);
}
function lumStormArt() {
  return scene('Un orage : l’éclair puis le tonnerre', grad('#2B3A67', '#6A7BA8'), [
    it('<g fill="#8E9BB8"><circle cx="90" cy="70" r="34"/><circle cx="140" cy="56" r="42"/><circle cx="196" cy="70" r="34"/><circle cx="270" cy="62" r="38"/><circle cx="324" cy="76" r="30"/><rect x="60" y="70" width="290" height="36"/></g>'),
    it('<path d="M210 100 L170 170 L204 170 L176 240 L246 150 L210 150 L236 100Z" fill="#FFE066" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it('<g stroke="#BFD6FF" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M70 130 l-8 22 M110 140 l-8 22 M300 130 l-8 22 M340 150 l-8 22 M280 180 l-8 22 M110 190 l-8 22"/></g>'),
    it(robot(60, 288, .6, RC.r, 'side') + robot(340, 288, .6, RC.a, 'up')),
    it(label(100, 120, 'Éclair !', 26, '#FFE066') + label(310, 214, 'Tonnerre…', 24, '#fff'))
  ]);
}
function lumBulbArt() {
  return scene('Une ampoule qui fabrique de la lumière électrique', grad('#E9DAF8', '#D5C0F0'), [
    it('<rect y="240" width="400" height="60" fill="#CBB1E8"/>'),
    it(bulb(200, 132, 1.1, true)),
    it(robot(70, 272, .8, RC.r, 'up') + robot(330, 272, .8, RC.a, 'up')),
    it(label(200, 40, 'Lumière électrique', 26))
  ]);
}
function lumDeskArt() {
  return scene('Un éclair 3D sur le bureau', grad('#E9DAF8', '#D5C0F0'), [
    it('<rect x="40" y="170" width="320" height="26" rx="6" fill="#8A5A2B" stroke="#14284B" stroke-width="3"/><path d="M62 196 V268 M338 196 V268" stroke="#8A5A2B" stroke-width="10"/>'),
    it('<path d="M212 80 L176 136 L204 136 L182 176 L240 116 L212 116 L234 80Z" fill="#FFE066" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it(robot(80, 270, .75, RC.r, 'side') + robot(320, 270, .75, RC.a, 'side')),
    it(label(300, 90, '3D ?', 40, '#E63946'))
  ]);
}
function lumTile(kind) {
  return function () {
    var inner = kind === 0 ? '<circle cx="200" cy="150" r="90" fill="#FF8A00" stroke="#14284B" stroke-width="5"/><g stroke="#FFB02E" stroke-width="10" stroke-linecap="round"><path d="M200 22 V40 M200 260 V278 M72 150 H90 M310 150 H328 M110 60 L122 72 M290 60 L278 72 M110 240 L122 228 M290 240 L278 228"/></g>'
      : kind === 1 ? '<g fill="#8E9BB8"><circle cx="130" cy="110" r="38"/><circle cx="190" cy="92" r="48"/><circle cx="260" cy="112" r="38"/><rect x="100" y="112" width="190" height="38"/></g><path d="M210 140 L174 206 L204 206 L184 262 L244 188 L214 188 L236 140Z" fill="#FFE066" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>'
      : kind === 2 ? bulb(200, 130, 1.5, true) : '';
    if (kind === 3) return gravTile(3)();
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + ['Le Soleil', 'Un orage', 'Une ampoule'][kind] + '"><rect width="400" height="300" fill="' + (kind === 1 ? '#6A7BA8' : kind === 0 ? '#FFE9B0' : '#E9DAF8') + '"/>' + inner + '</svg>';
  };
}

STORIES.splice(8, 0, {
  title: '2. La lumière', coverArt: lumCoverArt, mark: '?',
  tiles: [lumTile(0), lumTile(1), lumTile(2), lumTile(3)],
  scenes: [
    { tile: -1, text: 'Au revoir les enfants ! Demain, on va continuer à explorer la science et se pencher sur la lumière. Allez-y ! Oh, non… Bah, il y a quoi ? Arthur va encore sauter de joie ! Salut les copains ! Oh… Les enfants sont partis !', art: lumByeArt },
    { tile: -1, text: 'On va apprendre quoi, ce soir ? La… lumière ! Oh, yes, yes, yes ! J’adore la lumière ! Super Robots, connectez-vous ! Oh, et désactivez vos capteurs de température et activez le mode « bouclier de chaleur » !', art: lumReadyArt },

    { tile: 0, text: 'Hein ! Mais, pourquoi désactiver les capteurs de température ? Oh ! J’avais pas réalisé qu’on était assis sur le Soleil ! Vite ! Activez le mode « vol stationnaire » ! Hé, la Terre est cool, vue d’ici ! Savez-vous que la lumière est la chose qui va le plus vite dans l’Univers ? Non ! La lumière produite par le Soleil va à la Terre en 8 minutes ! Le Soleil est une étoile.', art: lumSunArt },
    { tile: 0, text: 'Roméo, télécharge ces dernières infos sur le réseau et je vais vous amener autre part. Info numéro 1 : La lumière est la chose qui va le plus vite dans l’espace. Info numéro 2 : Le Soleil est une étoile. Il produit de la lumière. Info numéro 3 : La lumière produite par le Soleil atteint la Terre en 8 minutes. Super Robots, connectez-vous !', art: gravBoardArt(['1. La lumière va très vite', '2. Le Soleil : une étoile, de la lumière', '3. Soleil → Terre : 8 minutes']) },

    { tile: 1, text: 'Broum ! Oh ! Un orage ! Je déteste l’orage ! Moi, j’adore ! Respire profondément… Ah, euheu, ah, euheu ! Pourquoi on est là ? Savez-vous que lors d’un orage, comme la lumière va plus vite que le son, on voit l’éclair puis le tonnerre. Let’s go !', art: lumStormArt },

    { tile: 2, text: 'On est dans… une maison ? Oh ! Une ampoule ! Cette ampoule fabrique de la lumière électrique. Savez-vous que les humains utilisent tous les jours la lumière ? Non ! Rentrons en classe, les enfants vont bientôt arriver ! Super Robots, connectez-vous !', art: lumBulbArt },

    { tile: 3, text: 'Arthur, télécharge ces dernières infos sur le réseau pendant qu’Emma et moi écrivons toutes les infos au tableau ? Sans problème ! Info numéro 1 : Lors d’un orage, vu que la lumière voyage plus vite que le son, on voit d’abord l’éclair puis après le tonnerre. Info numéro 2 : Une ampoule fabrique de la lumière pour éclairer les humains. Info numéro 3 : Les humains utilisent tous les jours la lumière.', art: gravBoardArt(['1. Orage : l’éclair, puis le tonnerre', '2. Ampoule : de la lumière pour éclairer', '3. Les humains : lumière tous les jours']) },
    { tile: 3, text: 'Les enfants sont là ! Bonjour les enfants ! Mais… le tableau est déjà plein ! Les enfants, est-ce que c’est un éclair 3D sur mon bureau ?', art: lumDeskArt }
  ]
});

/* ---------- Histoire : l'électricité ---------- */
function eleCoverArt() {
  return scene('Une ampoule électrique allumée sur une table', grad('#CFE8FA', '#F4FAFF'), [
    it('<rect width="400" height="206" fill="#F2F8FD"/><path d="M30 40 H120 M280 70 H370" stroke="#D3E6F3" stroke-width="10" stroke-linecap="round"/>'),
    it(tableBg()),
    it('<ellipse cx="200" cy="214" rx="74" ry="9" fill="#14284B" opacity=".2"/>'),
    it(bulb(200, 124, 1.35, true)),
    stars([[60, 60, 3], [340, 50, 3], [330, 150, 2.5], [70, 150, 2.5]])
  ]);
}
function eleIntroArt() {
  return scene('Emma adore l’électricité', grad('#E9DAF8', '#D5C0F0'), [
    it(pill(200, 58, 290, 'L’électricité !', 32)),
    it('<path d="M210 84 L176 146 L204 146 L184 198 L238 128 L212 128 L230 84Z" fill="#FFE066" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it(robot(90, 276, 1, RC.r, 'side') + robot(200, 276, 1, RC.e, 'up') + robot(310, 276, 1, RC.a, 'side')),
    it(label(90, 132, 'Youpi !', 22, '#4D96FF').replace('x="90"', 'x="320"'))
  ]);
}
function eleAtomArt() {
  var orb = '', el = '';
  [[0, 0], [60, 1], [120, 2]].forEach(function (o) {
    orb += '<ellipse cx="200" cy="130" rx="96" ry="34" fill="none" stroke="#14284B" stroke-width="3" transform="rotate(' + o[0] + ' 200 130)"/>';
  });
  [[296, 130], [152, 47], [152, 213]].forEach(function (p) {
    el += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#4D96FF" stroke="#14284B" stroke-width="2.5"/>';
  });
  return scene('Un atome : neutrons, protons et électrons', grad('#CFE8FA', '#F4FAFF'), [
    it(orb),
    it('<circle cx="190" cy="124" r="13" fill="#E63946" stroke="#14284B" stroke-width="2.5"/><circle cx="212" cy="122" r="13" fill="#B9C3D0" stroke="#14284B" stroke-width="2.5"/><circle cx="200" cy="142" r="13" fill="#E63946" stroke="#14284B" stroke-width="2.5"/><circle cx="204" cy="110" r="13" fill="#B9C3D0" stroke="#14284B" stroke-width="2.5"/>'),
    it(el),
    it(label(90, 40, 'Un atome', 28)),
    it(robot(60, 292, .5, RC.r, 'up') + robot(200, 292, .5, RC.e, 'up') + robot(340, 292, .5, RC.a, 'up'))
  ]);
}
function eleStormArt() {
  return lumStormArt().replace('Éclair !', 'Électricité !').replace('Tonnerre…', '');
}
function eleTrainArt() {
  return scene('Un chemin de fer en jouet, un isolant et un conducteur', grad('#FFF3DC', '#FFE9C7'), [
    it('<rect y="230" width="400" height="70" fill="#D9B98C"/><path d="M0 262 H400" stroke="#8A5A2B" stroke-width="6"/><path d="M20 250 V276 M70 250 V276 M120 250 V276 M170 250 V276 M220 250 V276 M270 250 V276 M320 250 V276 M370 250 V276" stroke="#8A5A2B" stroke-width="8"/>'),
    it('<rect x="90" y="190" width="130" height="50" rx="8" fill="#E63946" stroke="#14284B" stroke-width="4"/><rect x="190" y="160" width="60" height="80" rx="8" fill="#4D96FF" stroke="#14284B" stroke-width="4"/><circle cx="120" cy="246" r="14" fill="#47608A" stroke="#14284B" stroke-width="3"/><circle cx="190" cy="246" r="14" fill="#47608A" stroke="#14284B" stroke-width="3"/><circle cx="240" cy="246" r="14" fill="#47608A" stroke="#14284B" stroke-width="3"/>'),
    it('<rect x="28" y="86" width="104" height="46" rx="14" fill="#2B2B33" stroke="#14284B" stroke-width="3"/>' + label(80, 116, 'caoutchouc', 17, '#fff') + label(80, 80, 'isolant', 20, '#E63946')),
    it('<path d="M250 110 Q280 70 310 110 T372 110" fill="none" stroke="#D2691E" stroke-width="10" stroke-linecap="round"/>' + label(312, 150, 'cuivre', 17, '#14284B') + label(312, 66, 'conducteur', 20, '#2FA84F')),
    it(robot(40, 296, .45, RC.r, 'up'))
  ]);
}
function eleDeskArt() {
  return scene('Une ampoule électrique sur le bureau', grad('#E9DAF8', '#D5C0F0'), [
    it('<rect x="40" y="190" width="320" height="26" rx="6" fill="#8A5A2B" stroke="#14284B" stroke-width="3"/><path d="M62 216 V280 M338 216 V280" stroke="#8A5A2B" stroke-width="10"/>'),
    it(bulb(200, 120, .95, true)),
    it(robot(80, 290, .6, RC.r, 'side') + robot(320, 290, .6, RC.a, 'side')),
    it(label(300, 80, '?', 60, '#E63946'))
  ]);
}
function eleTile(kind) {
  return function () {
    if (kind === 1) return lumTile(1)();
    if (kind === 3) return gravTile(3)();
    var inner = kind === 0 ? '<ellipse cx="200" cy="150" rx="110" ry="38" fill="none" stroke="#14284B" stroke-width="4"/><ellipse cx="200" cy="150" rx="110" ry="38" fill="none" stroke="#14284B" stroke-width="4" transform="rotate(60 200 150)"/><ellipse cx="200" cy="150" rx="110" ry="38" fill="none" stroke="#14284B" stroke-width="4" transform="rotate(120 200 150)"/><circle cx="200" cy="150" r="24" fill="#E63946" stroke="#14284B" stroke-width="3"/><circle cx="310" cy="150" r="11" fill="#4D96FF" stroke="#14284B" stroke-width="3"/>'
      : '<rect y="220" width="400" height="80" fill="#D9B98C"/><path d="M0 252 H400" stroke="#8A5A2B" stroke-width="7"/><rect x="90" y="150" width="140" height="62" rx="10" fill="#E63946" stroke="#14284B" stroke-width="4"/><rect x="200" y="112" width="70" height="100" rx="10" fill="#4D96FF" stroke="#14284B" stroke-width="4"/><circle cx="125" cy="222" r="18" fill="#47608A" stroke="#14284B" stroke-width="3"/><circle cx="200" cy="222" r="18" fill="#47608A" stroke="#14284B" stroke-width="3"/><circle cx="255" cy="222" r="18" fill="#47608A" stroke="#14284B" stroke-width="3"/>';
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + ['Un atome', '', 'Un train en jouet'][kind] + '"><rect width="400" height="300" fill="#DCEBFA"/>' + inner + '</svg>';
  };
}

STORIES.splice(9, 0, {
  title: '3. L’électricité', coverArt: eleCoverArt, mark: '?',
  tiles: [eleTile(0), eleTile(1), eleTile(2), eleTile(3)],
  scenes: [
    { tile: -1, text: 'Les enfants, ne partez pas si vite ! Demain on sera toujours sur la science et nous étudierons l’électricité. À demain ! Youpi ! Pourquoi youpi ? Arthur… tu sais bien qu’Emma adore l’électricité ! Ah bon ? Absolument ! Super Robots, connectez-vous !', art: eleIntroArt },

    { tile: 0, text: 'On est où, Emma ? Roméo, on est à côté d’un atome. Un atome est composé de neutrons, de protons et d’électrons. Presque tout est composé d’atomes : les gens, les paysages, bref presque tout ! Et l’électricité, ce sont des électrons qui se déplacent ! Exactement, Arthur ! Les humains utilisent tous les jours l’électricité sans s’en apercevoir. Je vais télécharger tout ça sur le réseau et je vous emmène voir quelque chose.', art: eleAtomArt },
    { tile: 0, text: 'Info numéro 1 : Un atome est composé de neutrons, de protons et d’électrons. Info numéro 2 : Presque tout est composé d’atomes : les gens, les paysages, bref, presque tout ! Info numéro 3 : Les humains utilisent tous les jours l’électricité sans s’en apercevoir. Super Robots, connectez-vous !', art: gravBoardArt(['1. Atome : neutrons, protons, électrons', '2. Presque tout est fait d’atomes', '3. Électricité : tous les jours']) },

    { tile: 1, text: 'Oh ! Un orage ! Savez-vous qu’un orage produit de l’électricité. C’est trop cool ! Connectez-vous !', art: eleStormArt },
    { tile: 1, text: 'On est dans une… maison ! Mais pourquoi ? Suivez-moi. Oh ! Une ampoule ! Savez-vous que les ampoules produisent de la lumière ? Non ! Super Robots, connectez-vous !', art: lumBulbArt },

    { tile: 2, text: 'On est où ? Dans une autre maison ! Un chemin de fer en jouet ! Parlons des conducteurs et des isolants. Les isolants, comme le caoutchouc, ne laissent pas passer l’électricité. Les conducteurs, comme le cuivre, laissent passer l’électricité. Rentrons vite en classe !', art: eleTrainArt },

    { tile: 3, text: 'On est arrivés. Roméo, télécharge ces dernières infos sur le réseau pendant qu’Arthur et moi, on écrit tout ce que l’on a recueilli jusqu’à maintenant ? C’est comme si c’était fait ! Info numéro 1 : Un orage produit de l’électricité. Info numéro 2 : Une ampoule fabrique de la lumière électrique. Info numéro 3 : Les isolants, comme le caoutchouc, ne laissent pas passer l’électricité. Les conducteurs, comme le cuivre, laissent passer l’électricité.', art: gravBoardArt(['1. Un orage produit de l’électricité', '2. Ampoule : lumière électrique', '3. Isolants et conducteurs (cuivre)']) },
    { tile: 3, text: 'Les enfants sont là ! Bonjour les enfants ! Vous avez fait des recherches sur l’électricité ? Oh, mais… quelqu’un a déjà tout écrit ! Les enfants… Est-ce que c’est une ampoule électrique sur mon bureau ?', art: eleDeskArt }
  ]
});

/* ---------- Histoire : le son ---------- */
function cello(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<path d="M0 100 V128" stroke="#14284B" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="-7" y="-150" width="14" height="150" rx="5" fill="#3B2412" stroke="#14284B" stroke-width="3"/>' +
    '<path d="M-7 -150 Q-8 -176 0 -182 Q8 -176 7 -150Z" fill="#8A4B1F" stroke="#14284B" stroke-width="3"/><circle cx="0" cy="-184" r="9" fill="#8A4B1F" stroke="#14284B" stroke-width="3"/>' +
    '<path d="M-14 -160 h-9 M14 -160 h9 M-14 -172 h-9 M14 -172 h9" stroke="#14284B" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M-44 -20 Q-54 -40 -38 -58 Q-22 -72 0 -72 Q22 -72 38 -58 Q54 -40 44 -20 Q34 -12 40 0 Q62 22 60 54 Q56 96 0 100 Q-56 96 -60 54 Q-62 22 -40 0 Q-34 -12 -44 -20Z" fill="#C7772F" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M-38 -52 Q-26 -64 -6 -64" fill="none" stroke="#F0B26B" stroke-width="5" stroke-linecap="round" opacity=".8"/>' +
    '<path d="M-26 -10 Q-34 6 -24 20 M26 -10 Q34 6 24 20" fill="none" stroke="#14284B" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M-3 -80 V60 M3 -80 V60" stroke="#E8E2D0" stroke-width="2"/><rect x="-18" y="42" width="36" height="6" rx="3" fill="#F0E6C8" stroke="#14284B" stroke-width="2"/>' +
    '<rect x="-9" y="56" width="18" height="10" rx="3" fill="#3B2412"/></g>';
}
function bow(x, y, s, rot) {
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')"><path d="M-110 0 Q0 -22 110 0" fill="none" stroke="#8A4B1F" stroke-width="7" stroke-linecap="round"/><path d="M-110 6 Q0 -10 110 6" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/><rect x="-118" y="-2" width="16" height="10" rx="3" fill="#14284B"/></g>';
}
function notes(list) {
  return it(list.map(function (n) { return note(n[0], n[1], n[2]); }).join(''));
}
function sonCoverArt() {
  return scene('Un violoncelle d’où sortent des notes de musique', grad('#FFE9C7', '#FFF6E6'), [
    it('<rect y="262" width="400" height="38" fill="#D9B98C"/>'),
    it(cello(170, 172, .88)),
    it(bow(262, 190, .8, -68)),
    notes([[290, 70, '#E63946'], [330, 110, '#4D96FF'], [300, 150, '#2FA84F'], [70, 90, '#FF9F1C'], [348, 52, '#9B5DE5'], [60, 150, '#E63946']]),
    stars([[40, 40, 3], [110, 40, 2.5], [340, 200, 2.5]])
  ]);
}
function sonIntroArt() {
  return scene('Demain, le son : cela crée du bruit', grad('#CFE8FA', '#F4FAFF'), [
    it(pill(200, 58, 230, 'Le son', 34)),
    notes([[60, 100, '#E63946'], [340, 100, '#4D96FF'], [110, 140, '#2FA84F'], [290, 140, '#FF9F1C']]),
    it('<g fill="none" stroke="#4D96FF" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M150 190 Q170 160 150 130"/><path d="M250 190 Q230 160 250 130"/><path d="M128 200 Q158 160 128 120"/><path d="M272 200 Q242 160 272 120"/></g>'),
    it(robot(90, 276, 1, RC.r, 'up') + robot(200, 276, 1, RC.e, 'up') + robot(310, 276, 1, RC.a, 'up'))
  ]);
}
function sonOrchestraArt() {
  function timp(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-8 40 L-36 76 M8 40 L36 76" stroke="#14284B" stroke-width="6" stroke-linecap="round"/><path d="M-56 0 Q-56 50 0 56 Q56 50 56 0Z" fill="#D2691E" stroke="#14284B" stroke-width="4"/><ellipse cx="0" cy="0" rx="56" ry="14" fill="#F5E6C8" stroke="#14284B" stroke-width="4"/></g>';
  }
  return scene('Un orchestre et ses timbales', grad('#FFE3C2', '#FFF2E0'), [
    it('<rect y="240" width="400" height="60" fill="#8A5A2B"/><path d="M0 240 H400" stroke="#14284B" stroke-width="4"/>'),
    it(timp(110, 150, 1.05) + timp(270, 158, 1.05)),
    it('<path d="M72 78 L104 120 M298 86 L270 126" stroke="#14284B" stroke-width="5" stroke-linecap="round"/><circle cx="68" cy="74" r="7" fill="#fff" stroke="#14284B" stroke-width="3"/><circle cx="302" cy="82" r="7" fill="#fff" stroke="#14284B" stroke-width="3"/>'),
    notes([[190, 70, '#E63946'], [210, 110, '#4D96FF'], [176, 120, '#2FA84F']]),
    it(label(200, 40, 'Les timbales', 28)),
    it(robot(50, 292, .55, RC.r, 'up') + robot(200, 292, .55, RC.e, 'up') + robot(350, 292, .55, RC.a, 'up'))
  ]);
}
function sonCelloArt() {
  return scene('Un grand violoncelle et son archet', grad('#FFE9C7', '#FFF6E6'), [
    it('<rect y="262" width="400" height="38" fill="#D9B98C"/>'),
    it(cello(200, 156, .88)),
    it(bow(110, 206, .7, -20)),
    it(robot(46, 290, .55, RC.r, 'up') + robot(354, 290, .55, RC.a, 'up')),
    notes([[300, 60, '#E63946'], [330, 110, '#4D96FF'], [80, 70, '#2FA84F']]),
    it(label(300, 200, '4 cordes', 24))
  ]);
}
function sonWavesArt() {
  var arcs = '';
  for (var k = 1; k <= 5; k++) arcs += '<path d="M' + (90 + k * 28) + ' ' + (150 - k * 16) + ' Q' + (110 + k * 36) + ' 150 ' + (90 + k * 28) + ' ' + (150 + k * 16) + '" fill="none" stroke="#4D96FF" stroke-width="5" stroke-linecap="round" opacity="' + (1 - k * .13) + '"/>';
  return scene('Monsieur Stéphane, et le son qui voyage en ondes jusqu’à l’oreille', grad('#CFE8FA', '#F4FAFF'), [
    it('<circle cx="60" cy="130" r="26" fill="#F0C9A0" stroke="#14284B" stroke-width="3"/><path d="M34 128 Q32 102 60 102 Q88 102 86 128 Q76 114 60 114 Q46 114 34 128Z" fill="#8A5A2B" stroke="#14284B" stroke-width="3"/><rect x="38" y="156" width="44" height="70" rx="12" fill="#4D96FF" stroke="#14284B" stroke-width="3"/><circle cx="52" cy="128" r="3" fill="#14284B"/><circle cx="68" cy="128" r="3" fill="#14284B"/><path d="M50 140 Q60 148 70 140" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round"/>'),
    it(pill(60, 254, 120, 'Stéphane', 20)),
    it(arcs),
    it('<path d="M338 100 Q372 100 372 140 Q372 176 344 182 Q326 186 332 210" fill="none" stroke="#14284B" stroke-width="9" stroke-linecap="round"/><path d="M344 126 Q358 128 358 146 Q358 162 346 162" fill="none" stroke="#14284B" stroke-width="6" stroke-linecap="round"/>'),
    it(robot(200, 292, .5, RC.a, 'up')),
    it(label(200, 40, 'Les ondes du son', 26))
  ]);
}
function sonEarArt() {
  return scene('Dans l’oreille : le tympan, les osselets et la cochlée', grad('#FFDCDC', '#FFF0F0'), [
    it('<path d="M0 120 H120 V180 H0Z" fill="#F0B9A0" stroke="#14284B" stroke-width="4"/><path d="M120 110 V190" stroke="#14284B" stroke-width="7"/>' + label(60, 156, 'tympan', 20) ),
    it('<rect x="132" y="120" width="26" height="60" rx="10" fill="#fff" stroke="#14284B" stroke-width="3"/><rect x="164" y="128" width="20" height="44" rx="8" fill="#fff" stroke="#14284B" stroke-width="3"/><rect x="190" y="132" width="16" height="36" rx="8" fill="#fff" stroke="#14284B" stroke-width="3"/>' + label(230, 90, 'marteau, enclume, étrier', 16)),
    it('<path d="M300 150 m-50 0 a50 50 0 1 1 50 50 a36 36 0 1 1 -36 -36 a22 22 0 1 1 22 22" fill="none" stroke="#E63946" stroke-width="10" stroke-linecap="round"/>' + label(300, 262, 'cochlée', 22)),
    it(robot(70, 292, .5, RC.r, 'up'))
  ]);
}
function sonBowDeskArt() {
  return scene('Un archet sur le bureau', grad('#E9DAF8', '#D5C0F0'), [
    it('<rect x="40" y="190" width="320" height="26" rx="6" fill="#8A5A2B" stroke="#14284B" stroke-width="3"/><path d="M62 216 V280 M338 216 V280" stroke="#8A5A2B" stroke-width="10"/>'),
    it(bow(200, 172, 1.1, -6)),
    it(robot(80, 290, .6, RC.r, 'side') + robot(320, 290, .6, RC.a, 'side')),
    it(label(300, 90, '?', 60, '#E63946'))
  ]);
}
function sonTile(kind) {
  return function () {
    if (kind === 3) return gravTile(3)();
    var inner = kind === 0 ? '<path d="M-56 0 Q-56 50 0 56 Q56 50 56 0Z" transform="translate(200 160) scale(1.8)" fill="#D2691E" stroke="#14284B" stroke-width="3"/><ellipse cx="200" cy="160" rx="101" ry="25" fill="#F5E6C8" stroke="#14284B" stroke-width="5"/>'
      : kind === 1 ? cello(200, 170, .88)
      : '<path d="M150 110 Q180 70 230 90 Q270 110 250 160 Q240 200 200 200 Q190 230 150 220" fill="none" stroke="#14284B" stroke-width="14" stroke-linecap="round"/><path d="M200 120 Q226 122 226 146 Q226 168 206 168" fill="none" stroke="#14284B" stroke-width="9" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + ['Une timbale', 'Un violoncelle', 'Une oreille'][kind] + '"><rect width="400" height="300" fill="' + (kind === 2 ? '#FFDCDC' : '#FFE9C7') + '"/>' + inner + '</svg>';
  };
}

STORIES.splice(10, 0, {
  title: '4. Le son', coverArt: sonCoverArt, mark: '?',
  tiles: [sonTile(0), sonTile(1), sonTile(2), sonTile(3)],
  scenes: [
    { tile: -1, text: 'Les enfants… demain on va encore explorer la science. Un indice de ce que l’on apprendra demain : cela crée du bruit. Au revoir ! On va étudier… le son ! Oh… le son ? Super Robots, connectez-vous !', art: sonIntroArt },

    { tile: 0, text: 'Un orchestre ! J’aime les orchestres ! Tambours, violons, flûtes, trompettes, batteries… han, y’en a tellement ! Je veux vous montrer… celles-là ! Oh ! Des marmites ! Hi hi ! Ce sont les timbales ! On frappe dessus pour produire un son. Suivez-moi !', art: sonOrchestraArt },
    { tile: 1, text: 'Oh ! Un violoncelle ! C’est grand, un violoncelle, dis donc ! On frotte les 4 cordes du violoncelle avec un archet. Super Robots, connectez-vous !', art: sonCelloArt },

    { tile: 2, text: 'Oh ! C’est qui ce monsieur ? C’est un monsieur. Il s’appelle Stéphane. Le son se déplace sous forme d’ondes en vaguelettes. Ces vaguelettes voyagent jusque dans l’oreille. Arthur, peux-tu télécharger ces informations sur le réseau ? Oui !', art: sonWavesArt },
    { tile: 2, text: 'Info numéro 1 : On frappe les timbales pour créer un son. Info numéro 2 : Le son se déplace sous forme d’onde en vaguelettes. Info numéro 3 : Ces vaguelettes voyagent jusqu’à l’oreille.', art: gravBoardArt(['1. On frappe les timbales : un son', '2. Le son : des ondes en vaguelettes', '3. Les vaguelettes vont jusqu’à l’oreille']) },
    { tile: 2, text: 'Maintenant, sautez sur une onde. On y est. Oh… On est dans l’oreille ! C’est quoi ce machin qui vibre ? C’est le tympan. Le tympan vibre à la rencontre des sons. Continuons. Oh ! Des os ! C’est le marteau, l’étrier et l’enclume. Et là ! C’est la cochlée. Rentrons en classe !', art: sonEarArt },

    { tile: 3, text: 'On est arrivés ! Emma, télécharge ces dernières infos sur le réseau. Moi et Roméo, on va écrire tout ce que l’on a appris au tableau. Info numéro 1 : Le son voyage jusque dans l’oreille pour rencontrer le tympan qui va alors vibrer. Info numéro 2 : Le son rencontre après le marteau, l’enclume et l’étrier. Info numéro 3 : Le son rencontre enfin la cochlée.', art: gravBoardArt(['1. Le son arrive au tympan : il vibre', '2. Puis : marteau, enclume, étrier', '3. Enfin : la cochlée']) },
    { tile: 3, text: 'Ils sont là ! Salut les enfants. Aujourd’hui on va étudier… le son ! Oh, quelqu’un a déjà tout écrit ! Et… les enfants, c’est un archet sur mon bureau ?', art: sonBowDeskArt }
  ]
});

/* ---------- Histoire : les plantes ---------- */
function tulip(x, y, s, c) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 V-34" stroke="#3C9A4A" stroke-width="4"/><path d="M0 -8 Q-14 -18 -16 -30 Q-4 -24 0 -8Z" fill="#4CAF50"/><path d="M-10 -34 Q-12 -54 0 -58 Q12 -54 10 -34 Q0 -28 -10 -34Z" fill="' + c + '" stroke="#14284B" stroke-width="2"/><path d="M-10 -34 Q-6 -52 0 -58 Q6 -52 10 -34" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/></g>';
}
function bigTree(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<path d="M-16 0 Q-10 -50 -8 -90 H8 Q10 -50 16 0Z" fill="#8A5A2B" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/><path d="M-4 0 Q-2 -40 -2 -80 M5 -4 Q6 -44 4 -84" stroke="#6B4423" stroke-width="3" fill="none"/>' +
    '<circle cx="0" cy="-130" r="58" fill="#3C9A4A" stroke="#14284B" stroke-width="4"/><circle cx="-46" cy="-102" r="36" fill="#4CAF50" stroke="#14284B" stroke-width="4"/><circle cx="46" cy="-102" r="36" fill="#4CAF50" stroke="#14284B" stroke-width="4"/>' +
    '<circle cx="-14" cy="-148" r="12" fill="#6DBB5A" opacity=".7"/><circle cx="24" cy="-122" r="9" fill="#6DBB5A" opacity=".7"/></g>';
}
function plaCoverArt() {
  return scene('Un grand arbre', grad('#BFE8FF', '#EAF8D7'), [
    sun(330, 54, 26, '#FFD23F'),
    cloud(50, 60, 1),
    it('<path d="M0 240 Q100 214 200 234 T400 226 V300 H0Z" fill="#6DBB5A"/><path d="M0 268 Q120 250 230 266 T400 260 V300 H0Z" fill="#4FA84A"/>'),
    it(bigTree(200, 262, 1.2)),
    it('<g fill="#E63946"><circle cx="176" cy="138" r="6"/><circle cx="226" cy="120" r="6"/><circle cx="206" cy="158" r="6"/></g>')
  ]);
}
function plaIntroArt() {
  return scene('Demain, on explore les plantes', grad('#E0F5D8', '#F4FBEF'), [
    it(pill(200, 58, 250, 'Les plantes', 32)),
    it(tulip(40, 276, 1.2, '#E63946') + tulip(360, 276, 1.2, '#FFD23F') + tulip(70, 276, 1, '#FF8FB8') + tulip(330, 276, 1, '#9B5DE5')),
    it(robot(120, 276, 1, RC.r, 'up') + robot(200, 276, 1, RC.e, 'up') + robot(280, 276, 1, RC.a, 'up'))
  ]);
}
function plaRedwoodArt() {
  return scene('Le plus grand arbre du monde, un séquoia de 115,55 mètres', grad('#BFE8FF', '#DDF3E4'), [
    it('<path d="M0 262 Q100 244 200 258 T400 250 V300 H0Z" fill="#4FA84A"/>'),
    it('<path d="M168 270 Q176 120 178 -10 H222 Q224 120 232 270Z" fill="#A5522F" stroke="#14284B" stroke-width="4"/><path d="M188 260 V10 M200 260 V10 M212 260 V10" stroke="#7E3D20" stroke-width="3" opacity=".7"/>'),
    it('<g fill="#2F8A45" stroke="#14284B" stroke-width="3"><path d="M178 70 Q120 60 100 90 Q140 96 178 90Z"/><path d="M222 50 Q280 40 300 70 Q260 76 222 70Z"/><path d="M178 150 Q130 140 110 168 Q150 172 178 168Z"/><path d="M222 130 Q270 120 292 148 Q252 154 222 150Z"/></g>'),
    it(robot(120, 284, .5, RC.r, 'up') + robot(280, 284, .5, RC.a, 'up')),
    it(pill(88, 40, 150, '115,55 m', 24)),
    it(label(88, 66, 'séquoia à feuilles d’if', 14))
  ]);
}
function plaTulipFieldArt() {
  var rows = '', cols = ['#E63946', '#FFD23F', '#FF8FB8', '#9B5DE5', '#FF9F1C'];
  for (var r = 0; r < 4; r++) {
    for (var k = 0; k < 9; k++) rows += tulip(24 + k * 44 + (r % 2) * 20, 190 + r * 34, .55 + r * .16, cols[(k + r) % cols.length]);
  }
  return scene('Des champs de tulipes aux Pays-Bas', grad('#BFE8FF', '#F6F1DC'), [
    cloud(60, 50, 1), sun(340, 50, 24, '#FFD23F'),
    it('<rect y="150" width="400" height="150" fill="#6DBB5A"/><path d="M0 150 H400" stroke="#4FA84A" stroke-width="4"/>'),
    it('<path d="M300 150 L318 90 H342 L360 150Z" fill="#F4F0E6" stroke="#14284B" stroke-width="3"/><path d="M330 98 L300 60 M330 98 L366 72 M330 98 L360 130 M330 98 L296 126" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/>'),
    it(rows),
    it(label(120, 40, 'Pays-Bas', 28))
  ]);
}
function plaRootsArt() {
  var roots = '';
  [[200, 120, 120, 260], [200, 120, 160, 280], [200, 120, 240, 280], [200, 120, 290, 250], [200, 120, 200, 290], [150, 200, 90, 250], [250, 200, 320, 230]].forEach(function (r) {
    roots += '<path d="M' + r[0] + ' ' + r[1] + ' Q' + ((r[0] + r[2]) / 2 + 10) + ' ' + ((r[1] + r[3]) / 2 - 10) + ' ' + r[2] + ' ' + r[3] + '" fill="none" stroke="#F0E2C0" stroke-width="7" stroke-linecap="round"/>';
  });
  return scene('Dans les racines : des milliers de petits bâtons dans le sol', grad('#8A5A2B', '#5B3A1E'), [
    it('<rect y="0" width="400" height="60" fill="#6DBB5A"/><path d="M0 60 H400" stroke="#14284B" stroke-width="4"/>'),
    it('<g fill="#6B4423" opacity=".7"><circle cx="60" cy="120" r="9"/><circle cx="330" cy="150" r="11"/><circle cx="80" cy="220" r="8"/><circle cx="340" cy="260" r="9"/></g>'),
    it(roots),
    it(robot(90, 150, .5, RC.r, 'up') + robot(310, 206, .5, RC.a, 'up') + robot(210, 260, .5, RC.e, 'up')),
    it(label(200, 100, 'Les racines', 30, '#fff'))
  ]);
}
function plaStemArt() {
  return scene('Les racines s’unissent en une tige qui porte les feuilles', grad('#DDF3E4', '#F6F1DC'), [
    it('<rect y="210" width="400" height="90" fill="#8A5A2B"/><path d="M0 210 H400" stroke="#14284B" stroke-width="4"/>'),
    it('<g fill="none" stroke="#F0E2C0" stroke-width="6" stroke-linecap="round"><path d="M200 210 Q150 250 120 290"/><path d="M200 210 Q230 260 260 292"/><path d="M200 210 Q200 250 196 292"/></g>'),
    it('<path d="M200 212 V80" stroke="#3C9A4A" stroke-width="12" stroke-linecap="round"/>'),
    it('<g fill="#4CAF50" stroke="#14284B" stroke-width="3"><path d="M200 150 Q140 120 120 150 Q160 170 200 160Z"/><path d="M200 120 Q260 90 284 118 Q244 140 200 130Z"/><path d="M200 90 Q170 50 144 56 Q150 90 200 100Z"/><path d="M200 86 Q236 44 262 52 Q252 84 200 96Z"/></g>'),
    it(robot(70, 206, .55, RC.r, 'up') + robot(330, 206, .55, RC.a, 'up')),
    it(label(200, 36, 'La tige et les feuilles', 26))
  ]);
}
function plaGardenArt() {
  return scene('Un jardin avec de l’if taillé en forme de buis', grad('#BFE8FF', '#E6F5D8'), [
    sun(340, 50, 24, '#FFD23F'),
    it('<path d="M0 230 Q100 210 200 226 T400 220 V300 H0Z" fill="#6DBB5A"/>'),
    it('<g fill="#2F8A45" stroke="#14284B" stroke-width="4"><circle cx="90" cy="190" r="42"/><path d="M200 110 L252 226 H148Z"/><rect x="290" y="170" width="74" height="56" rx="10"/></g><g fill="#8A5A2B"><rect x="82" y="228" width="16" height="16"/><rect x="194" y="224" width="12" height="16"/></g>'),
    it(robot(60, 284, .55, RC.r, 'up') + robot(200, 290, .5, RC.e, 'up') + robot(340, 284, .55, RC.a, 'up')),
    it(label(200, 50, 'L’if taillé', 28))
  ]);
}
function plaDeskArt() {
  return scene('Un bouquet de fleurs sur le bureau', grad('#E9DAF8', '#D5C0F0'), [
    it('<rect x="40" y="190" width="320" height="26" rx="6" fill="#8A5A2B" stroke="#14284B" stroke-width="3"/><path d="M62 216 V280 M338 216 V280" stroke="#8A5A2B" stroke-width="10"/>'),
    it('<path d="M172 190 Q166 150 176 130 H224 Q234 150 228 190Z" fill="#7FA6F5" stroke="#14284B" stroke-width="4"/>'),
    it('<path d="M190 130 L178 70 M200 130 V56 M210 130 L224 72" stroke="#3C9A4A" stroke-width="5" stroke-linecap="round"/><g stroke="#14284B" stroke-width="3"><circle cx="176" cy="64" r="15" fill="#FF8FB8"/><circle cx="200" cy="48" r="15" fill="#FFD23F"/><circle cx="226" cy="66" r="15" fill="#E63946"/></g><g fill="#fff"><circle cx="176" cy="64" r="4"/><circle cx="200" cy="48" r="4"/><circle cx="226" cy="66" r="4"/></g>'),
    it(robot(80, 290, .6, RC.r, 'side') + robot(320, 290, .6, RC.a, 'side')),
    it(label(320, 90, '?', 60, '#E63946'))
  ]);
}
function plaTile(kind) {
  return function () {
    if (kind === 3) return gravTile(3)();
    var inner = kind === 0 ? bigTree(200, 270, 1.2)
      : kind === 1 ? tulip(120, 260, 2.4, '#E63946') + tulip(250, 260, 2.4, '#FFD23F') + tulip(320, 270, 1.6, '#FF8FB8')
      : '<g fill="#2F8A45" stroke="#14284B" stroke-width="5"><circle cx="110" cy="190" r="56"/><path d="M230 70 L310 250 H150Z" transform="translate(20 0)"/></g>';
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + ['Un arbre', 'Des tulipes', 'Du buis et de l’if'][kind] + '"><rect width="400" height="300" fill="#DCEBFA"/><rect y="250" width="400" height="50" fill="#6DBB5A"/>' + inner + '</svg>';
  };
}

STORIES.splice(11, 0, {
  title: '5. Les plantes', coverArt: plaCoverArt, mark: '?',
  tiles: [plaTile(0), plaTile(1), plaTile(2), plaTile(3)],
  scenes: [
    { tile: -1, text: 'Les enfants, une seconde ! Demain on va toujours étudier la science et on explorera les plantes ! Au revoir ! Les plantes, trop bien ! Super Robots, connectez-vous !', art: plaIntroArt },

    { tile: 0, text: 'On est… dans un parc ? Oui ! On est dans le parc national de Redwood, en Californie. Cet arbre est immense ! C’est le plus grand arbre du monde. Un séquoia à feuilles d’if de 115,55 mètres de haut. Suivez-moi ! Super Robots, connectez-vous !', art: plaRedwoodArt },

    { tile: 1, text: 'Alors… On est aux Pays-Bas ! Voici des champs de tulipes ! Super Robots, rentrez dans cette tulipe !', art: plaTulipFieldArt },
    { tile: 1, text: 'On est dans les racines ! Oh ! On dirait des milliers de petits bâtons qui s’enfoncent loin dans le sol ! Emma, charge ces infos sur le réseau !', art: plaRootsArt },
    { tile: 1, text: 'Info numéro 1 : Le plus grand arbre du monde se trouve dans le parc national de Redwood, en Californie. C’est un séquoia à feuilles d’if de 115,55 mètres de haut. Info numéro 2 : Aux Pays-Bas, on peut admirer des champs de tulipes. Info numéro 3 : Les racines sont des sortes de milliers de petits bâtons qui s’enfoncent loin dans le sol.', art: gravBoardArt(['1. Le plus grand arbre : Redwood, Californie', '2. Pays-Bas : des champs de tulipes', '3. Les racines : des milliers de petits bâtons']) },
    { tile: 1, text: 'Montez ces racines ! Elles s’unissent ! Quand elles s’unissent, elles forment une tige. Allez à gauche ! Une feuille ! La tige dessert plein de petites feuilles ! Super Robots, connectez-vous !', art: plaStemArt },

    { tile: 2, text: 'On est dans un jardin ! Arthur, pourquoi on est dans un jardin ? Oh ! Du buis ! Savez-vous que l’arbre s’appelant « if » peut être très bien taillé en buis ? Je ne le savais pas. Rentrons en classe !', art: plaGardenArt },

    { tile: 3, text: 'Roméo, télécharge les dernières informations sur le réseau pendant qu’Emma et moi, on écrit ce que l’on a appris au tableau. Info numéro 1 : Quand les racines s’unissent, elles forment la tige. Info numéro 2 : La tige dessert plein de petites feuilles. Info numéro 3 : L’arbre s’appelant « if » est très bien taillé en buis.', art: gravBoardArt(['1. Racines unies : la tige', '2. La tige dessert les feuilles', '3. L’if : taillé en buis']) },
    { tile: 3, text: 'Les enfants arrivent ! Bonjour les enfants ! Le tableau est rempli d’infos, dis donc ! Les enfants, est-ce que c’est un bouquet de fleurs sur mon bureau ?', art: plaDeskArt }
  ]
});

/* ---------- Histoire : la Terre et l'espace ---------- */
function sysMap(big) {
  var P = [['#B9B2A8', 30, 4, 200], ['#E8C27A', 46, 6, 20], ['#4D96FF', 62, 6, 300], ['#E2572E', 76, 5, 120], ['#D9A066', 96, 14, 230], ['#E6CF8A', 118, 11, 40], ['#8FE0E8', 134, 8, 160], ['#4D6BE0', 148, 8, 330]], out = '';
  P.forEach(function (p) {
    out += '<circle cx="200" cy="150" r="' + p[1] + '" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>';
  });
  P.forEach(function (p, i) {
    var a = p[3] * Math.PI / 180, x = (200 + p[1] * Math.cos(a)).toFixed(1), y = (150 + p[1] * Math.sin(a)).toFixed(1);
    if (i === 5) out += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (p[2] * 1.9) + '" ry="' + (p[2] * .5) + '" fill="none" stroke="#C9B26B" stroke-width="3" transform="rotate(-20 ' + x + ' ' + y + ')"/>';
    out += '<circle cx="' + x + '" cy="' + y + '" r="' + p[2] + '" fill="' + p[0] + '" stroke="#14284B" stroke-width="2"/>';
    if (i === 2) out += '<path d="M' + (x - 3) + ' ' + (y - 2) + ' q3 -3 5 0 q-1 3 -5 2Z" fill="#6DBB5A"/>';
  });
  return out + '<circle cx="200" cy="150" r="20" fill="#FFB02E" stroke="#14284B" stroke-width="3"/><circle cx="200" cy="150" r="28" fill="#FFD23F" opacity=".25"/>';
}
function espCoverArt() {
  return scene('Une carte du système solaire', grad('#0B1233', '#2B2A6B'), [
    stars([[30, 30, 3], [370, 40, 3], [50, 270, 2.5], [360, 270, 2.5], [330, 100, 2], [70, 100, 2]]),
    it(sysMap()),
    it(pill(96, 40, 160, 'Système solaire', 17))
  ]);
}
function espBirthdayArt() {
  var flames = '';
  [170, 200, 230].forEach(function (x) { flames += '<rect x="' + (x - 3) + '" y="150" width="6" height="22" fill="#FF6B9E" stroke="#14284B" stroke-width="2"/><path d="M' + x + ' 128 q-8 12 0 20 q8 -8 0 -20Z" fill="#FFD23F" stroke="#E08E00" stroke-width="2"/>'; });
  return scene('Joyeux anniversaire, Roméo !', grad('#FFE3F0', '#FFF6E6'), [
    it(label(200, 44, 'Joyeux anniversaire !', 30)),
    it('<rect y="262" width="400" height="38" fill="#D9B98C"/>'),
    it('<rect x="140" y="172" width="120" height="44" rx="8" fill="#F5C26B" stroke="#14284B" stroke-width="4"/><rect x="120" y="212" width="160" height="50" rx="8" fill="#FF8FB8" stroke="#14284B" stroke-width="4"/><path d="M140 186 q10 12 20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#fff" stroke-width="5"/>' + flames),
    it('<g stroke="#14284B" stroke-width="2"><ellipse cx="52" cy="110" rx="22" ry="28" fill="#E63946"/><ellipse cx="350" cy="104" rx="22" ry="28" fill="#4D96FF"/></g><path d="M52 138 V200 M350 132 V200" stroke="#14284B" stroke-width="2"/>'),
    it(robot(70, 290, .8, RC.r, 'up') + robot(200, 296, .5, RC.e, 'up') + robot(330, 290, .8, RC.a, 'up'))
  ]);
}
function espSydneyArt() {
  return scene('À Sydney, en Australie : il est midi', grad('#7CC4F0', '#CFEFFF'), [
    sun(200, 50, 26, '#FFD23F'),
    it('<rect y="170" width="400" height="60" fill="#3E9BD8"/>' + waves(190, '#fff', .5) + '<path d="M0 226 Q100 210 200 224 T400 218 V300 H0Z" fill="#F2D9A0"/>'),
    it('<path d="M250 170 Q262 120 290 120 Q296 150 290 170Z M290 170 Q300 110 340 112 Q340 150 330 170Z" fill="#fff" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>'),
    it('<path d="M60 250 V196" stroke="#8A5A2B" stroke-width="5"/><path d="M20 200 Q60 160 100 200Z" fill="#E63946" stroke="#14284B" stroke-width="3"/>'),
    it(robot(150, 290, .6, RC.r, 'up') + robot(210, 294, .6, RC.e, 'up') + robot(270, 290, .6, RC.a, 'up')),
    it(pill(96, 40, 150, 'Sydney : midi', 20))
  ]);
}
function espBelgiumArt() {
  var w = '';
  [[60, 190], [76, 190], [64, 222], [150, 180], [166, 180], [154, 212], [290, 186], [306, 186], [294, 218]].forEach(function (p) { w += '<rect x="' + p[0] + '" y="' + p[1] + '" width="11" height="14" fill="#FFE066"/>'; });
  return scene('En Belgique : il est minuit', grad('#0B1233', '#2F3C7A'), [
    stars([[40, 40, 3], [120, 70, 2.5], [250, 40, 3], [350, 90, 2.5], [200, 100, 2]]),
    moon(320, 56, 24),
    it('<rect y="262" width="400" height="38" fill="#2F3C5A"/><rect x="40" y="170" width="60" height="92" fill="#8A4B3A" stroke="#14284B" stroke-width="3"/><rect x="130" y="160" width="60" height="102" fill="#B5603F" stroke="#14284B" stroke-width="3"/><rect x="270" y="166" width="60" height="96" fill="#8A4B3A" stroke="#14284B" stroke-width="3"/>' + w),
    it(robot(230, 290, .55, RC.r, 'side') + robot(355, 290, .5, RC.a, 'side')),
    it(pill(98, 44, 150, 'Belgique : minuit', 17, '#CFE8FA'))
  ]);
}
function espEarthArt() {
  return scene('La Terre, moitié jour, moitié nuit, et ses 24 fuseaux horaires', grad('#0B1233', '#2B2A6B'), [
    stars([[40, 40, 3], [360, 50, 3], [50, 260, 2.5], [350, 250, 2.5]]),
    it('<circle cx="200" cy="150" r="104" fill="#4D96FF" stroke="#fff" stroke-width="3"/><path d="M150 90 Q180 70 210 100 Q200 130 170 130 Q140 120 150 90Z M230 150 Q262 140 270 180 Q252 214 230 196Z M140 170 Q160 160 170 190 Q150 210 136 190Z" fill="#6DBB5A"/>'),
    it('<g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"><ellipse cx="200" cy="150" rx="26" ry="104"/><ellipse cx="200" cy="150" rx="52" ry="104"/><ellipse cx="200" cy="150" rx="78" ry="104"/><path d="M200 46 V254"/></g>'),
    it('<path d="M200 46 A104 104 0 0 1 200 254 A60 104 0 0 0 200 46Z" fill="#0B1233" opacity=".55"/>'),
    it(label(120, 150, 'jour', 26, '#14284B') + label(290, 156, 'nuit', 26, '#fff')),
    it(label(200, 286, '24 fuseaux horaires', 18, '#fff'))
  ]);
}
function espSolarArt() {
  return scene('Le système solaire : Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus, Neptune', grad('#0B1233', '#2B2A6B'), [
    stars([[30, 30, 3], [370, 40, 3], [50, 270, 2.5], [360, 270, 2.5]]),
    it(sysMap()),
    it('<text x="8" y="292" ' + FONT + ' font-size="13" fill="#fff">Me Voici Tout Mouillé, J’ai Suivi Un Nuage</text>')
  ]);
}
function espStarsArt() {
  var st = [];
  for (var i = 0; i < 40; i++) st.push([(i * 97 % 380) + 10, (i * 53 % 190) + 10, 1.5 + (i % 3) * .5]);
  return scene('À Nusantara, en Indonésie, il fait nuit et le ciel est plein d’étoiles', grad('#0B1233', '#3B2A7A'), [
    stars(st),
    moon(330, 60, 24),
    it('<path d="M0 240 Q100 224 200 238 T400 230 V300 H0Z" fill="#2F3C5A"/><path d="M0 268 Q120 250 240 264 T400 258 V300 H0Z" fill="#E8D4A0" opacity=".7"/>'),
    it(robot(120, 290, .55, RC.r, 'up') + robot(200, 296, .5, RC.e, 'up') + robot(280, 290, .55, RC.a, 'up')),
    it(pill(98, 230, 150, 'Nusantara : nuit', 16, '#CFE8FA'))
  ]);
}
function espDeskArt() {
  return scene('Une maquette du système solaire sur le bureau', grad('#E9DAF8', '#D5C0F0'), [
    it('<rect x="40" y="200" width="320" height="26" rx="6" fill="#8A5A2B" stroke="#14284B" stroke-width="3"/><path d="M62 226 V290 M338 226 V290" stroke="#8A5A2B" stroke-width="10"/>'),
    it('<g stroke="#14284B" stroke-width="3"><circle cx="110" cy="166" r="28" fill="#FFB02E"/><circle cx="160" cy="176" r="6" fill="#B9B2A8"/><circle cx="182" cy="166" r="9" fill="#E8C27A"/><circle cx="208" cy="174" r="10" fill="#4D96FF"/><circle cx="232" cy="168" r="8" fill="#E2572E"/><circle cx="264" cy="160" r="22" fill="#D9A066"/><circle cx="302" cy="172" r="16" fill="#E6CF8A"/></g><path d="M110 200 H302" stroke="#14284B" stroke-width="2" stroke-dasharray="4 4"/>'),
    it(robot(60, 290, .5, RC.r, 'side') + robot(340, 290, .5, RC.a, 'side')),
    it(label(200, 80, '?', 60, '#E63946'))
  ]);
}
function espTile(kind) {
  return function () {
    if (kind === 3) return gravTile(3)();
    var inner = kind === 0 ? '<circle cx="130" cy="120" r="50" fill="#FFD23F"/><circle cx="290" cy="170" r="44" fill="#FFF1B8"/><circle cx="276" cy="160" r="8" fill="#F2DC8F"/><circle cx="302" cy="182" r="10" fill="#F2DC8F"/>'
      : kind === 1 ? '<circle cx="200" cy="150" r="90" fill="#4D96FF" stroke="#14284B" stroke-width="5"/><path d="M150 100 Q180 80 206 108 Q194 134 168 132 Q140 124 150 100Z M230 156 Q258 148 264 184 Q248 212 230 196Z" fill="#6DBB5A"/>'
      : '<path d="M60 60 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 l12 -4Z M300 90 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3Z M200 190 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 l12 -4Z M320 220 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3Z M100 220 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3Z" fill="#FFF3B0"/>';
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + ['Le jour et la nuit', 'La Terre', 'Des étoiles'][kind] + '"><rect width="400" height="300" fill="' + (kind === 0 ? '#7CC4F0' : '#0B1233') + '"/>' + inner + '</svg>';
  };
}

STORIES.splice(12, 0, {
  title: '6. La Terre et l’espace', coverArt: espCoverArt, mark: '?',
  tiles: [espTile(0), espTile(1), espTile(2), espTile(3)],
  scenes: [
    { tile: -1, text: 'Au revoir les enfants ! Demain, on va continuer d’étudier la science et explorer la Terre et l’espace. À demain ! Joyeux anniversaire ! Joyeux anniversaire ! Joyeux anniversaire, Roméo ! Joyeux anniversaire ! Merci Emma et Arthur ! En plus, j’adore l’espace ! Super Robots, connectez-vous !', art: espBirthdayArt },

    { tile: 0, text: 'On est à la plage ! On est à Sydney, en Australie ! On est sur la côte de l’état de Nouvelle-Galles-du-Sud. Il fait jour ! C’est midi ! Connectez-vous !', art: espSydneyArt },
    { tile: 0, text: 'Aïe ! Ouille ! On est en Belgique ! On est au même moment qu’en Australie, pas la même heure ! Ha ha ha ! C’est minuit !', art: espBelgiumArt },

    { tile: 1, text: 'On est dans l’espace ! Pourquoi en Australie, il fait jour alors qu’en Belgique, il fait nuit ? La Terre est divisée en 24 « fuseaux horaires ». Cela veut dire que si en Australie et les pays autour, comme la Nouvelle-Zélande ou le Vanuatu il fait jour, en Belgique et les pays autour, comme la France ou l’Allemagne il fait nuit ! Hein, d’accord !', art: espEarthArt },
    { tile: 1, text: 'Allons dans le Système Solaire. Les planètes du système Solaire s’appellent « Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus et Neptune ». Une phrase mnémotechnique pour se rappeler de l’ordre des planètes : Me Voici Tout Mouillé, J’ai Suivi Un Nuage. Emma, télécharge ces infos sur le réseau et passons à autre chose.', art: espSolarArt },
    { tile: 1, text: 'Info numéro 1 : S’il fait jour en Australie, aux îles Salomon et dans d’autres pays, il fait nuit en Belgique, aux Pays-Bas et dans d’autres pays. Info numéro 2 : Les planètes du Système Solaire s’appellent « Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus et Neptune ». Info numéro 3 : Voici une phrase mnémotechnique pour se rappeler de l’ordre des planètes : Me Voici Tout Mouillé, J’ai Suivi Un Nuage. Super Robots, connectez-vous !', art: gravBoardArt(['1. Jour en Australie : nuit en Belgique', '2. Mercure, Vénus, Terre, Mars, Jupiter…', '3. Me Voici Tout Mouillé, J’ai Suivi Un Nuage']) },

    { tile: 2, text: 'On est à Nusantara en Indonésie. Il fait nuit ! Regardez le ciel. Oh… des étoiles ! Savez-vous qu’il y a moins de grains de sable sur toutes les plages de la Terre que d’étoiles dans tout l’Univers ? Rentrons vite en classe !', art: espStarsArt },

    { tile: 3, text: 'Arthur, charge l’info sur le réseau pendant que Roméo et moi, on écrit tout ce que l’on a appris au tableau. Dernière info : Il y a moins de grains de sable sur toute notre planète que d’étoiles dans l’univers.', art: gravBoardArt(['Dernière info', '', 'Moins de grains de sable sur la Terre', 'que d’étoiles dans l’univers'].filter(function (l) { return l; })) },
    { tile: 3, text: 'Les enfants sont arrivés ! Bonjour les enfants ! Vous avez fait des recherches sur la Terre et l’Espace ? Oh, les infos sont écrites ! Les enfants, est-ce que c’est une maquette du système solaire sur mon bureau ?', art: espDeskArt }
  ]
});

/* ---------- Étagère ---------- */
var shelf = document.getElementById('shelf');
STORIES.forEach(function (s, i) {
  var secs = Math.round(s.scenes.reduce(function (a, c) { return a + c.text.length; }, 0) / 14);
  var li = document.createElement('li');
  li.innerHTML = '<button class="card" type="button" data-i="' + i + '" aria-label="Écouter : ' + s.title + '"><span class="pic">' + render(s.coverArt || s.scenes[s.cover].art) + '</span>' +
    '<span class="meta"><h2>' + s.title + '</h2><span class="chip">' + P.play + 'Écouter · ' + secs + ' s</span></span></button>';
  shelf.appendChild(li);
});

/* ---------- Lecteur ---------- */
var $ = function (id) { return document.getElementById(id); };
var stage = $('stage'), frame = $('frame'), strip = $('strip'), caption = $('caption'), toggle = $('toggle');
var voice = $('voice');
var story = null, scenes = [], tiles = [], idx = -1, token = 0, state = 'idle', lastCard = null, guard = null;
var tts = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
var frVoice = null;
function pickVoice() {
  if (!tts) return;
  var vs = speechSynthesis.getVoices();
  frVoice = vs.filter(function (v) { return /google.*fran/i.test(v.name); })[0] || vs.filter(function (v) { return /^fr[-_]FR/i.test(v.lang); })[0] || vs.filter(function (v) { return /^fr/i.test(v.lang); })[0] || null;
}
if (tts) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function setToggle(s) {
  state = s;
  toggle.innerHTML = s === 'playing' ? P.pause + 'Pause' : s === 'paused' ? P.play + 'Reprendre' : P.redo + 'Réécouter';
}
function stopAll() {
  token++; clearTimeout(guard);
  if (tts) speechSynthesis.cancel();
  voice.pause();
}
function openStory(i) {
  story = STORIES[i];
  $('stTitle').textContent = story.title;
  frame.innerHTML = ''; strip.innerHTML = ''; scenes = []; tiles = [];
  story.scenes.forEach(function (sc) {
    var d = document.createElement('div'); d.className = 'scene'; d.innerHTML = render(sc.art); frame.appendChild(d); scenes.push(d);
  });
  var tl = story.tiles || story.scenes.map(function (s) { return s.art; });
  tl.forEach(function (a, k) {
    var li = document.createElement('li'); li.className = 'tile'; li.tabIndex = 0; li.setAttribute('role', 'button');
    li.setAttribute('aria-label', 'Aller à la case ' + (k + 1)); li.dataset.k = k; li.innerHTML = '<b>' + (story.mark || (k + 1)) + '</b>' + render(a); strip.appendChild(li); tiles.push(li);
  });
  strip.style.gridTemplateColumns = tl.length > 6 ? 'repeat(auto-fill, minmax(72px, 1fr))' : 'repeat(' + tl.length + ', 1fr)';
  stage.hidden = false; document.body.style.overflow = 'hidden'; stage.scrollTop = 0;
  start();
  toggle.focus();
}
function closeStory() {
  stopAll(); stage.hidden = true; document.body.style.overflow = '';
  if (lastCard) lastCard.focus();
}
function show(n) {
  idx = n;
  scenes.forEach(function (s, k) { if (k !== n) s.classList.remove('on'); });
  void scenes[n].offsetWidth;
  scenes[n].classList.add('on');
  var ti = story.scenes[n].tile; if (ti === undefined) ti = n;
  tiles.forEach(function (t, k) { t.classList.toggle('got', k <= ti); t.classList.toggle('now', k === ti); });
}
function setCaption(text) {
  caption.innerHTML = '';
  caption.className = 'caption' + (text.length > 140 ? ' long' : '');
  var re = /\S+/g, m;
  while ((m = re.exec(text))) {
    var w = document.createElement('span'); w.className = 'w'; w.dataset.s = m.index; w.textContent = m[0];
    caption.appendChild(w); caption.appendChild(document.createTextNode(' '));
  }
}
function light(charIndex) {
  var cur = null;
  caption.querySelectorAll('.w').forEach(function (w) { w.classList.remove('now'); if (+w.dataset.s <= charIndex) cur = w; });
  if (cur) cur.classList.add('now');
}
function start() {
  stopAll();
  var t = ++token;
  idx = -1;
  tiles.forEach(function (x) { x.classList.remove('got', 'now'); });
  scenes.forEach(function (x) { x.classList.remove('on'); });
  setToggle('playing');
  if (story.audio) return playFile(t);
  go(0, t);
}
function resume() {
  var t = ++token;
  setToggle('playing');
  if (story.audio) { voice.play(); return; }
  go(Math.max(idx, 0), t);
}
function pauseIt() {
  token++; clearTimeout(guard);
  if (tts) speechSynthesis.cancel();
  voice.pause();
  setToggle('paused');
}
function go(n, t) {
  if (t !== token) return;
  if (n >= story.scenes.length) return finish(t);
  show(n);
  say(story.scenes[n].text, t, function () { guard = setTimeout(function () { go(n + 1, t); }, 900); });
}
/* Prononciation : mot affiché -> écriture phonétique, appliquée seulement à la voix (pas au texte affiché). */
var PRONO = {
  'Gizeh': 'Guizé', 'Taj Mahal': 'Taje Mahal', 'Mumbai': 'Moumbaille', 'Washington D.C.': 'Wachine-tone Di Ci',
  'Copenhague': 'Copenague', 'Reykjavik': 'Rèkiavique','Guédiawaye': 'Guédiaouaiye', 'Banjul': 'Bandjoul', 'Mumtaz Mahal': 'Moumtaz Mahal',
  'Shah Jahan': 'Chah Djahan', 'Beethoven': 'Bètoveune', 'Bollywood': 'Bolliwoude', 'Big Ben': 'Bigue Bènn',
  'Westminster': 'ouést-mine-steur', 'Burj Khalifa': 'Bourj Khalifa', 'Abou Dhabi': 'Abou Dhabi', 'Jakarta': 'Djakarta',
  'Brunei': 'Brunéye', 'Fuji': 'Foudji', 'Machu Picchu': 'Matchou Pitchou', 'Salar d’Uyuni': 'Salar d’Ouyouni',
  'Buenos Aires': 'Bouénoce Aéiresse', 'Rio de Janeiro': 'Rio de Janéiro', 'Brasilia': 'Brazilia', 'Montevideo': 'Montévidéo',
  'La Boca': 'La Boka', 'Sucre': 'Soucré', 'San José': 'San José', 'Kingston': 'Kine-gstone', 'Nassau': 'Nasso',
  'New York': 'Niou Yorque', 'New Delhi': 'Niou Dèli', 'Sierra Leone': 'Siéra Léone', 'Tunis': 'Tunisse', 'Dubaï': 'Doubaille',
  'N’Djamena': 'Ndjaména', 'Niamey': 'Niamé', 'Abuja': 'Abouja', 'Mogadiscio': 'Mogadisquio', 'Khartoum': 'Kartoum', 'Lagos': 'Lagosse', 'Accra': 'Akra',
  'Erevan': 'Érévane', 'Ebla': 'Ébla', 'Omeyyades': 'Omèyades', 'Ryad': 'Riade', 'Mohammad': 'Mohamade',
  'Canberra': 'Canbèra', 'Sydney': 'Sydney', 'Hobart': 'Hobare', 'Wellington': 'Ouéline-tonne', 'Auckland': 'Oque-lande', 'Nuku’alofa': 'Noukou alofa',
  'Funafuti': 'Founafouti', 'Tuvalu': 'Touvalou', 'Suva': 'Souva', 'Port Moresby': 'Pore Morèzebi', 'Nauru': 'Noru', 'Yaren': 'Yarène', 'Vanuatu': 'Vanouatou',
  'Nusantara': 'Nousantara', 'Redwood': 'Rèdwoude', 'séquoia': 'sékoïa', 'yes': 'yèce', 'Isaac Newton': 'Izak Nioutone', 'Let’s go': 'Lètse go', 'fish and chips': 'fiche ènd tchipse', 'OK': 'Oké', 'Wow': 'Woo'
};
function spoken(text) {
  var keys = Object.keys(PRONO);
  if (!keys.length) return { s: text, map: function (i) { return i; } };
  keys.sort(function (a, b) { return b.length - a.length; });   /* mot entier : « Tunis » ne doit pas toucher « Tunisie » */
  var re = new RegExp('(?:' + keys.join('|') + ')(?![A-Za-zÀ-ÿ])', 'g'), out = '', last = 0, segs = [], m;
  while ((m = re.exec(text))) {
    out += text.slice(last, m.index); var a = out.length;
    out += PRONO[m[0]];
    segs.push({ a: a, b: out.length, from: m.index, len: m[0].length });
    last = m.index + m[0].length;
  }
  out += text.slice(last);
  return { s: out, map: function (i) {
    var shift = 0;
    for (var k = 0; k < segs.length; k++) {
      var g = segs[k];
      if (i < g.a) break;
      if (i < g.b) return g.from;
      shift = g.from + g.len - g.b;
    }
    return i + shift;
  } };
}
function say(text, t, done) {
  setCaption(text);
  var over = false;
  function fin() { if (over || t !== token) return; over = true; clearTimeout(guard); done(); }
  var est = Math.max(3500, text.length * 85);
  if (!tts) { guard = setTimeout(fin, est); return; }
  var sp = spoken(text), u = new SpeechSynthesisUtterance(sp.s);
  u.lang = 'fr-FR'; u.rate = .86; u.pitch = 1.12;
  if (frVoice) u.voice = frVoice;
  u.onboundary = function (e) { if (t === token) light(sp.map(e.charIndex || 0)); };
  u.onend = fin;
  u.onerror = function () { clearTimeout(guard); guard = setTimeout(fin, est); };
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  guard = setTimeout(fin, est * 2.5 + 2500);
}
function jumpTo(k) {
  var n = -1;
  story.scenes.forEach(function (s, i) { var ti = s.tile === undefined ? i : s.tile; if (n < 0 && ti === k) n = i; });
  if (n < 0) return;
  stopAll();
  var t = ++token;
  setToggle('playing');
  if (story.audio) return playFile(t, story.scenes[n].at || 0);
  go(n, t);
}
function playFile(t, from) {
  voice.src = story.audio; voice.currentTime = from || 0;
  voice.ontimeupdate = function () {
    if (t !== token) return;
    var n = -1;
    story.scenes.forEach(function (s, k) { if (voice.currentTime >= (s.at || 0)) n = k; });
    if (n >= 0 && n !== idx) { show(n); setCaption(story.scenes[n].text); }
  };
  voice.onended = function () { finish(t); };
  voice.play().catch(function () { setToggle('paused'); });
}
function finish(t) {
  if (t !== token) return;
  clearTimeout(guard);
  caption.querySelectorAll('.w').forEach(function (w) { w.classList.remove('now'); });
  setToggle('done');
}

$('shelf').addEventListener('click', function (e) {
  var b = e.target.closest('.card'); if (!b) return;
  lastCard = b; openStory(+b.dataset.i);
});
strip.addEventListener('click', function (e) {
  var t = e.target.closest('.tile'); if (t) jumpTo(+t.dataset.k);
});
strip.addEventListener('keydown', function (e) {
  var t = e.target.closest('.tile');
  if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); jumpTo(+t.dataset.k); }
});
$('close').addEventListener('click', closeStory);
$('again').addEventListener('click', start);
toggle.addEventListener('click', function () {
  if (state === 'playing') pauseIt();
  else if (state === 'paused') resume();
  else start();
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !stage.hidden) closeStory(); });
