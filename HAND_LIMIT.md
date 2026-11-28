# Hand cards and cleanup — v0.110

The default maximum hand size is **seven at normal turn cleanup**. This is not a drawing cap: spells and abilities can draw past seven, and the player keeps those cards until cleanup. The fitted hand still fans all current cards. The hand count displays the current size and either `7` or `∞` as the maximum.

In Booster Tutor's combined combat round, cleanup pauses the transition after enemy combat and before the next untap, upkeep and normal draw. Choose exactly the excess physical cards in a mandatory illustrated picker. Confirmation moves those objects to the graveyard, retaining their run IDs, foil state and counters; it does not remove them from the run deck. The next turn then starts once and draws once. Thus seven cards kept at cleanup can become eight after the next normal draw. Extra combat phases do not perform cleanup or draw another card.

Existing paid choices and queued triggers settle before the hand is counted. A run/battle/turn guard and validation of the exact hand references prevent duplicate or stale confirmation. Browsing and insufficient selections do not discard anything. Escape explains the mandatory choice. Screen changes invalidate the continuation. Immortal Expedition can pause for this cleanup without rebuilding its battlefield, attachments, Library or other zones.

## Added reviewed cards

| Card | Generic casting cost | Implemented abilities | Original art |
| --- | --- | --- | --- |
| Spellbook | 0 | No maximum hand size while on your battlefield | Exodus, 1998-06-15 |
| Thought Vessel | 2 | No maximum hand size; tap to add 1 floating generic mana | Commander 2015, 2015-11-13 |

The passive ability remains active when tapped. Cards in hand, Library, graveyard or exile do not remove the maximum. Removing the last source restores seven for the next cleanup, with no immediate mid-turn discard. Both cards enter the reviewed colorless artifact pool used by suitable boosters, shops and the collection. Thought Vessel uses the existing click-to-open action window, spends no mana to activate, taps once, stays in play and untaps normally; its mana is spent/cleared using the existing floating generic mana rules.

Scryfall's current Oracle data and earliest English paper prints are bundled for offline use. Original art/source links:

- Spellbook: <https://scryfall.com/card/exo/138/spellbook?utm_source=api>, image ID `33fb104c-f8ca-4da2-8f1f-8fe6f291407e`.
- Thought Vessel: <https://scryfall.com/card/c15/55/thought-vessel?utm_source=api>, image ID `e0cd769e-1aaf-458c-849f-3b6ebc7fd8c5`.

Exact API source URLs and print metadata are retained in `cards.js`.

## Rounded hand art

The hand-card button clips its child layers to a proportional rounded edge; its own outer shadow remains visible. The animated `hand-sway104` wrapper has the same rounded clipping and an opaque CSS mask, so regular images, foil sheen and physical run-counter marks cannot leak through square corners during movement. Card proportions, the fan transform, drag hit areas and hover behavior remain intact.

## Validation

```sh
node --test tests/hand-limit.test.cjs
node tests/hand-limit-browser.test.cjs
node --test $(rg --files tests -g '*.test.cjs' | rg -v 'browser')
node tests/tactics-browser.test.cjs
node tests/warleaders-browser.test.cjs
node tests/arrow-forecast-browser.test.cjs
```

The complete nonbrowser run passes **592 tests**, including eleven new cases for the draw/cleanup distinction, exact physical discard, one continuation/draw, unlimited sources and removal, mana activation, waiting triggers, stale selections and extra combats. Existing catalog-count assertions now include the two additions, for 240 bundled cards; fixtures that omit the new rule module retain their deliberately limited playable subsets.

Browser checks cover both searchable cards and local images; seven fitted mandatory-choice layouts with complete cards; Escape and insufficient/exact selection; controller navigation; actual passive casting and Vessel activation; destruction of the last source; normal/foil/idle corner clipping; and a persistent Immortal wave with deferred cleanup. Existing tactical and combat-legend flows and the seven-size arrow forecast checks also pass.
