# 0.56 — Outfit continuity

In 0.55 the gait renderer replaced each original lower sprite with a generic
procedural shape. Version 0.56 uses the same source art in place, at the same
scale: standing and moving actors differ only in pose. Every moving boot is
a single rigid image patch from that sheet; the matching pant sections bend
at calibrated landmarks. The jacket and gear overlays use their existing
equipment selection and the same motion pivot. Nothing is recoloured or
swapped for a walking outfit. Long coats keep the main hem together.

Fallout Tactics reference: [Interplay manual, movement](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/38420/manuals/Fallout_tactics_manual_EN.pdf#page=9)
and the [original trailer published on Steam](https://store.steampowered.com/app/38420/Fallout_Tactics/).
The reference separates walking from running and uses directional actor
sprites. Our current art keeps its authored three-quarter view and mirroring;
no eight-direction art or new equipment slots are implied.

## Content contract

Add a new wardrobe style to the standing sprite selection or supply a
matched layered source, then calibrate its leg landmarks in `stride-art53.js`.
Same/source art must be used for both movement modes; an unregistered sheet
still appears as the original full outfit instead of borrowing another
character's boots. Current upper overlays, gear stats, collision, saves and
localization are unchanged. Movement mode is not used to select gear.

## Verification

- All 12 current locomotion rigs, including long coats, light/heavy bodies
  and named foes: original source traced for both leg textures, start/stop
  using the unmodified sheet, silhouette checked across walk/run/crouch.
- Phone-sized single/double tap movement, tactical walk/run from End Turn,
  two inventory gear upgrades, save and RU/EN through the Android assets.
- Android signing identity and package continuity checked. Browser viewport
  tests do not constitute a physical-device installation.
