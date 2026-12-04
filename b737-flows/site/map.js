/* Flight map. Every procedure, point and action is taken from OM-B (SCAT B737 CL-NG, Issue 06 Rev 01).
   ground: procedures before taxi (cards + numbered list next to the stand; drawn shifted down by GDY).
   flight: procedure nodes on the flight path. items / cols = short box "what to do by hand" (All.pdf style).
   ann: points on the path with short actions/callouts (2.2.27–2.2.57, 2.3.2 Callouts, 3.8 Schemes).
   Line prefix "CL:" / "NG:" = only for that type. ch = page of chapter 2 (PDF = ch + 68); s = page of chapter 3 (3.8 Schemes, PDF = s + 270). */
(function () {
var GDY = 1100, RY = 2250 + GDY;               // takeoff runway y
function DS(t) { return [Math.round(3500 - 1200 * t), Math.round(650 + 1300 * t)]; } // descent line TOD(3500,650) -> touchdown(2300,1950)
function CL_(t) { return [Math.round(3800 + 900 * t), Math.round(RY - 900 * t)]; }   // climb line (3800,RY) -> (4700,RY-900)
function A(p, o) { o.x = p[0]; o.y = p[1]; return o; }

window.MAP = {
  W: 5800, H: 3800, GDY: GDY, RY: RY,
  path: 'M1600 ' + (2010 + GDY) + ' L1600 ' + RY + ' L3800 ' + RY + ' L4700 ' + (RY - 900) + ' L4700 650 L3500 650 L2300 1950 L1500 1950 L1500 560',
  levels: [ // horizontal level marks on the path
    { x1: 4520, x2: 4880, y: 2250, t: 'TA' },
    { x1: 4520, x2: 4880, y: 1950, t: '10 000 ft' },
    { x1: 4520, x2: 4880, y: 1650, t: 'FL200' },
    { x1: 4520, x2: 4880, y: 1450, t: 'FL260' },
    { x1: 4520, x2: 4880, y: 1250, t: 'FL300' },
    { x1: 3300, x2: 3500, y: 871, t: 'TL' }
  ],
  ground: [ // numbered list next to the stand; card = slot on the left
    { id: 'epu',    n: 1,  t: 'Electrical Power Up – F/O',                   sec: '2.2.9',  ch: '21' },
    { id: 'prelim', n: 2,  t: 'Preliminary Preflight Procedure – F/O',      sec: '2.2.10', ch: '23' },
    { id: 'refuel', n: '2a', t: 'Refueling (2.2.10.1)',                     sec: '2.2.10.1', ch: '28' },
    { id: 'ext',    n: 3,  t: 'Exterior Inspection – Captain',               sec: '2.2.11', ch: '30' },
    { id: 'cdu',    n: 4,  t: 'CDU Preflight Procedure – Captain and First Officer', sec: '2.2.12', ch: '34' },
    { id: 'pfo',    n: 5,  t: 'Preflight Procedure – First Officer',         sec: '2.2.13', ch: '36', ck: 'PREFLIGHT' },
    { id: 'pcap',   n: 6,  t: 'Preflight Procedure – Captain',               sec: '2.2.14', ch: '49', ck: 'PREFLIGHT' },
    { id: 'bstart', n: 7,  t: 'Before Start Procedure',                      sec: '2.2.21', ch: '62', ck: 'BEFORE START' },
    { id: 'push',   n: 8,  t: 'Pushback or Towing Procedure',                sec: '2.2.22', ch: '65' },
    { id: 'estart', n: 9,  t: 'Engine Start Procedure',                      sec: '2.2.23', ch: '67' },
    { id: 'btaxi',  n: 10, t: 'Before Taxi Procedure',                       sec: '2.2.24', ch: '69', ck: 'BEFORE TAXI' }
  ],
  flight: [
    { id: 'taxi', t: 'Taxi Procedure', sec: '2.2.25', ch: '72', x: 1850, y: RY, box: [1700, RY + 130] },
    { id: 'bto',  t: 'Before Takeoff Procedure', sec: '2.2.26', ch: '74', x: 2200, y: RY, box: [2120, RY + 130], ck: 'BEFORE TAKEOFF' },
    { id: 'to', t: 'Takeoff Procedure', sec: '2.2.27', ch: '76', x: 2560, y: RY, lx: -250, ly: -150, bx: [2700, RY + 180],
      items: ['Cleared for takeoff (PM):', 'LANDING lights – ON', '(PF) thrust ≈40% N1 → stable → min 70% N1', '(PF) TO/GA switch – push', 'точки разбега и набора — красным на карте'] },
    { id: 'ato', sub: 'to', t: 'After Takeoff (after flap retraction)', sec: '2.2.27', ch: '79–80', x: 4640, y: RY - 840, lx: 26, ly: 70, ck: 'AFTER TAKEOFF DOWN TO ALTIMETERS', bx: [5000, RY - 560],
      items: ['(PM) Engine BLEEDS & PACKS – operating', '(PM) RETRACTABLE/OUTBOARD LDG lights – as needed', '(PM) ENGINE START switches – as needed', '(PM) LANDING GEAR lever – OFF', '(PM) AUTO BRAKE – OFF', 'CL:(PM) VHF NAV – AUTO (или MANUAL)', 'CL:(UP-B3721) HSI switches – NAV', '(PF) "AFTER TAKEOFF CHECKLIST DOWN TO ALTIMETERS"'] },
    { id: 'c10', sub: 'cc', t: '10 000 ft / FL100 Procedure', sec: '2.2.32', ch: '88–89', x: 4700, y: 1950, lx: 26, ly: -60, bx: [3640, 1760],
      items: ['(PF) "TEN THOUSAND FEET (FL100) PROCEDURE"', '(PM) "CHECKED" → do it:', 'Pressurization – verify normal', 'FIXED, TURNOFF, LOGO lights – OFF', 'CHIME ONLY (или FASTEN BELTS OFF → ON)', 'TERR display – as needed', 'VHF 2 – 121,5 MHz', 'Flight deck entry video – ON', '(B) shoulder harness may be unfastened'] },
    { id: 'cc', t: 'Cruise Procedure', sec: '2.2.32', ch: '89–92', x: 4400, y: 650, lx: 20, ly: -22, bx: [4100, 70],
      items: ['(PF) at TOC: "CRUISE PROCEDURE"', '(PM) TOC time, altimeters STD, RVSM', '(PM) fuel panel & fuel remaining, winds, pressurization', '(C) FASTEN BELTS – AUTO / as required', '(PF) VNAV, ACT ECON CRZ, ENG OUT CRZ page', '(PM) Transponder ABOVE/BELOW – BELOW', '(PM) engine out / drift down figures → PF', 'Cockpit scan: TOC, каждые ~30 мин, before TOD', 'Fuel check 30 мин · altimeters 1 ч (RVSM)', '(PF) CRUISE BRIEFING'] },
    { id: 'desc', t: 'Descent Procedure', sec: '2.2.38', ch: '102–103', x: 3950, y: 650, lx: 20, ly: -52, ck: 'DESCENT', bx: [3070, 70], cond: '≈60 NM до T/D',
      cols: [
        { h: 'PF', items: ['"SET CDU, TUNE RADIO FOR', 'ILS … APPROACH RW XX"', '"YOU HAVE CONTROL AND', 'COMMUNICATION. I\'LL BRIEF YOU"', 'Briefing: ILS FREQ, RW course', 'CL:Bugs VREF, VREF+15, flaps up', 'CL:DH REF / RA minimums', 'NG:RADIO/BARO minimums', 'VREF on Approach Ref page'] },
        { h: 'PM', items: ['WX destination + alternate → PF', 'CDU: STAR, transition, approach', 'Landing weight & distance, VREF', 'NAV radios & course for approach', 'Descent Forecast page', 'AUTOBRAKE – as required', 'Pressurization – landing altitude', '"CDU SET, RADIO TUNE FOR ILS', '… APPROACH RW XX"'] }
      ] },
    { id: 'a10', sub: 'app', t: '10 000 ft / FL100 Procedure', sec: '2.2.39', ch: '104', x: DS(.08)[0], y: DS(.08)[1], lx: -440, ly: 2, bx: [3560, 700],
      items: ['(PF) "FL100 / TEN THOUSAND FEET PROCEDURE"', '(PM) INBOARD/FIXED LANDING lights – ON', '(PM) TURNOFF lights – as required', '(PM) LOGO light – ON (at night)', '(PM) CHIME ONLY (или FASTEN BELTS OFF → ON)', '(PM) Weather radar – TERR', 'AUTOLAND: (PF) "START APU"', '   → (PM) "APU IS AVAILABLE"'] },
    { id: 'app', t: 'Approach Procedure', sec: '2.2.39', ch: '104', x: DS(.27)[0], y: DS(.27)[1], lx: -300, ly: 10, ck: 'APPROACH', bx: [3300, 1000],
      items: ['(PF) "APPROACH PROCEDURE"', '(PM) course & frequency – check', '(PF) "APPROACH CHECKLIST"'] },
    { id: 'aset', sub: 'app', t: 'Approach set up (< 20 NM до RW)', sec: '2.2.39', ch: '104–105', x: DS(.35)[0], y: DS(.35)[1], lx: -490, ly: 10, bx: [3300, 1180],
      items: ['(PF) "APPROACH SET UP" — CMAPS:', 'C – course (both) set', 'M – VHF NAV MANUAL; (PM) "ILS/VOR IDENTIFIED"', 'A – APP или VOR/LOC → (PM) "G/S and VOR/LOC ARMED"', 'P – second AP (if needed)', 'S – STBY ADI APP mode (if applicable)', 'CL:(UP-B3721) HSI switches – VOR/ILS'] },
    { id: 'land', t: 'Landing Procedure', sec: '2.2.41 (ILS)', ch: '107–110', x: DS(.665)[0], y: DS(.665)[1], lx: 80, ly: 8, ck: 'LANDING', bx: [3120, 1470],
      items: ['(PF) "LANDING PROCEDURE"', '(PM) ENGINE START switches – CONT', '(PM) RECALL – check', '(PM) "CABIN CREW, LANDING POSITION"', '(PF) SPEEDBRAKE – ARM (ARMED light)'] },
    { id: 'roll', t: 'Landing Roll Procedure', sec: '2.2.52', ch: '146', x: 1700, y: 1950, lx: -190, ly: -24 },
    { id: 'ga', t: 'Go-Around and Missed Approach', sec: '2.2.49 · схема 18', ch: '141–142', x: 2760, y: 2190, lx: 20, ly: -22, ck: 'AFTER TAKEOFF', bx: [2760, 2240],
      items: ['(PF) TO/GA – push, "GO AROUND", GA thrust, 15° pitch', '(PF) "FLAPS 15" (схема 18) → (PM) flap lever', '(PM) "GO-AROUND THRUST SET"', '(PM) "POSITIVE RATE" → (PF) "GEAR UP"', '400 ft: roll mode, MCP altitude (MAA)', '(PF) "TUNE NAV RADIOS FOR MISSED APPROACH"', 'Accel. height: "FLAPS __" по schedule', 'Flaps up: LVL CHG / VNAV, AP', '(PF) "AFTER TAKEOFF PROCEDURE" → checklist'] },
    { id: 'aland', t: 'After Landing Procedure', sec: '2.2.53', ch: '147', x: 1500, y: 1810, lx: 24, ly: 8, bx: [820, 1440], cond: 'RW vacated, SPEEDBRAKE DOWN',
      items: ['(C) SPEEDBRAKE – DOWN (или call)', '(FO) PITOT STATIC/PROBE HEAT – AUTO', '(FO) RETRACTABLE/OUTBOARD LDG lights – OFF', '(FO) LANDING / INBOARD / FIXED lights – OFF', '(FO) TAXI light – ON', '(FO) Flight/Ground switch – GRD (as installed)', '(FO) ENGINE START switches – OFF', '(FO) STROBE – OFF/STEADY', '(FO) AUTOBRAKE – OFF', '(FO) Flaps – UP ("15" если лёд/слякоть)', '(FO) Stab trim – 5 units (-800: 4 units)', '(FO) WXR/TERR – OFF', '(FO) Transponder – XPNDR/ALT ON (не TCAS)', '(FO) APU – start', 'NG:(FO) ISFD APP button – push', 'CL:(FO) STBY horizon APP mode – OFF'] },
    { id: 'park', t: 'Parking Procedure', sec: '2.2.54', ch: '148', x: 1500, y: 1560, lx: 24, ly: 8, bx: [820, 1205],
      items: ['Stand: guidance ON / marshaller present', 'Taxi-in: LP – front & left, RP – right', 'Towing: "CABIN CREW EXPECT PUSHBACK",', 'APU on bus, brake set, engines shutdown,', 'hyd A pumps OFF, contact ground crew'] },
    { id: 'shut', t: 'Shutdown Procedure', sec: '2.2.55', ch: '148–151', x: 1500, y: 1300, lx: 24, ly: 8, ck: 'SHUTDOWN', bx: [60, 1000],
      items: ['(C/FO) Parking brake – SET', '(FO) Electrical power – APU GEN bus ON (или GRD POWER)', '(C) Engine start levers – CUTOFF (idle ≥ 3 min)', '"CABIN CREW, PARKING POSITION"', '(FO) FASTEN BELTS – as needed', '(FO) ANTI COLLISION – OFF (≤ 10% N1)', '(FO) FUEL PUMPS – OFF (левый — для APU)', 'CL:(FO) GALLEY power – as needed', 'NG:(FO) IFE/PASS SEAT power – as needed', '(FO) WING / ENGINE ANTI-ICE – verify OFF', '(FO) ENG hyd pumps ON, ELEC hyd pumps OFF', 'CL:(FO) PACKS: one AUTO, other OFF', 'NG:(FO) PACKS – AUTO', 'CL:(FO) ISOLATION VALVE – AUTO', 'NG:(FO) ISOLATION VALVE – OPEN', '(FO) Engine BLEEDS ON, APU BLEED ON', '(C, FO) FLIGHT DIRECTOR – OFF', '(FO) TRANSPONDER – 2000, then STBY', '(C) after chocks: parking brake – release', '(FO) Flight deck door – unlock', '(C) "SHUTDOWN CHECKLIST" → (FO) do it'] },
    { id: 'secure', t: 'Secure Procedure', sec: '2.2.56', ch: '151', x: 1500, y: 960, lx: 24, ly: 8, ck: 'SECURE', bx: [820, 640], cond: 'SCCM: "CABIN IS CLEAR"',
      items: ['(FO) IRS mode selectors – OFF', 'NG:(FO) CAB/UTIL power – OFF', 'NG:(FO) IFE/PASS SEAT power – OFF', 'CL:(FO) GALLEY power – OFF', '(FO) EMERGENCY EXIT LIGHTS – OFF', '(FO) WINDOW HEAT – OFF', '(FO) PACKS – OFF', '(FO) APU BLEED – OFF', 'CL:(C, FO) Airspeed bugs – "Bunch"', 'CL:(C, FO) Altimeter ref. markers – zeroed', '(C, FO) CLOCK – reset', '(C, FO) Flight deck lighting – OFF/DIM', '(C, FO) EFIS, DU, FMC – DIM', '(C, FO) ACP transmitter – FLT/INT', '(C, FO) ACP receivers – OFF', '(C) "SECURE CHECKLIST" → (FO) do it'] },
    { id: 'epd', t: 'Electrical Power Down', sec: '2.2.57', ch: '151', x: 1500, y: 620, lx: 24, ly: 8, bx: [60, 520],
      items: ['(FO) APU switch и/или GRD POWER – OFF', 'CL:  wait ≈20 s (APU door closes)', 'NG:  wait ≈2 min after APU GEN OFF BUS out', '(FO) BATTERY switch – OFF', '(FO) DC meter selector – out of BAT position'] }
  ],
  /* ann: s = side (l, r, t, b); c = condition; a = short actions/callouts; p = procedure it belongs to */
  ann: [
    // takeoff roll (2.2.27 p.76–78 + 2.3.2 p.152–153)
    { p: 'to', x: 2660, y: RY, s: 'b', c: 'Cleared for takeoff', a: ['(PF) "TIMING, SET INITIAL THRUST,', 'CHECK ENGINE STABLE"'], ch: '152' },
    { p: 'to', x: 2800, y: RY, s: 't', c: '≈40% N1', a: ['(PM) "BOTH ENGINES STABILIZED"'], ch: '152' },
    { p: 'to', x: 3030, y: RY, s: 'b', c: 'TO/GA', a: ['(PF) "SET TAKEOFF THRUST"', '(PF) TO/GA – push'], ch: '152' },
    { p: 'to', x: 3050, y: RY, s: 't', a: ['(PM) "N1, TOGA, TAKEOFF THRUST', 'SET, NORMAL"'], ch: '152–153' },
    { p: 'to', x: 3290, y: RY, s: 't', c: '80 kts', a: ['(PM) "80 KNOTS" – (PF) "CHECK"'], ch: '153' },
    { p: 'to', x: 3380, y: RY, s: 'b', c: 'THR HLD', a: ['(PM) "THROTTLE HOLD" – (PF) "CHECK"'], ch: '153' },
    { p: 'to', x: 3560, y: RY, s: 't', c: 'V1', a: ['(PM) "V1" – (PF) "CONTINUE"'], ch: '153' },
    { p: 'to', x: 3700, y: RY, s: 'b', c: 'VR', a: ['(PM) "ROTATE"'], ch: '153' },
    // climb (2.2.27 p.78–80 + 2.3.2 p.153–154)
    A(CL_(.09), { p: 'to', s: 'l', c: 'Positive rate', a: ['(PM) "POSITIVE RATE"', '(PF) "GEAR UP"'], ch: '153' }),
    A(CL_(.17), { p: 'to', s: 'r', c: 'Gear up', a: ['(PM) gear lever – UP', '(PM) "GEAR UP, NO LIGHTS"'], ch: '153' }),
    A(CL_(.23), { p: 'to', s: 'l', c: 'NG:50 ft RA', a: ['NG:(PF) verify FMA, (PM) LNAV engaged'], ch: '153' }),
    A(CL_(.31), { p: 'to', s: 'r', c: '400 ft RA', a: ['CL:(PF) "LNAV, CHECK EGT"', 'NG:(PF) "LNAV" / "HEADING SELECT"', '(PM) roll mode, check EGT'], ch: '153' }),
    A(CL_(.42), { p: 'to', s: 'l', c: 'Thrust reduction height (800 ft AGL)', a: ['(PF) "SET CLIMB THRUST"', '(PM) N1 → "CLIMB THRUST SET"'], ch: '153' }),
    A(CL_(.53), { p: 'to', s: 'r', c: 'Acceleration height', a: ['(PF) "SET FLAPS UP SPEED"', '(PM) "FLAPS UP SPEED SET"'], ch: '153' }),
    A(CL_(.64), { p: 'to', s: 'l', c: 'Accelerating', a: ['(PF) "FLAPS __" → (PM) "SPEED CHECKED, FLAPS __"', '(PM) "FLAPS __, GREEN LIGHT"'], ch: '153' }),
    A(CL_(.75), { p: 'to', s: 'r', c: 'Flaps up', a: ['(PM) "FLAPS UP, NO LIGHTS" – (PF) "CHECKED"', '(PF) "VNAV" или "LVL CHG, SET SPEED __"'], ch: '154' }),
    A(CL_(.86), { p: 'to', s: 'l', c: 'Autopilot', a: ['(PF) "AUTOPILOT A (B) ENGAGED"', '(PM) "COMMAND GREEN"'], ch: '154' }),
    // vertical climb (2.2.27 p.80, 2.2.32 p.88–89, 2.3.2 p.154)
    { p: 'to', x: 4700, y: 2215, s: 'l', c: 'Transition altitude', a: ['(PM) "TRANSITION ALTITUDE"', 'оба: STD 1013 → "STANDARD SET, PASSING __ FEET"'], ch: '154' },
    { p: 'to', x: 4700, y: 2205, s: 'r', a: ['(PF) "ALTIMETERS RESET, SET STANDARD"', '(PF) "AFTER TAKEOFF CHECKLIST ALTIMETERS"'], ch: '154' },
    { p: 'cc', x: 4700, y: 1610, s: 'l', c: 'FL100, FL200, FL300', a: ['(PM) "PASSING FL __, PRESSURIZATION,', 'ALTIMETERS CHECK, CLIMB FL __"'], ch: '89' },
    { p: 'cc', x: 4700, y: 1360, s: 'r', c: 'FL260 (before RVSM)', a: ['(PM) "ALTIMETERS CHECK, FL260 PASSING NOW"', '(PF) "PLUS __ / MINUS __ FEET" или "ZERO"', '(C) "RVSM APPROVED"'], ch: '89' },
    { p: 'cc', x: 4700, y: 1100, s: 'r', c: 'Cleared to final cruise level', a: ['(PF) "FL __ SET" – (PM) "CHECKED"'], ch: '89' },
    { p: 'cc', x: 4700, y: 940, s: 'l', c: '1000 ft to level off', a: ['(PM) "ONE THOUSAND TO LEVEL OFF"', '(PF) "CHECKED"'], ch: '88' },
    // cruise / descent prep (2.2.38 p.102–103)
    { p: 'desc', x: 4230, y: 650, s: 'bR', L: 50, c: 'Prior to TOD', a: ['(PM) cabin crew: arrival time & WX', '(PM) FASTEN BELTS – ON, TCAS – BELOW', '(B) shoulder harness & headset', '(PF) "DESCENT CHECKLIST"'], ch: '103' },
    // descent (2.2.39 p.104 + 2.3.2 p.155)
    A(DS(.17), { p: 'app', s: 'l', c: 'Transition level', a: ['(PM) "TRANSITION LEVEL"', '(PF) "ALTIMETERS RESET QNH __"', 'оба: "QNH __ SET, PASSING __ FEET"'], ch: '104' }),
    // approach = OM-B 3.8 Scheme 9 (CAT I ILS, p.3-30) + 2.2.39/2.2.41 + 2.3.2
    A(DS(.43), { p: 'land', s: 'l', c: 'Before 10 NM ring', a: ['CL:Flaps 1 at 210-220-230 kt', 'NG:Flaps 1 at "UP" bug', '(PF) "FLAPS 1" → (PM) "SPEED CHECKED, FLAPS 1"'], ch: '105–106' }),
    A(DS(.50), { p: 'land', s: 'l', c: '≈3 NM before FAF', a: ['"FLAPS 5" · speed 180 (схема 9)'], ch: '106 · 3-30' }),
    A(DS(.56), { p: 'land', s: 'l', c: 'VOR/LOC captured', a: ['(PM) "VOR/LOC GREEN" – (PF) "CHECKED"', '(PF) "RUNWAY HEADING __ SET"', '(PF) "APP MODE" → (PM) "G/S ARMED"'], ch: '108 · 3-30' }),
    A(DS(.615), { p: 'land', s: 'l', c: 'G/S alive (8 NM / RA 2500, не позже 5 NM)', a: ['(PM) "GLIDE SLOPE ALIVE"', '(PF) "GEAR DOWN, FLAPS 15"', 'CL:speed 150 kt', 'NG:command speed (flaps 15)', '(PM) "GEAR DOWN, FLAPS 15 SET"'], ch: '108 · 3-30' }),
    A(DS(.72), { p: 'land', s: 'l', c: 'G/S captured', a: ['(PM) "G/S GREEN"', '(PF) MAA on MCP: "__ FT SET FOR GO AROUND"', '(PF) "FLAPS 30/40", speed Vref + wind corr.', '(PF) "LANDING CHECKLIST"'], ch: '109 · 3-30' }),
    A(DS(.78), { p: 'land', s: 'r', c: 'Cleared to land', a: ['RETRACTABLE/OUTBOARD LDG lights – ON'], ch: '109' }),
    A(DS(.83), { p: 'land', s: 'r', c: 'Outer marker / FAF', a: ['(PM) "OUTER MARKER, __ FEET" – (PF) "G/S CHECKED"', 'AP & A/T disengage: "MANUAL FLIGHT"'], ch: '109–110' }),
    A(DS(.87), { p: 'land', s: 'r', c: '1000 ft AFE', a: ['(PM) "ONE THOUSAND" – (PF) "STABILIZED"', 'не stabilized (IMC) → "GO-AROUND"'], ch: '110' }),
    A(DS(.91), { p: 'land', s: 'r', c: '500 ft AFE', a: ['(PM) "FIVE HUNDRED" – (PF) "MANUAL LANDING"'], ch: '110' }),
    A(DS(.945), { p: 'land', s: 'r', c: '100 ft above minimum', a: ['(PM) "APPROACHING MINIMUM" – (PF) "LOOKING OUT"'], ch: '110' }),
    A(DS(.975), { p: 'land', s: 'r', c: 'DA (DH)', a: ['(PM) "MINIMUM" → (PF) "LANDING" / "GO AROUND"'], ch: '110 · 3-30' }),
    // landing roll (2.2.52 p.146 + 2.3.2 p.158)
    { p: 'roll', x: 2200, y: 1950, s: 'bR', c: 'Touchdown', a: ['(PF) thrust levers closed', '(PM) "SPEEDBRAKES UP", "AUTOBRAKE IN USE"', '(PF) reverse levers → interlocks', '(PM) "REVERSERS NORMAL"'], ch: '146' },
    { p: 'roll', x: 1990, y: 1950, s: 'bL', c: '60 kts', a: ['(PM) "60 KNOTS"', '(C) reverse idle by taxi speed'], ch: '146' },
    { p: 'roll', x: 1600, y: 1950, s: 'bL', c: 'Before taxi speed', a: ['(C) autobrake disarm, "MANUAL BRAKING"', 'FO PF: (C) "80 KNOTS"… "I HAVE CONTROL"', '(FO) "YOU HAVE CONTROL"'], ch: '146' },
    // taxi in / stand (2.2.53–2.2.56)
    { p: 'aland', x: 1500, y: 1700, s: 'r', c: 'Engine cooldown', a: ['двигатели ≥ 3 мин (taxi thrust)'], ch: '147' },
    { p: 'shut', x: 1500, y: 1430, s: 'r', c: 'На стоянке', a: ['APU ON BUS (APU GEN bus switches – ON)'], ch: '148' },
    { p: 'secure', x: 1500, y: 1080, s: 'r', c: 'SCCM', a: ['"CABIN IS CLEAR" → Secure Procedure'], ch: '151' }
  ],
  /* OM-B 3.8 Schemes used on the map (chapter 3 pages, PDF = page + 270) */
  schemes: [
    { n: 13, t: 'NON-PRECISION APPROACH (using VNAV)', s: '3-34', x: 1660, y: 120,
      items: ['Intercept heading: Flaps 5, roll mode for approach', 'Baro minimums: CDA(H) [DA(H) или MDA(H) + 50 ft]', '2 NM до FAF: "Check or select VNAV", "GEAR DOWN",', '   "FLAPS 15-30 or 40", speed Vref + wind corr.,', '   ARM SPEEDBRAKE, Landing checklist', 'FAF: start descent to CDA(H)/DA(H)', '1000 ft AGL: "ONE THOUSAND" – "STABILIZED"', '300 ft below MAA: set missed app. alt.', '500 ft AGL: "FIVE HUNDRED", deselect speed', '100 ft above: "APPROACHING MINIMUM"', 'CDA(H): "MINIMUM" → "LANDING" / "GO AROUND";', '   disengage AP, RW heading, FD OFF → ON'] }
  ],
  checklistsApp: { CL: 'Appendix 1 (PDF 417)', NG: 'Appendix 3 (PDF 422)' },
  approaches: [
    { id: 'ils',    t: 'ILS Autopilot Approach (Manual land or Autoland)', sec: '2.2.41', ch: '107' },
    { id: 'vnav',   t: 'Instrument Approach using VNAV (for NG and UP-B3721, UP-B3729)', sec: '2.2.42', ch: '111' },
    { id: 'vs',     t: 'Instrument Approach using V/S', sec: '2.2.43', ch: '119' },
    { id: 'ian',    t: 'Instrument Approach using IAN (UP-B3741)', sec: '2.2.44', ch: '124' },
    { id: 'circ',   t: 'Circling procedure – Autopilot recommended', sec: '2.2.45', ch: '131' },
    { id: 'visual', t: 'Visual Approach', sec: '2.2.46', ch: '138' },
    { id: 'side',   t: 'Side Step Maneuver', sec: '2.2.47', ch: '139' }
  ]
};
})();
