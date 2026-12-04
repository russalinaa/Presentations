# Шпаргалка одногруппника: сверка с OM-B

Проверено против OM-B SCAT B737 CL-NG, Issue 06 Rev 01, раздел 2.2. Номера страниц — страницы главы 2 (страница PDF = стр. + 68).
Проверены процедуры от Electrical Power Up до Approach. Остальные (Landing, After Landing, Parking, Shutdown, Secure) проверю, когда буду собирать эти фазы на сайте.

Обозначения: ❌ ошибка, ➕ в OM-B есть, в шпаргалке пропущено, ❓ в этой процедуре OM-B такого нет (значение могло прийти из другого документа, по OM-B 2.2 не подтверждается).

## Electrical Power Up (2.2.9, стр. 21–23)
- ❌ «BAT sw — ON». В OM-B: **BATTERY switch …… Guard closed**.
- ❓ «DC voltmeter — Rotate BAT (24V)». В 2.2.9 этого шага нет.
- ➕ **STANDBY POWER switch …… Guard closed**, **ALTERNATE FLAPS master switch …… Guard closed**.
- ❌ «Bell CUT-OUT — PUSH» в тесте OVHT/FIRE. В OM-B: **Master FIRE WARN light …… Push**. BELL CUTOUT нажимается только в тесте Wheel well fire warning.
- ❌ «Squib TEST — PUSH (3 green)». В OM-B: **EXTINGUISHER TEST switch …… Check**, затем **TEST Switch …… Position to 1 and hold**, **Release**, то же для положения 2.
- ❌ «1 FUEL PUMP (453) — ON» как обязательный шаг. В OM-B это NOTE: левый насос центрального бака ON, только если APU работает долго и в центральном баке есть топливо. CAUTION: насосы центрального бака ON только если там больше 453 кг / 1000 lbs, и не оставлять их работать без экипажа в кабине.
- ➕ **APU GENERATOR bus switches …… ON** (когда горит APU GEN OFF BUS).
- ➕ **Wheel well fire warning system …… Test**: Test switch Hold to OVHT/FIRE, Fire warning BELL CUTOUT switch Push.

## Preliminary Preflight (2.2.10, стр. 23–28)
- ❓ «HYD Quantity CL-88% / NG-76%», «Oil quantity 85% / 60%», «Oxy mask 100 PSI». В OM-B только «verify sufficient for flight». Есть цифра: при тесте кислорода давление не должно упасть больше чем на **100 psig**.
- ❌ «PMC, ELT, OXY, Recorder — ON». В OM-B у каждого своё положение:
  **(CL) PMC switches …… ON**, **(NG) EEC switches …… ON**, **(CL) ELT switch …… ARM / AUTO**, **(NG) ELT switch …… Guard closed**, **PASSENGER OXYGEN switch …… Guard closed**, **Flight recorder switch …… Guard closed**.
- ❌ «Emer. Evac sw — Guard / Close» для всех. В OM-B этот шаг только для UP-B3724.
- ➕ **IRS mode selectors …… OFF, then NAV** у одногруппника есть, но это первый шаг процедуры, а не последний шаг EPU.

## Preflight F/O (2.2.13) и Captain (2.2.14)
- ❌ «Window HEAT — ON (<10 min)». В OM-B наоборот: включить **не меньше чем за 10 минут** до взлёта (Position switches ON at least 10 minutes before takeoff).
- ❌ «PITOT HEAT — ON / AUTO». В Preflight: **(CL) PITOT STATIC switches …… OFF**, **(NG) PROBE HEAT switches …… OFF**. Включаются только в Before Taxi.
- ❌ «PACKs 1-AUTO / 2-OFF» для всех. В OM-B: **(CL) one switch AUTO or HIGH, one switch OFF**; **(NG) AUTO or HIGH** (обе).
- ❌ «ISOL valve — AUTO» для всех. В OM-B: **(CL) AUTO**, **(NG) OPEN**.
- ❌ «FF / N1 / Quantities — RESET / Pull / Check». **N1 manual set knob …… Push** (не Pull). FUEL FLOW: **Reset** только UP-B3721, на NG **RATE**.
- ✔ «Speed bugs 80, V1, Vr, V2+15, Flap» верно (стр. 43–44: белые bugs 80 kt, V1, VR, V2+15, Flaps UP maneuvering speed). Сами скорости выставляются в Before Start (IAS bugs …… Set).
- ❌ «Pass. signs — ON». В OM-B: **NO SMOKING switch – ON**, **FASTEN BELTS switch – ON (during refuelling OFF)**.
- ❌ «EFIS — DH / MAP / WX-off» без условий. В OM-B: Decision height selector **“-20” or as needed**, Mode **MAP**, WEATHER RADAR **OFF**.
- ❌ «Transponder — SET». В OM-B: Code Indicator **2000, or ID**, Above/Below switch **Above**, Transponder selector **No.1 or No.2 depending who is PF**.
- ➕ Пропущены: CROSSFEED **Closed**, FUEL PUMP switches **OFF (or as needed for APU)**, EMERGENCY EXIT LIGHTS **Guard closed**, WING / ENGINE ANTI-ICE **OFF**, LANDING GEAR lever **DN**, ANTISKID **Guard closed**, STABILIZER TRIM override **Guard closed**. У капитана: SPEEDBRAKE lever **DOWN detent**, Reverse thrust levers **Down**, Forward thrust levers **Closed**, STABILIZER TRIM cutout switches **NORMAL**, Engine start levers **CUTOFF**, Parking brake **Set**, NOSE WHEEL STEERING switch **GUARD closed**.

## Before Start (2.2.21, стр. 62–65)
- ❌ «HYD PUMPS — ON (B or BOTH)». В OM-B зависит от pushback:
  — если pushback нужен и pin не вставлен: **System A HYDRAULIC PUMP switches …… OFF**, **System B electric HYDRAULIC PUMP switch …… ON**. WARNING: не давать давление в систему A, может дёрнуть водило (tow bar).
  — если pushback не нужен или pin вставлен: **Electric HYDRAULIC PUMP switches …… ON**.
- ✔ «Brake press 2800 psi» верно (2,800 psi minimum).
- ❌ «Fuel PUMPs — ON» без условий. Насосы центрального бака ON только если там больше 453 кг; если LOW PRESSURE не гаснет, выключить. AFT и FORWARD — ON.
- ➕ Пропущены: MCP (IAS/MACH = V2, RWY heading, Initial altitude, A/T ARM), Trim: Stabilizer ___ units, Aileron **0**, Rudder **0**.

## Engine Start (2.2.23, стр. 67–69)
- ❌ «Pressure — Check (0.5–1K psi)». В OM-B: минимальное давление запуска **30 psi** на уровне моря, минус **0,5 psi на каждые 1000 ft** превышения.
- ❌ «N2 – 46%: sw off / valve close» для всех. **CL — 46% N2**, **NG — 56% N2**. Если переключатель не ушёл в OFF сам, перевести вручную.
- ✔ PACKs OFF, ENGINE START GRD, Start lever IDLE (при N1 rotation и N2 25%, или максимум motoring и не меньше 20% N2) — верно.

## Before Taxi (2.2.24, стр. 69–72)
- ❌ «Flaps — 5». В OM-B: **Flap lever …… Set takeoff flaps** (по расчёту, не всегда 5).
- ❌ «HYD Pumps — ON (A)». В OM-B: **HYDRAULIC PUMPS switches …… ON** (все).
- ❌ «FLT / GRD — FLT» для всех. Только UP-B3722, UP-B3723, UP-B3724, UP-B3729.
- ➕ Пропущены: ISOLATION VALVE **AUTO**, APU switch **As needed** (CL после 1 минуты охлаждения), Engine start levers **IDLE detent**, WEATHER RADAR **WX, TILT 5º up / ON**, Seat belts **Check fastened**.
- ✔ Generators ON, Pitot/Probe heat ON, Anti-ice as needed, PACKs AUTO, APU BLEED OFF, ENGINE START CONT, Flight controls Check, RECALL — верно.

## Taxi / Before Takeoff (2.2.25–2.2.26)
- ❌ «RECALL — PUSH» в Before Takeoff. В OM-B RECALL относится к Before Taxi.
- ❌ «WX — ON». В OM-B: **WXR or TERR switch …… As needed**.
- ➕ Пропущены: **STROBE light ON** при выходе на полосу, перерасчёт данных при смене ВПП/SID.

## Takeoff (2.2.27, стр. 76–80)
- ❌ «"800 feet" speed — N1 PUSH». Фиксированных 800 ft в OM-B нет: **at thrust reduction height**. Кнопку N1 нажимает PM, только на CL, где нет автоматического уменьшения тяги.
- ❌ «Flaps Up speed — 220 SET». В OM-B: **Set the flaps up maneuvering speed** (значение по расчёту, не фиксированные 220).
- ❌ «BLEEDS — ON» как обычный шаг. Только **If No Engine Bleed Takeoff was performed**: Engine No.2 BLEED ON, APU BLEED OFF, Engine No.1 BLEED ON, ISOLATION VALVE AUTO.
- ❌ «Lights / Taxi light — ON / OFF». TAXI light OFF только на **CL**.
- ➕ Пропущено: на NG на **50 ft RA** проверить, что включился LNAV, если был взведён. Ограничение крена: **15°** до V2+15, **30°** после.
- ❌ After Takeoff «Landing GEAR — OFF, Auto Brake — OFF, VHF NAV — AUTO». В AFTER TAKEOFF checklist (App.1/App.3): **APU AS REQUIRED, ENGINE BLEEDS ON, PACKS AUTO, LANDING GEAR UP & OFF, FLAPS UP NO LIGHTS**, затем **ALTIMETERS STD, X-CHECKED**.

## Climb and Cruise (2.2.32, стр. 88–92)
- ❓ «FL 200/300: Pressure check <7.45 – FL280 – >7.8». Таких цифр в OM-B нет. В OM-B: при прохождении FL100, FL200, FL300 PM проверяет Cabin Altitude и Differential Pressure и говорит: **“Passing FL __, pressurization, altimeters check, climb FL __”**.
- ❓ «10 000 ft: Pressure, CDU, MCP — Check (2000) 4-6». В OM-B на 10 000 ft PM: **Set the FIXED, TURNOFF, LOGO light switches to OFF**, **CHIME ONLY или FASTEN SEAT BELT off → on**, **Set TERR display as needed**, **Check VHF 2 is set to 121,5 Mhz**, **Switch ON flight deck entry video display**.
- ❌ Cruise «Passenger signs — OFF». В OM-B: **FASTEN BELT sign …… AUTO or as required** (это решает командир).
- ✔ «Transponder — BELOW» верно (Set Above/Normal/Below switch to Below). «IN» в OM-B нет.
- ✔ «FL260: altimeter check ±200 ft» верно. Плюс callouts: PM **“ALTIMETERS CHECK, FLIGHT LEVEL 260 PASSING NOW”**, PF **“PLUS/MINUS ___ FEET / ZERO”**, Captain **“RVSM APPROVED”**.

## Descent (2.2.38) и Approach (2.2.39)
- ❌ «Transition Altitude — Altimeter reset Set QNH» в Descent. По OM-B QNH ставится на **transition level** в Approach Procedure: PM **“TRANSITION LEVEL”**, PF **“ALTIMETERS RESET QNH (QFE)___”**, оба **“QNH (QFE) SET”**.
- ❌ «CDU, SPD bugs — Vref+5 or more». В OM-B: Verify or set **VREF** on the Approach Reference Page; (CL) bugs at **VREF, VREF+15** и flaps up maneuvering speed.
- ✔ 10 nm до TOD: FASTEN BELTS **ON**, TCAS **BELOW**, RECALL — совпадает с OM-B (Prior to TOD / Descent checklist).
- ❌ «10 000 ft: Lights RW — ON». В OM-B: **INBOARD/FIXED LANDING ON**, TURNOFF **as required**, LOGO **ON (at night)**, Weather radar **TERR**.
- ❌ «HDG select ±30° до RW», «Speed 180», «Speed 150», «Flaps 1, 5 / 15 / 30» как фиксированные значения. В OM-B: закрылки по Flap Extension Schedule (CL — скорости по весу a/b/c, NG — по дисплею), **“GEAR DOWN, FLAPS 15” не позже 5 nm**, на 8 nm / RA 2500 ft.
- ✔ «VHF NAV — MANUAL set», «VOR/LOC — PUSH» верно (CMAPS: M — VHF NAV MANUAL, A — APP или VOR/LOC).
