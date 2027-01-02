/* ---------- Comptinios ---------- */
/* Une comptine = un titre, un morceau Spotify (uri), une image (art). Pour en ajouter : une entrée dans COMPTINES. */
var gid = 0;
function crocArt() {
  var id = 'cg' + (++gid);
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Un crocodile souriant dans l’eau">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE8FF"/><stop offset="1" stop-color="#EAF8D7"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#' + id + ')"/>' +
    '<circle cx="330" cy="58" r="40" fill="#FFD23F" opacity=".25"/><circle cx="330" cy="58" r="26" fill="#FFD23F"/>' +
    '<g fill="#fff" opacity=".92"><circle cx="70" cy="56" r="16"/><circle cx="92" cy="48" r="20"/><circle cx="118" cy="58" r="14"/><rect x="54" y="58" width="76" height="14" rx="7"/></g>' +
    '<rect y="170" width="400" height="130" fill="#3E9BD8"/>' +
    '<path d="M30 182 V126 M44 184 V104 M58 182 V132 M350 186 V120 M364 188 V100" stroke="#5D8F44" stroke-width="6" stroke-linecap="round"/>' +
    '<g transform="translate(196 184)">' +
      '<path d="M-176 22 Q-136 -22 -96 -8 L-96 32Z" fill="#5E9B3A"/>' +
      '<ellipse cx="-30" cy="6" rx="112" ry="40" fill="#5E9B3A"/>' +
      '<g fill="#3F7A2A"><path d="M-110 -30 l8 -14 l8 14Z"/><path d="M-84 -34 l8 -14 l8 14Z"/><path d="M-58 -36 l8 -14 l8 14Z"/><path d="M-32 -36 l8 -14 l8 14Z"/><path d="M-6 -34 l8 -14 l8 14Z"/><path d="M18 -30 l8 -14 l8 14Z"/></g>' +
      '<path d="M54 -20 L186 -8 Q202 6 186 14 L58 14Z" fill="#6DAE45"/>' +
      '<path d="M58 16 L184 20 Q194 30 178 40 L66 42Z" fill="#6DAE45"/>' +
      '<path d="M58 14 L186 14 L184 20 L58 16Z" fill="#B3242C"/>' +
      '<path d="M70 14 l6 -10 l6 10Z M92 14 l6 -10 l6 10Z M114 14 l6 -10 l6 10Z M136 14 l6 -10 l6 10Z M158 14 l6 -10 l6 10Z" fill="#fff"/>' +
      '<path d="M82 16 l6 10 l6 -10Z M104 17 l6 10 l6 -10Z M126 18 l6 10 l6 -10Z M148 19 l6 10 l6 -10Z" fill="#fff"/>' +
      '<circle cx="78" cy="-30" r="16" fill="#fff"/><circle cx="82" cy="-30" r="7" fill="#14284B"/><circle cx="84" cy="-33" r="2.4" fill="#fff"/>' +
      '<circle cx="124" cy="-22" r="14" fill="#fff"/><circle cx="128" cy="-22" r="6" fill="#14284B"/><circle cx="130" cy="-25" r="2" fill="#fff"/>' +
      '<circle cx="176" cy="-2" r="3" fill="#3F7A2A"/>' +
    '</g>' +
    '<path d="M0 214 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V300 H0Z" fill="#3E9BD8" opacity=".9"/>' +
    '<path d="M0 232 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>' +
    '<path d="M0 270 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>' +
  '</svg>';
}
function candyArt() {
  var id = 'cc' + (++gid), bg = 'cb' + gid;
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Un gros bonbon rayé avec son papier">' +
    '<defs><linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD6E8"/><stop offset="1" stop-color="#FFF3DC"/></linearGradient>' +
    '<clipPath id="' + id + '"><circle cx="200" cy="150" r="64"/></clipPath></defs>' +
    '<rect width="400" height="300" fill="url(#' + bg + ')"/>' +
    '<g fill="#fff" opacity=".9"><path d="M60 60 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5Z"/><path d="M340 70 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4Z"/><path d="M330 236 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5Z"/><path d="M70 232 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4Z"/></g>' +
    '<ellipse cx="200" cy="246" rx="96" ry="12" fill="#14284B" opacity=".12"/>' +
    '<path d="M138 150 L72 108 Q60 150 72 192Z" fill="#FF8FB8" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M262 150 L328 108 Q340 150 328 192Z" fill="#FF8FB8" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M110 140 L82 124 M110 150 L78 150 M110 160 L82 176 M290 140 L318 124 M290 150 L322 150 M290 160 L318 176" stroke="#14284B" stroke-width="3" stroke-linecap="round" opacity=".55"/>' +
    '<circle cx="200" cy="150" r="64" fill="#FF5D8F"/>' +
    '<g clip-path="url(#' + id + ')"><g stroke="#fff" stroke-width="14" stroke-linecap="round">' +
      '<path d="M120 80 L280 220"/><path d="M96 118 L238 250"/><path d="M150 62 L300 192"/><path d="M104 178 L196 266"/><path d="M200 50 L304 150"/></g></g>' +
    '<circle cx="200" cy="150" r="64" fill="none" stroke="#14284B" stroke-width="4"/>' +
    '<path d="M162 112 Q176 96 196 92" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>' +
    '<circle cx="58" cy="196" r="16" fill="#8FD0F0" stroke="#14284B" stroke-width="3"/><circle cx="330" cy="40" r="14" fill="#FFD23F" stroke="#14284B" stroke-width="3"/>' +
  '</svg>';
}
function nightingaleArt() {
  var bg = 'nb' + (++gid);
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Un rossignol qui chante sur une branche, la nuit">' +
    '<defs><linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17284F"/><stop offset="1" stop-color="#4A4F8F"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#' + bg + ')"/>' +
    '<circle cx="320" cy="64" r="44" fill="#FFF1B8" opacity=".16"/><circle cx="320" cy="64" r="30" fill="#FFF1B8"/><circle cx="310" cy="56" r="6" fill="#F2DC8F"/><circle cx="330" cy="72" r="8" fill="#F2DC8F"/>' +
    '<g fill="#FFF3B0"><path d="M50 50 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3Z"/><path d="M130 90 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2Z"/><path d="M250 36 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3Z"/><path d="M60 150 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2Z"/></g>' +
    '<path d="M0 214 Q80 196 160 206 T320 198 T400 206" fill="none" stroke="#5B3A29" stroke-width="12" stroke-linecap="round"/>' +
    '<g fill="#3C9A4A"><ellipse cx="40" cy="198" rx="20" ry="8" transform="rotate(-30 40 198)"/><ellipse cx="86" cy="196" rx="20" ry="8" transform="rotate(25 86 196)"/><ellipse cx="300" cy="190" rx="22" ry="8" transform="rotate(-25 300 190)"/><ellipse cx="350" cy="196" rx="20" ry="8" transform="rotate(25 350 196)"/></g>' +
    '<g transform="translate(190 160)">' +
      '<path d="M-30 14 Q-90 30 -112 70 Q-70 64 -26 32Z" fill="#8A5A34" stroke="#5B3A29" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-14 38 L-14 52 M10 38 L10 52" stroke="#E8B88A" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="8" rx="48" ry="38" fill="#A8703E" stroke="#5B3A29" stroke-width="3" transform="rotate(-10)"/>' +
      '<path d="M-10 28 Q10 46 36 24 Q20 6 -10 12Z" fill="#F0D7B0"/>' +
      '<path d="M-36 6 Q-6 -16 26 8 Q4 26 -30 20Z" fill="#7A4A26" stroke="#5B3A29" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="44" cy="-24" r="24" fill="#A8703E" stroke="#5B3A29" stroke-width="3"/>' +
      '<path d="M30 -20 Q44 -2 62 -14 Q56 -4 44 4 Q34 -2 30 -20Z" fill="#F0D7B0"/>' +
      '<path d="M66 -30 L96 -40 L68 -22Z" fill="#E8A93A" stroke="#5B3A29" stroke-width="2.5" stroke-linejoin="round"/><path d="M68 -22 L94 -16 L66 -14Z" fill="#E8A93A" stroke="#5B3A29" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="-30" r="5.6" fill="#fff"/><circle cx="52" cy="-30" r="3" fill="#14284B"/>' +
    '</g>' +
    '<g fill="#FFF3B0" stroke="#FFF3B0" stroke-width="3"><g transform="translate(300 134)"><ellipse rx="8" ry="6" transform="rotate(-20)" stroke="none"/><path d="M7 -2 V-26 Q18 -22 16 -12" fill="none" stroke-linecap="round"/></g>' +
    '<g transform="translate(338 168)" fill="#FFC93C" stroke="#FFC93C"><ellipse rx="7" ry="5" transform="rotate(-20)" stroke="none"/><path d="M6 -2 V-22 Q16 -18 15 -10" fill="none" stroke-linecap="round"/></g>' +
    '<g transform="translate(272 96)" fill="#fff" stroke="#fff"><ellipse rx="7" ry="5" transform="rotate(-20)" stroke="none"/><path d="M6 -2 V-22 Q16 -18 15 -10" fill="none" stroke-linecap="round"/></g></g>' +
  '</svg>';
}
function wolfArt() {
  var bg = 'wb' + (++gid);
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Un loup gris dans la forêt, sous la lune">' +
    '<defs><linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2B55"/><stop offset="1" stop-color="#3F5F7F"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#' + bg + ')"/>' +
    '<circle cx="320" cy="62" r="44" fill="#FFF1B8" opacity=".16"/><circle cx="320" cy="62" r="30" fill="#FFF1B8"/>' +
    '<g fill="#FFF3B0"><path d="M60 46 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3Z"/><path d="M160 80 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2Z"/><path d="M250 30 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2Z"/></g>' +
    '<g fill="#1F4D3A"><path d="M30 230 L66 110 L102 230Z"/><path d="M90 230 L120 140 L150 230Z"/><path d="M290 230 L326 100 L362 230Z"/><path d="M350 230 L376 150 L402 230Z"/></g>' +
    '<g fill="#14352A"><path d="M-10 240 L22 150 L54 240Z"/><path d="M240 240 L268 160 L296 240Z"/></g>' +
    '<rect y="224" width="400" height="76" fill="#2B7A4B"/><ellipse cx="200" cy="250" rx="190" ry="14" fill="#fff" opacity=".12"/>' +
    '<g transform="translate(200 190)">' +
      '<path d="M-96 36 Q-150 20 -140 -26 Q-120 -4 -90 6Z" fill="#7C8794" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="-30" cy="14" rx="76" ry="40" fill="#8E99A6" stroke="#14284B" stroke-width="3"/>' +
      '<path d="M-60 50 L-60 72 M-24 52 L-24 72 M18 52 L18 72 M52 46 L52 72" stroke="#6B7582" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M-6 6 Q30 -6 52 -22 L70 4 Q34 36 -6 40Z" fill="#8E99A6" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="58" cy="-34" r="34" fill="#8E99A6" stroke="#14284B" stroke-width="3"/>' +
      '<path d="M34 -56 L38 -92 L62 -64Z" fill="#8E99A6" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M42 -62 L42 -80 L54 -66Z" fill="#E8A6B0"/>' +
      '<path d="M66 -62 L92 -90 L92 -54Z" fill="#8E99A6" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M78 -62 L88 -78 L88 -60Z" fill="#E8A6B0"/>' +
      '<path d="M62 -24 Q100 -26 112 -12 Q112 8 88 10 Q66 8 58 -4Z" fill="#C9D0D8" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="112" cy="-12" rx="8" ry="6" fill="#14284B"/>' +
      '<path d="M70 4 Q92 14 106 4" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M82 6 l4 8 l4 -8Z" fill="#fff"/>' +
      '<circle cx="62" cy="-44" r="7" fill="#FFE08A"/><ellipse cx="64" cy="-44" rx="2.6" ry="5.4" fill="#14284B"/>' +
    '</g>' +
  '</svg>';
}
function boatArt() {
  var bg = 'bb' + (++gid);
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Un petit bateau à voile sur l’eau">' +
    '<defs><linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE8FF"/><stop offset="1" stop-color="#EAF8FF"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#' + bg + ')"/>' +
    '<circle cx="330" cy="58" r="40" fill="#FFD23F" opacity=".25"/><circle cx="330" cy="58" r="26" fill="#FFD23F"/>' +
    '<g fill="#fff" opacity=".92"><circle cx="70" cy="56" r="16"/><circle cx="92" cy="48" r="20"/><circle cx="118" cy="58" r="14"/><rect x="54" y="58" width="76" height="14" rx="7"/></g>' +
    '<rect y="180" width="400" height="120" fill="#3E9BD8"/>' +
    '<g transform="translate(200 186)">' +
      '<path d="M0 -120 V0" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M6 -112 Q60 -70 64 -14 H6Z" fill="#fff" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M-6 -96 Q-46 -60 -52 -14 H-6Z" fill="#FF6B4A" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M0 -120 l26 10 l-26 10Z" fill="#E63946" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-92 0 H92 L66 40 H-66Z" fill="#C7772F" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M-80 12 H80" stroke="#F0B26B" stroke-width="5" opacity=".8"/>' +
      '<circle cx="-30" cy="22" r="7" fill="#FFE08A" stroke="#14284B" stroke-width="3"/><circle cx="0" cy="22" r="7" fill="#FFE08A" stroke="#14284B" stroke-width="3"/><circle cx="30" cy="22" r="7" fill="#FFE08A" stroke="#14284B" stroke-width="3"/>' +
    '</g>' +
    '<path d="M0 214 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V300 H0Z" fill="#3E9BD8" opacity=".95"/>' +
    '<path d="M0 232 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>' +
    '<path d="M0 270 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>' +
  '</svg>';
}
function houseArt() {
  var bg = 'hb' + (++gid);
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Une petite maison avec un jardin">' +
    '<defs><linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE8FF"/><stop offset="1" stop-color="#EAF8D7"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#' + bg + ')"/>' +
    '<circle cx="334" cy="54" r="38" fill="#FFD23F" opacity=".25"/><circle cx="334" cy="54" r="25" fill="#FFD23F"/>' +
    '<g fill="#fff" opacity=".92"><circle cx="60" cy="52" r="15"/><circle cx="82" cy="44" r="19"/><circle cx="108" cy="54" r="13"/><rect x="46" y="54" width="74" height="13" rx="6"/></g>' +
    '<path d="M0 232 Q100 210 200 228 T400 220 V300 H0Z" fill="#6DBB5A"/><path d="M0 262 Q120 244 230 260 T400 254 V300 H0Z" fill="#4FA84A"/>' +
    '<rect x="258" y="56" width="24" height="56" fill="#B5523B" stroke="#14284B" stroke-width="4"/><path d="M270 44 q-6 -14 6 -22 q-10 -4 -2 -16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>' +
    '<rect x="98" y="120" width="204" height="120" fill="#FFE2A8" stroke="#14284B" stroke-width="5"/>' +
    '<path d="M80 124 L200 50 L320 124Z" fill="#E4572E" stroke="#14284B" stroke-width="5" stroke-linejoin="round"/>' +
    '<rect x="176" y="170" width="48" height="70" rx="6" fill="#8A5A2B" stroke="#14284B" stroke-width="4"/><circle cx="212" cy="206" r="4" fill="#FFD23F"/>' +
    '<rect x="118" y="146" width="44" height="40" fill="#CFEFFF" stroke="#14284B" stroke-width="4"/><path d="M140 146 V186 M118 166 H162" stroke="#14284B" stroke-width="3"/>' +
    '<rect x="238" y="146" width="44" height="40" fill="#CFEFFF" stroke="#14284B" stroke-width="4"/><path d="M260 146 V186 M238 166 H282" stroke="#14284B" stroke-width="3"/>' +
    '<circle cx="200" cy="108" r="14" fill="#CFEFFF" stroke="#14284B" stroke-width="4"/>' +
    '<g><circle cx="56" cy="252" r="8" fill="#FF6B9E"/><circle cx="76" cy="258" r="8" fill="#FFD23F"/><circle cx="340" cy="254" r="8" fill="#FF6B9E"/><circle cx="360" cy="260" r="8" fill="#FFD23F"/><path d="M56 260 V276 M76 266 V280 M340 262 V278 M360 268 V282" stroke="#3C9A4A" stroke-width="4"/></g>' +
  '</svg>';
}
function santaArt() {
  var bg = 'sb' + (++gid), snow = '';
  [[40, 50], [110, 120], [70, 200], [330, 60], [360, 150], [300, 220], [200, 30], [150, 260], [250, 270]].forEach(function (f) {
    snow += '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="5" fill="#fff"/>';
  });
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Le père Noël">' +
    '<defs><linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17284F"/><stop offset="1" stop-color="#3D5A9E"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#' + bg + ')"/>' + snow +
    '<path d="M0 262 Q100 240 200 258 T400 248 V300 H0Z" fill="#fff"/>' +
    '<path d="M110 300 Q112 214 200 206 Q288 214 290 300Z" fill="#D7263D" stroke="#14284B" stroke-width="4"/>' +
    '<rect x="110" y="262" width="180" height="16" fill="#14284B"/><rect x="184" y="260" width="32" height="20" rx="3" fill="#FFD23F" stroke="#14284B" stroke-width="3"/>' +
    '<path d="M110 232 Q200 214 290 232 V248 Q200 232 110 248Z" fill="#fff" stroke="#14284B" stroke-width="3"/>' +
    '<circle cx="200" cy="138" r="56" fill="#F6C9A4" stroke="#14284B" stroke-width="4"/>' +
    '<path d="M138 150 Q136 226 200 232 Q264 226 262 150 Q244 184 200 184 Q156 184 138 150Z" fill="#fff" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M168 158 Q200 172 232 158 Q214 150 200 156 Q186 150 168 158Z" fill="#fff" stroke="#14284B" stroke-width="3"/>' +
    '<circle cx="176" cy="126" r="5" fill="#14284B"/><circle cx="224" cy="126" r="5" fill="#14284B"/><circle cx="178" cy="124" r="1.6" fill="#fff"/><circle cx="226" cy="124" r="1.6" fill="#fff"/>' +
    '<circle cx="200" cy="142" r="10" fill="#F08A7E" stroke="#14284B" stroke-width="3"/><circle cx="162" cy="146" r="9" fill="#F08A7E" opacity=".6"/><circle cx="238" cy="146" r="9" fill="#F08A7E" opacity=".6"/>' +
    '<path d="M186 164 Q200 174 214 164" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M150 102 Q152 52 206 48 Q254 52 250 102 Q200 90 150 102Z" fill="#D7263D" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M140 104 Q200 86 260 104 V122 Q200 108 140 122Z" fill="#fff" stroke="#14284B" stroke-width="4"/>' +
    '<circle cx="250" cy="52" r="14" fill="#fff" stroke="#14284B" stroke-width="4"/>' +
  '</svg>';
}
function cabbageArt() {
  var bg = 'kb' + (++gid), rows = '';
  [[60, 244], [130, 256], [270, 256], [340, 244]].forEach(function (c) {
    rows += '<g transform="translate(' + c[0] + ' ' + c[1] + ')"><ellipse cx="0" cy="6" rx="26" ry="8" fill="#14284B" opacity=".12"/><circle cx="0" cy="-8" r="22" fill="#7FCB6A" stroke="#14284B" stroke-width="3"/><path d="M-14 -10 Q0 -30 14 -10" fill="none" stroke="#4FA84A" stroke-width="3"/></g>';
  });
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Un gros chou dans un jardin">' +
    '<defs><linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE8FF"/><stop offset="1" stop-color="#EAF8D7"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#' + bg + ')"/>' +
    '<circle cx="334" cy="52" r="38" fill="#FFD23F" opacity=".25"/><circle cx="334" cy="52" r="25" fill="#FFD23F"/>' +
    '<g fill="#fff" opacity=".92"><circle cx="62" cy="50" r="15"/><circle cx="84" cy="42" r="19"/><circle cx="110" cy="52" r="13"/><rect x="48" y="52" width="74" height="13" rx="6"/></g>' +
    '<path d="M0 176 H400" stroke="#8A5A2B" stroke-width="6"/><path d="M20 176 V130 M70 176 V126 M120 176 V130 M170 176 V126 M230 176 V126 M280 176 V130 M330 176 V126 M380 176 V130" stroke="#C7772F" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M0 200 Q100 184 200 198 T400 192 V300 H0Z" fill="#8A5A2B"/><path d="M0 200 Q100 184 200 198 T400 192" fill="none" stroke="#6B4423" stroke-width="4"/>' +
    '<path d="M0 230 H400 M0 262 H400" stroke="#6B4423" stroke-width="3" opacity=".6"/>' + rows +
    '<g transform="translate(200 214)"><ellipse cx="0" cy="54" rx="92" ry="12" fill="#14284B" opacity=".18"/>' +
      '<path d="M-96 20 Q-124 -26 -70 -34 Q-80 -70 -30 -66 Q-16 -102 30 -84 Q76 -96 86 -52 Q130 -30 96 20 Q60 64 0 60 Q-60 64 -96 20Z" fill="#5FB24F" stroke="#14284B" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M-70 10 Q-80 -20 -52 -36 M70 10 Q84 -20 58 -38" fill="none" stroke="#3E8A3A" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="0" cy="-2" r="52" fill="#9ADB7E" stroke="#14284B" stroke-width="4"/>' +
      '<path d="M-36 -24 Q0 -58 36 -24 M-44 -2 Q0 -46 44 -2 M-36 22 Q0 -28 36 22" fill="none" stroke="#5FB24F" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M0 -50 V46" stroke="#5FB24F" stroke-width="3"/>' +
      '<circle cx="-16" cy="-6" r="6" fill="#fff" stroke="#14284B" stroke-width="2.5"/><circle cx="16" cy="-6" r="6" fill="#fff" stroke="#14284B" stroke-width="2.5"/><circle cx="-15" cy="-5" r="2.6" fill="#14284B"/><circle cx="17" cy="-5" r="2.6" fill="#14284B"/>' +
      '<path d="M-10 12 Q0 22 10 12" fill="none" stroke="#14284B" stroke-width="3" stroke-linecap="round"/></g>' +
  '</svg>';
}
var COMPTINES = [
  { title: 'Ah ! les crocodiles', uri: 'spotify:track:5jjltOC5Jzto54fcojObdK', art: crocArt },
  { title: 'Ah ! vous dirai-je, maman', uri: 'spotify:track:79dF82cCKxxrO7I05CykxP', art: candyArt },
  { title: 'À la claire fontaine', uri: 'spotify:track:4aDwh1E15pW1nXRxbvXqHY', art: nightingaleArt },
  { title: 'Promenons-nous dans les bois', uri: 'spotify:track:5TdhU3fiZbC247YwqFTlAQ', art: wolfArt },
  { title: 'Il était un petit navire', uri: 'spotify:track:6N5BlSQmZqSbHO1pZHannY', art: boatArt },
  { title: 'Pirouette, cacahuète', uri: 'spotify:track:5AeHE6rUHab63SHR5w6Xme', art: houseArt },
  { title: 'Petit papa Noël', uri: 'spotify:track:5FHMtswRpmTObVb9wnZWga', art: santaArt },
  { title: 'Savez-vous planter les choux', uri: 'spotify:track:1DyXba2QoJgfbGE4yQMoIc', art: cabbageArt }
];

var $ = function (id) { return document.getElementById(id); };
var shelf = $('shelf'), stage = $('stage'), art = $('art'), fill = $('fill'), bar = $('bar'), note = $('note'), toggle = $('toggle');
var ctrl = null, current = -1, dur = 0, pos = 0, paused = true, stamp = 0, lastCard = null;

COMPTINES.forEach(function (c, i) {
  var li = document.createElement('li');
  li.innerHTML = '<button class="card" type="button" data-i="' + i + '"><span class="pic">' + c.art() + '</span>' +
    '<span class="meta"><h2></h2><span class="chip">Écouter</span></span></button>';
  li.querySelector('h2').textContent = c.title;
  shelf.appendChild(li);
});

function fmt(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
function render() {
  var p = pos;
  if (!paused && stamp) p = Math.min(dur || pos, pos + (performance.now() - stamp) / 1000);
  var ratio = dur > 0 ? Math.min(1, p / dur) : 0;
  fill.style.width = (ratio * 100).toFixed(2) + '%';
  bar.setAttribute('aria-valuenow', Math.round(ratio * 100));
  $('elapsed').textContent = fmt(p);
  $('remain').textContent = '−' + fmt(dur - p);
}
function setLabel() {
  var done = dur > 0 && pos >= dur - 0.5;
  toggle.textContent = !paused ? 'Pause' : done ? 'Réécouter' : pos > 0 ? 'Reprendre' : 'Écouter';
}
(function loop() { if (current >= 0 && !paused) render(); requestAnimationFrame(loop); })();

function onUpdate(e) {
  if (current < 0 || !e || !e.data) return;
  var d = e.data;
  dur = (d.duration || 0) / 1000; pos = (d.position || 0) / 1000; paused = !!d.isPaused; stamp = performance.now();
  note.textContent = dur > 0 && dur <= 31 ? 'Aperçu de 30 secondes. Connecte-toi à Spotify dans le lecteur en bas de l’écran pour entendre la comptine en entier.' : '';
  render(); setLabel();
}

window.onSpotifyIframeApiReady = function (IFrameAPI) {
  IFrameAPI.createController($('embed'), { uri: COMPTINES[0].uri, width: '100%', height: 80 }, function (c) {
    ctrl = c;
    c.addListener('playback_update', onUpdate);
  });
};

function openComptine(i) {
  current = i; dur = 0; pos = 0; paused = true; stamp = 0;
  $('stTitle').textContent = COMPTINES[i].title;
  art.innerHTML = COMPTINES[i].art();
  note.textContent = ctrl ? '' : 'Le lecteur Spotify se charge… Touche « Écouter » dans un instant.';
  render(); setLabel();
  stage.hidden = false; document.body.style.overflow = 'hidden'; stage.scrollTop = 0;
  if (ctrl) { ctrl.loadUri(COMPTINES[i].uri); ctrl.play(); }
  toggle.focus();
}
function closeComptine() {
  if (ctrl) ctrl.pause();
  current = -1; stage.hidden = true; document.body.style.overflow = '';
  if (lastCard) lastCard.focus();
}
shelf.addEventListener('click', function (e) {
  var b = e.target.closest('.card'); if (!b) return;
  lastCard = b; openComptine(+b.dataset.i);
});
toggle.addEventListener('click', function () {
  if (!ctrl) { note.textContent = 'Le lecteur Spotify n’est pas encore prêt. Vérifie la connexion internet.'; return; }
  if (paused && dur > 0 && pos >= dur - 0.5) { ctrl.seek(0); }
  ctrl.togglePlay();
});
$('close').addEventListener('click', closeComptine);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !stage.hidden) closeComptine(); });
setTimeout(function () { if (!ctrl) { $('embed').textContent = 'Le lecteur Spotify ne s’est pas chargé. Vérifie la connexion internet.'; } }, 8000);
