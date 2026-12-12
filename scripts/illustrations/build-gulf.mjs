// Builds the يَنبوع Gulf illustrations (NAB-169) into public/illustrations/*.svg.
// Flat vector characters in Gulf dress: men in thobe, ghutra and agal; women in abaya and shayla;
// children in a thobe or a dress. One set of drawing functions keeps every scene consistent.
//
//   node scripts/illustrations/build-gulf.mjs
//
// The SVGs carry their own colours (from docs/design-system/tokens.json) and no background,
// so they sit on any section in light or dark mode; each scene draws a soft backdrop of its own.

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public', 'illustrations');

const C = {
  teal: '#157a68',
  tealMid: '#1a8f7a',
  tealSoft: '#7dd3c8',
  tealPale: '#a8f0e6',
  gold: '#e8a435',
  goldSoft: '#f5c97d',
  goldPale: '#ffefc4',
  ink: '#173b36',
  thobe: '#fbfbf7',
  thobeLine: '#c9d3d0',
  abaya: '#1f2430',
  abayaFold: '#2f3646',
  shayla: '#2a3142',
  shaylaRose: '#6b3b4b',
  agal: '#1b1b1d',
  shemaghRed: '#c0392b',
  hair: '#2b1d16',
  mouth: '#7a3b2e',
  blush: '#e8836f',
  wood: '#d9a86c',
  woodDark: '#b98549',
  paper: '#fffdf6',
  sand: '#f3e3c3',
  shadow: '#0f2d45',
};

const SKIN = { a: '#c68b62', b: '#d9a07a', c: '#b97d56', d: '#e2b48d' };
const FONT = "Tahoma, 'Segoe UI', 'Noto Sans Arabic', Arial, sans-serif";

const g = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;

// ---------- faces ----------

function face(skin, { beard = false, lashes = false } = {}) {
  const nose = '#00000022';
  return `
    <ellipse cx="0" cy="-48" rx="26" ry="31" fill="${skin}"/>
    ${beard ? `<path d="M-24 -46 Q-23 -18 0 -15 Q23 -18 24 -46 Q19 -28 0 -26 Q-19 -28 -24 -46Z" fill="${C.hair}"/>
               <path d="M-10 -36 Q0 -41 10 -36 Q0 -33 -10 -36Z" fill="${C.hair}"/>` : ''}
    <ellipse cx="-10" cy="-51" rx="3.2" ry="3.8" fill="${C.ink}"/>
    <ellipse cx="10" cy="-51" rx="3.2" ry="3.8" fill="${C.ink}"/>
    ${lashes ? `<path d="M-14 -55 l-3 -2 M14 -55 l3 -2" stroke="${C.ink}" stroke-width="1.6" stroke-linecap="round"/>` : ''}
    <path d="M-16 -60 q6 -4 12 -1 M4 -61 q6 -3 12 1" stroke="${C.hair}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M1 -47 q3 6 -2 8" stroke="${nose}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="-15" cy="-40" r="5" fill="${C.blush}" opacity=".3"/>
    <circle cx="15" cy="-40" r="5" fill="${C.blush}" opacity=".3"/>
    <path d="${beard ? 'M-6 -31 q6 4 12 0' : 'M-8 -33 q8 7 16 0'}" stroke="${beard ? '#f0d6c8' : C.mouth}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
}

// ---------- heads ----------

/** Ghutra and agal. `red` = the red-and-white shemagh, otherwise plain white. */
function ghutraHead(skin, red) {
  const cloth = red ? 'url(#shemagh)' : C.thobe;
  return `
    <path d="M-36 -78 Q0 -106 36 -78 L46 -22 Q52 8 58 40 L30 40 Q26 10 20 -6 L-20 -6 Q-26 10 -30 40 L-58 40 Q-52 8 -46 -22Z" fill="${cloth}" stroke="${C.thobeLine}" stroke-width="2"/>
    <rect x="-9" y="-22" width="18" height="24" fill="${skin}"/>
    ${face(skin, { beard: true })}
    <path d="M-35 -70 Q0 -108 35 -70 L34 -28 Q31 -8 22 -2 L25 -42 Q23 -67 0 -69 Q-23 -67 -25 -42 L-22 -2 Q-31 -8 -34 -28Z" fill="${cloth}" stroke="${C.thobeLine}" stroke-width="2"/>
    <ellipse cx="0" cy="-80" rx="29" ry="7" fill="none" stroke="${C.agal}" stroke-width="4.5"/>
    <ellipse cx="0" cy="-74" rx="31" ry="7" fill="none" stroke="${C.agal}" stroke-width="4.5"/>`;
}

/** Shayla wrapped around the face, falling over the shoulders. */
function shaylaHead(skin, color = C.shayla) {
  return `
    <path d="M-34 -62 Q-38 -100 0 -101 Q38 -100 34 -62 Q44 -20 42 22 L-42 22 Q-44 -20 -34 -62Z" fill="${color}"/>
    ${face(skin, { lashes: true })}
    <path d="M-33 -64 Q0 -108 33 -64 Q38 -32 27 -14 Q23 -40 21 -54 Q13 -71 0 -71 Q-13 -71 -21 -54 Q-23 -40 -27 -14 Q-38 -32 -33 -64Z" fill="${color}"/>
    <path d="M-27 -20 Q0 -2 27 -20 L29 -6 Q0 14 -29 -6Z" fill="${color}"/>`;
}

function boyHead(skin) {
  return `
    <rect x="-8" y="-20" width="16" height="22" fill="${skin}"/>
    ${face(skin)}
    <path d="M-27 -52 Q-28 -86 0 -86 Q28 -86 27 -52 Q22 -70 0 -71 Q-22 -70 -27 -52Z" fill="${C.hair}"/>`;
}

function girlHead(skin) {
  return `
    <path d="M24 -70 Q52 -64 48 -20 Q44 -6 36 2 Q40 -30 26 -52Z" fill="${C.hair}"/>
    <circle cx="34" cy="-66" r="6" fill="${C.gold}"/>
    <rect x="-8" y="-20" width="16" height="22" fill="${skin}"/>
    ${face(skin, { lashes: true })}
    <path d="M-28 -46 Q-32 -86 0 -86 Q32 -86 28 -46 Q24 -68 6 -70 Q-10 -62 -26 -60Z" fill="${C.hair}"/>`;
}

// ---------- bodies ----------

function thobeBody({ height = 250, color = C.thobe, line = C.thobeLine, collar = true } = {}) {
  return `
    <path d="M-50 4 Q-58 8 -62 40 L-70 ${height} Q0 ${height + 12} 70 ${height} L62 40 Q58 8 50 4 Q0 -6 -50 4Z" fill="${color}" stroke="${line}" stroke-width="2"/>
    ${collar ? `<path d="M0 4 V72" stroke="${line}" stroke-width="2"/>
    <circle cx="0" cy="22" r="2.2" fill="${line}"/><circle cx="0" cy="38" r="2.2" fill="${line}"/><circle cx="0" cy="54" r="2.2" fill="${line}"/>
    <path d="M-12 2 Q0 9 12 2" stroke="${line}" stroke-width="2" fill="none"/>` : ''}`;
}

function abayaBody({ height = 252 } = {}) {
  return `
    <path d="M-46 4 Q-56 8 -60 40 L-68 ${height} Q0 ${height + 12} 68 ${height} L60 40 Q56 8 46 4 Q0 -4 -46 4Z" fill="${C.abaya}"/>
    <path d="M-8 14 L-14 ${height + 4} L14 ${height + 4} L8 14Z" fill="${C.abayaFold}"/>
    <path d="M-14 ${height - 2} L14 ${height - 2}" stroke="${C.gold}" stroke-width="3"/>`;
}

function dressBody(color) {
  return `<path d="M-38 4 Q-48 10 -50 40 L-66 200 Q0 214 66 200 L50 40 Q48 10 38 4 Q0 -4 -38 4Z" fill="${color}"/>
    <path d="M-60 180 Q0 194 60 180" stroke="#ffffff" stroke-width="4" opacity=".5" fill="none"/>`;
}

// ---------- arms (x mirrored by `side`: -1 = left of the figure on screen) ----------

const sleeve = (fill, line, d) => `<path d="${d}" fill="${fill}" ${line ? `stroke="${line}" stroke-width="2"` : ''}/>`;
const mirror = (side, inner) => (side === 1 ? inner : `<g transform="scale(-1 1)">${inner}</g>`);

function armDown(side, fill, line, skin) {
  return mirror(side, `${sleeve(fill, line, 'M56 18 Q72 80 66 142 L48 142 Q50 80 44 40Z')}<circle cx="57" cy="148" r="9" fill="${skin}"/>`);
}

function armWave(side, fill, line, skin) {
  return mirror(side, `${sleeve(fill, line, 'M44 14 Q72 -6 80 -48 L62 -54 Q58 -16 36 4Z')}<circle cx="72" cy="-58" r="10" fill="${skin}"/>
    <path d="M64 -70 l-4 -8 M72 -72 l0 -9 M80 -70 l4 -8" stroke="${skin}" stroke-width="4" stroke-linecap="round"/>`);
}

function armPoint(side, fill, line, skin) {
  return mirror(side, `${sleeve(fill, line, 'M46 16 Q82 -4 104 -34 L92 -46 Q70 -18 38 2Z')}<circle cx="100" cy="-42" r="9" fill="${skin}"/>
    <path d="M104 -46 L132 -84" stroke="${C.woodDark}" stroke-width="4" stroke-linecap="round"/>`);
}

/** Both forearms in front of the chest, holding something drawn by `held` (centred on 0, 96). */
function armsHolding(fill, line, skin, held) {
  return `
    ${sleeve(fill, line, 'M-56 18 Q-70 60 -40 104 L-24 94 Q-48 62 -42 36Z')}
    ${sleeve(fill, line, 'M56 18 Q70 60 40 104 L24 94 Q48 62 42 36Z')}
    ${held}
    <circle cx="-30" cy="102" r="9" fill="${skin}"/><circle cx="30" cy="102" r="9" fill="${skin}"/>`;
}

const book = (color = C.teal) => `
  <g transform="translate(-26 70) rotate(-6)">
    <rect width="52" height="62" rx="5" fill="${color}"/><rect x="6" y="6" width="40" height="50" rx="3" fill="#ffffff" opacity=".18"/>
    <text x="26" y="42" font-family="${FONT}" font-size="24" font-weight="700" fill="#ffffff" text-anchor="middle">أ</text>
  </g>`;

const tablet = () => `
  <g transform="translate(-30 66) rotate(4)">
    <rect width="60" height="44" rx="6" fill="#2d3e50"/><rect x="5" y="5" width="50" height="34" rx="3" fill="${C.tealPale}"/>
    <path d="M18 22 l7 7 l14 -14" stroke="${C.teal}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;

const phone = () => `
  <g transform="translate(-14 68) rotate(-8)">
    <rect width="30" height="52" rx="6" fill="#2d3e50"/><rect x="3" y="6" width="24" height="38" rx="3" fill="${C.tealPale}"/>
    <circle cx="15" cy="25" r="7" fill="${C.gold}"/>
  </g>`;

const feet = (color = '#6b4a35', y = 256) => `<ellipse cx="-24" cy="${y}" rx="16" ry="6" fill="${color}"/><ellipse cx="24" cy="${y}" rx="16" ry="6" fill="${color}"/>`;
const groundShadow = (y = 262, w = 86) => `<ellipse cx="0" cy="${y}" rx="${w}" ry="10" fill="${C.shadow}" opacity=".12"/>`;

// ---------- characters ----------

function woman({ skin = SKIN.b, pose = 'tablet', shayla = C.shayla } = {}) {
  const arms = {
    tablet: armsHolding(C.abaya, null, skin, tablet()),
    wave: armDown(-1, C.abaya, null, skin) + armWave(1, C.abaya, null, skin),
    point: armDown(1, C.abaya, null, skin) + armPoint(-1, C.abaya, null, skin),
    phone: armsHolding(C.abaya, null, skin, phone()),
    book: armsHolding(C.abaya, null, skin, book(C.gold)),
    down: armDown(1, C.abaya, null, skin) + armDown(-1, C.abaya, null, skin),
  }[pose];
  return `${groundShadow()}${abayaBody()}${feet('#3a2a22')}${arms}${shaylaHead(skin, shayla)}`;
}

function boy({ skin = SKIN.d, pose = 'down' } = {}) {
  const arms = {
    down: armDown(1, C.thobe, C.thobeLine, skin) + armDown(-1, C.thobe, C.thobeLine, skin),
    wave: armDown(-1, C.thobe, C.thobeLine, skin) + armWave(1, C.thobe, C.thobeLine, skin),
    // Behind a table: only the raised hand shows.
    waveOnly: armWave(1, C.thobe, C.thobeLine, skin),
    book: armsHolding(C.thobe, C.thobeLine, skin, book(C.gold)),
  }[pose];
  return `${groundShadow()}${thobeBody()}${feet()}${arms}${boyHead(skin)}`;
}

function girl({ skin = SKIN.b, dress = '#f29bb2', pose = 'down' } = {}) {
  const arms = {
    down: armDown(1, dress, null, skin) + armDown(-1, dress, null, skin),
    wave: armDown(-1, dress, null, skin) + armWave(1, dress, null, skin),
  }[pose];
  return `${groundShadow(214, 70)}${dressBody(dress)}${feet('#b85c7a', 208)}${arms}${girlHead(skin)}`;
}

// Men: the body first, then the whole ghutra head, so the cloth falls over the shoulders.
function manFigure(opts) {
  const { skin = SKIN.a, red = true, pose = 'book' } = opts ?? {};
  const arms = {
    book: armsHolding(C.thobe, C.thobeLine, skin, book()),
    point: armDown(1, C.thobe, C.thobeLine, skin) + armPoint(-1, C.thobe, C.thobeLine, skin),
    wave: armDown(-1, C.thobe, C.thobeLine, skin) + armWave(1, C.thobe, C.thobeLine, skin),
    phone: armsHolding(C.thobe, C.thobeLine, skin, phone()),
    down: armDown(1, C.thobe, C.thobeLine, skin) + armDown(-1, C.thobe, C.thobeLine, skin),
  }[pose];
  return `${groundShadow()}${thobeBody()}${feet()}${ghutraHead(skin, red)}${arms}`;
}

// ---------- scenery ----------

const star8 = (x, y, r, fill, opacity = 1) =>
  `<g transform="translate(${x} ${y})" opacity="${opacity}"><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="${fill}"/><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="${fill}" transform="rotate(45)"/></g>`;

function palm(x, y, s, color, opacity = 1) {
  return g(x, y, s, `<g opacity="${opacity}">
    <path d="M-4 0 Q-10 -60 2 -120 L10 -118 Q0 -60 6 0Z" fill="${color}"/>
    <path d="M4 -118 Q-30 -140 -62 -120 Q-30 -128 4 -112Z" fill="${color}"/>
    <path d="M4 -118 Q38 -142 70 -118 Q36 -126 4 -112Z" fill="${color}"/>
    <path d="M4 -120 Q-14 -160 -44 -168 Q-14 -150 0 -116Z" fill="${color}"/>
    <path d="M4 -120 Q24 -160 54 -164 Q24 -148 8 -116Z" fill="${color}"/>
    <path d="M4 -118 Q-36 -112 -54 -84 Q-30 -104 2 -112Z" fill="${color}"/>
    <path d="M6 -118 Q44 -110 60 -82 Q36 -102 6 -112Z" fill="${color}"/>
  </g>`);
}

/** A Gulf arch (as in old Najdi and Emirati doorways), with a palm and the sun inside. */
function archWindow(x, y, w, h) {
  const r = w / 2;
  return `
    <path d="M${x} ${y + h} V${y + r} Q${x} ${y} ${x + r} ${y - r * 0.15} Q${x + w} ${y} ${x + w} ${y + r} V${y + h}Z" fill="#ffffff" opacity=".35"/>
    <path d="M${x + 14} ${y + h} V${y + r + 6} Q${x + 14} ${y + 16} ${x + r} ${y + 4} Q${x + w - 14} ${y + 16} ${x + w - 14} ${y + r + 6} V${y + h}" fill="none" stroke="#ffffff" stroke-width="4" opacity=".55"/>
    <circle cx="${x + w * 0.68}" cy="${y + r * 0.9}" r="${w * 0.09}" fill="${C.goldSoft}" opacity=".9"/>
    ${palm(x + w * 0.36, y + h, w / 260, C.teal, 0.45)}
    <path d="M${x + 14} ${y + h - 18} Q${x + r} ${y + h - 40} ${x + w - 14} ${y + h - 18} V${y + h} H${x + 14}Z" fill="${C.sand}" opacity=".7"/>`;
}

const defs = `<defs>
  <pattern id="shemagh" width="9" height="9" patternUnits="userSpaceOnUse">
    <rect width="9" height="9" fill="#ffffff"/>
    <path d="M0 4.5h9M4.5 0v9" stroke="${C.shemaghRed}" stroke-width="1.8"/>
    <rect x="3.2" y="3.2" width="2.6" height="2.6" fill="${C.shemaghRed}"/>
  </pattern>
</defs>`;

const svg = (w, h, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title>${defs}${body}</svg>\n`;

const blob = (cx, cy, rx, ry, fill, opacity) =>
  `<path d="M${cx - rx} ${cy} C${cx - rx} ${cy - ry * 1.1} ${cx - rx * 0.2} ${cy - ry} ${cx + rx * 0.1} ${cy - ry} C${cx + rx * 0.9} ${cy - ry} ${cx + rx} ${cy - ry * 0.4} ${cx + rx} ${cy} C${cx + rx} ${cy + ry * 0.8} ${cx + rx * 0.4} ${cy + ry} ${cx - rx * 0.1} ${cy + ry} C${cx - rx * 0.8} ${cy + ry} ${cx - rx} ${cy + ry * 0.6} ${cx - rx} ${cy}Z" fill="${fill}" opacity="${opacity}"/>`;

// ---------- scenes ----------

const scenes = {
  // Hero: a teacher in abaya and shayla and a boy in a thobe learning the first letters at a table.
  'hero-gulf': svg(640, 480, 'معلمة تعلّم طفلًا الحروف العربية', `
    ${archWindow(150, 70, 340, 330)}
    ${star8(70, 90, 12, C.goldSoft, 0.9)}${star8(585, 70, 9, '#ffffff', 0.7)}${star8(600, 300, 7, C.goldSoft, 0.8)}
    ${g(460, 250, 1.05, woman({ pose: 'book', skin: SKIN.b }))}
    ${g(200, 292, 0.78, boy({ pose: 'waveOnly', skin: SKIN.d }))}
    <g>
      <path d="M70 352 H570 Q586 352 586 368 V384 H54 V368 Q54 352 70 352Z" fill="${C.wood}"/>
      <rect x="54" y="384" width="532" height="14" fill="${C.woodDark}"/>
      <rect x="100" y="398" width="18" height="80" fill="${C.woodDark}"/><rect x="522" y="398" width="18" height="80" fill="${C.woodDark}"/>
    </g>
    <g transform="translate(250 312)">
      <path d="M0 40 L70 28 L70 -8 L0 4Z" fill="${C.paper}" stroke="${C.thobeLine}" stroke-width="2"/>
      <path d="M140 40 L70 28 L70 -8 L140 4Z" fill="${C.paper}" stroke="${C.thobeLine}" stroke-width="2"/>
      <text x="36" y="26" font-family="${FONT}" font-size="22" font-weight="700" fill="${C.teal}" text-anchor="middle">أ ب</text>
      <text x="106" y="26" font-family="${FONT}" font-size="22" font-weight="700" fill="${C.gold}" text-anchor="middle">ت ث</text>
    </g>
    <g transform="translate(420 330) rotate(-20)"><rect width="56" height="8" rx="3" fill="${C.gold}"/><path d="M56 0 l10 4 l-10 4Z" fill="${C.sand}"/></g>
    <g transform="translate(70 150)">
      <path d="M0 0 h96 q14 0 14 14 v44 q0 14 -14 14 h-58 l-18 18 v-18 h-20 q-14 0 -14 -14 v-44 q0 -14 14 -14Z" fill="#ffffff"/>
      <text x="48" y="48" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.teal}" text-anchor="middle">أ ب ت</text>
    </g>`),

  // Join as educator: a teacher in thobe, ghutra and agal and a specialist in abaya and shayla at a board.
  'educators-gulf': svg(640, 440, 'معلم بالثوب والغترة ومختصة بالعباءة أمام سبورة', `
    ${blob(320, 250, 300, 180, '#ffffff', 0.35)}
    ${star8(60, 60, 10, C.goldSoft, 0.9)}${star8(590, 90, 12, '#ffffff', 0.7)}
    <g>
      <rect x="160" y="40" width="320" height="190" rx="16" fill="#ffffff" stroke="${C.thobeLine}" stroke-width="6"/>
      <text x="320" y="120" font-family="${FONT}" font-size="52" font-weight="700" fill="${C.teal}" text-anchor="middle">أ ب ت</text>
      <text x="320" y="186" font-family="${FONT}" font-size="40" font-weight="700" fill="${C.gold}" text-anchor="middle">١ ٢ ٣</text>
      ${star8(450, 70, 10, C.gold)}
      <rect x="300" y="230" width="40" height="70" fill="${C.thobeLine}"/>
    </g>
    ${g(150, 188, 0.88, manFigure({ pose: 'point', red: true, skin: SKIN.a }))}
    ${g(500, 192, 0.86, woman({ pose: 'tablet', skin: SKIN.b, shayla: C.shaylaRose }))}
    <g transform="translate(590 340)"><path d="M-22 0 h44 l-6 60 h-32Z" fill="${C.gold}"/>
      <path d="M0 0 Q-30 -40 -14 -70 Q-4 -40 0 0Z M0 0 Q30 -44 16 -76 Q4 -40 0 0Z M0 0 Q-4 -60 4 -90 Q10 -50 0 0Z" fill="${C.teal}"/></g>`),

  // How it works: a Gulf family choosing a specialist together on the phone.
  'family-gulf': svg(640, 420, 'عائلة خليجية تختار مختصًا لطفلها', `
    ${blob(320, 230, 290, 170, '#ffffff', 0.35)}
    ${palm(70, 330, 0.9, C.teal, 0.3)}${palm(585, 330, 0.75, C.teal, 0.3)}
    <circle cx="520" cy="90" r="34" fill="${C.goldSoft}" opacity=".85"/>
    ${star8(110, 70, 10, C.goldSoft, 0.9)}
    ${g(200, 136, 0.9, manFigure({ pose: 'down', red: false, skin: SKIN.c }))}
    ${g(330, 140, 0.88, woman({ pose: 'phone', skin: SKIN.b }))}
    ${g(440, 222, 0.6, boy({ pose: 'book', skin: SKIN.a }))}
    ${g(530, 240, 0.58, girl({ pose: 'wave', skin: SKIN.d }))}
    <g transform="translate(380 40)">
      <path d="M0 0 h80 q12 0 12 12 v34 q0 12 -12 12 h-46 l-14 14 v-14 h-20 q-12 0 -12 -12 v-34 q0 -12 12 -12Z" fill="#ffffff"/>
      <path d="M30 28 l10 10 l20 -20" stroke="${C.teal}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`),

  // Empty educator directory: a specialist waving, holding a "soon" sign.
  'empty-educators-gulf': svg(420, 300, 'مختصة ترحّب بك', `
    ${blob(210, 170, 190, 120, C.tealPale, 0.55)}
    ${star8(60, 50, 9, C.goldSoft)}${star8(370, 70, 7, C.gold, 0.8)}
    ${g(150, 112, 0.66, woman({ pose: 'wave', skin: SKIN.b }))}
    <g transform="translate(220 120)">
      <rect width="150" height="90" rx="12" fill="#ffffff" stroke="${C.thobeLine}" stroke-width="4"/>
      <text x="75" y="56" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.teal}" text-anchor="middle">قريبًا</text>
      <rect x="68" y="90" width="14" height="70" fill="${C.woodDark}"/>
    </g>`),

  // Empty request feed: a boy in a thobe beside an empty clipboard.
  'empty-requests-gulf': svg(420, 300, 'طفل بجانب لوحة طلبات فارغة', `
    ${blob(210, 170, 190, 120, C.goldPale, 0.7)}
    ${star8(370, 50, 9, C.goldSoft)}${star8(50, 90, 7, C.teal, 0.5)}
    <g transform="translate(210 70)">
      <rect width="140" height="180" rx="12" fill="${C.wood}"/>
      <rect x="12" y="20" width="116" height="148" rx="6" fill="#ffffff"/>
      <rect x="44" y="6" width="52" height="22" rx="6" fill="${C.woodDark}"/>
      <path d="M30 60 h80 M30 86 h60 M30 112 h70" stroke="${C.thobeLine}" stroke-width="6" stroke-linecap="round"/>
      <text x="70" y="156" font-family="${FONT}" font-size="34" font-weight="700" fill="${C.gold}" text-anchor="middle">؟</text>
    </g>
    ${g(130, 140, 0.58, boy({ pose: 'wave', skin: SKIN.d }))}`),
};

mkdirSync(OUT, { recursive: true });
for (const [name, content] of Object.entries(scenes)) {
  writeFileSync(path.join(OUT, `${name}.svg`), content);
  console.log(`wrote public/illustrations/${name}.svg (${content.length} bytes)`);
}
