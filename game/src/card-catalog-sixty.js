// The Gilded Gull — every countable thing in the harbor, in one ledger.
// 60 cards (4 suits x 12 ranks + 12 harbor wonders), 12 captains on the
// ladder, 30 charms to draft, 10 harbor weathers. The cover chips quote
// these exact counts.

export const SUITS = [
  { id: 'gull',    name: 'Gulls',    color: '#ff6b57', deep: '#c73e2c', motto: 'quick wings, quicker tongues' },
  { id: 'anchor',  name: 'Anchors',  color: '#0e7c86', deep: '#09555e', motto: 'what holds, wins' },
  { id: 'lantern', name: 'Lanterns', color: '#f2a81d', deep: '#b97a08', motto: 'light finds every card' },
  { id: 'shell',   name: 'Shells',   color: '#9b5de5', deep: '#6d3bb5', motto: 'the sea keeps secrets' },
];

export const RANKS = [
  'Cabin Pip', 'Deckhand', 'Rigger', 'Lookout', 'Ship Cook', 'Bosun',
  'Mate', 'Quartermaster', 'Navigator', 'First Mate', 'Captain', 'Admiral',
];

// One flavor line per rank — every card face in the deck reads differently.
export const RANK_FLAVOR = [
  'Sweeps the deck, dreams of storms.',
  'Knows every rope by its creak.',
  'Climbs where gulls fear to perch.',
  'Spots trouble three tides out.',
  'Soup so good, mutinies pause.',
  'Whistles orders through the gale.',
  'Keeps the crew honest. Mostly.',
  'Counts doubloons in his sleep.',
  'Reads the stars like street signs.',
  'One step from the big hat.',
  'The whole harbor salutes.',
  'Even the tide asks permission.',
];

// The twelve harbor wonders: special cards with a rule each. `power` is the
// value they fight with; `trick` names the rule the swapped-hands engine runs.
export const WONDERS = [
  { name: 'The Kraken',      power: 14, trick: 'steal',  text: 'Wins loud: steals 4 doubloons.' },
  { name: "Mermaid's Mirror", power: 6, trick: 'mirror', text: 'Swaps both cards\u2019 power.' },
  { name: 'Storm Bell',      power: 9,  trick: 'storm',  text: 'Trump drowns this trick.' },
  { name: 'Golden Gull',     power: 13, trick: 'mend',   text: 'Mends your hull by 4.' },
  { name: 'Sunken Crown',    power: 12, trick: 'crown',  text: 'Doubloons from this trick double.' },
  { name: 'Whale Song',      power: 8,  trick: 'song',   text: 'Both hulls mend by 3.' },
  { name: 'Fog Bank',        power: 7,  trick: 'fog',    text: 'The stronger card forgets 5 power.' },
  { name: 'Pirate Parrot',   power: 10, trick: 'parrot', text: 'Copies the other card\u2019s power, +1.' },
  { name: 'Lighthouse',      power: 11, trick: 'light',  text: 'Always counts as trump.' },
  { name: 'Treasure Map',    power: 5,  trick: 'map',    text: 'Draw a card; gain 6 doubloons.' },
  { name: 'The Siren',       power: 12, trick: 'siren',  text: 'Loser discards their best card.' },
  { name: 'Tidal Wave',      power: 15, trick: 'wave',   text: 'Splashes 3 extra hull damage.' },
];

export function buildSixtyCardDeck() {
  const deck = [];
  for (const suit of SUITS) {
    RANKS.forEach((rankName, i) => {
      deck.push({
        id: `${suit.id}-${i + 1}`, suit: suit.id, rank: i + 1, power: i + 1,
        name: `${rankName} of ${suit.name}`, short: rankName, wonder: null,
        text: RANK_FLAVOR[i],
      });
    });
  }
  WONDERS.forEach((w, i) => {
    deck.push({
      id: `wonder-${i}`, suit: 'wonder', rank: 13, power: w.power,
      name: w.name, short: w.name, wonder: w.trick, text: w.text,
    });
  });
  return deck; // exactly 60
}

// Twelve captains climb the harbor ladder. `skill` 0..1 is how ruthlessly
// they pick from YOUR hand; `trait` bends one rule of the duel.
export const CAPTAINS = [
  { name: 'Pippa Small',        title: 'of the Rowboat Regatta', hull: 18, skill: 0.25, trait: 'none',    hue: '#ff8fab', line: 'I play your hand? Oh, this is a treat!' },
  { name: 'Old Tam',            title: 'the Net-Mender',         hull: 20, skill: 0.35, trait: 'none',    hue: '#7fb069', line: 'Swapped hands, same old sea.' },
  { name: 'Brine Betty',        title: 'Queen of the Fish Market', hull: 22, skill: 0.45, trait: 'greedy', hue: '#f2a81d', line: 'Your cards smell like money, dear.' },
  { name: 'Captain Cormorant',  title: 'the Diving Judge',       hull: 24, skill: 0.5,  trait: 'none',    hue: '#4361ee', line: 'I have read your hand. All of it.' },
  { name: 'Sister Sails',       title: 'of the Chapel Schooner', hull: 26, skill: 0.55, trait: 'mender', hue: '#e0aaff', line: 'The tide provides. So does your hand.' },
  { name: 'Harbor Master Holt', title: 'Keeper of the Ledger',   hull: 28, skill: 0.6,  trait: 'tax',    hue: '#0e7c86', line: 'Every trick is taxed. House rules.' },
  { name: 'The Fog Widow',      title: 'who Sails Unseen',       hull: 30, skill: 0.65, trait: 'foggy',  hue: '#8d99ae', line: 'You cannot play what you cannot see…' },
  { name: 'Baron von Barnacle', title: 'Lord of the Low Tide',   hull: 32, skill: 0.7,  trait: 'armored', hue: '#bc6c25', line: 'My hull, my hand — both are mine.' },
  { name: 'Admiral Anemone',    title: 'of the Coral Fleet',     hull: 34, skill: 0.75, trait: 'none',    hue: '#ef476f', line: 'A swapped hand is still a hand, darling.' },
  { name: 'The Gilded Gull',    title: 'namesake of this house', hull: 38, skill: 0.82, trait: 'greedy', hue: '#ffb703', line: 'I invented this game. Mind your fingers.' },
  { name: 'Mother Tempest',     title: 'Voice of the Storm',     hull: 42, skill: 0.88, trait: 'stormy', hue: '#5a189a', line: 'The storm plays both hands tonight.' },
  { name: 'King Undertow',      title: 'the Last Captain',       hull: 48, skill: 0.94, trait: 'armored', hue: '#023047', line: 'Give me your hand. I will give you the deep.' },
];

// Thirty charms, drafted one at a time between duels.
export const CHARMS = [
  { id: 'brass-compass', name: 'Brass Compass',   glyph: '✦', text: '+2 power when you play a Lantern.' },
  { id: 'gull-feather',  name: 'Gull Feather',    glyph: '∿', text: '+2 power when you play a Gull.' },
  { id: 'iron-anchor',   name: 'Iron Anchor',     glyph: '⚓', text: '+2 power when you play an Anchor.' },
  { id: 'pearl-shell',   name: 'Pearl Shell',     glyph: '◎', text: '+2 power when you play a Shell.' },
  { id: 'tarred-rope',   name: 'Tarred Rope',     glyph: '∞', text: 'Your hull takes 1 less damage.' },
  { id: 'oak-plank',     name: 'Oak Plank',       glyph: '▬', text: '+8 hull at the start of each duel.' },
  { id: 'coin-purse',    name: 'Coin Purse',      glyph: '◉', text: '+2 doubloons per trick you win.' },
  { id: 'spyglass',      name: 'Spyglass',        glyph: '◐', text: 'See the captain\u2019s pick before you choose.' },
  { id: 'lucky-biscuit', name: 'Lucky Biscuit',   glyph: '✿', text: 'Ties go to you.' },
  { id: 'storm-knot',    name: 'Storm Knot',      glyph: '⌘', text: 'Trump bonus is +6 instead of +4.' },
  { id: 'siren-earplug', name: 'Siren Earplugs',  glyph: '♪', text: 'Wonder cards you play gain +2 power.' },
  { id: 'deep-pockets',  name: 'Deep Pockets',    glyph: '▽', text: 'Hold 6 cards in each hand.' },
  { id: 'second-wind',   name: 'Second Wind',     glyph: '☀', text: 'Mend 5 hull after each duel you win.' },
  { id: 'sharp-beak',    name: 'Sharp Beak',      glyph: '➤', text: 'Winning tricks deal +1 hull damage.' },
  { id: 'tide-table',    name: 'Tide Table',      glyph: '≋', text: 'You choose the trump suit each trick.' },
  { id: 'golden-egg',    name: 'Golden Egg',      glyph: '⬤', text: 'Start each duel with 10 doubloons.' },
  { id: 'mirror-polish', name: 'Mirror Polish',   glyph: '◇', text: 'Mermaid\u2019s Mirror also steals 3 doubloons.' },
  { id: 'captains-hat',  name: 'Captain\u2019s Hat', glyph: '♛', text: 'The captain picks 10% worse from your hand.' },
  { id: 'barnacle-shield', name: 'Barnacle Shield', glyph: '⛨', text: 'The first hull damage each duel is turned aside.' },
  { id: 'doubloon-dice', name: 'Doubloon Dice',   glyph: '⚄', text: '+3 doubloons at the start of every tide.' },
  { id: 'sailcloth-patch', name: 'Sailcloth Patch', glyph: '✚', text: 'Mend 2 hull whenever you win a trick.' },
  { id: 'kings-ransom',  name: 'King\u2019s Ransom',  glyph: '♔', text: 'Winning a trick with a wonder pays +5 doubloons.' },
  { id: 'harbor-bell',   name: 'Harbor Bell',     glyph: '🔔', text: 'Every card you play gains +1 power.' },
  { id: 'powder-keg',    name: 'Powder Keg',      glyph: '✸', text: 'Winning by 6+ power deals +3 hull damage.' },
  { id: 'gilded-keel',   name: 'Gilded Keel',     glyph: '⛵', text: '+6 hull at the start of each duel.' },
  { id: 'weather-vane',  name: 'Weather Vane',    glyph: '➶', text: 'Your card gains +2 power unless the weather is Golden Hour.' },
  { id: 'doubloon-net',  name: 'Doubloon Net',    glyph: '≣', text: 'Winning a trick by 4+ power pays +3 doubloons.' },
  { id: 'gulls-bargain', name: "Gull's Bargain",  glyph: '⇄', text: "The captain's card loses 1 power — the gulls tax him." },
  { id: 'patchwork-sail', name: 'Patchwork Sail', glyph: '✂', text: 'Mend 3 hull whenever you lose a trick.' },
  { id: 'trumpet-conch', name: 'Trumpet Conch',   glyph: '📯', text: 'Trump cards you play gain +2 extra power.' },
];

// Ten harbor weathers: one rolls in each tide and bends the trick.
// `short` is the diegetic plaque text on the table ledger.
export const WEATHERS = [
  { id: 'following-wind', name: 'Following Wind', glyph: '≫', short: 'your card +2',       text: 'A fair wind fills your sails: your card gains +2 power.' },
  { id: 'headwind',       name: 'Headwind',       glyph: '≪', short: "captain's card +1",  text: 'The wind favors the captain: his card gains +1 power.' },
  { id: 'golden-hour',    name: 'Golden Hour',    glyph: '☀', short: '+4 doubloons',       text: 'Lanterns gild the water: this trick pays +4 doubloons.' },
  { id: 'squall',         name: 'Squall',         glyph: '⚡', short: 'winner +1 damage',   text: 'A harbor squall: the trick winner deals +1 hull damage.' },
  { id: 'glass-sea',      name: 'Glass Sea',      glyph: '≈', short: 'weaker card +2',     text: 'Mirror-calm water: the weaker card gains +2 power.' },
  { id: 'foghorn',        name: 'Foghorn',        glyph: '♫', short: 'wonders +2',         text: 'The foghorn booms: wonder cards gain +2 power.' },
  { id: 'spring-tide',    name: 'Spring Tide',    glyph: '≋', short: 'both mend 1',        text: 'A kind spring tide: both hulls mend by 1.' },
  { id: 'still-air',      name: 'Still Air',      glyph: '○', short: 'trump: no bonus',    text: 'Dead calm over the harbor: trump gives no bonus.' },
  { id: 'lantern-festival', name: 'Lantern Festival', glyph: '🏮', short: 'lanterns +3',    text: 'Every lantern in the harbor is lit: Lantern cards gain +3 power for both sides.' },
  { id: 'low-tide',       name: 'Low Tide',       glyph: '⌄', short: 'small cards +3',     text: 'The water pulls back and the little boats shine: non-wonder cards of power 4 or less gain +3.' },
];

export const TRICKS_PER_DUEL = 7;
export const HAND_SIZE = 5;
