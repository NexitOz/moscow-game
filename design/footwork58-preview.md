# 0.58 — Planted gait and weight transfer

## What we compared
The user supplied a 22-second recording of Fallout Tactics. In the main
gameplay area around 6.7–8.2 seconds, a character passes a doorway on a
diagonal. Its heading follows the corridor and the steps are compact, with
little shift of the torso while weight changes feet. The small compressed
sprites do not support measuring precise joint angles. Compare gameplay and
commands with the [official Fallout Tactics movement manual](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/38420/manuals/Fallout_tactics_manual_EN.pdf#page=9).
We did not reuse any third-party textures or clips in the app.

In 0.57, step spacing used projected screen distance and the visible foot
anchor included an animation envelope and a blend toward the turning body.
The apparent footplant could slide near turns and endpoints. Sprint
mostly increased tempo; long and short motions shared the same spacing.

## What changed
- The path sampler measures distance on the ground plane. Pathfinding,
  obstacle and gate checks stay on their original tiles. Walking and
  running use different distance between heel landings and different
  periods with both feet on the floor. Retapping preserves landed
  and already committed steps. Velocity ramps and brakes on hard corners
  and when approaching the end of the route.
- Planted soles are constrained in world space, including their stance
  offset. Toe-off rotates the original boot around its contact, while
  swing lifts and lowers it. The torso and pelvis follow the support
  rather than pulling the support point under them. The knee uses a
  bounded two-bone joint solution; the same trouser textile bends on a
  local mesh. The hem hides excess movement under long coats.
- These are visual 2D joints and real path constraints, not a medical
  gait simulation or replacement outfits. The 0.57 front/back appearance,
  gear rules, audio, stories, RU/EN and route gameplay remain.

Animation reference: [Kovar, Schreiner & Gleicher, Footskate Cleanup](https://graphics.cs.wisc.edu/Papers/2002/KSG02/).
Weight and loading reference: [Donelan et al., mechanical work in walking](https://www.sciencedirect.com/science/article/pii/S0021929001001695).

## Verification
Projected distance and stride, turn braking, live walk-to-run contact
continuity, IK endpoints, rendered sole position over more than 30,000
support samples, 12 costume rigs and 216 render checks near terrain edges.
Also exercise real mobile movement and battle turns, coat/armor changes,
collision at closed/open station entrances and old saves in the signed
APK's assets. Physical Android installation not tested.
