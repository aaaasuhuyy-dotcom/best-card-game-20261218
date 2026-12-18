// The swapped-hands engine — the whole twist lives here, DOM-free so the
// play-test can duel a thousand captains in Node without a browser.
//
// THE RULE THAT BREAKS: you never play your own hand. The captain across
// the table plays a card out of YOUR hand against you, and you answer by
// playing a card out of HIS hand. Both hands lie face-up, so every trick
// is a small betrayal you can see coming.

import { buildSixtyCardDeck, CAPTAINS, CHARMS, SUITS, WEATHERS, TRICKS_PER_DUEL, HAND_SIZE }
  from './card-catalog-sixty.js';

export function makeSeededRandom(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shuffled(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function newVoyage(seed) {
  const rand = makeSeededRandom(seed);
  return {
    seed, rand, screen: 'title', captainIndex: 0, charms: [],
    doubloons: 0, duelsWon: 0, tricksWon: 0, log: [],
    duel: null, draftOffer: [], lastResult: null,
  };
}

// One of the ten harbor weathers rolls in each tide.
export function rollWeather(state) {
  return WEATHERS[Math.floor(state.rand() * WEATHERS.length)];
}

export function handSizeFor(state) {
  return HAND_SIZE + (state.charms.includes('deep-pockets') ? 1 : 0);
}

export function startDuel(state) {
  const captain = CAPTAINS[state.captainIndex];
  const deck = shuffled(buildSixtyCardDeck(), state.rand);
  const size = handSizeFor(state);
  const duel = {
    captain, deck,
    myHand: deck.splice(0, size),       // the captain plays THESE against you
    hisHand: deck.splice(0, size + 1),  // you play THESE — house edge: one extra of his
    myHull: 36 + (state.charms.includes('oak-plank') ? 8 : 0) + (state.charms.includes('gilded-keel') ? 6 : 0),
    hisHull: captain.hull,
    trick: 1, trump: SUITS[Math.floor(state.rand() * 4)].id,
    weather: rollWeather(state),
    barnacleShieldReady: state.charms.includes('barnacle-shield'),
    playedByMe: null, playedByCaptain: null, banner: '',
    phase: 'choose', tricksMine: 0, tricksHis: 0, spyglassPeek: null,
  };
  if (state.charms.includes('golden-egg')) state.doubloons += 10;
  if (state.charms.includes('doubloon-dice')) state.doubloons += 3;
  state.duel = duel;
  state.screen = 'table';
  state.log = [`${captain.name} ${captain.title} sits down. “${captain.line}”`,
    `${duel.weather.glyph} ${duel.weather.name} — ${duel.weather.text}`,
    'Hands are swapped: the captain plays YOUR hand, you play HIS.'];
  if (state.charms.includes('spyglass')) duel.spyglassPeek = captainPickIndex(state, duel);
  return duel;
}

export function effectivePower(state, card, owner, trump, otherCard) {
  let power = card.power;
  const weather = state.duel?.weather?.id;
  const trumpBonus = weather === 'still-air' ? 0
    : state.charms.includes('storm-knot') && owner === 'me' ? 6 : 4;
  if (card.suit === trump || card.wonder === 'light') power += trumpBonus;
  if (weather === 'following-wind' && owner === 'me') power += 2;
  if (weather === 'headwind' && owner === 'captain') power += 1;
  if (weather === 'foghorn' && card.wonder) power += 2;
  if (weather === 'lantern-festival' && card.suit === 'lantern') power += 3;
  if (weather === 'low-tide' && !card.wonder && card.power <= 4) power += 3;
  if (owner === 'captain' && state.charms.includes('gulls-bargain')) power -= 1;
  if (owner === 'me') {
    const suitCharm = { gull: 'gull-feather', anchor: 'iron-anchor', lantern: 'brass-compass', shell: 'pearl-shell' }[card.suit];
    if (suitCharm && state.charms.includes(suitCharm)) power += 2;
    if (card.wonder && state.charms.includes('siren-earplug')) power += 2;
    if (state.charms.includes('harbor-bell')) power += 1;
    if (weather && weather !== 'golden-hour' && state.charms.includes('weather-vane')) power += 2;
    if ((card.suit === trump || card.wonder === 'light') && state.charms.includes('trumpet-conch')) power += 2;
  }
  if (card.wonder === 'parrot' && otherCard) power = otherCard.power + 1;
  return power;
}

// The captain reaches into YOUR hand. Skill = how often he takes the best
// card for himself instead of a merely decent one.
export function captainPickIndex(state, duel) {
  const hand = duel.myHand;
  if (!hand.length) return -1;
  const scored = hand.map((card, i) => ({ i, p: effectivePower(state, card, 'captain', duel.trump, null) }));
  scored.sort((a, b) => b.p - a.p);
  let skill = duel.captain.skill - (state.charms.includes('captains-hat') ? 0.1 : 0);
  if (state.rand() < Math.max(0, skill)) return scored[0].i;
  const pool = scored.slice(0, Math.min(3, scored.length));
  return pool[Math.floor(state.rand() * pool.length)].i;
}

// You pick from HIS hand (index into hisHand); the captain answers from
// YOUR hand. Returns a report the renderer turns into banners and splashes.
export function playTrick(state, hisHandIndex) {
  const duel = state.duel;
  if (!duel || duel.phase !== 'choose') return null;
  if (hisHandIndex < 0 || hisHandIndex >= duel.hisHand.length) return null;

  const mine = duel.hisHand.splice(hisHandIndex, 1)[0];       // played BY me, FROM his hand
  const capIdx = duel.spyglassPeek != null && duel.spyglassPeek < duel.myHand.length
    ? duel.spyglassPeek : captainPickIndex(state, duel);
  const theirs = duel.myHand.splice(capIdx, 1)[0];            // played BY captain, FROM my hand
  duel.playedByMe = mine;
  duel.playedByCaptain = theirs;

  let trump = duel.trump;
  if (mine.wonder === 'storm' || theirs.wonder === 'storm') trump = 'none';
  let myPower = effectivePower(state, mine, 'me', trump, theirs);
  let hisPower = effectivePower(state, theirs, 'captain', trump, mine);
  const notes = [];

  if (mine.wonder === 'mirror' || theirs.wonder === 'mirror') {
    [myPower, hisPower] = [hisPower, myPower];
    notes.push('The Mirror swaps both powers!');
    if (mine.wonder === 'mirror' && state.charms.includes('mirror-polish')) {
      state.doubloons += 3; notes.push('Mirror Polish steals 3 doubloons.');
    }
  }
  if (mine.wonder === 'fog' || theirs.wonder === 'fog') {
    if (myPower > hisPower) myPower -= 5; else if (hisPower > myPower) hisPower -= 5;
    notes.push('Fog makes the stronger card forget.');
  }
  if (duel.weather?.id === 'glass-sea' && myPower !== hisPower) {
    if (myPower < hisPower) myPower += 2; else hisPower += 2;
    notes.push('Glass Sea lifts the weaker card by 2.');
  }
  if (duel.captain.trait === 'foggy' && duel.trick % 2 === 0) { myPower -= 1; notes.push('The Fog Widow dims your card.'); }
  if (duel.captain.trait === 'stormy') { hisPower += 1; notes.push('Mother Tempest rides the storm.'); }

  let winner = myPower > hisPower ? 'me' : hisPower > myPower ? 'captain'
    : state.charms.includes('lucky-biscuit') ? 'me' : 'tie';
  const margin = Math.abs(myPower - hisPower);
  let damage = winner === 'tie' ? 0 : 1 + Math.min(6, Math.ceil(margin / 2));
  if (winner === 'me' && state.charms.includes('sharp-beak')) damage += 1;
  if (winner === 'captain' && state.charms.includes('tarred-rope')) damage = Math.max(0, damage - 1);
  if (winner === 'me' && duel.captain.trait === 'armored') damage = Math.max(1, damage - 1);
  if ((mine.wonder === 'wave' && winner === 'me') || (theirs.wonder === 'wave' && winner === 'captain')) damage += 3;
  if (duel.weather?.id === 'squall' && winner !== 'tie') { damage += 1; notes.push('The Squall adds 1 hull damage.'); }
  if (winner === 'me' && margin >= 6 && state.charms.includes('powder-keg')) {
    damage += 3; notes.push('The Powder Keg blows for +3 hull damage!');
  }
  if (winner === 'captain' && damage > 0 && duel.barnacleShieldReady) {
    damage = 0; duel.barnacleShieldReady = false;
    notes.push('The Barnacle Shield turns the damage aside!');
  }

  let coins = Math.round((mine.power + theirs.power) / 2);
  if (mine.wonder === 'crown' || theirs.wonder === 'crown') coins *= 2;
  if (duel.weather?.id === 'golden-hour') { coins += 4; notes.push('Golden Hour gilds the trick: +4 doubloons.'); }

  if (winner === 'me') {
    duel.hisHull -= damage; duel.tricksMine++; state.tricksWon++;
    state.doubloons += coins + (state.charms.includes('coin-purse') ? 2 : 0);
    duel.banner = `YOUR TRICK! ${mine.short} beats ${theirs.short} — ${damage} hull damage, +${coins} doubloons`;
  } else if (winner === 'captain') {
    duel.myHull -= damage; duel.tricksHis++;
    if (duel.captain.trait === 'greedy') state.doubloons = Math.max(0, state.doubloons - 2);
    if (duel.captain.trait === 'tax') state.doubloons = Math.max(0, state.doubloons - 1);
    duel.banner = `CAPTAIN'S TRICK — he played ${theirs.short} from YOUR hand for ${damage} hull damage`;
  } else {
    duel.banner = `DEAD TIDE — ${mine.short} meets ${theirs.short}, nobody bleeds`;
  }

  // Wonder side-effects, whoever played the card.
  for (const [card, owner] of [[mine, 'me'], [theirs, 'captain']]) {
    if (card.wonder === 'steal' && winner === owner) {
      if (owner === 'me') state.doubloons += 4;
      else state.doubloons = Math.max(0, state.doubloons - 4);
      notes.push('The Kraken steals 4 doubloons!');
    }
    if (card.wonder === 'mend' && owner === 'me') { duel.myHull += 4; notes.push('The Golden Gull mends your hull.'); }
    if (card.wonder === 'song') { duel.myHull += 3; duel.hisHull += 3; notes.push('Whale Song mends both hulls.'); }
    if (card.wonder === 'map' && owner === 'me') { state.doubloons += 6; notes.push('The Treasure Map pays 6 doubloons.'); }
    if (card.wonder === 'siren' && winner !== 'tie' && winner !== owner) {
      const loserHand = owner === 'me' ? duel.myHand : duel.hisHand;
      if (loserHand.length) {
        let best = 0;
        loserHand.forEach((c, i) => { if (c.power > loserHand[best].power) best = i; });
        notes.push(`The Siren makes the loser discard ${loserHand.splice(best, 1)[0].short}.`);
      }
    }
  }
  if (winner === 'me' && state.charms.includes('sailcloth-patch')) {
    duel.myHull += 2; notes.push('The Sailcloth Patch mends your hull by 2.');
  }
  if (winner === 'me' && mine.wonder && state.charms.includes('kings-ransom')) {
    state.doubloons += 5; notes.push("The King's Ransom pays +5 doubloons for the wonder.");
  }
  if (winner === 'me' && margin >= 4 && state.charms.includes('doubloon-net')) {
    state.doubloons += 3; notes.push('The Doubloon Net hauls in +3 doubloons for the wide win.');
  }
  if (winner === 'captain' && state.charms.includes('patchwork-sail')) {
    duel.myHull += 3; notes.push('The Patchwork Sail mends your hull by 3.');
  }
  if (duel.weather?.id === 'spring-tide') {
    duel.myHull += 1; duel.hisHull += 1; notes.push('Spring Tide mends both hulls by 1.');
  }
  if (duel.captain.trait === 'mender') duel.hisHull += 1;

  state.log.unshift(duel.banner, ...notes);
  state.log = state.log.slice(0, 6);
  duel.phase = 'reveal';
  duel.lastReport = { mine, theirs, myPower, hisPower, winner, damage, coins, notes };
  return duel.lastReport;
}

export function nextTrick(state) {
  const duel = state.duel;
  if (!duel) return;
  const duelOver = duel.myHull <= 0 || duel.hisHull <= 0 || duel.trick >= TRICKS_PER_DUEL;
  if (duelOver) return finishDuel(state);
  duel.trick++;
  duel.trump = SUITS[Math.floor(state.rand() * 4)].id;
  duel.weather = rollWeather(state);
  if (state.charms.includes('doubloon-dice')) state.doubloons += 3;
  state.log = [`${duel.weather.glyph} ${duel.weather.name} — ${duel.weather.text}`, ...state.log].slice(0, 6);
  while (duel.myHand.length < handSizeFor(state) && duel.deck.length) duel.myHand.push(duel.deck.pop());
  while (duel.hisHand.length < handSizeFor(state) + 1 && duel.deck.length) duel.hisHand.push(duel.deck.pop());
  duel.playedByMe = null; duel.playedByCaptain = null; duel.banner = '';
  duel.phase = 'choose';
  duel.spyglassPeek = state.charms.includes('spyglass') ? captainPickIndex(state, duel) : null;
}

export function finishDuel(state) {
  const duel = state.duel;
  const won = duel.hisHull <= 0 || (duel.myHull > 0 && duel.tricksMine > duel.tricksHis)
    || (duel.myHull > 0 && duel.tricksMine === duel.tricksHis && duel.myHull >= duel.hisHull);
  state.lastResult = {
    won, captain: duel.captain, tricksMine: duel.tricksMine, tricksHis: duel.tricksHis,
    myHull: duel.myHull, hisHull: duel.hisHull,
  };
  if (!won) { state.screen = 'loss'; return state.lastResult; }
  state.duelsWon++;
  if (state.charms.includes('second-wind')) state.doubloons += 5;
  if (state.captainIndex >= CAPTAINS.length - 1) { state.screen = 'victory'; return state.lastResult; }
  const pool = CHARMS.filter((c) => !state.charms.includes(c.id));
  state.draftOffer = shuffled(pool, state.rand).slice(0, 3);
  state.screen = 'draft';
  return state.lastResult;
}

export function draftCharm(state, charmId) {
  if (charmId && !state.charms.includes(charmId)) state.charms.push(charmId);
  state.captainIndex++;
  return startDuel(state);
}

// A thoughtful autopilot for the play-test, playing the way the swapped
// hands invite: you can see the best card he can take from your hand, so
// win as cheaply as possible — or sacrifice your weakest card from his
// hand when the trick is already lost. If this cannot finish voyages,
// the game is broken.
export function autopilotVoyage(seed) {
  const state = newVoyage(seed);
  startDuel(state);
  let guard = 0;
  while (guard++ < 500) {
    if (state.screen === 'table') {
      const duel = state.duel;
      if (duel.phase === 'choose') {
        const hisBest = Math.max(...duel.myHand.map(
          (c) => effectivePower(state, c, 'captain', duel.trump, null)), 0);
        const mine = duel.hisHand.map((c, i) => ({
          i, p: effectivePower(state, c, 'me', duel.trump, null),
        })).sort((a, b) => a.p - b.p);
        const canWin = mine[mine.length - 1].p > hisBest;
        playTrick(state, canWin ? mine[mine.length - 1].i : mine[0].i);
      } else nextTrick(state);
    } else if (state.screen === 'draft') {
      draftCharm(state, state.draftOffer[0]?.id);
    } else break;
  }
  return state;
}
