// Draft table, victory and loss screens — same harbor, same plaques,
// same twelve captain portraits on the ladder.
import { CAPTAINS } from './card-catalog-sixty.js';
import { harborBackdrop, charmRow, SCALE_PLAQUE } from './render-gilded-gull.js';
import { captainPortraitSvg } from './captain-portraits-twelve.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function ladderHtml(state) {
  return `<div class="ladder">${CAPTAINS.map((c, i) => `
    <div class="ladder-rung ${i < state.captainIndex || (state.screen === 'victory') ? 'sunk' : i === state.captainIndex ? 'next' : ''}"
         style="--hue:${c.hue}">
      <span class="rung-num">${i + 1}</span>
      <span class="rung-face">${captainPortraitSvg(i, 'rung')}</span>
      <span class="rung-name">${esc(c.name)}<small>${esc(c.title)} · ${c.hull} hull</small></span>
      <span class="rung-state">${i < state.captainIndex || state.screen === 'victory' ? 'SUNK ✓' : i === state.captainIndex ? (state.screen === 'loss' ? 'SANK YOU' : 'NEXT →') : ''}</span>
    </div>`).join('')}</div>`;
}

export function renderDraft(state) {
  const r = state.lastResult;
  const next = CAPTAINS[state.captainIndex + 1];
  return `${harborBackdrop()}<main class="screen draft-screen">
    <div class="house-sign">⚓ THE GILDED GULL ⚓<small>the charm table</small></div>
    <h2 class="screen-title">${esc(r.captain.name)} is sunk! <span>${r.tricksMine}–${r.tricksHis} tricks · ◉ ${state.doubloons} doubloons</span></h2>
    <p class="tagline">Draft <strong>one of 30 harbor charms</strong>, then sit down across from
    <strong>${esc(next.name)}</strong> ${esc(next.title)} — he will play your hand next.</p>
    <div class="draft-row">${state.draftOffer.map((c, i) => `
      <button type="button" class="charm-card" data-draft="${c.id}">
        <span class="charm-medal"><span class="charm-glyph">${c.glyph}</span></span>
        <span class="charm-name">${esc(c.name)}</span>
        <span class="charm-text">${esc(c.text)}</span>
        <span class="key-hint">${i + 1}</span>
      </button>`).join('')}</div>
    <div class="scale-plaque small">${SCALE_PLAQUE}</div>
    <div class="ladder-title">THE CAPTAIN LADDER — 12 TO SINK</div>
    ${ladderHtml({ ...state, captainIndex: state.captainIndex + 1 })}
  </main>`;
}

export function renderVictory(state) {
  return `${harborBackdrop()}<main class="screen end-screen victory">
    <div class="house-sign">⚓ THE GILDED GULL ⚓<small>the house ledger, final page</small></div>
    <div class="end-medal">${captainPortraitSvg(11, 'victory')}<span class="end-medal-tag">KING UNDERTOW · SUNK ✓</span></div>
    <h2 class="screen-title huge">YOU SANK ALL 12 CAPTAINS!</h2>
    <p class="tagline">King Undertow played your hand beautifully — and still went down.
    The harbor is yours: <strong>◉ ${state.doubloons} doubloons</strong>,
    <strong>${state.tricksWon} tricks won</strong>, <strong>${state.charms.length} charms</strong> on your belt.</p>
    <div class="scale-plaque">${SCALE_PLAQUE}</div>
    ${charmRow(state)}
    ${ladderHtml(state)}
    <button type="button" class="big-button" data-action="restart">SAIL AGAIN ⏎</button>
  </main>`;
}

export function renderLoss(state) {
  const r = state.lastResult;
  return `${harborBackdrop()}<main class="screen end-screen loss">
    <div class="house-sign">⚓ THE GILDED GULL ⚓<small>the house ledger, a wet page</small></div>
    <div class="end-medal">${captainPortraitSvg(state.captainIndex, 'loss')}<span class="end-medal-tag">${esc(r.captain.name).toUpperCase()} · STILL AFLOAT</span></div>
    <h2 class="screen-title huge">${esc(r.captain.name)} sinks you.</h2>
    <p class="tagline">He played <strong>your own hand</strong> against you, ${r.tricksHis} tricks to ${r.tricksMine}.
    You reached captain <strong>${state.captainIndex + 1} of 12</strong> with ◉ ${state.doubloons} doubloons
    and ${state.charms.length} charms. The tide always comes back in.</p>
    <div class="scale-plaque">${SCALE_PLAQUE}</div>
    ${charmRow(state)}
    ${ladderHtml(state)}
    <button type="button" class="big-button" data-action="restart">SWAP HANDS AGAIN ⏎</button>
  </main>`;
}
