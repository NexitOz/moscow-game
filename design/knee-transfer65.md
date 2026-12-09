# Knee continuity during gait contact transitions

Based on the isolated 0.64 render branch, not the public APK. Gate changes on
visual review. The previous visual patch fixed clothing geometry but the
pelvis still switched from equal aerial support to one full side at contact.
When two boots overlapped, an arbitrary transfer interval could outlast the
short actual contact overlap and jump at release. The knees inherited both
jumps even though the planted boot positions were correct.

- Finish weight transfer within the actual overlap when both boots touch.
  Across running flight, interpolate between the outgoing and incoming hips;
  use zero-slope ends at release and touchdown.
- Have the swing boot recover earlier and come down more gently. This changes
  only the height of the boot off the floor, not its planar path or timing.
  Use a conservative soft minimum where both leg reach constraints cross.
- Keep the collision root, travel speed, controls, plant windows, registered
  boot contacts, fixed lengths and the existing sleeve/garment work.

`node test-knee-transfer65.cjs` probes immediately before/after walk and run
events in eight bearings. Provide `KNEE_BASELINE` (the archived original
`assets/leg-rig62.js`) to replay the old discontinuity and verify identical
support points. Provide the same variable to `capture-diagonal64.cjs` for a
frame-synchronous comparison: before and after draw from the exact same
gameplay pose, with the corrected in-game capture on the right, no retiming.
No native Android or physical-phone test for this branch.
