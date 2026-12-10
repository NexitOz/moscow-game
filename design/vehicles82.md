# Detail pass for the original vehicle models
Based on the `0.81` geometry (`render-vehicles81.py`). The earlier concept remains the silhouette reference. With `ZL_CAR_DRAFT=1`, Blender produces fast previews; do not pack those for the game.

**Kedr:** crowned hood with raised shoulders, laid-out cowl vents and latch, bare badge mount, fender repair and individual scuffs, cloth roof lash and stitched edge. A real inset frame, a directional dirt shader, light scatter and a modeled dashboard, steering wheel and seating replace the opaque slabs.

**Bugay:** true split windshield, a lived-in cabin, optic rings and lens ribs, pressed/hinged door details, chipped sills, damp folds, ties and sewn canvas patch. Dirt accumulates unevenly around seams and under the rub rail, not as one roughness value over the entire vehicle.

Pack the 3× sprites and 1200×686 inspection views with `pack-vehicles81.py`. The draw size and ground anchor are unchanged; acquired vehicle state, collision, gear, shops and overworld speed are untouched. The full-screen view is available only through the existing trunk inspection UI and closes without changing the saved state. Legacy browsers without modal dialog support still have the ordinary in-panel view. The 3× sprite is interpolated once at the final canvas transform.

Review matched-angle in-game crops (not just renders), check the two viewport scales and compare the close view at original pixels. Test with `node test-vehicles82-ui.cjs` against assets extracted from the signed APK.
