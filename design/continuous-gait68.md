# Movement follow-up: stable silhouette when taking a short turn
The supplied phone recording is a 29.0 s screen capture. Only the gameplay
up to ~25.4 s is relevant; the user’s recording is not stored in Git.

Observed on Square of Three Stations (0.67, medium build, default clothing):
- About 03–05, side walking changes trouser/boot shading and torso width
  on the same step; the body intermittently looks thin.
- About 07.5–09, 12.8–13.3 and 18.5–19.1, the reversal and mirror seams
  replace a whole body illustration while the feet still have a step.
- About 20–24, sprinting away from camera looks like a high knee march.
  This is the swing recovery leg, not a planted foot changing tile.

Changes:
- Use adjacent, registered camera art through the old side/front/rear
  thresholds. Normalize the waist anchor and the near-front illustration.
  Blend after matching the upper outlines; a transparent overlay alone
  leaves two visible arms. Facing the camera and facing straight away
  both hold a stable view. Torso pitch is along actual travel rather than
  the mirror sign of the currently shown picture.
- Draw the equipped trousers, legs and boot sole pivots once per pose.
  Take the seat from the 0.67 trouser art, keep a continuous waistband
  width, and interpolate original same-outfit cloth shading for the back.
  No torso transition can replace the leg geometry or paint a second boot.
- Lower recovery only while a boot is in the air; the running recovery and
  walking recovery are distinct. Keep phase, route, velocities, grounded
  pivots, collision, lengths and equipment/load-save behavior.
- This validation targets the supplied medium hero. Other hero builds
  share the revised recovery lift, but do not get unverified new portraits.
  No outfit, equipment perks, NPCs or story content was redesigned here.

`test-continuous68.cjs` uses production Canvas, compares both renderers at
the same poses and analyzes 288 adjacent yaw pairs, fixed legs and contacts.
`capture-continuous68.cjs` uses actual touch input, the same saved hero and
the real map, and records synchronized before/after at native pacing.
