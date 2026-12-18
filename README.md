# ⚓ The Gilded Gull

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/c/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=the-gilded-gull)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/aaaasuhuyy-dotcom/best-card-game-20261218/rank.svg)](https://make.fun/c/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=the-gilded-gull)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/aaaasuhuyy-dotcom/best-card-game-20261218/reward.svg)](https://make.fun/c/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=the-gilded-gull)

**He plays your hand. You play his.** A swapped-hands card duel in a bright
harbor card house: both hands lie face-up on the table, and every trick the
captain across from you reaches into **your** hand to play against you —
while you answer by playing a card out of **his**.

![A trick mid-betrayal: both swapped hands face-up](screenshots/1-cover-he-plays-your-hand.jpg)

## Why it's fun

- **⇄ The swapped hands** — you never touch your own cards. Your Admiral is
  a weapon the captain will use on you, so every draw is a dilemma: is the
  Kraken in your hand a threat to fear, or bait to plan around? His hand is
  your arsenal, and he knows exactly what you're holding.
- **☀ Trump tide** — the trump suit (Gulls, Anchors, Lanterns, Shells)
  changes every tide and is worth +4, so the best card in either hand keeps
  changing identity. Read both hands before you commit.
- **★ 12 harbor wonders** — the Kraken steals doubloons, Mermaid's Mirror
  swaps both powers, the Storm Bell drowns trump, the Siren makes the loser
  discard their best card, a Tidal Wave splashes extra hull damage…
- **♛ 12 captains to sink** — from Pippa Small of the Rowboat Regatta to
  King Undertow, each sharper at picking from your hand and bending a rule:
  taxes, fog, armor, greed. Seven tides a duel; crack their hull or win
  more tricks.
- **✦ 30 charms to draft** — win a duel, draft one of three: a Spyglass that
  marks the card he will play from your hand, a Storm Knot for +6 trump,
  Deep Pockets for six-card hands, a Barnacle Shield that turns aside the
  first damage each duel, a Powder Keg for blowout tricks, a Gull's
  Bargain that taxes the captain's card, a Trumpet Conch for trump.
- **☀ 10 harbor weathers** — one rolls in every tide and bends the trick:
  a Following Wind lifts your card, a Golden Hour gilds the doubloons, a
  Squall adds hull damage, Still Air kills the trump bonus, a Lantern
  Festival lifts every Lantern, Low Tide lifts the small cards. The weather
  plaque sits on the table ledger, so you can read it before you commit.
- **♬ A bright storybook harbor** — cream paper, sea teal, coral and
  lantern gold; twelve procedural SVG captain portraits (bandanas,
  eyepatches, a gilded tricorn, one crown), layered card art with counted
  rank pips, bunting over a wooden table, diegetic plaques for every label
  (the ledger, the tide clock, the swapped-hand signs), synthesized
  WebAudio card slaps and gull cries, no libraries and no network.

## How to play

1. **Read both hands.** His hand (top, green sign) is yours to play; your
   hand (bottom, red sign) is his. Nothing is hidden.
2. **Click a card in the captain's hand** (or press `1`–`6`). He answers
   with a card from your hand. Higher power wins the trick; trump is +4,
   and the tide's harbor weather bends the numbers — check its plaque.
3. The winner deals hull damage and pockets doubloons. After **7 tides**
   (or a cracked hull) the duel ends.
4. **Draft a charm**, climb the ladder, sink all **12 captains**.

## Controls

| Input | Action |
|---|---|
| Click a card in his hand | Play it against him |
| `1`–`6` | Play that card / draft that charm |
| `Enter` | Start, next tide, sail again |
| `M` | Mute / unmute the gulls |

## Running it

No build, no dependencies, no network. Serve the `game/` folder with any
static file server:

```sh
cd game && python3 -m http.server 8080   # then open http://localhost:8080
```

Add `?seed=12345` for a repeatable voyage. Source is split into one-job ES
modules under `game/src/` — the sixty-card catalog, the DOM-free
swapped-hands engine (play-testable in Node), renderers per screen, sound,
and deterministic screenshot scenes (`?shot=cover|title|loss|victory`, plus `draft`).

MIT licensed. Built for the make.fun *Best Card Game* bounty.
