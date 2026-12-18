// Twelve procedural captain portraits: flat storybook busts drawn as SVG,
// one distinct face per captain on the ladder. Deterministic from the
// captain index — skin, hair and beard, hat, eyepatch / earring / scarf,
// coat in the captain's own hue. Used big on the table, small on the
// ladder rungs, and as the twelve-face strip on the title screen.

import { CAPTAINS } from './card-catalog-sixty.js';

const INK = '#4a2c14';

// Per-captain face recipe, in ladder order.
const FACES = [
  { skin: '#ffd9b3', hair: '#8a4b1f', hat: 'bandana', hairStyle: 'ponytail', mouth: 'grin', freckles: true },
  { skin: '#f2c094', hair: '#e8e4da', hat: 'knitcap', beard: 'full', mouth: 'flat', brows: 'bushy' },
  { skin: '#e8a87c', hair: '#a63d1f', hat: 'bun', hairStyle: 'waves', mouth: 'smirk', earring: true, mole: true },
  { skin: '#ffe0bd', hair: '#2b2b3a', hat: 'none', hairStyle: 'slick', beard: 'mustache', mouth: 'flat', monocle: true },
  { skin: '#c68642', hair: '#3a2415', hat: 'veil', mouth: 'smile', pendant: true },
  { skin: '#f2b880', hair: '#6e6e6e', hat: 'none', hairStyle: 'sidepart', mouth: 'stern', glasses: true, bowtie: true },
  { skin: '#f6e3d4', hair: '#9aa5b1', hat: 'widowveil', mouth: 'sad' },
  { skin: '#e8a87c', hair: '#c96a1e', hat: 'tricorn', beard: 'full', mouth: 'grin', barnacles: true },
  { skin: '#8d5524', hair: '#ef476f', hat: 'flower', hairStyle: 'waves', mouth: 'wink-smile', earring: true },
  { skin: '#ffd9b3', hair: '#e8b13c', hat: 'gilded-tricorn', beard: 'mustache', mouth: 'gold-grin' },
  { skin: '#c68642', hair: '#5a189a', hat: 'none', hairStyle: 'wild', mouth: 'fierce', earring: true },
  { skin: '#a06a35', hair: '#173f4f', hat: 'crown', beard: 'full', mouth: 'stern', eyepatch: true, scar: true },
];

function hatSvg(face, hue) {
  switch (face.hat) {
    case 'bandana':
      return `<path d="M28 38 Q30 14 50 13 Q70 14 72 38 Q60 30 50 31 Q40 30 28 38Z" fill="${hue}" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="71" cy="34" r="5" fill="${hue}" stroke="${INK}" stroke-width="2.2"/>
        <path d="M73 38 q6 8 2 16 l-6-4 q2-7 4-12Z" fill="${hue}" stroke="${INK}" stroke-width="2.2"/>`;
    case 'knitcap':
      return `<path d="M27 40 Q28 13 50 12 Q72 13 73 40 L27 40Z" fill="${hue}" stroke="${INK}" stroke-width="2.4"/>
        <rect x="25" y="36" width="50" height="9" rx="4.5" fill="#fff6e3" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="50" cy="11" r="6" fill="#fff6e3" stroke="${INK}" stroke-width="2.2"/>`;
    case 'bun':
      return `<circle cx="50" cy="12" r="10" fill="${face.hair}" stroke="${INK}" stroke-width="2.4"/>
        <path d="M29 34 Q34 16 50 16 Q66 16 71 34 Q60 24 50 25 Q40 24 29 34Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.4"/>`;
    case 'veil':
      return `<path d="M26 78 Q22 16 50 12 Q78 16 74 78 L64 78 Q68 30 50 26 Q32 30 36 78Z" fill="${hue}" stroke="${INK}" stroke-width="2.4"/>
        <path d="M36 26 Q50 18 64 26" fill="none" stroke="#fff6e3" stroke-width="4"/>`;
    case 'widowveil':
      return `<path d="M24 44 Q26 12 50 11 Q74 12 76 44 L68 44 Q66 24 50 23 Q34 24 32 44Z" fill="#3c4654" stroke="${INK}" stroke-width="2.4"/>
        <path d="M30 42 Q50 34 70 42 L72 74 Q50 66 28 74Z" fill="#cfe3ee" opacity=".45"/>
        <circle cx="50" cy="16" r="4" fill="#ffd166" stroke="${INK}" stroke-width="1.8"/>`;
    case 'tricorn':
    case 'gilded-tricorn': {
      const fill = face.hat === 'gilded-tricorn' ? '#f2a81d' : hue;
      const trim = face.hat === 'gilded-tricorn' ? '#fff6e3' : '#ffd166';
      return `<path d="M14 40 Q28 18 50 20 Q72 18 86 40 Q68 32 50 33 Q32 32 14 40Z" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>
        <path d="M20 37 Q50 27 80 37" fill="none" stroke="${trim}" stroke-width="3.4"/>
        ${face.hat === 'gilded-tricorn'
          ? '<path d="M66 24 Q84 8 90 6 Q84 22 70 30Z" fill="#fff6e3" stroke="' + INK + '" stroke-width="2.2"/>'
          : '<circle cx="50" cy="27" r="4.5" fill="#ffd166" stroke="' + INK + '" stroke-width="1.8"/>'}`;
    }
    case 'flower':
      return `<path d="M28 36 Q32 15 50 15 Q68 15 72 36 Q60 25 50 26 Q40 25 28 36Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.4"/>
        <g fill="#ffd166" stroke="${INK}" stroke-width="1.6"><circle cx="70" cy="24" r="5"/><circle cx="78" cy="30" r="5"/><circle cx="74" cy="17" r="5"/></g>
        <circle cx="74" cy="24" r="3.4" fill="#ff6b57"/>`;
    case 'crown':
      return `<path d="M30 32 L28 12 L42 24 L50 8 L58 24 L72 12 L70 32Z" fill="#ffd166" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="50" cy="25" r="3.6" fill="#ff6b57"/><circle cx="37" cy="27" r="2.8" fill="#0e7c86"/><circle cx="63" cy="27" r="2.8" fill="#9b5de5"/>`;
    default: // bare hair styles
      if (face.hairStyle === 'slick') return `<path d="M29 36 Q30 14 52 14 Q72 15 71 36 Q62 22 44 24 Q33 25 29 36Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.4"/>`;
      if (face.hairStyle === 'sidepart') return `<path d="M28 38 Q28 15 50 14 Q72 15 72 38 L64 38 Q65 24 48 23 Q34 23 36 38Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.4"/>`;
      if (face.hairStyle === 'wild') return `<path d="M26 46 L20 26 L32 32 L30 12 L44 24 L50 6 L57 24 L70 12 L68 32 L80 26 L74 46 Q62 30 50 31 Q38 30 26 46Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.4"/>`;
      return '';
  }
}

function hairSidesSvg(face) {
  if (face.hairStyle === 'ponytail') {
    return `<path d="M70 30 q12 16 6 34 q-8-4-9-18 q0-10 3-16Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.2"/>`;
  }
  if (face.hairStyle === 'waves') {
    return `<path d="M27 34 q-6 22 3 38 q7-6 6-20 q-1-12-9-18Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M73 34 q6 22-3 38 q-7-6-6-20 q1-12 9-18Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.2"/>`;
  }
  return '';
}

function beardSvg(face) {
  if (face.beard === 'full') {
    return `<path d="M32 52 Q32 84 50 88 Q68 84 68 52 Q60 66 50 66 Q40 66 32 52Z" fill="${face.hair}" stroke="${INK}" stroke-width="2.4"/>
      <path d="M40 74 q4 6 2 10 M50 76 v10 M60 74 q-4 6-2 10" stroke="${INK}" stroke-width="1.6" fill="none" opacity=".45"/>`;
  }
  if (face.beard === 'mustache') {
    return `<path d="M50 60 Q42 54 34 58 Q42 66 50 63 Q58 66 66 58 Q58 54 50 60Z" fill="${face.hair}" stroke="${INK}" stroke-width="2"/>`;
  }
  return '';
}

function mouthSvg(face) {
  const y = face.beard === 'full' ? 62 : 64;
  switch (face.mouth) {
    case 'grin': return `<path d="M40 ${y} Q50 ${y + 9} 60 ${y} Q50 ${y + 4} 40 ${y}Z" fill="#fff" stroke="${INK}" stroke-width="2.2"/>`;
    case 'gold-grin': return `<path d="M39 ${y + 2} Q50 ${y + 11} 61 ${y + 2} Q50 ${y + 6} 39 ${y + 2}Z" fill="#fff" stroke="${INK}" stroke-width="2.2"/><rect x="52" y="${y + 4}" width="6" height="5" fill="#ffd166"/>`;
    case 'smirk': case 'wink-smile': return `<path d="M42 ${y} Q52 ${y + 6} 60 ${y - 2}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    case 'smile': return `<path d="M42 ${y} Q50 ${y + 7} 58 ${y}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    case 'sad': return `<path d="M43 ${y + 5} Q50 ${y} 57 ${y + 5}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    case 'fierce': return `<path d="M40 ${y + 3} L46 ${y} L50 ${y + 4} L54 ${y} L60 ${y + 3} Q50 ${y + 9} 40 ${y + 3}Z" fill="#fff" stroke="${INK}" stroke-width="2.2"/>`;
    case 'stern': return `<path d="M43 ${y + 2} h14" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`;
    default: return `<path d="M44 ${y + 1} Q50 ${y + 4} 56 ${y + 1}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  }
}

function eyesSvg(face) {
  const wink = face.mouth === 'wink-smile';
  const browY = face.brows === 'bushy' ? 40 : 41;
  const browW = face.brows === 'bushy' ? 4.6 : 3;
  const fierce = face.mouth === 'fierce';
  return `
    <path d="M34 ${browY + (fierce ? 3 : 0)} Q40 ${browY - 3} 46 ${browY + (fierce ? -1 : 0)}" fill="none" stroke="${INK}" stroke-width="${browW}" stroke-linecap="round"/>
    <path d="M54 ${browY + (fierce ? -1 : 0)} Q60 ${browY - 3} 66 ${browY + (fierce ? 3 : 0)}" fill="none" stroke="${INK}" stroke-width="${browW}" stroke-linecap="round"/>
    ${face.eyepatch
      ? '<circle cx="40" cy="49" r="3.2" fill="' + INK + '"/>'
      : '<circle cx="40" cy="49" r="3.2" fill="' + INK + '"/><circle cx="41.2" cy="47.8" r="1.1" fill="#fff"/>'}
    ${wink
      ? '<path d="M55 49 Q60 52 65 49" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>'
      : face.eyepatch
        ? '<path d="M28 34 L72 58" stroke="' + INK + '" stroke-width="3.4"/><circle cx="60" cy="49" r="8.5" fill="#173f4f" stroke="' + INK + '" stroke-width="2.4"/><circle cx="60" cy="49" r="3" fill="#ffd166"/>'
        : '<circle cx="60" cy="49" r="3.2" fill="' + INK + '"/><circle cx="61.2" cy="47.8" r="1.1" fill="#fff"/>'}
    ${face.monocle ? '<circle cx="60" cy="49" r="9" fill="#dff3f7" fill-opacity=".35" stroke="#b97a08" stroke-width="2.6"/><path d="M66 57 q4 10 0 20" fill="none" stroke="#b97a08" stroke-width="1.8"/>' : ''}
    ${face.glasses ? '<g fill="#dff3f7" fill-opacity=".3" stroke="' + INK + '" stroke-width="2.4"><circle cx="40" cy="49" r="9.5"/><circle cx="60" cy="49" r="9.5"/></g><path d="M49.5 49 h1 M30.5 47 L27 44 M69.5 47 L73 44" stroke="' + INK + '" stroke-width="2.4"/>' : ''}`;
}

// One captain bust. `uid` keeps clip ids unique when many portraits share
// a page (title strip, ladder).
export function captainPortraitSvg(index, uid = '') {
  const captain = CAPTAINS[index];
  const face = FACES[index];
  const clip = `port-clip-${index}-${uid}`;
  return `<svg viewBox="0 0 100 100" class="captain-portrait" role="img" aria-label="Portrait of ${captain.name}">
    <defs><clipPath id="${clip}"><circle cx="50" cy="50" r="47"/></clipPath></defs>
    <g clip-path="url(#${clip})">
      <rect width="100" height="100" fill="#dff3f7"/>
      <g stroke="#ffd166" stroke-width="5" opacity=".65">
        <path d="M50 50 L6 4 M50 50 L50 -4 M50 50 L94 4 M50 50 L104 44 M50 50 L-4 44"/>
      </g>
      <circle cx="50" cy="50" r="47" fill="${captain.hue}" opacity=".16"/>
      <path d="M0 88 Q14 80 28 87 T56 87 T84 87 T112 87 V100 H0Z" fill="#57b8c4"/>
      <path d="M0 94 Q16 87 32 93 T64 93 T96 93 V100 H0Z" fill="#0e7c86"/>
      ${hairSidesSvg(face)}
      <path d="M14 100 Q18 78 38 74 L50 84 L62 74 Q82 78 86 100Z" fill="${captain.hue}" stroke="${INK}" stroke-width="2.6"/>
      <path d="M38 74 L50 84 L62 74 L58 100 L42 100Z" fill="#fff6e3" stroke="${INK}" stroke-width="2.2"/>
      <path d="M38 74 L46 88 L42 100 L30 100 Q30 84 38 74Z" fill="${captain.hue}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M62 74 L54 88 L58 100 L70 100 Q70 84 62 74Z" fill="${captain.hue}" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="35" cy="90" r="2.6" fill="#ffd166" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="65" cy="90" r="2.6" fill="#ffd166" stroke="${INK}" stroke-width="1.4"/>
      ${face.barnacles ? '<g fill="#e8e4da" stroke="' + INK + '" stroke-width="1.3"><circle cx="26" cy="88" r="3.4"/><circle cx="32" cy="95" r="2.6"/><circle cx="74" cy="86" r="3"/></g>' : ''}
      ${face.pendant ? '<path d="M43 76 Q50 86 57 76" fill="none" stroke="#b97a08" stroke-width="2"/><path d="M50 84 v8 M46 88 h8" stroke="#b97a08" stroke-width="2.6"/>' : ''}
      ${face.bowtie ? '<path d="M50 80 L40 74 v12Z M50 80 L60 74 v12Z" fill="#c73e2c" stroke="' + INK + '" stroke-width="2"/><circle cx="50" cy="80" r="3" fill="#8f2415"/>' : ''}
      <rect x="43" y="64" width="14" height="12" rx="5" fill="${face.skin}" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="28" cy="50" r="5.5" fill="${face.skin}" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="72" cy="50" r="5.5" fill="${face.skin}" stroke="${INK}" stroke-width="2.2"/>
      ${face.earring ? '<circle cx="72" cy="58" r="3.6" fill="none" stroke="#f2a81d" stroke-width="2.6"/>' : ''}
      <ellipse cx="50" cy="48" rx="22" ry="25" fill="${face.skin}" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="36" cy="58" rx="4.6" ry="3" fill="#ff9d8a" opacity=".55"/>
      <ellipse cx="64" cy="58" rx="4.6" ry="3" fill="#ff9d8a" opacity=".55"/>
      ${face.freckles ? '<g fill="#b97a08"><circle cx="36" cy="55" r="1.1"/><circle cx="40" cy="57" r="1.1"/><circle cx="60" cy="57" r="1.1"/><circle cx="64" cy="55" r="1.1"/></g>' : ''}
      ${face.mole ? '<circle cx="63" cy="61" r="1.6" fill="' + INK + '"/>' : ''}
      ${face.scar ? '<path d="M33 40 l7 9 M36 42 l3 1 M34 46 l3 1" stroke="#c73e2c" stroke-width="1.9" stroke-linecap="round"/>' : ''}
      <path d="M50 50 q3 5 0 8 q-2 1.6-4 .6" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      ${beardSvg(face)}
      ${mouthSvg(face)}
      ${eyesSvg(face)}
      ${hatSvg(face, captain.hue)}
    </g>
    <circle cx="50" cy="50" r="47" fill="none" stroke="${INK}" stroke-width="3"/>
    <circle cx="50" cy="50" r="43.5" fill="none" stroke="#ffd166" stroke-width="2" opacity=".8"/>
  </svg>`;
}

// The twelve-face strip: every captain still afloat, sunk, or next.
export function captainStripHtml(state) {
  const faces = CAPTAINS.map((c, i) => {
    const cls = i < state.captainIndex ? 'sunk' : i === state.captainIndex ? 'current' : '';
    const mark = i < state.captainIndex ? '<span class="strip-mark">✓</span>' : '';
    return `<span class="strip-face ${cls}" title="${c.name}">${captainPortraitSvg(i, 'strip')}${mark}</span>`;
  }).join('');
  return `<div class="captain-strip" aria-label="Twelve captains to sink">
    <div class="strip-label">12 CAPTAINS TO SINK</div>
    <div class="strip-row">${faces}</div>
  </div>`;
}
