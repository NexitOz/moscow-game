# Step-to-run control — test branch on 0.62

The published 0.62 package remains unchanged. This branch is a visual control:
one scene, real ground taps, one uninterrupted walk-to-run transition at normal
speed, and no diagnostic overlay in the delivered short clip.

- The existing two fixed bone lengths and 0.62 contact planner remain the
  foundation. A wider aerial window is used only in the already-eligible,
  straight fast-run phase; locked soles and corner/finish stance are unchanged.
- The upcoming contact timing drives push-off, a short arc and the recovery
  after landing. The ankle tilts around the exact registered sole, never
  compensating by dragging the support point.
- Use the existing separate sleeve/hand meshes in Upper59; preserve the
  shoulder and elbow pivots. Bends and opposing movement of the arms are
  guided by the actual ankle lead, the pelvis, and the measured speed.
- The shoulders oppose the pelvis and forward pitch deepens on propulsion.
  Only the bottom of the same original coat texture is deformed by a small
  delayed signal. The coat is not a new sprite or a movement constraint.
- The first tap of a sprint double-tap on the same distant target no longer
  requests a redundant reroute. The second tap accelerates the already-walking
  route. No bindings, map navigation, AP, save format or inventory change.
- Optional browser instrumentation: `?gaitProbe=1` publishes renderer samples
  for verification, without drawing a skeleton. `capture-run63.cjs` exercises
  mobile game touch controls and verifies the visible rig and active foot pivots.

Animation reference: [Hamner and Delp, 2013](https://pubmed.ncbi.nlm.nih.gov/23246045/)
distinguishes loading from upward propulsion into flight and describes arms
counteracting leg angular momentum. The animation uses illustrative timing,
not captured human motion or an estimate of actual forces.
