# 0.59 — Whole-body locomotion and rate blending

The user found that previous steps still looked stiff and suggested mobile
movement and animation blending references. The engine is still the existing
Canvas/WebView isometric RPG. A move remains one tap to walk and two to run.
There is no joystick or engine migration in this change.

## Rig and states
The 0.58 rig fixed foot sliding but the upper body was still one mostly
static image carrying its held item. 0.59 cuts the original sleeves and
hands from the 12 humanoid sheets, including their portions below the waist,
and articulates them at the shoulder and elbow. The matching original body
silhouette remains under the same armor or coat. The head counter-moves
independently, and the held item follows the hand rather than a fixed point
on the canvas. Long weapons use a more restrained carry. All curves and
landmarks were authored for this project; no externally downloaded mocap
or characters were packaged.

Two phase-matched upper-body cycles, walking and running, blend with rest
using actual movement rate. Stance, walk and run do not restart their phase
when a route accelerates. Dialogue, use-item and attack animations still take
over from locomotion in the existing game state. Lower-body contact points,
route collision and inventory rules are unchanged. The projected 2D rig is
not a Unity asset or a full 3D character.

Reference for the technique: [Unity 1D Blend Trees](https://docs.unity.com/en-us/engine/6000.0/manual/animation-section/animation-mecanim/animation-animator-controller/animation-state-machines/animation-blend-trees/blend-tree-1dblending)
and [Godot AnimationTree](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html).

## Verification
Bounded circular phase continuity, speeds from zero through full sprint,
counter-swing of each arm, limited held item pose, moving wrist and shoulder
meshes on all 12 character rigs, and the saved grounded leg tests. Exercise
true mobile taps, live walk-to-run transition, human NPC moves, inventory
and save continuity in mobile Chromium with the assets from the signed APK.
Physical Android testing is not part of this verification.
