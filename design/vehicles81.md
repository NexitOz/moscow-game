# Колёса из пыли: детализация машин 0.81

Historical snapshot. Use [the 0.82 notes](vehicles82.md) when rebuilding the current art.
`0.80` was the prototype of the transport loop, not the finished vehicle art.
The approved concept is `vehicles-concept.webp`. No logo or stock mesh is used.
The body shape, lights and materials were rebuilt for the same isometric camera.

* **Кедр / Kedr:** narrow olive wagon, three framed side panes, horizontal grille with only the old badge mount, silver fender repair, cold rubber and a tied roof bundle.
* **Бугай / Bugay:** wide rusty utility truck, split glass, round headlamps, vertical grille slots, hood vents, reinforced doors and mildew-stained cargo canvas.

Render both cars in `sprite` and `portrait` mode (see the header in `render-vehicles81.py`). Run `python3 design/pack-vehicles81.py <render folder> assets/art` to install the four WebP files. The near view in the trunk draws the same geometry from a lower angle. The in-world sprites are 2× raster with the original projected tile size; their centre anchor stays on `[18,21]`. Tyre contact shadows follow the projected world footprint. The three centre tiles are blocked while a car actually occupies the garage; the trunk interaction tile stays open.

No changes to prices, travel, combat rules, inventory, saves or the public build. Run `node test-vehicles80.cjs` and `node test-vehicles81-ui.cjs` against exact APK assets to check both cars, near views, route, collision and cargo.
