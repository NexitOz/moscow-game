# 0.57 — Direction-aware movement

The previous rig used world-space footsteps but presented one three-quarter
body sprite with a left or right mirror. Version 0.57 derives the body heading
continuously from the direction of the projected route, including movement
toward/away from the camera and around corners. A turned character keeps the
final heading when stopping. Existing tactical route calculation, timing,
collision, step sounds, actions, AP and inventory rules are unchanged.

The torso eases through the shortest turn, follows the heading and countersways
on steps. Ground-plane stance and boot pitch follow the contact direction of
each foot separately. The bottom sprite and stance are separate from equipped
items. The same source outfit is used for all moves. The rear view is assembled
from that outfit's texture and a reverse view of the same armor/coat overlay;
the game still uses a projected 2D rig, not a fully modeled 3D figure.

References: [Fallout Tactics manual, movement](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/38420/manuals/Fallout_tactics_manual_EN.pdf#page=9)
and [Epic Games Pose Warping](https://dev.epicgames.com/documentation/en-us/unreal-engine/pose-warping-in-unreal-engine).
The latter illustrates how the legs and body can adapt separately to a heading.
No resources or game assets from these references are used.

Verification: eight bearings, angular interpolation at turns, steady contact
bearing for planted feet, real landscape touch input toward/away from the camera
and around a corner, stance after stopping, human opponents in tactical walk and
run, actual changes of outfit, old save and RU/EN through exact signed Android
assets. Physical-device testing was not performed.
