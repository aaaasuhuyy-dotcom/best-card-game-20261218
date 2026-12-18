// Rendering The Gilded Gull: one bright storybook harbor, locked palette
// (cream paper, sea teal, coral, lantern gold), diegetic plaques for every
// label — the ledger, the tide clock, the swapped-hand signs over each hand.

import { SUITS, CAPTAINS, CHARMS } from './card-catalog-sixty.js';
import { effectivePower } from './swapped-hands-engine.js';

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

function harborBackdrop() {
  return `<div class="backdrop" aria-hidden="true">
    <div class="sun"></div>
    <svg class="harbor" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMax slice">
      <path d="M0 640 Q200 600 420 632 T860 628 T1280 640 V800 H0Z" fill="#57b8c4"/>
      <path d="M0 690 Q240 656 520 684 T1280 688 V800 H0Z" fill="#0e7c86"/>
      <g fill="#fff6e3" opacity=".9"><path d="M120 640 l26-64 4 64Z"/><path d="M152 640 l-20-44-2 44Z"/><rect x="108" y="640" width="58" height="12" rx="6" fill="#c73e2c"/></g>
      <g fill="#fff6e3" opacity=".85"><path d="M1080 648 l24-58 4 58Z"/><path d="M1110 648 l-18-40-2 40Z"/><rect x="1070" y="648" width="52" height="11" rx="5" fill="#173f4f"/></g>
      <g><rect x="1196" y="470" width="34" height="180" fill="#fff6e3"/><path d="M1196 520 h34 M1196 575 h34" stroke="#ff6b57" stroke-width="18"/><path d="M1188 470 h50 l-10-26 h-30Z" fill="#173f4f"/><circle cx="1213" cy="458" r="9" fill="#ffd166"/></g>
      <g stroke="#173f4f" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55">
        <path d="M180 120 q14-14 28 0 q14-14 28 0"/><path d="M980 90 q12-12 24 0 q12-12 24 0"/>
        <path d="M700 70 q10-10 20 0 q10-10 20 0"/><path d="M360 70 q10-10 20 0 q10-10 20 0"/></g>
    </svg></div>`;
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
    <div class="card-art">${suitMark(card.suit, suit.deep)}</div>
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

function charmRow(state) {
  if (!state.charms.length) return '<div class="charm-row empty">No charms yet — win a duel, draft one of 24</div>';
  return `<div class="charm-row"><span class="charm-count">CHARMS ${state.charms.length}/24</span>${state.charms.map((id) => {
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

const SCALE_PLAQUE = '60 CARDS · 12 CAPTAINS · 24 CHARMS · 8 WEATHERS · 7 TIDES';

export function renderTitle(state, sampleCards) {
  return `${harborBackdrop()}<main class="screen title-screen">
    <div class="house-sign">⚓ THE GILDED GULL ⚓<small>a harbor card house · est. tonight</small></div>
    <h1>He plays <em>your</em> hand.<br>You play <em>his</em>.</h1>
    <p class="tagline">A swapped-hands card duel: both hands lie face-up, and every
    trick the captain reaches into <strong>your</strong> hand while you answer from <strong>his</strong>.</p>
    <div class="title-fan">${sampleCards.map((c, i) => cardHtml(null, c, { tilt: i - 2 })).join('')}</div>
    <div class="scale-plaque">${SCALE_PLAQUE}</div>
    <div class="how-row">
      <div class="how-plaque"><b>1 · READ BOTH HANDS</b><span>Nothing is hidden. Betrayal is face-up.</span></div>
      <div class="how-plaque"><b>2 · PLAY HIS CARDS</b><span>Click a card in the captain\u2019s hand (keys 1–6).</span></div>
      <div class="how-plaque"><b>3 · SINK 12 CAPTAINS</b><span>Win tricks, crack hulls, draft 24 charms.</span></div>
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
        <div class="captain-face">${suitMark('gull', duel.captain.hue)}</div>
        <div class="captain-name">${esc(duel.captain.name)}</div>
        <div class="captain-title">${esc(duel.captain.title)}</div>
        <div class="captain-line">“${esc(duel.captain.line)}”</div>
        ${hullBar('CAPTAIN', duel.hisHull, duel.captain.hull, 'his-hull')}
        ${hullBar('YOU', duel.myHull, 38, 'my-hull')}
        ${reveal
          ? '<button type="button" class="big-button small" data-action="next">NEXT TIDE ⏎</button>'
          : '<div class="captain-hint">He is eyeing<br>YOUR hand…</div>'}
      </aside>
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
