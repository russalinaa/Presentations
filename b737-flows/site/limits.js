/* Limitations: FCOM NG chapter L (L.10.1–L.10.12) + OM-B chapter 1 + OM-B App. 6.2 / 9.
   Every value is copied from the source; quotes (q) are verbatim. ★ = marked "#" (memory item) in FCOM L.10.
   Page refs: FCOM L.10.n = FCOM PDF page 126+n; OM-B 1-n = OM-B PDF page n+44; OM-B Appendix page n = PDF n+416. */
(function () {
var F = function (n) { return 'FCOM L.10.' + n + ' (PDF ' + (126 + n) + ')'; };
var O = function (n) { return 'OM-B 1-' + n + ' (PDF ' + (n + 44) + ')'; };
var AP = function (n, s) { return 'OM-B App. ' + s + ', стр. ' + n + ' (PDF ' + (n + 416) + ')'; };

/* tails: OM-B 1.1.2/App. 9 + FCOM 0.1.1 Model Identification */
var TAILS = [
  ['UP-B3725', '737-700', 'YN215', '37233', 'EASA'], ['UP-B3730', '737-800', 'YL962', '40873', 'EASA'], ['UP-B3731', '737-800', 'YQ243', '40724', 'EASA'],
  ['UP-B3732', '737-800', 'YL933', '35699', 'EASA'], ['UP-B3733', '737-800', 'YL632', '29654', 'EASA'], ['UP-B3734', '737-800', 'YL631', '29658', 'EASA'],
  ['UP-B3735', '737-800', 'YL633', '29662', 'FAA'], ['UP-B3736', '737-800', 'YL634', '29686', 'EASA'], ['UP-B3741', '737-800', 'YR321', '37772', 'FAA']];

/* ladders: [value, label, tag, star, src] */
var HIGH = [
  [41000, 'NG Maximum Operating Altitude 41,000 ft', 'NG', 0, F(2) + '; ' + O(5)],
  [41000, 'APU electrical load: max alt 41,000 ft', 'NG', 1, F(9)],
  [37000, 'CL Maximum Operating Altitude 37,000 ft', 'CL', 0, O(5)],
  [35000, 'APU start may be unsuccessful above 35,000 ft', '', 0, O(20)],
  [25000, 'One pack may be inoperative provided maximum altitude – FL250 (CL)', 'CL', 0, O(17)],
  [20000, 'The maximum altitude with flaps extended is 20,000 ft', '', 1, F(9) + '; ' + O(22)],
  [17000, 'APU bleed: max alt 17,000 ft', '', 1, F(9) + '; ' + O(20)],
  [15000, 'FAA UP-B3735/B3741: Ground only – APU bleed + electrical load 15,000 ft', 'NG', 1, F(9)],
  [10000, 'APU bleed + electrical load: max alt 10,000 ft', '', 1, F(9) + '; ' + O(20)],
  [8400, 'Maximum Takeoff and Landing Altitude 8,400 ft pressure altitude', '', 0, F(2) + '; ' + O(5)]];
var LOW = [
  [1000, 'Do not use LVL CHG on final approach below 1000 feet AFE', '', 1, F(7) + '; ' + O(18)],
  [1000, 'Do not deploy the speedbrakes in flight at radio altitudes less than 1,000 feet', '', 1, F(10) + '; ' + O(22)],
  [1000, 'CL: Do not engage the autopilot for takeoff below 1000 feet AGL', 'CL', 0, O(18)],
  [500, 'Wing Anti-ice should be OFF below 500 feet AAL (takeoff and landing)', '', 0, O(22)],
  [400, 'NG: Do not engage the autopilot for takeoff below 400 feet AGL', 'NG', 1, F(6) + '; ' + O(18)],
  [300, 'V/S approach: AP not engaged below 300 feet AGL or MDA +50 feet', '', 0, O(18)],
  [158, 'MUH single channel 158 ft – B737-800 EASA (UP-B3730/31/32/33/34/36)', 'NG', 1, F(6)],
  [140, 'MUH single channel 140 ft AGL – B737-700 (UP-B3725)', 'NG', 1, F(6) + '; ' + O(18)],
  [50, 'Single channel: not engaged below 50 ft AGL – FAA (UP-B3735, UP-B3741) и CL', '', 1, F(6) + '; ' + O(18)]];

function ladder(items, max, unit, part, H) {
  items = items.filter(function (i) { return part === 'ALL' || !i[2] || i[2] === part; });
  var W = 800, top = 18, bot = H - 22, x0 = 120, y = function (v) { return bot - (bot - top) * v / max; };
  var s = '<svg class="ladder" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<defs><linearGradient id="sky' + unit + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1f3f"/><stop offset="1" stop-color="#5d8fd6"/></linearGradient></defs>';
  s += '<rect x="' + (x0 - 22) + '" y="' + top + '" width="22" height="' + (bot - top) + '" rx="4" fill="url(#sky' + unit + ')"/>';
  s += '<rect x="' + (x0 - 60) + '" y="' + bot + '" width="' + (W - x0 + 60) + '" height="6" fill="#6b5a3a"/>';
  var ly = [], gap = 21;
  var sorted = items.slice().sort(function (a, b) { return b[0] - a[0]; });
  sorted.forEach(function (it, k) { var t = y(it[0]); if (k && t < ly[k - 1] + gap) t = ly[k - 1] + gap; ly.push(t); });
  for (var k = ly.length - 1; k >= 0; k--) { if (ly[k] > bot - 4) ly[k] = bot - 4; if (k < ly.length - 1 && ly[k] > ly[k + 1] - gap) ly[k] = ly[k + 1] - gap; }
  var seen = {}, lastT = null;
  sorted.forEach(function (it, k) {
    var t = y(it[0]), col = it[2] === 'CL' ? '#6b3fd1' : it[2] === 'NG' ? '#0f7b8a' : '#1b2a44';
    if (!seen[it[0]]) { var tx = (lastT !== null && t - lastT < 16) ? x0 - 34 - 52 : x0 - 34; lastT = t; s += '<line x1="' + (x0 - 30) + '" x2="' + x0 + '" y1="' + t + '" y2="' + t + '" stroke="#c0262d" stroke-width="2.5"/><text x="' + tx + '" y="' + (t + 5) + '" text-anchor="end" font-size="15" font-weight="800" fill="#c0262d">' + it[0].toLocaleString('en-US') + '</text>'; seen[it[0]] = 1; }
    s += '<path d="M' + x0 + ' ' + t + ' L' + (x0 + 26) + ' ' + ly[k] + ' L' + (x0 + 34) + ' ' + ly[k] + '" fill="none" stroke="#9aa6bb"/>';
    s += '<text x="' + (x0 + 38) + '" y="' + (ly[k] + 5) + '" font-size="14" fill="' + col + '">' + (it[3] ? '<tspan fill="#c0262d" font-weight="800">★ </tspan>' : '') + (it[2] ? '<tspan font-weight="800">' + it[2] + ' </tspan>' : '') + esc(it[1]) + '</text>';
  });
  s += '<text x="' + (x0 - 34) + '" y="' + (bot + 18) + '" text-anchor="end" font-size="12" fill="#7a869e">' + unit + '</text></svg>';
  return s;
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

/* horizontal bars: rows [label, value, max, color, note] */
function bars(rows, max, W) {
  W = W || 520; var h = 26, s = '<svg class="bars" viewBox="0 0 ' + W + ' ' + (rows.length * h + 8) + '" xmlns="http://www.w3.org/2000/svg">';
  rows.forEach(function (r, i) {
    var y = 4 + i * h, bw = (W - 230) * r[1] / max;
    s += '<text x="108" y="' + (y + 17) + '" text-anchor="end" font-size="14" font-weight="700" fill="#1b2a44">' + esc(r[0]) + '</text>';
    s += '<rect x="116" y="' + (y + 3) + '" width="' + bw + '" height="19" rx="4" fill="' + r[2] + '"/>';
    s += '<text x="' + (122 + bw) + '" y="' + (y + 18) + '" font-size="15" font-weight="800" fill="#c0262d">' + esc(r[3]) + '</text>';
  });
  return s + '</svg>';
}
function flapChart(t700) {
  var d = t700 ? [[1, 250, 240], [5, 250, 240], [10, 210, 205], [15, 195, 195], [25, 170, 170], [30, 165, 165], [40, 156, 156]]
    : [[1, 250, 240], [5, 250, 240], [10, 210, 205], [15, 200, 200], [25, 190, 190], [30, 175, 175], [40, 162, 162]];
  var W = 520, h = 30, x0 = 90, sc = (W - x0 - 70) / 260, s = '<svg class="bars" viewBox="0 0 ' + W + ' ' + (d.length * h + 30) + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<text x="' + x0 + '" y="14" font-size="12" fill="#7a869e">█ AFM Limitation   </text><rect x="' + (x0 + 120) + '" y="4" width="14" height="12" fill="#e9a23b"/><text x="' + (x0 + 138) + '" y="14" font-size="12" fill="#7a869e">Company Limitation*</text>';
  d.forEach(function (r, i) {
    var y = 22 + i * h;
    s += '<text x="' + (x0 - 10) + '" y="' + (y + 19) + '" text-anchor="end" font-size="15" font-weight="800" fill="#1b2a44">FLAPS ' + r[0] + '</text>';
    s += '<rect x="' + x0 + '" y="' + (y + 4) + '" width="' + (r[1] - 100) * sc * 1.6 + '" height="20" rx="3" fill="#1b2a44"/>';
    if (r[2] !== r[1]) s += '<rect x="' + x0 + '" y="' + (y + 8) + '" width="' + (r[2] - 100) * sc * 1.6 + '" height="12" fill="#e9a23b"/>';
    s += '<text x="' + (x0 + (r[1] - 100) * sc * 1.6 + 6) + '" y="' + (y + 20) + '" font-size="15" font-weight="800" fill="#c0262d">' + r[1] + (r[2] !== r[1] ? ' <tspan fill="#b36b00">(' + r[2] + '*)</tspan>' : '') + '</text>';
  });
  return s + '</svg>';
}

/* card rows: {s:star, g:tag, v:big value, t:Russian hint, q:verbatim quote, src} */
var CARDS = [
 { id: 'gen', t: 'Самолёт в целом', ic: '✈', rows: [
  { s: 1, g: 'NG', v: '15 kt / 10 kt', t: 'Попутный ветер на взлёте и посадке', q: 'Maximum Takeoff and Landing Tailwind Component: 15 knots — YL933 - YR321 (UP-B3725, B3730, B3731, B3732, B3741); 10 knots — YL631 - YL634 (UP-B3733, B3734, B3735, B3736).', src: F(2) + '; ' + O(7) },
  { g: 'NG', v: '±2 %', t: 'Уклон ВПП', q: 'Runway slope +/– 2%', src: F(2) },
  { g: '', v: '30 m', t: 'Минимальная ширина ВПП', q: 'The 737 is restricted to operating from runways with a minimum width of 30m (100ft).', src: O(5) },
  { g: '', v: '8,400 ft', t: 'Макс. высота аэродрома взлёта/посадки', q: 'Maximum Takeoff and Landing Altitude 8,400 feet pressure altitude', src: F(2) + '; ' + O(5) },
  { g: 'NG', v: '41,000 ft', t: 'Макс. эксплуатационная высота NG', q: 'Maximum Operating Altitude 41,000 feet pressure altitude', src: F(2) + '; ' + O(5) },
  { g: 'CL', v: '37,000 ft', t: 'Макс. эксплуатационная высота CL', q: 'Maximum Operating Altitude o CL 37.000 ft pressure altitude', src: O(5) },
  { g: '', v: 'Cat C', t: 'Категория для захода', q: 'B737 CL/NG aircraft is classified as a Category “C” airplane for straight-in approaches.', src: O(5) },
  { g: '', v: '+2.5 / −1.0 g', t: 'Перегрузка, закрылки убраны', q: 'Flaps Up +2.5 / -1.0', src: O(12) },
  { g: '', v: '+2.0 / 0.0 g', t: 'Перегрузка, закрылки выпущены', q: 'Flaps Down +2.0 / 0.0', src: O(12) },
  { g: 'NG', v: '82° N/S', t: 'Макс. широта полётов (NG)', q: 'Maximum flight operating latitude is dependent on the configuration of the Magnetic Variation tables in the ADIRU as follows: 82° North and 82° South, except for the region between 80° West and 130° West longitude, the maximum flight operating latitude is 70° North, and the region between 120° East and 160° East longitude, the maximum flight operating latitude is 60° South.', src: F(2) },
  { g: '', v: '73° N / 60° S', t: 'IFR/ночь и магнитные навсредства', q: 'Do not operate under IFR or at night into airports north of 73° north or south of 60° South latitude whose navigation aids are referenced to magnetic north.', src: O(5) },
  { g: 'NG', v: 'handle covers', t: 'Крышки ручек overwing exits', q: 'Installation of handle covers on the overwing exits must be verified prior to departure whenever passengers are carried.', src: F(2) },
  { g: 'NG', v: '1 × flight day', t: 'Проверка системы доступа в кабину', q: 'Verify that an operational check of the flight deck door access system has been accomplished according to approved procedures once each flight day.', src: F(2) },
  { g: 'NG', v: 'girt bar', t: 'Планка трапа', q: 'On revenue flights, the escape slide retention bar (girt bar) must be installed during taxi, takeoff and landing.', src: F(3) },
  { s: 1, g: 'NG', v: 'HF ✕ refuel', t: 'Не работать на HF при заправке', q: 'YL631 - YL962, YQ243, YR321 (все NG, кроме UP-B3725): # Do not operate HF radios during refueling operations.', src: F(3) },
  { g: '', v: '40 kt / 65 kt', t: 'Двери при ветре', q: 'Do not operate the entry or service doors with winds at the door of more than 40 knots. Do not keep the entry or service doors open when wind gusts are more than 65 knots.', src: O(15) },
  { g: '', v: '65 kt', t: 'Ветер для руления', q: 'Maximum wind speed for taxiing is 65 kts.', src: O(7) + '; ' + O(14) }]},
 { id: 'spd', t: 'Скорости', ic: '⏱', rows: [
  { s: 1, g: 'NG', v: '280 KIAS / .76M', t: 'Болтанка (набор и снижение), что меньше', q: '# Severe Turbulent Air Penetration speed is 280 KIAS / .76M, whichever is lower. Applicable to Climb and Descent only. During Cruise, refer to SP.16, Severe Turbulence Supplementary Procedure.', src: F(2) },
  { g: '', v: '250 KIAS', t: 'Ниже FL100', q: 'Below 10000ft/FL100, limit airspeed to 250 knots, unless differently instructed by ATC; it is good practice in any case not to exceed 280 knots to avoid high aerodynamic loads in case of low level turbulence and maintain a safety margin in case of bird impact.', src: O(4) + '; ' + O(5) },
  { g: '', v: 'placards', t: 'Макс. скорости', q: 'Maximum speeds: Observe gear and flap placards', src: F(2) + '; ' + O(4) },
  { g: 'NG', v: '235 kt', t: 'Уборка шасси (-700/-800)', q: 'MAX. L/G Retracting Speed 235 KNOTS', src: O(6) },
  { g: 'NG', v: '270 kt / .82M', t: 'Выпуск шасси (-700/-800)', q: 'MAX. L/G Extending Speed 270 KNOTS/ 0.82 M', src: O(6) },
  { g: 'NG', v: '320 kt / .82M', t: 'Шасси выпущено (-700/-800)', q: 'MAX. L/G Extended Speed 320 KNOTS/ 0.82 M', src: O(6) }]},
 { id: 'wind', t: 'Ветер', ic: '🌬', rows: [
  { g: '', v: '25 kt', t: 'Autoland: встречный', q: 'Autoland headwind are limited to 25 knots.', src: O(7) + '; ' + AP(11, '6.2') },
  { s: 1, g: 'NG', v: '20 kt (25 kt UP-B3741)', t: 'Autoland: боковой (NG)', q: 'Autoland operations Crosswind limitation for code RCAM 6 and 5: UP-B3725, UP-B3730, UP-B3731, UP-B3732, UP-B3733, UP-B3734, UP-B3735, UP-B3736: 20 knots (10 m/s); UP-B3741: 25 knots (13 m/s)', src: F(6) + '–' + F(7) + '; ' + O(10) },
  { s: 1, g: 'NG', v: '15 / 12 / 10 kt', t: 'Autoland и ручная посадка: попутный (NG)', q: 'UP-B3725, UP-B3741: 15 knots; UP-B3730, UP-B3731, UP-B3732: 15 knots (flaps 40); UP-B3730, UP-B3731, UP-B3732: 12 knots (flaps 30); UP-B3733, UP-B3734, UP-B3735, UP-B3736: 10 knots', src: F(6) + '–' + F(7) + '; ' + O(7) },
  { g: 'CL', v: '25 / 15 / 10 kt', t: 'Autoland CL: встречный / боковой / попутный', q: 'Autoland Wind Limitation: Headwind 25 kts (13 m/s); Crosswind 15 kts (7,5 m/s); Tailwind 10 kts (5 m/s)', src: AP(10, '6.1') }]},
 { id: 'afds', t: 'Автопилот и Autoland', ic: '🅰', rows: [
  { s: 1, g: '', v: 'aileron trim ✕', t: 'Не триммировать элеронами при AP', q: '# Use of aileron trim with the autopilot engaged is prohibited.', src: F(6) + '; ' + O(18) },
  { s: 1, g: 'NG', v: '400 ft AGL', t: 'AP на взлёте не ниже (NG)', q: '# Do not engage the autopilot for takeoff below 400 feet AGL.', src: F(6) + '; ' + O(18) },
  { g: 'CL', v: '1000 ft AGL', t: 'AP на взлёте не ниже (CL)', q: 'Do not engage the autopilot for takeoff below 1000 feet AGL CL and 400 feet AGL NG.', src: O(18) },
  { s: 1, g: 'NG', v: '158 / 140 / 50 ft', t: 'Single channel AP на заходе — минимальная высота', q: 'YN215 (UP-B3725): # Airplanes operating with EASA Certification: The Minimum Use Height (MUH) for single channel autopilot operation is defined as 140 feet AGL. YL631, YL632, YL634 - YL962, YQ243 (UP-B3730/31/32/33/34/36): … 158 feet AGL. YL633, YR321 (UP-B3735, UP-B3741): Airplanes operating under FAA Rules: # For single channel operation during approach, the autopilot shall not remain engaged below 50 feet AGL.', src: F(6) },
  { g: 'CL', v: '50 ft AGL', t: 'Single channel AP на заходе (CL)', q: 'In a single channel operation during approach the autopilot shall not remain engaged below 50 feet AGL CL, 140 feet AGL B737-700, 158 feet AGL B737-800 (except UP-B3735), 50 feet AGL UP-B3735.', src: O(18), w: 'OM-B не выделяет UP-B3741: по OM-B для него 158 ft (как для всех -800, кроме UP-B3735), а по FCOM (YR321, FAA) — 50 ft. ⚠ проверить' },
  { g: '', v: '300 ft / MDA+50', t: 'AP в режиме V/S на заходе', q: 'On approach using V/S mode the autopilot shall not remain engaged below 300 feet AGL or MDA +50 feet.', src: O(18) },
  { s: 1, g: '', v: '1000 ft AFE', t: 'LVL CHG на финале запрещён ниже', q: '# Do not use LVL CHG on final approach below 1000 feet AFE.', src: F(7) + '; ' + O(18) },
  { s: 1, g: '', v: '3.25° / 2.5°', t: 'Глиссада для autoland: макс / мин', q: '# Maximum and minimum glideslope angles for autoland are 3.25 degrees and 2.5 degrees respectively.', src: F(7) + '; ' + O(19) },
  { s: 1, g: '', v: 'flaps 30/40, 2 engines', t: 'Autoland только', q: '# Autoland capability may only be used with flaps 30 or 40 and both engines operative.', src: F(7) + '; ' + O(19) },
  { s: 1, g: 'NG', v: 'UP-B3741: flaps 30, 1 eng', t: 'Autoland на одном двигателе (FAA)', q: 'YR321: # Airplanes operating under FAA Rules: Autoland capability may only be used with flaps 30 with one engine operative. OM-B: For UP-B3741: Autoland capability may only be used with flaps 30 with one engine operative and only for DH at or above 50 feet.', src: F(7) + '; ' + O(19) },
  { g: 'NG', v: 'IAN', t: 'IAN — одобренные заходы', q: 'DA(H) 250 HAT feet or more; Manual approach with or without flight director; Single channel automatic approach and manual landing; Approaches using Flaps 30 and 40; Approaches having a final segment glide path angle up to 3.77 degrees.', src: O(18) },
  { g: '', v: 'A/T ✕ single engine', t: 'Автомат тяги', q: 'The autothrottle must not be used in a single engine approach.', src: O(17) },
  { g: '', v: 'CWS / A/T off', t: 'Сильная болтанка', q: 'Autopilot CWS use is recommended when flying in severe turbulence. The A/T should be off in severe turbulence', src: O(19) }]},
 { id: 'eng', t: 'Двигатели', ic: '⚙', rows: [
  { g: '', v: '5 min', t: 'TO/GA при отказе двигателя', q: 'The time limits on the use of TO/GA thrust following loss of thrust on one engine or engine failure are 5 min.', src: O(15) },
  { g: '', v: '13 psi', t: 'Мин. давление масла', q: 'Minimum oil pressure 13 psi. … if the oil pressure drops into the yellow band with Takeoff power set – DO NOT TAKE OFF!!!', src: O(16) },
  { g: '', v: '165 / 155 °C', t: 'Макс. температура масла CL / NG', q: '165°C maximum (CL), 155°C maximum (NG); 160-165°C allowable for 15 minutes (CL), 140-155°C allowable for 45 minutes (NG); 160°C maximum continuous (CL), 140°C maximum continuous (NG)', src: O(16) },
  { g: '', v: '2 min', t: 'Стартер: одна попытка', q: 'Do not exceed 2 minutes during each start attempt', src: O(16) },
  { g: 'CL', v: '20 s → 3 min', t: 'Пауза между запусками CL', q: 'A minimum of 20 seconds is needed between the first and second start attempts (classic); A minimum of 3 minutes is needed between the second and subsequent start attempts (classic)', src: O(16) + '–' + O(17) },
  { g: 'NG', v: '10 s', t: 'Пауза между запусками NG', q: 'A minimum of 10 seconds is needed between start attempts (NG)', src: O(17) },
  { g: '', v: '10 s CL / 15 s NG', t: 'ABORTED ENGINE START, если EGT не растёт', q: 'The EGT does not increase by 10 seconds (CL), 15 seconds (NG) after the engine start lever is moved to IDLE', src: O(17) },
  { g: '', v: '20 % N2', t: 'Повторно ENGINE START switch', q: 'Do not re-engage the ENGINE START switch until engine RPM is below 20% N2', src: O(17) },
  { g: '', v: 'CONT', t: 'Зажигание обязательно', q: 'FCOM: Engine ignition must be on for: takeoff, landing, operation in heavy rain, anti-ice operation. OM-B: When operating in icing conditions with engine anti ice on; When operating in heavy precipitation; At takeoff phase; At landing phase after Flaps 15 configuration. Select FLT on Engine Start Switches for operation in moderate or severe turbulence.', src: F(8) + '–' + F(9) + '; ' + O(17) },
  { s: 1, g: '', v: 'reverse ✕ in flight', t: 'Реверс', q: 'Use for ground operation only. # Intentional selection of reverse thrust in flight is prohibited. "Powerback" operations using reverse thrust are not permitted on the B737.', src: F(9) + '; ' + O(17) },
  { g: 'NG', v: 'antiskid INOP', t: 'Assumed temperature', q: 'Operation with assumed temperature reduced takeoff thrust is not permitted with anti-skid inoperative.', src: F(9) },
  { g: 'NG', v: 'red / amber', t: 'Цвета лимитов на дисплее', q: 'Maximum and minimum limits are red. Caution limits are amber.', src: F(8) + '; ' + O(15) },
  { g: '', v: '85 % / 60 %', t: 'Мин. масло для вылета (база / вне базы)', q: 'Engine oil quantity: Minimum for dispatch from Base airport — NUMBER 1 ENGINE 85% or 3.6 US Gallons, NUMBER 2 ENGINE 85% or 3.8 US Gallons; Minimum for dispatch — 60% or 2.7 US Gallons / 60% or 2.85 US Gallons. Second table: from Base airport 85% equal 17; Minimum for dispatch 60% equal 12. NOTE: Oil quantity indication may be inaccurate if the engine has been shut down more than 30 minutes.', src: O(16), w: 'В OM-B две таблицы масла без пометки, какая для CL, какая для NG. ⚠ проверить' }]},
 { id: 'apu', t: 'APU', ic: '🔥', rows: [
  { s: 1, g: '', v: '10,000 ft', t: 'APU bleed + электрика', q: 'EASA (все, кроме UP-B3735, UP-B3741): # APU bleed + electrical load: max alt 10,000 ft. FAA (UP-B3735, UP-B3741): # Inflight - APU bleed + electrical load: max alt 10,000 ft; # Ground only - APU bleed + electrical load: max alt 15,000 ft.', src: F(9) + '; ' + O(20) },
  { s: 1, g: '', v: '17,000 ft', t: 'Только APU bleed', q: '# APU bleed: max alt 17,000 ft.', src: F(9) + '; ' + O(20) },
  { s: 1, g: 'NG', v: '41,000 ft', t: 'Только APU электрика', q: '# APU electrical load: max alt 41,000 ft.', src: F(9) },
  { g: 'CL', v: '1 min', t: 'Прогрев APU перед APU bleed (CL)', q: '(CL) Warm-up APU for 1 minute after start before selecting APU bleed on.', src: O(18) },
  { g: 'NG', v: '2 min', t: 'Прогрев APU перед APU bleed (NG)', q: 'Run the APU for two full minutes before using it as a bleed air source.', src: F(9) + '; ' + O(18) },
  { g: '', v: '0 → 5 → 60 min', t: 'Паузы после попыток запуска APU (OM-B)', q: 'After first attempt no wait time required; After second attempt 5 minutes wait time required; After third attempt 60 minutes wait time required', src: O(20), w: 'FCOM (Non-AFM): “After three consecutive aborted start attempts, a fifteen minute cooling period is required.” (L.10.9) — в OM-B после третьей попытки 60 мин. ⚠ проверить' },
  { g: '', v: 'APU ✕ refuel', t: 'Заправка', q: 'Do not start or shutdown APU whilst refueling.', src: O(20) },
  { g: 'NG', v: 'APU bleed valve closed', t: 'Когда APU bleed должен быть закрыт', q: 'APU bleed valve must be closed when: ground air connected and isolation valve open; engine no. 1 bleed valve open; isolation and engine no. 2 bleed valves open. APU bleed valve may be open during engine start, but avoid engine power above idle.', src: F(9) }]},
 { id: 'air', t: 'Воздух и давление', ic: '💨', rows: [
  { g: '', v: 'pack HIGH ✕', t: 'Packs в HIGH на взлёте, заходе, посадке', q: 'With either one or both engine BLEED air switches ON, do not operate the air conditioning packs in HIGH for takeoff, approach or landing.', src: F(6) + '; ' + O(18) },
  { g: '', v: '8.65 / 9.1 psi', t: 'Макс. перепад (relief valves) CL / NG', q: 'The maximum cabin differential pressure (relief valves) is 8.65 psi (CL). The maximum cabin differential pressure (relief valves) is 9.1 psi (NG)', src: O(17) },
  { g: '', v: '0.125 psi', t: 'Перепад на взлёте и посадке', q: 'Maximum cabin difference for takeoff and landing is 0.125 psi (236ft below airport PA)', src: O(17) },
  { g: 'CL', v: 'FL250', t: 'Один pack неисправен (CL)', q: 'One pack may be inoperative provided maximum altitude – FL250(CL)', src: O(17) }]},
 { id: 'fctl', t: 'Управление', ic: '🛫', rows: [
  { s: 1, g: '', v: '20,000 ft', t: 'Закрылки выпущены не выше', q: '# The maximum altitude with flaps extended is 20,000 ft.', src: F(9) + '; ' + O(22) },
  { s: 1, g: 'NG', v: 'holding + ice + flaps ✕', t: 'Ожидание в обледенении с закрылками', q: '# Holding in icing conditions with flaps extended is prohibited.', src: F(10) },
  { s: 1, g: '', v: '1,000 ft RA', t: 'Спойлеры в полёте не ниже', q: '# Do not deploy the speedbrakes in flight at radio altitudes less than 1,000 feet.', src: F(10) + '; ' + O(22) },
  { g: '', v: 'FLIGHT DETENT', t: 'SPEED BRAKE в полёте', q: 'In flight, do not extend the SPEED BRAKE lever beyond the FLIGHT DETENT.', src: F(10) + '; ' + O(22) },
  { g: '', v: 'flaps ≥ 15', t: 'Спойлеры с закрылками', q: 'The use of speedbrakes with flaps extended should be avoided, if possible. With flaps 15 or greater, the speedbrakes should be retracted.', src: O(22) },
  { s: 1, g: '', v: 'rapid inputs ✕', t: 'Резкие знакопеременные отклонения рулей', q: '# Avoid rapid and large alternating control inputs, especially in combination with large changes in pitch, roll, or yaw (e.g. large side slip angles) as they may result in structural failure at any speed, including below VA.', src: F(10) + '; ' + O(23) },
  { g: 'NG', v: 'flaps 15 LDG ✕', t: 'Посадка flaps 15 (EASA)', q: 'YL631, YL632, YL634 - YQ243 (все NG, кроме UP-B3735, UP-B3741): Airplanes operating with EASA Certification: Flaps 15 normal landings are prohibited. A Flaps 15 landing may be performed when required by a non-normal procedure.', src: F(10) },
  { g: '', v: '15 s / 5 min', t: 'Alternate flaps', q: 'allow 15 seconds after releasing the ALTERNATE FLAPS position switch before moving the switch again to avoid damage to the alternate flap motor clutch; After a complete extend/retract cycle, i.e., 0 to 15 and back to 0, allow 5 minutes cooling before attempting another extension.', src: F(10) + '; ' + O(22) },
  { g: '', v: '0–15: 5 min · 15–40: 25 min', t: 'Alternate flap duty cycle (OM-B)', q: 'Alternate flap duty cycle: Flap Position 0 - 15 — Minutes Off 5; 15 - 40 — Minutes Off 25', src: O(22) }]},
 { id: 'fuel', t: 'Топливо', ic: '⛽', rows: [
  { g: '', v: '+49 °C', t: 'Макс. температура топлива', q: 'Maximum tank fuel temperature is 49°C.', src: F(12) + '; ' + O(17) },
  { g: 'NG', v: '−43 °C', t: 'Мин. температура топлива NG', q: 'Minimum tank fuel temperature prior to takeoff and inflight is –43°C, or 3°C above the fuel freezing point temperature, whichever is higher.', src: F(12) + '; ' + O(17) },
  { g: 'CL', v: '−45 °C', t: 'Мин. температура топлива CL', q: 'The minimum fuel temperature is minus 45° C (CL), minus 43° C (NG) or plus 3° C above the freeze point, whichever is higher.', src: O(17) },
  { g: '', v: '453 kg', t: 'Дисбаланс баков 1 и 2', q: 'Lateral imbalance between main tanks 1 and 2 must be scheduled to be zero. Random fuel imbalance must not exceed 453 kgs for taxi, takeoff, flight or landing.', src: F(12) + '; ' + O(17) },
  { g: '', v: '> 453 kg в центре', t: 'Основные баки полные', q: 'Main tanks 1 and 2 must be full if center tank contains more than 453 kgs.', src: F(12) + '; ' + O(17) },
  { g: '', v: 'dry run ✕', t: 'Насос центрального бака', q: 'Intentional dry running of a center tank fuel pump (low pressure light illuminated) is prohibited. Centre tank pumps must be switched OFF when both LP lights illuminate', src: F(12) + '; ' + O(20) },
  { g: '', v: '< 453 kg', t: 'Насосы центра на земле', q: 'For ground operation, centre tank pumps must not be positioned to ON, unless defueling or transferring fuel, if quantity is below 1000lbs/453kgs.', src: O(20) },
  { g: '', v: '760 kg', t: 'Топливо для гидронасоса на земле', q: 'Minimum of 760kg fuel required in respective tank for hydraulic pump operation (on the ground only).', src: O(23) },
  { g: '', v: '35–55 psi', t: 'Давление заправки', q: 'Make sure that refuel pressure is between 35 psi and 55 psi.', src: O(21) }]},
 { id: 'ice', t: 'Обледенение', ic: '❄', rows: [
  { g: '', v: '3 mm', t: 'Иней снизу крыла допустим', q: 'Takeoff with light coatings of frost, up to 1/8 inch (3mm) in thickness on lower wing surfaces due to cold fuel, is permissible; however, all leading edge devices, all control surfaces, tab surfaces, upper wing surfaces and balance panel cavities must be free of snow or ice.', src: O(21) },
  { g: '', v: '102 mm / 13 mm', t: 'Осадки на ВПП для взлёта', q: 'The maximum precipitation depth allowable on the runway for takeoff: Dry Snow – more than 4 inch 102 mm. Standing water, wet snow, or slush –more than ½ inch (13 mm).', src: O(7) },
  { g: '', v: '−40 °C SAT', t: 'Engine anti-ice', q: 'The Engine Anti-Ice must be ON during all ground and flight operations when icing conditions exist or are anticipated, except during climb and cruise when the temperature is below –40°C SAT. Engine anti-ice must be on prior to and during descent in all icing conditions, including temperatures below -40°C SAT.', src: O(22) },
  { g: '', v: '> 10 °C', t: 'Anti-ice не включать', q: 'CAUTION: Do not use engine anti-ice when OAT (on the ground) is above 10°C. Do not use engine or wing anti-ice when TAT (in-flight) is above 10°C.', src: O(22) },
  { g: '', v: '500 ft AAL', t: 'Wing anti-ice OFF ниже', q: 'On takeoff and landing, Wing Anti-ice should be OFF below 500 feet AAL to meet performance criteria. If an engine has failed, it must not be switched on until Flaps Up.', src: O(22) },
  { g: '', v: 'window heat ON', t: 'Обогрев стёкол', q: 'Window heat should be ON for all normal operations.', src: O(22) }]},
 { id: 'elec', t: 'Электрика и гидравлика', ic: '⚡', rows: [
  { g: '', v: '24–30 V', t: 'TR', q: 'TR voltage range – 24-30V', src: O(23) },
  { g: '', v: '22–30 V', t: 'Battery', q: 'Battery voltage range - 22-30V', src: O(23) },
  { g: '', v: '157 °C / 20 °C', t: 'Generator drive: макс. t° масла / рост', q: 'Max engine generator drive oil temperature - 157°C; Max engine generator drive rise - 20°C', src: O(23) },
  { g: '', v: '88 % CL / 76 % NG', t: 'Гидрожидкость для вылета', q: 'Minimum of 88% or RFL required for dispatch (CL). Minimum of 76% or RFL required for dispatch (NG).', src: O(23) }]},
 { id: 'nav', t: 'Навигация, связь, RVSM, прочее', ic: '🧭', rows: [
  { g: '', v: '200 ft', t: 'RVSM: Captain vs F/O в полёте', q: 'The maximum allowable in-flight difference between Captain and First Officer altitude displays for RVSM operations is 200 feet. (OM-B: crosschecks … at intervals of approximately one hour … They must agree within 200 ft.)', src: F(3) + '; ' + O(12) },
  { g: 'NG', v: '50 / 60 / 75 ft', t: 'RVSM на земле (NG)', q: 'Sea Level to 5,000 feet: 50 feet (Captain & F/O), 75 feet (Captain or F/O & Field Elevation); 5,001 to 10,000 feet: 60 feet, 75 feet', src: F(3) + '; ' + O(13) },
  { g: 'CL', v: '40 / 45 / 75 ft', t: 'RVSM на земле (CL)', q: 'Sea Level: 40 ft (50 ft NG), 75 ft; 5,000 feet: 45 ft (60 ft NG), 75 ft', src: O(13) },
  { g: '', v: '150 ft', t: 'RVSM: смена эшелона', q: 'During level change, do not overshoot or undershoot new flight level by more than 150 ft.', src: O(12) },
  { g: 'NG', v: 'standby ✕ RVSM', t: 'Резервный высотомер', q: 'Standby altimeters do not meet altimeter accuracy requirements of RVSM airspace.', src: F(3) },
  { g: 'NG', v: "78° 15'", t: 'Выставка ADIRU', q: 'ADIRU alignment must not be attempted at latitudes greater than 78 degrees 15 minutes.', src: F(10) },
  { g: 'NG', v: 'MagVar > 5°', t: 'Магнитный курс запрещён', q: 'All flight operations based on magnetic heading or magnetic track angle are prohibited in geographic areas where the installed IRS MagVar table errors are greater than 5 degrees.', src: F(10) },
  { g: 'NG', v: 'QFE', t: 'QFE', q: 'YL631, YL632 (UP-B3734, UP-B3733): The use of VNAV or LNAV with the altimeters referenced to QFE is prohibited. … QFE operations are prohibited if the option for QFE altitude reference selection is not installed in the Flight Management System (FMS).', src: F(11) + '; ' + O(24) },
  { g: 'NG', v: 'TERR ✕ nav', t: 'Terrain display', q: 'Do not use the terrain display for navigation. Do not use the look-ahead terrain alerting and terrain display functions: within 15 nm of takeoff, approach or landing at an airport or runway not contained in the GPWS terrain database.', src: F(11) },
  { s: 1, g: '', v: 'WXR ✕ hangar', t: 'Метеорадар', q: '# Avoid weather radar operation in a hangar. Avoid weather radar operation when personnel are within the area normally enclosed by the aircraft nose radome. OM-B: Do not operate the weather radar in a hangar or within 50 feet of any personnel or fuel spill.', src: F(11) + '; ' + O(24) },
  { g: 'NG', v: 'VHF top antenna', t: 'Связь на земле', q: 'Use the VHF radio connected to the top of fuselage antenna for primary ATC communications on the ground.', src: F(8) },
  { g: 'NG', v: 'UP-B3725: VHF-3', t: 'VHF-3 и ACARS', q: 'YN215: Do not use VHF–3 (if installed for voice communication) for ATC communications with ACARS operational.', src: F(7) },
  { g: 'NG', v: 'brakes', t: 'Тормоза', q: 'Do not apply brakes until after touchdown.', src: F(12) }]}
];

function wantTag(g, part) { return part === 'ALL' || !g || g === part; }
function rowHTML(r) {
  return '<div class="lr' + (r.s ? ' star' : '') + '"><div class="lv">' + (r.s ? '<i>★</i>' : '') + esc(r.v) + '</div><div class="lt">' + (r.g ? '<span class="tg ' + r.g + '">' + r.g + '</span> ' : '') + '<b>' + esc(r.t) + '</b><q>' + esc(r.q) + '</q><small>' + esc(r.src) + '</small>' + (r.w ? '<em>' + esc(r.w) + '</em>' : '') + '</div></div>';
}
function tailsHTML(part) {
  if (part === 'CL') return '';
  return '<table class="ltab"><tr><th>Борт</th><th>Модель</th><th>FCOM Tab</th><th>Serial</th><th>Правила</th></tr>' + TAILS.map(function (t) { return '<tr><td><b>' + t[0] + '</b></td><td>' + t[1] + '</td><td>' + t[2] + '</td><td>' + t[3] + '</td><td>' + t[4] + '</td></tr>'; }).join('') + '</table><small class="src">FCOM 0.1.1 Model Identification (PDF 5); модели — OM-B App. 9 (PDF 431–434); FAA — FCOM L.10.6: «YL633, YR321 Airplanes operating under FAA Rules».</small>';
}
function weightsHTML(part) {
  var ng = [['UP-B3725 (-700)', '70,306', '70,080', '58,059', '54,657'], ['UP-B3730, B3731, B3732 (-800)', '79,227', '79,000', '66,360', '62,731'],
    ['UP-B3733, B3734, B3735, B3736 (-800)', '79,242', '79,015', '66,360', '62,731'], ['UP-B3741 (-800)', '174,700 lb (App. 9: 79,242)', '174,200 lb (App. 9: 79,015)', '146,300 lb (App. 9: 66,360)', '138,300 lb (App. 9: 62,731)']];
  var cl = [['UP-B3721 (-300)', '63,502', '63,276', '52,163', '48,761'], ['UP-B3729 (-300)', '63,502', '63,276', '51,709', '48,307'],
    ['UP-B3722, UP-B3723 (-500)', '59,420', '58,967', '49,895', '46,493'], ['UP-B3724 (-500)', '59,193', '58,967', '49,895', '46,493']];
  function t(rows, cls) { return rows.map(function (r) { return '<tr class="' + cls + '"><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td class="hl">' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td></tr>'; }).join(''); }
  return '<table class="ltab"><tr><th>Борт</th><th>MTW (taxi), kg</th><th>MTOW, kg</th><th>MLW, kg</th><th>MZFW, kg</th></tr>' + (part !== 'CL' ? t(ng, 'n') : '') + (part !== 'NG' ? t(cl, 'c') : '') + '</table>' +
    '<small class="src">NG: FCOM L.10.3–L.10.5 (PDF 129–131), совпадает с OM-B App. 9 (PDF 431–434). CL: только OM-B App. 9 (PDF 431–432). ' + (part !== 'CL' ? 'Alternate weights (UP-B3730, B3731, B3732 — YL933, YL962, YQ243): Maximum Alternate Taxi Weight 72,226 / 75,226 kg; Maximum Alternate Takeoff Weight 72,000 / 75,000 kg (FCOM L.10.5). «In the event of a conflict between the FCOM and the AFM, the AFM shall govern.»' : '') + '</small>';
}
function windHTML(part) {
  var cl = [['Dry', 35, 35, 15], ['Wet (BA GOOD)', 35, 35, 15], ['Wet', 30, 30, 15], ['Slippery', 12, 12, 10]];
  var ng = [['Dry', 33, 33, '20 (25 UP-B3741)'], ['Wet (BA GOOD)', 33, 33, '20 (25 UP-B3741)'], ['Wet', 30, 30, 15], ['Slippery', 12, 12, 10]];
  function tb(rows, g) {
    return '<div class="xw"><h4><span class="tg ' + g + '">' + g + '</span> Max crosswind, kt (OM-B 1.1.8, ' + O(g === 'CL' ? 6 : 6) + (g === 'NG' ? '–' + O(7) : '') + ')</h4>' +
      bars(rows.map(function (r) { return [r[0], r[1], g === 'CL' ? '#6b3fd1' : '#0f7b8a', r[1] + ' kt · autoland ' + r[3]]; }), 70, 560) + '<small class="src">Takeoff = Landing; справа — Landing Autoland.</small>' + '</div>';
  }
  var rc = function (g) {
    var rows = g === 'CL' ? [['6', 'DRY', '—', '—', 35, 10, 25, 15, 10], ['5', 'Good', '0.40 &amp; &gt;', '0.42 &amp; &gt;', 35, 10, 25, 15, 10], ['4', 'Good to Medium', '0.39-0.36', '0.41-0.40', 30, 10, 25, 15, 10], ['3', 'Medium', '0.35-0.30', '0.39-0.37', 25, 10, 25, 15, 10], ['2', 'Medium to Poor', '0.29-0.26', '0.36-0.35', 20, 10, 25, 15, 10], ['1', 'Poor', '0.25-0.23', '0.34-0.31', 12, 5, 20, 10, 5], ['1', 'Poor', '0.22-0.21', '0.30', 10, 5, 20, 10, 5]]
      : [['6', 'DRY', '—', '—', 33, 'SEE NOTE', 25, 'SEE NOTE'], ['5', 'Good', '0.40 &amp; &gt;', '0.42 &amp; &gt;', 33, 'SEE NOTE', 25, 'SEE NOTE'], ['4', 'Good to Medium', '0.39-0.36', '0.41-0.40', 30, 10, 25, 15, 10], ['3', 'Medium', '0.35-0.30', '0.39-0.37', 25, 10, 25, 15, 10], ['2', 'Medium to Poor', '0.29-0.26', '0.36-0.35', 20, 10, 25, 15, 10], ['1', 'Poor', '0.25-0.23', '0.34-0.31', 12, 5, 20, 10, 5], ['1', 'Poor', '0.22-0.21', '0.30', 10, 5, 20, 10, 5]];
    return '<div class="xw"><h4><span class="tg ' + g + '">' + g + '</span> RCAM, kt (' + O(8) + ')</h4><table class="ltab rcam"><tr><th rowspan="2">RCAM</th><th rowspan="2">Braking action</th><th rowspan="2">μ ICAO</th><th rowspan="2">μ Russia</th><th colspan="2">Takeoff &amp; manual LDG</th><th colspan="3">Autoland</th></tr><tr><th>Cross</th><th>Tail</th><th>Head</th><th>Cross</th><th>Tail</th></tr>' +
      rows.map(function (r) { var c = r.slice(0, 7); if (r[7] === 'SEE NOTE') return '<tr class="rc' + r[0] + '">' + c.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '<td colspan="2">SEE NOTE</td></tr>'; return '<tr class="rc' + r[0] + '">' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') +
      '<tr class="rc0"><td>0</td><td>Less than Poor</td><td>0.20 &amp; Below</td><td>0.29 &amp; Below</td><td colspan="5"><b>TAKE OFF &amp; LAND PROHIBITED</b></td></tr></table>' +
      (g === 'NG' ? '<small class="src">NOTE (RCAM 6 и 5), ' + O(10) + ': tailwind — UP-B3725, UP-B3741: 15 kt; UP-B3730, B3731, B3732: 15 kt (flaps 40) / 12 kt (flaps 30); UP-B3733, B3734, B3735, B3736: 10 kt. Autoland crosswind — 20 kt, UP-B3741: 25 kt. Таблица в m/s — ' + O(9) + '.</small>' : '<small class="src">Таблица в m/s — ' + O(9) + '.</small>') + '</div>';
  };
  return (part !== 'NG' ? tb(cl, 'CL') : '') + (part !== 'CL' ? tb(ng, 'NG') : '') + (part !== 'NG' ? rc('CL') : '') + (part !== 'CL' ? rc('NG') : '');
}
function engHTML(part) {
  var s = '';
  function egt(g, rows) {
    var W = 560, x0 = 140, sc = (W - x0 - 120) / 1000, h = 34, o = '<svg class="bars" viewBox="0 0 ' + W + ' ' + (rows.length * h + 12) + '" xmlns="http://www.w3.org/2000/svg">';
    rows.forEach(function (r, i) {
      var y = 6 + i * h, bw = r[1] * sc;
      o += '<text x="' + (x0 - 8) + '" y="' + (y + 20) + '" text-anchor="end" font-size="14" font-weight="700" fill="#1b2a44">' + r[0] + '</text><rect x="' + x0 + '" y="' + (y + 5) + '" width="' + bw + '" height="20" rx="4" fill="' + (i === 0 ? '#c0262d' : i === 1 ? '#e9a23b' : '#5d8fd6') + '"/><text x="' + (x0 + bw + 6) + '" y="' + (y + 21) + '" font-size="16" font-weight="800" fill="#c0262d">' + r[1] + ' °C <tspan font-size="12" fill="#5b6780" font-weight="600">' + r[2] + '</tspan></text>';
    });
    return '<div class="xw"><h4><span class="tg ' + g + '">' + g + '</span> Maximum Engine EGT (' + O(15) + (g === 'NG' ? '–' + O(16) : '') + ')</h4>' + o + '</svg></div>';
  }
  if (part !== 'NG') s += egt('CL', [['Takeoff', 930, '5 minutes'], ['Max Continuous', 895, 'Continuous'], ['Start', 725, '']]);
  if (part !== 'CL') s += egt('NG', [['Takeoff', 950, '5 Minutes **'], ['Max Continuous', 925, 'No Limit'], ['Start', 725, 'No Limit']]);
  s += '<div class="xw"><h4>Maximum Engine RPM (' + O(15) + ')</h4><table class="ltab"><tr><th></th>' + (part !== 'NG' ? '<th class="c">CL</th>' : '') + (part !== 'CL' ? '<th class="n">NG</th>' : '') + '</tr><tr><td><b>N1</b></td>' + (part !== 'NG' ? '<td class="hl">106%</td>' : '') + (part !== 'CL' ? '<td class="hl">104%</td>' : '') + '</tr><tr><td><b>N2</b></td><td class="hl" colspan="2">105%</td></tr></table>' +
    (part !== 'CL' ? '<small class="src">** 10 minutes allowed in the event of the loss of thrust on one engine during takeoff for airplanes authorized to use Ten Minute Takeoff Thrust performance data under the Authorized Alternate Performance in AFM-DPI Section of this AFM.</small>' : '') + '</div>';
  return s;
}
function flapsHTML(part) {
  if (part === 'CL') return '<p class="warnp">⚠ В OM-B 1.1.7 таблицы flap placard speeds есть только для B737-700 и B737-800. Для Classic — «Observe gear and flap placards» (OM-B 1-4). ⚠ проверить по плакарду в кабине.</p>';
  var s = '<div class="xw"><h4><span class="tg NG">B737-700</span> Flap placard speeds VFE, KIAS (' + O(5) + '–' + O(6) + ')</h4>' + flapChart(true) + '</div>' +
    '<div class="xw"><h4><span class="tg NG">B737-800</span> Flap placard speeds VFE, KIAS (' + O(6) + ')</h4>' + flapChart(false) + '</div>' +
    '<small class="src">* No maintenance action is required if this speed was exceeded but remained below AFM Limit. … crews are expected to follow SCAT recommended speeds during Normal operations (' + O(6) + ').</small>' +
    '<div class="xw"><h4><span class="tg NG">B737-800</span> Flap load relief (' + O(22) + '–' + O(23) + ')</h4><table class="ltab"><tr><th>Set</th><th>Retract to … if speed exceeds</th><th>Re-extend below</th></tr>' +
    [[40, 30, 163, 158], [30, 25, 176, 171], [25, 15, 191, 186], [15, 10, 201, 196], [10, 5, 211, 206]].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + ' if airspeed exceeds <b class="red">' + r[2] + ' kt</b></td><td>' + r[3] + ' kt</td></tr>'; }).join('') + '</table></div>';
  return s;
}
function holdHTML() {
  return '<div class="xw"><h4>Holding speeds, max (' + O(5) + ')</h4><table class="ltab"><tr><th colspan="2">ICAO</th><th colspan="2">FAA</th></tr>' +
    '<tr><td>Through 14.000 feet</td><td class="hl">230 knots</td><td>Through 6.000 feet MSL</td><td class="hl">200 knots</td></tr>' +
    '<tr><td>Above 14.000 to 20.000 feet MSL</td><td class="hl">240 knots</td><td>6.001 feet MSL through 14.000 feet MSL</td><td class="hl">230 knots (210 knots Washington D.C &amp; New York FIRS)</td></tr>' +
    '<tr><td>Above 20.000 to 34.000 feet MSL</td><td class="hl">265 knots</td><td>14.001 feet MSL and above</td><td class="hl">265 knots</td></tr>' +
    '<tr><td>Above 34.000 feet MSL</td><td class="hl">0.83 M</td><td></td><td></td></tr></table>' +
    '<p class="note">Company Speed Limitations (' + O(4) + '): Below FL 100 (Standard Speed) <b>250 KIAS</b> · ATC Speed restriction FL 100 till 5000 ft. <b>300 KIAS</b> · Below 5000 ft. <b>250 KIAS</b></p></div>';
}
function fuelTherm(part) {
  var W = 560, H = 150, x = function (t) { return 40 + (t + 50) * (W - 80) / 100; };
  var s = '<svg class="bars" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="thg" x1="0" x2="1"><stop offset="0" stop-color="#3b7bd6"/><stop offset=".55" stop-color="#e8eef8"/><stop offset="1" stop-color="#d43b2b"/></linearGradient></defs>';
  s += '<rect x="40" y="62" width="' + (W - 80) + '" height="20" rx="10" fill="url(#thg)" stroke="#9aa6bb"/>';
  [-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50].forEach(function (t) { s += '<line x1="' + x(t) + '" x2="' + x(t) + '" y1="82" y2="88" stroke="#7a869e"/><text x="' + x(t) + '" y="100" font-size="11" text-anchor="middle" fill="#7a869e">' + t + '</text>'; });
  function mk(t, lab, col, up) { s += '<line x1="' + x(t) + '" x2="' + x(t) + '" y1="' + (up ? 30 : 58) + '" y2="' + (up ? 62 : 110) + '" stroke="' + col + '" stroke-width="3"/><text x="' + x(t) + '" y="' + (up ? 24 : 128) + '" font-size="14" font-weight="800" text-anchor="middle" fill="' + col + '">' + lab + '</text>'; }
  mk(49, '+49 °C max', '#c0262d', true);
  if (part !== 'CL') mk(-43, 'NG −43 °C min', '#0f7b8a', true);
  if (part !== 'NG') mk(-45, 'CL −45 °C min', '#6b3fd1', false);
  s += '</svg>';
  return '<div class="xw"><h4>Температура топлива в баке (' + F(12) + '; ' + O(17) + ')</h4>' + s + '<small class="src">Минимум — или на 3 °C выше точки замерзания топлива, что выше: «or 3°C above the fuel freezing point temperature, whichever is higher».</small></div>';
}

window.limHTML = function (part) {
  part = part || 'ALL';
  var stars = [];
  CARDS.forEach(function (c) { c.rows.forEach(function (r) { if (r.s && wantTag(r.g, part)) stars.push(r); }); });
  var h = '<div class="limhead"><h1>Limitations — FCOM NG гл. L + OM-B гл. 1</h1><div class="limf" id="limf">' + ['ALL', 'CL', 'NG'].map(function (p) { return '<button data-p="' + p + '"' + (p === part ? ' class="on"' : '') + '>' + (p === 'ALL' ? 'Все' : p === 'CL' ? 'Classic' : 'NG') + '</button>'; }).join('') + '</div></div>' +
    '<p class="lintro"><b class="red">★</b> — в FCOM L.10.1 такие пункты помечены <b>#</b>: «Limitations and operational information listed in this chapter that must be memorized (memory items) are marked with a (#) symbol. … They need only be memorized to the extent that compliance is assured. Knowing the exact wording of the limitation is not required.» FCOM дан только для NG (D6-27370-7GL-DVW, R26); для Classic — только OM-B гл. 1. Цитаты в рамках — дословно из документа. Для Classic ★ стоит у тех же пунктов, если OM-B даёт их без пометки CL/NG (общие для обоих типов).</p>';
  h += '<h2 class="lsec">★ Обязательно наизусть (FCOM #)</h2><div class="starbox">' + stars.map(function (r) { return '<div><span>' + esc(r.v) + '</span>' + (r.g ? '<i class="tg ' + r.g + '">' + r.g + '</i>' : '') + esc(r.t) + '</div>'; }).join('') + '</div>';
  h += '<h2 class="lsec">Высоты</h2><div class="lgrid2"><div class="xw"><h4>Высоты, ft (pressure altitude)</h4>' + ladder(HIGH, 42000, 'ft', part, 560) + '</div><div class="xw"><h4>Малые высоты, ft AGL / RA / AFE</h4>' + ladder(LOW, 1100, 'ft AGL', part, 560) + '</div></div>';
  h += '<h2 class="lsec">Скорости</h2><div class="lgrid2">' + flapsHTML(part) + holdHTML() + '</div>';
  h += '<h2 class="lsec">Ветер и состояние ВПП</h2><div class="lgrid2">' + windHTML(part) + '</div>';
  h += '<h2 class="lsec">Двигатели</h2><div class="lgrid2">' + engHTML(part) + fuelTherm(part) + '</div>';
  h += '<h2 class="lsec">Веса</h2>' + weightsHTML(part) + '<h2 class="lsec">Борта и правила (FAA / EASA)</h2>' + tailsHTML(part);
  h += '<h2 class="lsec">Все пункты по системам</h2><div class="lcards">' + CARDS.map(function (c) {
    var rr = c.rows.filter(function (r) { return wantTag(r.g, part); });
    return rr.length ? '<section class="lcard"><h3><span>' + c.ic + '</span>' + esc(c.t) + '</h3>' + rr.map(rowHTML).join('') + '</section>' : '';
  }).join('') + '</div>';
  return h;
};
window.LIMCARDS = CARDS;

/* NG QRH memory items (14 pages of QRH_NG_Memory_Items.pdf) */
window.MEMT = [['0.1', 'Emergency Descent'], ['2.1', 'CABIN ALTITUDE WARNING or Rapid Depressurization'], ['7.1', 'Aborted Engine Start'], ['7.2', 'Engine Limit or Surge or Stall'],
  ['7.6', 'Loss Of Thrust On Both Engines'], ['8.1', 'APU Fire'], ['8.2', 'Engine Fire or Engine Severe Damage or Separation'], ['8.7', 'ENGINE OVERHEAT'], ['9.1', 'Runaway Stabilizer'],
  ['10.1', 'Airspeed Unreliable (YL633, YR321)'], ['10.10', 'Airspeed Unreliable (Stick Shaker Deactivation by Pulling Circuit Breaker) (YL631, YL632, YL634 - YQ243)'],
  ['15.1', 'LANDING CONFIGURATION'], ['15.2', 'WARNING HORN (INTERMITTENT) or WARNING LIGHT - CABIN ALTITUDE OR TAKEOFF CONFIGURATION'], ['15.3', 'WARNING HORN (INTERMITTENT) continued']];
window.memHTML = function () {
  return '<h1>Memory Items — QRH B737NG</h1><p>Страницы QRH вставлены картинками без изменений (файл QRH_NG_Memory_Items.pdf, 14 стр.). Нажмите на страницу — откроется крупно. Только для NG. Номера QRH: UP-B3735 = YL633, UP-B3741 = YR321; YL631, YL632, YL634 - YQ243 — остальные NG.</p><div class="memgrid">' +
    MEMT.map(function (m, i) { return '<figure class="sch mem"><img loading="lazy" alt="QRH ' + m[0] + '" src="' + (window.MEMORY ? MEMORY[i] : 'memory/m-' + (i < 9 ? '0' : '') + (i + 1) + '.jpg') + '"><figcaption><b>QRH ' + m[0] + ' – ' + esc(m[1]) + '</b> · стр. ' + (i + 1) + ' из 14</figcaption></figure>'; }).join('') + '</div>';
};
})();
