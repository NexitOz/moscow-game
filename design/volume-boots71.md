# Boot volume after rejecting 0.70
The 0.70 before/after still still used a flat, oblique photo cut for a boot.
Matching the ankle centre and hiding its rectangular collar did not
fix the silhouette. The cut faced sideways even on a rear diagonal,
and a flat stretched toe could land visually before/after its sole.

This private review replaces that cut in active player movement with a
small textured volume: separate heel, low rounded toe cap, heel counter,
shaft and sole. Geometry is projected in the actual foot heading, including
foreshortening. The lower shaft follows the foot; the upper part follows
the shin and is covered by the same cloth mesh through the ankle. The
leather palette and uneven surface are sampled from each actor's own
boot artwork, and resting items/equipment illustrations are not replaced.
No new physics, stride, controls, navigation, gear, camera or saves.
The 0.69/0.70 physical solver and contact locations are byte-identical.

`test-volume-boots71.cjs` checks both ground tread endpoints, planted
height, silhouette, visible upper boot and projected width in eight
bearings, across seven build/outfit combinations: 1,120 poses, 2,240
boots and 4,480 exact world heel/tip checks.
`capture-boots71.cjs` records real touch paths on Square of Three Stations
at 1×. The left 0.70 and centre candidate share the very same pose
and frame clock; the right panel is the actual game canvas. Set
`MOTION_VIEW=rear` for the rear diagonal capture. No APK published.
