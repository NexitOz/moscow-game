# Carry the accepted volume across outfit/body variants
The player accepted the 0.71 volume and asked to keep it with different
clothes. The approved medium lower body keeps its exact shape. The
leather jacket, vest and plate carrier are torso items and do not silently
swap pants or shoes. The worker's coat and the other character builds
use their own atlases. Their fit is measured from the two original boot
shafts; guarded measurements avoid an overlapping coat making one
shoe larger than the other. The boot and ankle hem share the same width,
with its own leather texture and lace projection. Foot length, endpoints,
contact timing, navigation and inventory are unchanged. No new gear
slots or public release are introduced here.

`test-fit-boots72.cjs` exercises seven outfits/builds in eight bearings
for walking and sprinting. The 1,120 Canvas poses prove 2,240 actual
collars and 4,480 sole points with no below-floor vertices. The approved
medium fit is unchanged and the heavy and lean ones differ.

`capture-wardrobe72.cjs` uses actual menu inventory to equip a gear
copy, touch input to walk and retarget in place before stopping, then
a second pass to walk–run–stop. It checks the equipped item and copy
through movement and after reload. `OUTFIT` selects basic, coat,
raiderjacket, vest, rig49 or plate49. `HERO_BODY=heavy` additionally
exercises the heavy body with its distinct silhouette. This is a mobile
browser proof, not an Android performance claim.
