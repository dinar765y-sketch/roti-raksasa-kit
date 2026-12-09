// "Bendera Sebesar Lapangan dari Kain Sumbangan Seluruh Desa" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 14 physically different places:
// tailor workshop -> cloth market -> village road -> porch -> kitchen -> school -> barn ->
// village hall -> workshop night -> dawn yard -> bedroom -> street -> flagpole -> ceremony -> aerial.
// Cast: oldman = penjahit tua (glasses, brown vest, yellow measuring tape prop in set),
// woman = ibu warung, grandma = nenek, kid/paperboy = anak sekolah, man = petani,
// shopper2 = pedagang kain, shopper/youngman/teacher = warga/guru.
// Every shot's action = the narration verb at that second; the growing flag tracks the story.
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
    case 'bengkelukur':
      // HOOK: old tailor crouches measuring the giant red cloth spread on the workshop floor.
      P.push({who: 'oldman', p: [-0.35, 0, -0.15],
        ...seq(lf, [[0, 'crouch', 'proud'], [Math.round(s.len * 0.55), 'point', 'proud']]),
        gaze: [0.7, 0.35, 0.1]});
      break;
    case 'insertpola':
      // Pure insert: the paper pattern, flag 12x8 m, cloth from the whole village.
      break;
    case 'pasarkain': {
      // Question: why not buy it ready-made? He walks the cloth market, vendor hawks rolls.
      const [cx] = pathAt([[0, -1.25, -0.1], [s.len, 0.35, -0.1]], lf);
      P.push({who: 'oldman', p: [cx, 0, -0.1], view: 'side', dir: 1,
          ...seq(lf, [[0, 'walk', 'worried'], [Math.round(s.len * 0.6), 'point', 'surprised']]),
          pace: 1.0, gaze: [0.9, 1.0, -0.7]},
        {who: 'shopper2', p: [0.95, 0, -0.75], act: 'jaja', expr: 'grin', gaze: [-0.4, 1.0, -0.1]});
      break; }
    case 'labelharga':
      // Pure insert: price tag on the giant red roll.
      break;
    case 'jalanpulang': {
      // Shakes his head at the price, walks home along the village road with his tape.
      const [cx] = pathAt([[0, -1.3, -0.15], [s.len, 0.55, -0.15]], lf);
      P.push({who: 'oldman', p: [cx, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'shrug', 'sad'], [Math.round(s.len * 0.3), 'tiredWalk', 'tired']]),
        pace: 0.9});
      break; }
    case 'teraswarga':
      // Porch of house A: warung mother hands over folded red cloth, he lifts it grateful.
      P.push({who: 'woman', p: [-0.65, 0, -0.35], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.55, 1.0, -0.2]},
        {who: 'oldman', p: [0.55, 0, -0.2],
          ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.5), 'present', 'happy']]),
          gaze: [-0.65, 1.0, -0.35]});
      break;
    case 'dapurwarga':
      // Kitchen of house B: grandmother hands over her beloved white tablecloth.
      P.push({who: 'grandma', p: [-0.6, 0, -0.3], view: 'side', dir: 1, act: 'serah', expr: 'happy', gaze: [0.55, 1.0, -0.2]},
        {who: 'oldman', p: [0.55, 0, -0.2],
          ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.55), 'baca', 'happy']]),
          gaze: [0.05, 0.8, 0.0]});
      break;
    case 'sekolahsumbang':
      // Schoolyard: kids cheer and hand over white cloth; he lifts it high.
      P.push({who: 'oldman', p: [-0.55, 0, -0.2],
          ...seq(lf, [[0, 'present', 'happy'], [Math.round(s.len * 0.45), 'angkat', 'grin']]),
          gaze: [0.55, 0.8, -0.3]},
        {who: 'kid', p: [0.5, 0, -0.3], act: 'cheer', expr: 'grin', gaze: [-0.55, 1.0, -0.2]},
        {who: 'paperboy', p: [0.72, 0, -0.85], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'lumbung':
      // Barn: farmer lifts cloth from a sack and hands it over.
      P.push({who: 'man', p: [-0.7, 0, -0.4], view: 'side', dir: 1,
          ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.5), 'serah', 'happy']]),
          gaze: [0.6, 1.0, -0.2]},
        {who: 'oldman', p: [0.6, 0, -0.2], act: 'present', expr: 'happy', gaze: [-0.7, 1.0, -0.4]});
      break;
    case 'balaidesa': {
      // Village hall: he walks the length of the half-made flag measuring, then stops, silent.
      const [cx] = pathAt([[0, -1.15, 0.05], [Math.round(s.len * 0.62), 0.75, 0.05], [s.len, 0.75, 0.05]], lf);
      P.push({who: 'oldman', p: [cx, 0, 0.05], view: lf < s.len * 0.62 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'crouch', 'proud'], [Math.round(s.len * 0.3), 'walk', 'worried'], [Math.round(s.len * 0.68), 'think', 'sad']]),
        pace: 0.85, gaze: [0.1, 0.3, 0.3]});
      break; }
    case 'insertlubang':
      // Pure insert: red over white, one shirt-sized hole empty in the middle.
      break;
    case 'bengkelmalam':
      // Night workshop: cranking the big sewing machine wheel, cloth flowing through.
      P.push({who: 'oldman', p: [-0.55, 0, -0.25], view: 'side', dir: 1, act: 'putar_jam', expr: 'tired', sweat: true, gaze: [0.35, 0.85, -0.3]});
      break;
    case 'fajarluar':
      // Dawn outside: rooster crows on the fence, he listens then waves, exhausted-happy.
      P.push({who: 'oldman', p: [-0.45, 0, -0.15],
        ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.55), 'wave', 'happy']]),
        gaze: [0.85, 1.25, -0.7]});
      break;
    case 'kamarlemari':
      // Nah: opens the wardrobe, lifts his late wife's floral dress, presents it to the photo.
      P.push({who: 'oldman', p: [-0.35, 0, -0.2],
        ...seq(lf, [[0, 'angkat', 'sad'], [Math.round(s.len * 0.5), 'present', 'sad'], [Math.round(s.len * 0.78), 'baca', 'happy']]),
        gaze: [0.55, 1.15, -0.6]});
      break;
    case 'jahitbunga':
      // Close: sewing the floral piece exactly in the middle, between red and white.
      P.push({who: 'oldman', p: [-0.6, 0, -0.2], view: 'side', dir: 1, act: 'putar_jam', expr: 'proud', gaze: [0.3, 0.85, -0.25]});
      break;
    case 'jalanbentang':
      // Whole street: villagers spread the giant flag across the road, lifting its edges.
      P.push({who: 'oldman', p: [-0.95, 0, 0.15], act: 'angkat', expr: 'grin'},
        {who: 'woman', p: [-0.25, 0, -0.55], act: 'angkat', expr: 'happy', bg: true},
        {who: 'man', p: [0.55, 0, -0.5], act: 'present', expr: 'happy', bg: true},
        {who: 'kid', p: [1.05, 0, 0.1], act: 'cheer', expr: 'grin'});
      break;
    case 'tiangkerek':
      // Under the flagpole: hauling the rope together, flag rising.
      P.push({who: 'oldman', p: [-0.55, 0, -0.1], view: 'side', dir: 1, act: 'pull', expr: 'proud', gaze: [0.45, 2.2, -0.7]},
        {who: 'youngman', p: [0.15, 0, -0.45], view: 'side', dir: 1, act: 'pull', expr: 'happy', bg: true},
        {who: 'kid', p: [0.85, 0, -0.15], act: 'cheer', expr: 'grin', gaze: [0.45, 2.2, -0.7]});
      break;
    case 'sekolahupacara':
      // Ceremony: rows of kids cheer/honour, teacher waves, flag above.
      P.push({who: 'teacher', p: [-0.75, 0, -0.35], act: 'wave', expr: 'proud', gaze: 'cam'},
        {who: 'kid', p: [-0.05, 0, -0.15], act: 'cheer', expr: 'grin'},
        {who: 'paperboy', p: [0.45, 0, -0.3], act: 'present', expr: 'happy'},
        {who: 'oldman', p: [1.2, 0, -0.7], act: 'present', expr: 'happy', bg: true});
      break;
    case 'aerialbendera':
      // Aerial finale: tiny tailor waves under the giant flag over the green field.
      P.push({who: 'oldman', p: [0.0, 0, 0.35], act: 'wave', expr: 'grin', gaze: 'cam'},
        {who: 'kid', p: [-0.85, 0, -0.15], act: 'cheer', expr: 'happy', bg: true},
        {who: 'woman', p: [0.78, 0, -0.2], act: 'cheer', expr: 'happy', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 120, nStoryCars: K.length};
}
