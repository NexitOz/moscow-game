# 0.60 — Мягкая остановка / Controlled stop

Разгон и торможение работают по длине проверенного маршрута, не по углу корпуса.
Один тап по земле идёт шагом, двойной повтор в той же точке переключает на бег.
При достижении клетки скорость становится нулевой; при возврате после паузы
первый кадр не догоняет всё пропущенное время. Коллизии, перенос веса,
посадка стоп, одежда и пошаговый бой прежние.

Acceleration and braking follow the validated path, not the character's heading.
Single tap walks; a matching second tap sprints. Arrival means zero speed at the
chosen tile. Resuming after a long frame gap does not jump ahead. Existing clothes,
planted feet, collision and tactical-turn rules are retained.

The preview workflow verifies the signed APK assets in Chromium, then installs
that exact APK over 0.59 on an Android 14 emulator before public pre-release.
