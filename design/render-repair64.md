# Grounded gait: render-binding follow-up to 0.63

Test branch only, based on the frozen d1d2f2f source. Contact planning,
world-space locks, IK lengths, stride speed, pathfinding and save data are
unchanged. The reviewed patch is kept as part of this branch.

- Bind the sleeve to its anatomical leg lane before applying counter-swing;
  rotate the upper body about the actual projected pelvis, not the sprite cut.
- Fill the hollow side of the torso with adjacent cloth from the same
  garment. Mask the coat cuff along the original hand silhouette, not a
  rectangular slice of the coat skirt. Keep the standing source unchanged.
- Carry source trouser texture continuously over a shaped bend, between
  hip and ankle, with rounded knee volume and no independent strip ends.
  On coats, sample the matching original hero trousers as the hidden cloth.
  Boots still come from the equipped sprite and are pinned at the same sole.
- Do not paint the legacy vector coat over a sprite which already contains
  the equipped coat. Other armor and held-item overlays are unchanged.

`test-render-bindings-review.cjs` checks the archived defect in eight
directions. `test-torso64.cjs` and `test-knees64.cjs` check real Canvas
pixels. `capture-diagonal64.cjs` uses the real map and touchscreen to walk,
double-tap to run along the same route, and stop. A single capture displays
the full character on neutral ground and the same pose on the game canvas;
the opt-in probe replays the live pose without stepping the clock or
changing contacts. No changes to the public distribution are made.
