// Rendering The Gilded Gull: one bright storybook harbor, locked palette
// (cream paper, sea teal, coral, lantern gold), diegetic plaques for every
// label — the ledger, the tide clock, the swapped-hand signs over each hand.

import { SUITS, CAPTAINS, CHARMS } from './card-catalog-sixty.js';
import { effectivePower } from './swapped-hands-engine.js';
import { captainPortraitSvg, captainStripHtml } from './captain-portraits-twelve.js';

const suitOf = (id) => SUITS.find((s) => s.id === id) || { name: 'Wonders', color: '#173f4f', deep: '#0b2530' };
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Hand-drawn suit marks: gull swoop, anchor, lantern, shell, wonder wave.
export function suitMark(suit, color) {
  const paths = {
    gull: '<path d="M6 30 Q22 8 38 26 Q54 8 70 30 Q54 22 38 34 Q22 22 6 30Z"/><circle cx="38" cy="40" r="5"/><path d="M30 52 Q38 46 46 52 L42 62 L34 62Z"/>',
    anchor: '<circle cx="38" cy="14" r="7" fill="none" stroke-width="6" stroke="' + color + '"/><path d="M34 20 h8 v34 h-8Z"/><path d="M16 32 h44 v7 H16Z"/><path d="M8 44 Q10 66 38 68 Q66 66 68 44 L58 52 Q56 60 38 60 Q20 60 18 52Z"/>',
    lantern: '<path d="M38 2 a6 6 0 1 1 0.1 0 M38 8 v6" stroke="' + color + '" stroke-width="5" fill="none"/><path d="M24 16 h28 l5 10 H19Z"/><path d="M23 26 h30 l-4 30 H27Z"/><path d="M38 31 Q47 41 38 51 Q29 41 38 31Z" fill="#fff6e3"/><path d="M25 56 h26 l4 11 H21Z"/><path d="M14 34 l-7-4 M14 46 l-8 1 M62 34 l7-4 M62 46 l8 1" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/>',
    shell: '<path d="M38 66 L12 30 Q16 8 38 8 Q60 8 64 30Z"/><path d="M38 66 L24 16 M38 66 L38 12 M38 66 L52 16" stroke="#fff6e3" stroke-width="4" fill="none"/>',
    wonder: '<path d="M6 48 Q18 30 30 44 Q42 58 54 42 Q64 30 72 40 L72 58 Q60 48 48 58 Q34 70 20 58 Q10 50 6 58Z"/><circle cx="52" cy="20" r="9"/><path d="M52 4 v6 M52 30 v6 M36 20 h6 M62 20 h6" stroke="' + color + '" stroke-width="5"/>',
  };
  return `<svg viewBox="0 0 76 76" class="suit-mark" aria-hidden="true"><g fill="${color}">${paths[suit] || paths.wonder}</g></svg>`;
}

// Harbor bunting: two swags of pennant flags strung over the card house.
function buntingSvg() {
  const colors = ['#ff6b57', '#f2a81d', '#0e7c86', '#9b5de5', '#37b24d', '#ffd166'];
  const swag = (x0, x1, sag, n, phase) => {
    let flags = '';
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = x0 + (x1 - x0) * t;
      const y = 6 + sag * 4 * t * (1 - t);
      flags += `<path d="M${x - 13} ${y} L${x + 13} ${y} L${x} ${y + 30}Z" fill="${colors[(i + phase) % colors.length]}" stroke="#4a2c14" stroke-width="1.6"/>`;
    }
    return `<path d="M${x0} 4 Q${(x0 + x1) / 2} ${6 + sag * 2} ${x1} 4" fill="none" stroke="#4a2c14" stroke-width="2.6"/>${flags}`;
  };
  return `<svg class="bunting" viewBox="0 0 1280 92" preserveAspectRatio="none" aria-hidden="true">
    ${swag(-10, 660, 46, 15, 0)}${swag(620, 1290, 46, 15, 3)}</svg>`;
}

export function harborBackdrop() {
  return `<div class="backdrop" aria-hidden="true">
    <div class="sun"></div>
    ${buntingSvg()}
    <svg class="harbor" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMax slice">
      <g opacity=".5" fill="#7fc6cf">
        <path d="M300 622 l16-40 3 40Z"/><rect x="292" y="622" width="38" height="8" rx="4"/>
        <path d="M920 618 l14-36 3 36Z"/><rect x="913" y="618" width="34" height="8" rx="4"/>
      </g>
      <path d="M0 640 Q200 600 420 632 T860 628 T1280 640 V800 H0Z" fill="#57b8c4"/>
      <path d="M0 640 Q200 600 420 632 T860 628 T1280 640" fill="none" stroke="#e8fbff" stroke-width="5" stroke-linecap="round" stroke-dasharray="26 34" opacity=".8"/>
      <path d="M0 690 Q240 656 520 684 T1280 688 V800 H0Z" fill="#0e7c86"/>
      <path d="M0 690 Q240 656 520 684 T1280 688" fill="none" stroke="#bfeef2" stroke-width="5" stroke-linecap="round" stroke-dasharray="30 40" opacity=".75"/>
      <path d="M0 744 Q280 714 620 740 T1280 742 V800 H0Z" fill="#09555e"/>
      <path d="M0 744 Q280 714 620 740 T1280 742" fill="none" stroke="#57b8c4" stroke-width="5" stroke-linecap="round" stroke-dasharray="34 44" opacity=".8"/>
      <g fill="#fff6e3" opacity=".95"><path d="M120 640 l26-64 4 64Z"/><path d="M152 640 l-20-44-2 44Z"/><rect x="108" y="640" width="58" height="12" rx="6" fill="#c73e2c"/></g>
      <g fill="#fff6e3" opacity=".9"><path d="M1052 652 l24-58 4 58Z"/><path d="M1082 652 l-18-40-2 40Z"/><rect x="1042" y="652" width="52" height="11" rx="5" fill="#173f4f"/></g>
      <g>
        <path d="M1184 668 L1192 500 h36 L1236 668Z" fill="#fff6e3" stroke="#4a2c14" stroke-width="3"/>
        <path d="M1189 556 h42 M1186 612 h48" stroke="#ff6b57" stroke-width="20"/>
        <rect x="1188" y="474" width="44" height="28" rx="4" fill="#173f4f" stroke="#4a2c14" stroke-width="3"/>
        <circle cx="1210" cy="488" r="10" fill="#ffd166"/>
        <path d="M1182 474 h56 l-12-24 h-32Z" fill="#c73e2c" stroke="#4a2c14" stroke-width="3"/>
        <path d="M1200 488 L1090 452 L1096 516Z" fill="#ffd166" opacity=".35"/>
        <rect x="1202" y="580" width="16" height="24" rx="7" fill="#173f4f"/>
      </g>
      <g stroke="#173f4f" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55">
        <path d="M180 130 q14-14 28 0 q14-14 28 0"/><path d="M980 110 q12-12 24 0 q12-12 24 0"/>
        <path d="M700 96 q10-10 20 0 q10-10 20 0"/><path d="M360 96 q10-10 20 0 q10-10 20 0"/></g>
    </svg></div>`;
}

// Layered card art: a little harbor scene in every card — sky, sun,
// layered waves — with the suit emblem raised over it, highlight and
// shadow, and a counted pip row so rank reads at thumbnail size.
function cardArtSvg(card, suit) {
  const gid = `sky-${card.suit}${card.wonder ? '-w' : ''}`;
  const pips = card.wonder ? 12 : card.rank;
  let pipRow = '';
  for (let i = 0; i < pips; i++) {
    pipRow += `<circle cx="${53 - (pips - 1) * 4 + i * 8}" cy="61" r="2.7" fill="${card.wonder ? '#b97a08' : suit.deep}"/>`;
  }
  return `<svg viewBox="0 0 106 66" class="card-scene" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${card.wonder ? '#ffe9a8' : '#dff3f7'}"/>
      <stop offset="1" stop-color="${suit.color}" stop-opacity=".38"/>
    </linearGradient></defs>
    <rect x="1" y="1" width="104" height="64" rx="9" fill="url(#${gid})"/>
    ${card.wonder
      ? '<g stroke="#f2a81d" stroke-width="3.4" opacity=".75"><path d="M53 30 L8 2 M53 30 L53 -2 M53 30 L98 2 M53 30 L104 26 M53 30 L2 26"/></g>'
      : '<circle cx="88" cy="13" r="8" fill="#ffd166"/><circle cx="88" cy="13" r="12" fill="#ffd166" opacity=".35"/>'}
    <path d="M0 50 Q16 42 32 49 T64 49 T106 48 V66 H0Z" fill="${suit.color}" opacity=".55"/>
    <path d="M0 56 Q18 49 36 55 T72 55 T106 54 V66 H0Z" fill="${suit.deep}" opacity=".5"/>
    <ellipse cx="53" cy="53" rx="21" ry="4.6" fill="#173f4f" opacity=".22"/>
    <g transform="translate(25.5,0.5)" opacity=".35">${suitMark(card.suit, '#ffffff')}</g>
    <g transform="translate(24,-1)">${suitMark(card.suit, suit.deep)}</g>
    ${pipRow}
  </svg>`;
}

export function cardHtml(state, card, opts = {}) {
  const suit = suitOf(card.suit);
  const power = state?.duel ? effectivePower(state, card, opts.owner || 'me', state.duel.trump, null) : card.power;
  const trump = state?.duel && (card.suit === state.duel.trump || card.wonder === 'light');
  const classes = ['card', card.wonder ? 'wonder' : '', opts.playable ? 'playable' : '',
    opts.peeked ? 'peeked' : '', opts.big ? 'big' : '', opts.tilt ? `tilt-${opts.tilt}` : ''].join(' ');
  const inner = `
    <div class="card-band" style="background:${suit.color}">
      <span class="card-rank">${card.wonder ? '★' : card.rank}</span>
      <span class="card-suit-name">${esc(suit.name.replace(/s$/, ''))}</span>
      <span class="card-power" title="fighting power">${power}</span>
    </div>
    <div class="card-art">${cardArtSvg(card, suit)}</div>
    <div class="card-name">${esc(card.short)}</div>
    <div class="card-text">${esc(card.text)}</div>
    ${trump ? `<div class="trump-ribbon">TRUMP +${state.duel.weather?.id === 'still-air' ? 0
      : (opts.owner || 'me') === 'me' && state.charms.includes('storm-knot') ? 6 : 4}</div>` : ''}
    ${opts.peeked ? '<div class="peek-tag">HE WILL PLAY THIS</div>' : ''}
    ${opts.keyHint ? `<div class="key-hint">${opts.keyHint}</div>` : ''}`;
  if (opts.playable) {
    return `<button type="button" class="${classes}" data-play="${opts.index}" style="--suit:${suit.color};--deep:${suit.deep}" aria-label="Play ${esc(card.name)} from the captain's hand">${inner}</button>`;
  }
  return `<div class="${classes}" style="--suit:${suit.color};--deep:${suit.deep}">${inner}</div>`;
}

function hullBar(label, hull, max, cls) {
  const pct = Math.max(0, Math.min(100, (hull / max) * 100));
  return `<div class="hull ${cls}"><span class="hull-label">${label}</span>
    <span class="hull-track"><span class="hull-fill" style="width:${pct}%"></span></span>
    <span class="hull-num">${Math.max(0, hull)} HULL</span></div>`;
}

export function charmRow(state) {
  if (!state.charms.length) return `<div class="charm-row empty">No charms yet — win a duel, draft one of ${CHARMS.length}</div>`;
  return `<div class="charm-row"><span class="charm-count">CHARMS ${state.charms.length}/${CHARMS.length}</span>${state.charms.map((id) => {
    const c = CHARMS.find((x) => x.id === id);
    return `<span class="charm-chip" title="${esc(c.text)}">${c.glyph} ${esc(c.name)}</span>`;
  }).join('')}</div>`;
}

// The twist as a harbor sign: two crossed arrows, readable at thumbnail size.
function swapPlaque(state) {
  return `<aside class="swap-plaque" aria-label="Swapped hands: you play the captain's cards, he plays yours">
    <div class="swap-title">⇄ SWAPPED HANDS</div>
    <div class="swap-row you"><span class="swap-who">YOU</span><span class="swap-arrow">play ↑</span><span class="swap-what">HIS cards</span></div>
    <div class="swap-row him"><span class="swap-who">CAPTAIN</span><span class="swap-arrow">plays ↓</span><span class="swap-what">YOUR cards</span></div>
    <div class="swap-note">both hands face-up, nothing hidden</div>
    ${ladderPips(state)}
  </aside>`;
}

// Captain ladder pips: 12 captains, sunk / current / still afloat.
function ladderPips(state) {
  const pips = CAPTAINS.map((c, i) => {
    const cls = i < state.captainIndex ? 'sunk' : i === state.captainIndex ? 'current' : 'afloat';
    const mark = i < state.captainIndex ? '✓' : i + 1;
    return `<span class="pip ${cls}" title="${esc(c.name)}">${mark}</span>`;
  }).join('');
  return `<div class="ladder-pips" aria-label="Captain ladder: ${state.captainIndex} of 12 sunk">${pips}</div>
    <div class="pips-label">${state.captainIndex} OF 12 CAPTAINS SUNK</div>`;
}

export const SCALE_PLAQUE = '60 CARDS · 12 CAPTAINS · 30 CHARMS · 10 WEATHERS · 7 TIDES';

export function renderTitle(state, sampleCards) {
  return `${harborBackdrop()}<main class="screen title-screen">
    <div class="house-sign">⚓ THE GILDED GULL ⚓<small>a harbor card house · est. tonight</small></div>
    <h1>He plays <em>your</em> hand.<br>You play <em>his</em>.</h1>
    <p class="tagline">A swapped-hands card duel: both hands lie face-up, and every
    trick the captain reaches into <strong>your</strong> hand while you answer from <strong>his</strong>.</p>
    <div class="title-fan">${sampleCards.map((c, i) => cardHtml(null, c, { tilt: i - 2 })).join('')}</div>
    ${captainStripHtml(state)}
    <div class="scale-plaque">${SCALE_PLAQUE}</div>
    <div class="how-row">
      <div class="how-plaque"><b>1 · READ BOTH HANDS</b><span>Nothing is hidden. Betrayal is face-up.</span></div>
      <div class="how-plaque"><b>2 · PLAY HIS CARDS</b><span>Click a card in his hand <span style="white-space:nowrap">(keys 1–6)</span>.</span></div>
      <div class="how-plaque"><b>3 · SINK 12 CAPTAINS</b><span>Win tricks, crack hulls, draft 30 charms.</span></div>
    </div>
    <button type="button" class="big-button" data-action="start">SIT DOWN &amp; SWAP HANDS ⏎</button>
    <div class="title-foot">Trump suit and harbor weather change every tide · wonders break the rules · M mutes the gulls</div>
  </main>`;
}

export function renderTable(state) {
  const duel = state.duel;
  const trumpSuit = suitOf(duel.trump);
  const reveal = duel.phase === 'reveal';
  const report = duel.lastReport;
  return `${harborBackdrop()}<main class="screen table-screen">
    <header class="ledger-bar">
      <div class="ledger-brand">⚓ THE GILDED GULL</div>
      <div class="ledger-item">CAPTAIN ${state.captainIndex + 1}/12 · <b>${esc(duel.captain.name)}</b></div>
      <div class="ledger-item tide-clock">TIDE ${duel.trick}/7 · TRUMP <b style="color:${trumpSuit.deep}">${esc(trumpSuit.name).toUpperCase()} +${duel.weather?.id === 'still-air' ? 0 : state.charms.includes('storm-knot') ? 6 : 4}</b></div>
      <div class="ledger-item weather-plaque" title="${esc(duel.weather.text)}">${duel.weather.glyph} <b>${esc(duel.weather.name).toUpperCase()}</b> · ${esc(duel.weather.short)}</div>
      <div class="ledger-item">◉ <b>${state.doubloons}</b> DOUBLOONS</div>
      <div class="ledger-item">TRICKS <b>${duel.tricksMine}–${duel.tricksHis}</b></div>
    </header>
    ${duel.banner ? `<div class="trick-banner ${report?.winner === 'me' ? 'won' : report?.winner === 'captain' ? 'lost' : ''}">${esc(duel.banner)}</div>`
      : `<div class="trick-banner quiet">“${esc(duel.captain.line)}” — pick a card from HIS hand</div>`}
    <section class="hand-zone his-zone">
      <div class="hand-sign sign-his">THE CAPTAIN\u2019S HAND — <b>YOU PLAY THESE</b> ↓</div>
      <div class="hand-row">${duel.hisHand.map((c, i) => cardHtml(state, c, {
        owner: 'me', playable: !reveal, index: i, keyHint: reveal ? '' : i + 1,
      })).join('') || '<div class="no-cards">his hand is empty</div>'}</div>
    </section>
    <section class="table-center">
      <div class="table-deco" aria-hidden="true"><svg viewBox="0 0 80 110">
        <path d="M40 4 v10" stroke="#4a2c14" stroke-width="4"/>
        <path d="M22 16 h36 l6 12 H16Z" fill="#173f4f" stroke="#4a2c14" stroke-width="3"/>
        <path d="M20 28 h40 l-5 44 H25Z" fill="#ffd166" stroke="#4a2c14" stroke-width="3"/>
        <path d="M40 36 Q50 50 40 64 Q30 50 40 36Z" fill="#ff6b57"/>
        <path d="M23 72 h34 l5 12 H18Z" fill="#173f4f" stroke="#4a2c14" stroke-width="3"/>
        <ellipse cx="40" cy="100" rx="30" ry="7" fill="#f2a81d" opacity=".4"/></svg></div>
      ${swapPlaque(state)}
      <div class="played-slot">
        <div class="slot-plaque">YOU PLAYED<br><small>from his hand</small></div>
        ${duel.playedByMe ? cardHtml(state, duel.playedByMe, { owner: 'me', big: true }) : '<div class="slot-empty">?</div>'}
        ${reveal && report ? `<div class="power-badge mine">${report.myPower}</div>` : ''}
      </div>
      <div class="vs-medallion">${reveal ? (report.winner === 'me' ? 'YOUR<br>TRICK!' : report.winner === 'captain' ? 'HIS<br>TRICK' : 'DEAD<br>TIDE') : 'VS'}</div>
      <div class="played-slot">
        <div class="slot-plaque">HE PLAYED<br><small>from your hand</small></div>
        ${duel.playedByCaptain ? cardHtml(state, duel.playedByCaptain, { owner: 'captain', big: true }) : '<div class="slot-empty">?</div>'}
        ${reveal && report ? `<div class="power-badge his">${report.hisPower}</div>` : ''}
      </div>
      <aside class="captain-card" style="--hue:${duel.captain.hue}">
        <div class="captain-head">
          <div class="captain-face">${captainPortraitSvg(state.captainIndex, 'table')}</div>
          <div class="captain-id">
            <div class="captain-name">${esc(duel.captain.name)}</div>
            <div class="captain-title">${esc(duel.captain.title)}</div>
            <div class="captain-line">“${esc(duel.captain.line)}”</div>
          </div>
        </div>
        ${hullBar('CAPTAIN', duel.hisHull, duel.captain.hull, 'his-hull')}
        ${hullBar('YOU', duel.myHull, 38, 'my-hull')}
        ${reveal
          ? '<button type="button" class="big-button small" data-action="next">NEXT TIDE ⏎</button>'
          : '<div class="captain-hint">He is eyeing<br>YOUR hand…</div>'}
      </aside>
      <div class="table-deco" aria-hidden="true"><svg viewBox="0 0 80 110">
        <circle cx="40" cy="34" r="24" fill="none" stroke="#b97a08" stroke-width="7" stroke-dasharray="9 6"/>
        <circle cx="40" cy="34" r="13" fill="none" stroke="#926028" stroke-width="6" stroke-dasharray="8 5"/>
        <g fill="#ffd166" stroke="#b97a08" stroke-width="2.6">
          <ellipse cx="26" cy="88" rx="17" ry="8"/><ellipse cx="26" cy="79" rx="17" ry="8"/>
          <ellipse cx="54" cy="94" rx="17" ry="8"/><ellipse cx="54" cy="85" rx="17" ry="8"/>
          <circle cx="44" cy="68" r="11"/></g>
        <text x="44" y="73" text-anchor="middle" font-size="13" font-weight="900" fill="#7a5200">◉</text></svg></div>
    </section>
    <section class="hand-zone my-zone">
      <div class="hand-sign sign-mine">YOUR HAND — <b>THE CAPTAIN PLAYS THESE</b> ↑</div>
      <div class="hand-row">${duel.myHand.map((c, i) => cardHtml(state, c, {
        owner: 'captain', peeked: duel.spyglassPeek === i,
      })).join('') || '<div class="no-cards">your hand is empty</div>'}</div>
    </section>
    <footer class="table-foot">
      ${charmRow(state)}
      <div class="scale-plaque small">${SCALE_PLAQUE}</div>
      <div class="log-line">⚓ HARBOR LOG · ${esc(state.log[1] || state.log[0] || '')}</div>
    </footer>
  </main>`;
}
