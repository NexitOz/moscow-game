# «Эхо на лестнице» / Echo on the Stairwell

A fictional above-ground building near the existing Sviblovo exit. From the surface use the green courtyard threshold to the right of the metro. This address is invented and is not a new metro requirement.

- Floors 1–11 each have a walkable isometric landing, own scene, clues or supplies, separate stair thresholds, and legal return spawn. The fourth-floor cupboard contains a single packet of dog food; the blue door on the seventh floor is where the player meets Shorokh. Neither the rat nor the dog is required to traverse all eleven floors.
- The player approaches calmly, feeds the dog at the blue door, and can call up his card. He can follow and cross zones or wait and be called back in person. A saved game retains his state and exactly one copy of the dog.
- Shorokh helps on explicit End Turn if there is a path to the fight. Never more than once per turn, no contribution to surprise turns, no attacks through walls or across the map. A fight with the rat on floor 9 is optional.
- The journal on the eleventh floor mentions the fictional electric bio-jaw. An empty slot is visible now, but this chapter does not carry, spawn or unlock the device. Future logic requires a real inventory item and a separate unlock flag.
- All new gameplay text has English equivalents; see House74.en and Story74.translation. Additional dog effect credits are in NOTICE.md.

## Verification

Run the two pure content/state checks `node test-house74.cjs` and `node test-hound74.cjs`. Once the pinned art baseline has been materialized, use `ASSET_ROOT=/path/to/runtime/assets WALK_DOWN=1 node test-house74-ui.cjs` with the project Playwright setup and Chromium to reproduce the actual touch route through the house and back.
