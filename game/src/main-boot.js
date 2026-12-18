// Boot, input, and the four deterministic screenshot scenes (?shot=…).
// Scene 1 is the cover: a trick mid-betrayal, both swapped hands face-up.
import { buildSixtyCardDeck, CAPTAINS, CHARMS, WEATHERS } from './card-catalog-sixty.js';
import { newVoyage, startDuel, playTrick, nextTrick, draftCharm } from './swapped-hands-engine.js';
import { renderTitle, renderTable } from './render-gilded-gull.js';
import { renderDraft, renderVictory, renderLoss } from './render-draft-and-endings.js';
import { sfx, toggleMute } from './harbor-sound-synth.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || 20261218;
const shot = params.get('shot');
let state = newVoyage(seed);
const app = document.getElementById('app');

function sampleFan() {
  const deck = buildSixtyCardDeck();
  const pick = (id) => deck.find((c) => c.id === id);
  return [pick('gull-12'), pick('wonder-0'), pick('lantern-11'), pick('wonder-3'), pick('anchor-10')];
}

function draw() {
  if (state.screen === 'title') app.innerHTML = renderTitle(state, sampleFan());
  else if (state.screen === 'table') app.innerHTML = renderTable(state);
  else if (state.screen === 'draft') app.innerHTML = renderDraft(state);
  else if (state.screen === 'victory') app.innerHTML = renderVictory(state);
  else if (state.screen === 'loss') app.innerHTML = renderLoss(state);
}

function act(action) {
  if (action === 'start') { startDuel(state); sfx.gull(); }
  else if (action === 'next') {
    nextTrick(state);
    if (state.screen === 'victory') sfx.win();
    else if (state.screen === 'loss') sfx.lose();
    else sfx.slap();
  } else if (action === 'restart') { state = newVoyage(seed + Math.floor(Math.random() * 9999)); startDuel(state); sfx.gull(); }
  draw();
}

app.addEventListener('click', (event) => {
  const play = event.target.closest('[data-play]');
  const draft = event.target.closest('[data-draft]');
  const button = event.target.closest('[data-action]');
  if (play) {
    const report = playTrick(state, Number(play.dataset.play));
    if (report) { sfx.slap(); if (report.winner === 'me') sfx.coin(); else if (report.winner === 'captain') sfx.splash(); }
    draw();
  } else if (draft) { draftCharm(state, draft.dataset.draft); sfx.coin(); draw(); }
  else if (button) act(button.dataset.action);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'm') { toggleMute(); return; }
  if (key === 'enter') {
    if (state.screen === 'title') act('start');
    else if (state.screen === 'table' && state.duel.phase === 'reveal') act('next');
    else if (state.screen === 'victory' || state.screen === 'loss') act('restart');
    return;
  }
  const n = Number(key);
  if (!Number.isInteger(n) || n < 1) return;
  if (state.screen === 'table' && state.duel.phase === 'choose' && n <= state.duel.hisHand.length) {
    const report = playTrick(state, n - 1);
    if (report) sfx.slap();
    draw();
  } else if (state.screen === 'draft' && state.draftOffer[n - 1]) {
    draftCharm(state, state.draftOffer[n - 1].id); sfx.coin(); draw();
  }
});

// --- Screenshot scenes: staged with real engine state, real renders. ---
function stageCover() {
  state.captainIndex = 9; // The Gilded Gull himself
  state.charms = ['brass-compass', 'harbor-bell', 'spyglass'];
  state.doubloons = 47;
  startDuel(state);
  const deck = buildSixtyCardDeck();
  const pick = (id) => deck.find((c) => c.id === id);
  const duel = state.duel;
  duel.trick = 4; duel.trump = 'lantern'; duel.tricksMine = 2; duel.tricksHis = 1;
  duel.weather = WEATHERS.find((w) => w.id === 'golden-hour');
  duel.myHull = 24; duel.hisHull = 19;
  duel.hisHand = [pick('lantern-11'), pick('gull-9'), pick('wonder-5'), pick('shell-12'), pick('anchor-7'), pick('wonder-1')];
  duel.myHand = [pick('wonder-0'), pick('anchor-12'), pick('gull-11'), pick('shell-8'), pick('lantern-6')];
  duel.spyglassPeek = 0; // the Kraken in YOUR hand is marked: he will play it
  duel.playedByMe = pick('lantern-12');
  duel.playedByCaptain = pick('gull-12');
  duel.phase = 'reveal';
  duel.banner = 'HE PLAYED THE ADMIRAL OF GULLS FROM YOUR HAND — AND STILL LOST THE TRICK!';
  duel.lastReport = { winner: 'me', myPower: 19, hisPower: 12 };
  state.log = [duel.banner, '☀ Golden Hour +4 doubloons · Trump Lanterns +4 · the Mirror is still in his hand…'];
}

function stageDraft() {
  state.captainIndex = 4;
  state.charms = ['gull-feather', 'oak-plank'];
  state.doubloons = 63;
  state.draftOffer = [CHARMS[7], CHARMS[22], CHARMS[23]]; // Spyglass, Harbor Bell, Powder Keg
  state.lastResult = { won: true, captain: { name: 'Sister Sails' }, tricksMine: 5, tricksHis: 2 };
  state.screen = 'draft';
}

function stageVictory() {
  state.captainIndex = 11;
  state.charms = ['brass-compass', 'spyglass', 'storm-knot', 'sharp-beak', 'captains-hat', 'second-wind'];
  state.doubloons = 212; state.tricksWon = 58; state.duelsWon = 12;
  state.screen = 'victory';
}

function stageLoss() {
  // A real loss screen: Mother Tempest (captain 11 of 12) played your own
  // hand against you and won 4 tricks to 3.
  state.captainIndex = 10;
  state.charms = ['brass-compass', 'spyglass', 'storm-knot', 'barnacle-shield', 'sailcloth-patch'];
  state.doubloons = 88; state.tricksWon = 41; state.duelsWon = 10;
  state.lastResult = { won: false, captain: CAPTAINS[10], tricksMine: 3, tricksHis: 4, myHull: 0, hisHull: 17 };
  state.screen = 'loss';
}

if (shot === 'cover') stageCover();
else if (shot === 'loss') stageLoss();
else if (shot === 'draft') stageDraft();
else if (shot === 'victory') stageVictory();
else if (shot === 'title') state.screen = 'title';
draw();
window.__gildedGull = { get state() { return state; }, playTrick, nextTrick, startDuel, draftCharm };
