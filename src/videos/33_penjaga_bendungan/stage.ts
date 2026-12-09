// "Bendungan Ditutup, Tapi Rodanya Berputar Tiap Malam" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 16 physically different places.
// Cast: kakek = penjaga bendungan (glasses, black cap, yellow raincoat prop in set),
// woman/man/youngman/kid/grandma/teacher = warga desa hilir.
// Every shot's action = the narration verb at that second; full-body + prop, no arm-only beats.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'rodamalam':
      // HOOK: kakek mendorong jari-jari roda merah raksasa tengah malam hujan, badan penuh.
      P.push({who: 'kakek', p: [-0.55, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'push', 'tired'], [Math.round(s.len * 0.45), 'putar_jam', 'proud'], [Math.round(s.len * 0.8), 'push', 'proud']]),
        sweat: true, gaze: [0.55, 1.3, -0.55]});
      break;
    case 'posjaga': {
      // Pos jaga kosong: walk masuk, angkat amplop kosong, shrug — tak ada yang membayar.
      const [cx] = pathAt([[0, -1.2, -0.15], [Math.round(s.len * 0.55), -0.25, -0.15], [s.len, -0.25, -0.15]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.15], view: lf < s.len * 0.55 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'walk', 'worried'], [Math.round(s.len * 0.55), 'angkat', 'surprised'], [Math.round(s.len * 0.8), 'shrug', 'sad']]),
        pace: 0.95, gaze: [0.45, 0.95, -0.55]});
      break; }
    case 'bukucatatan':
      // Pure insert: buku ketinggian air rapi bertahun-tahun.
      break;
    case 'insertpapan':
      // Pure insert: papan BENDUNGAN DITUTUP + rantai gembok.
      break;
    case 'gerbanggembok':
      // Pull rantai gembok dua tangan badan mundur, lalu panjat pagar samping.
      P.push({who: 'kakek', p: [-0.35, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'pull', 'tired'], [Math.round(s.len * 0.55), 'panjat', 'proud']]),
        sweat: true, gaze: [0.55, 1.15, -0.6]});
      break;
    case 'laritanggul': {
      // Lari menyusuri tanggul hujan deras bawa lentera terayun.
      const [cx] = pathAt([[0, -1.35, -0.1], [s.len, 0.85, -0.1]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.1], view: 'side', dir: 1, act: 'lari', expr: 'worried', pace: 1.25, gaze: [1.6, 0.9, -0.4]});
      break; }
    case 'karungbawa':
      // Crouch angkat karung pasir ke bahu, walk terhuyung membawanya.
      P.push({who: 'kakek', p: [-0.3, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'tired'], [Math.round(s.len * 0.35), 'angkat', 'tired'], [Math.round(s.len * 0.65), 'walk', 'tired']]),
        sweat: true, pace: 0.8, gaze: [0.9, 0.8, -0.4]});
      break;
    case 'tumpukkarung':
      // Angkat karung tinggi lalu hempaskan ke dinding karung di celah tanggul.
      P.push({who: 'kakek', p: [-0.55, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'tired'], [Math.round(s.len * 0.5), 'push', 'proud'], [Math.round(s.len * 0.82), 'crouch', 'proud']]),
        sweat: true, gaze: [0.65, 0.75, -0.45]});
      break;
    case 'lonceng':
      // Pull tali lonceng dua tangan badan menggantung, lonceng berayun.
      P.push({who: 'kakek', p: [-0.3, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'pull', 'worried'], [Math.round(s.len * 0.5), 'pull', 'proud']]),
        sweat: true, gaze: [0.45, 2.3, -0.65]});
      break;
    case 'desahilir': {
      // Warga dengar lonceng lalu lari mengungsi ke bukit bawa anak + bundelan.
      const [wx] = pathAt([[0, -0.9, -0.2], [Math.round(s.len * 0.3), -0.9, -0.2], [s.len, 0.95, -0.2]], lf);
      P.push({who: 'woman', p: [wx, 0, -0.2], view: 'side', dir: 1,
          ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.3), 'lari', 'worried']]),
          pace: 1.15, gaze: [1.7, 1.4, -0.6]},
        {who: 'kid', p: [wx - 0.72, 0, 0.18], view: 'side', dir: 1,
          ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.32), 'lari', 'worried']]),
          pace: 1.2, bg: true},
        {who: 'man', p: [0.95, 0, -0.75], view: 'side', dir: 1,
          ...seq(lf, [[0, 'angkat', 'worried'], [Math.round(s.len * 0.35), 'lari', 'worried']]),
          pace: 1.1, bg: true});
      break; }
    case 'pintuair':
      // Pull tuas besar, pintu air terangkat, air menyembur raksasa.
      P.push({who: 'kakek', p: [-0.75, 0, -0.05], view: 'side', dir: 1,
        ...seq(lf, [[0, 'pull', 'tired'], [Math.round(s.len * 0.45), 'push', 'proud'], [Math.round(s.len * 0.78), 'cheer', 'grin']]),
        sweat: true, gaze: [0.7, 1.1, -0.7]});
      break;
    case 'rodamacet':
      // Bengkel: push gir tua berkarat tak bergerak — harusnya roda utama macet seperti ini.
      P.push({who: 'kakek', p: [-0.6, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'push', 'tired'], [Math.round(s.len * 0.55), 'tolak', 'surprised'], [Math.round(s.len * 0.82), 'shrug', 'worried']]),
        sweat: true, gaze: [0.5, 1.0, -0.55]});
      break;
    case 'fotoayah':
      // Pure insert: foto ayah penjaga bendungan di roda yang sama.
      break;
    case 'kampunghalaman': {
      // Dari bukit: walk menuruni setapak memandang kampung halaman di hilir.
      const [cx] = pathAt([[0, -1.15, -0.05], [s.len, 0.55, -0.05]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.05], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'sad'], [Math.round(s.len * 0.65), 'wave', 'happy']]),
        pace: 0.85, gaze: [1.4, 0.7, -1.2]});
      break; }
    case 'rodatiapmalam':
      // Ruang mesin: putar roda mulus, crouch oles oli ke as, roda terus berputar.
      P.push({who: 'kakek', p: [-0.55, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'putar_jam', 'proud'], [Math.round(s.len * 0.42), 'push', 'proud'], [Math.round(s.len * 0.68), 'crouch', 'happy'], [Math.round(s.len * 0.86), 'siram', 'happy']]),
        gaze: [0.55, 1.25, -0.55]});
      break;
    case 'banjirbesar': {
      // Malam banjir terbesar: lari di tanggul, pull tuas darurat melawan angin+air.
      const [cx] = pathAt([[0, -1.3, -0.1], [Math.round(s.len * 0.55), -0.35, -0.1], [s.len, -0.35, -0.1]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'lari', 'worried'], [Math.round(s.len * 0.55), 'pull', 'tired']]),
        pace: 1.3, sweat: true, gaze: [0.8, 1.2, -0.6]});
      break; }
    case 'pintuairbuka':
      // Fajar: push roda terakhir, pintu terbuka penuh, cheer lelah; warga jauh cheer.
      P.push({who: 'kakek', p: [-0.7, 0, -0.05], view: 'side', dir: 1,
        ...seq(lf, [[0, 'push', 'tired'], [Math.round(s.len * 0.5), 'cheer', 'grin']]),
        sweat: true, gaze: [0.8, 1.2, -0.8]},
        {who: 'woman', p: [1.05, 0, -0.85], act: 'cheer', expr: 'grin', bg: true},
        {who: 'kid', p: [1.45, 0, -0.6], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'warganaik': {
      // Warga naik beriring bawa lentera + rantang; kakek menyambut wave.
      const [wx] = pathAt([[0, -1.5, -0.35], [s.len, -0.35, -0.35]], lf);
      P.push({who: 'woman', p: [wx, 0, -0.35], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 0.95},
        {who: 'man', p: [wx - 0.62, 0, -0.7], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 0.95, bg: true},
        {who: 'kid', p: [wx + 0.5, 0, -0.15], act: 'bounce', expr: 'grin'},
        {who: 'kakek', p: [0.95, 0, -0.2],
          ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.4), 'wave', 'grin']]),
          gaze: [-0.6, 1.0, -0.35]});
      break; }
    case 'putarbersama':
      // Finale pagi: kakek + warga push roda merah bersama seirama, anak cheer.
      P.push({who: 'kakek', p: [-0.75, 0, -0.05], view: 'side', dir: 1, act: 'push', expr: 'grin', gaze: [0.5, 1.3, -0.55]},
        {who: 'man', p: [-0.15, 0, -0.5], view: 'side', dir: 1, act: 'push', expr: 'happy', bg: true, gaze: [0.7, 1.2, -0.7]},
        {who: 'woman', p: [0.42, 0, -0.75], view: 'side', dir: 1, act: 'push', expr: 'happy', bg: true, gaze: [0.8, 1.1, -0.8]},
        {who: 'kid', p: [1.05, 0, 0.05], act: 'cheer', expr: 'grin', gaze: [0.4, 1.6, -0.6]});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 120, nStoryCars: K.length};
}
