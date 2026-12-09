# Whole-body gait: comparison on the square and in the entrance hall

Test branch on Android 0.65; public distribution unchanged. In the actual
phone recording the short reversals in the square exposed a hard switch
between the face and an approximate painted back. At run speed the
medium-build hero also had a visible waist-to-thigh separation at some
contacts. Comparing only the long coat masked that fault.

- Keep world speed, floor contact windows, the solver, navigation and saves.
- Bring the upper-body pose onto the actual step. It keeps its original
  proportions, has a distinct forward run posture around the pelvis, and
  eases the handover of near and far sleeves on short turns. Route skinning
  no longer adds torso squash or elbow shear from independent offsets.
- A source-textured shared waist joins the two existing trouser meshes.
  Thigh roots enter this waist before the sleeve/torso layer is painted.
  A moving boot no longer reorders the whole thigh in a clear three-quarter view.
- For the medium hero from the recording there are calibrated redraws of the
  same clothing from straight front, side and three-quarter rear. Separate
  direction drawings are selected by actual bearing, not by travel command;
  the same foot pivots map the boot art. Newly addressed hero render only,
  not a claim that a complete eight-view art set exists for all NPCs.

The three new texture plates were made with the built-in image generator,
using the game's original medium hero cutout as the sole visual reference:
rotate that same buzzcut man and worn olive canvas vest, brown sweater,
crossbody bag, patched cargo trousers and burgundy boots to front, right side
and three-quarter rear in orthographic isometric lighting. Transparent,
no scenery, no weapons, same proportions; not Fallout game art.
Files: `assets/art/bodymiddle66front.webp`, `assets/art/bodymiddle66side.webp`,
`assets/art/bodymiddle66rear.webp`. They are calibrated to the existing
pixel height, with per-angle shoulder, elbow, ankle and sole landmarks.

`test-gait66.cjs` validates the shape-preserving upper pose in eight bearings.
`capture-whole-gait66.cjs` gives 0.65 and the new render of the same live pose
next to the actual game canvas, at 1×. It uses real mobile taps for walk,
sprint, stop and reversal. Pass `GAIT_SCENE=komvest` for the entrance hall;
the default is the square. No phone-specific performance claims.
