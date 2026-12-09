# Heel, whole sole, toe

Scope: the player’s ground contact after the 0.68 movement/turn review.
The walking boot previously looked almost flat throughout stance. There was
an ankle shear at sprint push-off rather than a planted tread.

- Derive the part of stance from the current real committed landing and
  scheduled release. The route and planted foot coordinates are not edited.
- The walking heel meets first, the forefoot lowers, and the heel rises
  around a still-bound toe. A sprint makes a shallower heel strike and
  earlier, stronger push-off; the aerial recovery remains the 0.68 one.
- Preserve the rigid height of the boot, exact cuff-to-ankle attachment
  and leg lengths. Bias the small floor contact shadow toward the actual
  bearing point. Blend previous planted pose into retarget starts.
- Keep the boot steady when stopped or using reduced motion. Do not write
  new input, paths, gear or save format.

`test-contact69.cjs` checks full heel–flat–toe sequences, heading
variations, starts, stops, rigid legs, no floor penetration and zero drift
through 7,797 same-heel or same-toe sample transitions. The test probes
the same physical rig as the game. `capture-contact69.cjs` records a
real side walk, stop, reverse and sprint on Square of Three Stations
at original speed against the same candidate’s 0.68 renderer.
