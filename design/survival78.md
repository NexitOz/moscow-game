# Survival 0.78: hunger and thirst only

- Hunger and thirst are the only survival needs. Existing rates, supply and emergency-ration rules, critical movement and combat penalties, and nonlethal HP strain are unchanged.
- Running, walking and combat no longer build a separate fatigue score. Removed its warning, forced stagger, sprint/AP/attack penalties and the additional timed fatigue penalty after the Sokol encounter. The encounter still advances time, affects hunger/thirst and retains its narrative consequences.
- The Pulse terminal is a two-meter display. Wait, wait until dawn and sleeping at safe locations still advance the clock; sleep can restore HP as before when needs are low. NPC schedules and time-of-day visuals are unchanged. Interface shipped in RU and EN with original audio.
- On loading an old save, discard the fatigue/trip-stumble fields and legacy Sokol timer, preserving hunger, thirst, HP, fractional minute accounting, map/quest progress and unrelated data. Already-spent AP in an ongoing battle is not refunded; each ensuing turn uses the new formula.
- Test preview only; not a change to the stable release.
