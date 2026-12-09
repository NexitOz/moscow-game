# 0.62 — Скелет шага / Grounded leg rig

The former projected visual calf was a continuous source-image warp. Stable
anchors by themselves did not preserve the shape or the true leg lengths.

* `leg-rig62.js` solves a pelvis and two hip–knee–ankle pairs in ground X/depth
  and height. Both lengths are fixed. The pelvis moves within the shared reach
  region rather than sliding a contact or extending a leg to reach it.
* `stride-art53.js` projects these joints and draws separately clipped pieces from
  that outfit's lower fabric. The original boot is registered at its sole and
  cuff. The torso is moved before painting it; this never translates the feet.
* `locomotion53.js` still advances along collision-tested grid segments and
  measures travelled ground distance independently of the camera. The two
  gaits have different contact spacing, double-support intervals, pelvis
  height, lift and reach. A long straight sprint has a brief aerial phase.
  The unfinished swing and planted foot carry into a redirected route.
* On arrival the engine keeps the two world contacts for the idle pose. A scene
  change or save reload resets this rendering state. Equipment, AP and nav
  rules are unchanged. Legacy un-oriented art is not used for humanoid travel.
* Add `?rig62=trace` to the browser QA entry page to reveal the production
  geometry. Green is a planted sole pivot, and the two other colors trace the
  respective hip, knee and ankle. Press F8 to hide the overlay. Follow-through
  of the upper body is suppressed only in this QA mode.
* Unit coverage: eight bearings, long straight travel, 90° turn, 180° reversal,
  short route, stopping, and carried contacts at 30 and 60 Hz. Browser coverage:
  actual taps in eight bearings, wall and camera pass, stance and garment checks
  across 12 character rigs, inventory and NPC movement.
