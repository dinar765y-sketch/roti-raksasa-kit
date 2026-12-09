// "Kendi Kecil yang Tidak Pernah Dijual" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 15+ physically different places:
// pottery workshop -> market -> porch -> giant-jug stall -> shelf room -> river -> clay yard ->
// wheel pavilion -> window -> drying yard -> kiln -> shelf store -> warung -> burning workshop
// (past) -> dawn door -> village street -> empty-shelf night workshop.
// Cast: grandma = nenek pembuat gerabah (bun, glasses, purple dress + terracotta clay apron
// prop in set), shopper/shopper2/woman/man = pembeli & tetangga, oldman = penolong pertama,
// kid/teacher = warga. Every shot's action = the narration verb at that second, full-body + prop.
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
    case 'bengkelrak':
      // HOOK: grandmother climbs the ladder lifting today's small jug to the ceiling-high shelf.
      P.push({who: 'grandma', p: [-0.55, 0, -0.1],
        ...seq(lf, [[0, 'panjat', 'proud'], [Math.round(s.len * 0.55), 'angkat', 'grin']]),
        gaze: [0.35, 2.3, -0.9]});
      break;
    case 'insertpapan':
      // Pure insert: "KENDI KECIL / TIDAK DIJUAL" board among rows of small jugs.
      break;
    case 'pasarpembeli':
      // Question: buyer offers a wad of money, she refuses with both hands, shaking her head.
      P.push({who: 'shopper', p: [-0.65, 0, -0.35], view: 'side', dir: 1, act: 'serah', expr: 'surprised', gaze: [0.55, 1.0, -0.15]},
        {who: 'grandma', p: [0.55, 0, -0.15],
          ...seq(lf, [[0, 'tolak', 'worried'], [Math.round(s.len * 0.55), 'shrug', 'sad']]),
          gaze: [-0.65, 1.0, -0.35]});
      break;
    case 'teraspembeli':
      // Porch queue of buyers waving money every morning; she refuses at her door.
      P.push({who: 'grandma', p: [0.62, 0, -0.2], act: 'tolak', expr: 'worried', gaze: [-0.7, 1.0, -0.35]},
        {who: 'shopper2', p: [-0.7, 0, -0.35], view: 'side', dir: 1, act: 'jaja', expr: 'grin', gaze: [0.62, 1.0, -0.2]},
        {who: 'woman', p: [-1.3, 0, -0.75], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'lapakbesar':
      // Market: a man haggles pointing up at the person-sized jug; she heaves it up two-handed.
      P.push({who: 'grandma', p: [-0.78, 0, -0.15],
          ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(s.len * 0.4), 'angkat', 'proud']]),
          gaze: [0.05, 1.5, -0.55]},
        {who: 'man', p: [0.85, 0, -0.4], act: 'point', expr: 'surprised', pointUp: true, gaze: [0.05, 1.7, -0.55]});
      break;
    case 'tutuprak':
      // Shelf room: she hauls the big cream cloth across the small-jug shelf, body leaning back.
      P.push({who: 'grandma', p: [0.4, 0, -0.1], view: 'side', dir: -1, act: 'pull', expr: 'worried', gaze: [-0.6, 1.4, -0.9]});
      break;
    case 'sungai': {
      // Travel: hauling a sack of river clay on her back along the bank, body bent under it.
      const [cx] = pathAt([[0, -1.3, -0.15], [s.len, 0.5, -0.15]], lf);
      P.push({who: 'grandma', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'walk', expr: 'tired', pace: 0.95, sweat: true});
      break; }
    case 'injaktanah':
      // Clay yard: stomping the big wet clay mound with her whole body, then kneading crouched.
      P.push({who: 'grandma', p: [-0.15, 0, -0.1],
        ...seq(lf, [[0, 'bounce', 'grin'], [Math.round(s.len * 0.62), 'crouch', 'proud']]),
        gaze: [0.3, 0.3, 0.3]});
      break;
    case 'rodagerabah':
      // Wheel pavilion: turning the giant pottery wheel with her whole leaning body.
      P.push({who: 'grandma', p: [-0.68, 0, -0.2], view: 'side', dir: 1, act: 'putar_jam', expr: 'proud', sweat: true, gaze: [0.35, 0.95, -0.35]});
      break;
    case 'bentukkendi':
      // Window close: big circular arm strokes shaping the small jug, then breath-held crouch.
      P.push({who: 'grandma', p: [-0.58, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'aduk', 'proud'], [Math.round(s.len * 0.65), 'crouch', 'surprised']]),
        gaze: [0.3, 0.85, -0.3]});
      break;
    case 'jemurkendi':
      // Drying yard: lifting the wet jug high onto the sun rack, rows of jugs behind.
      P.push({who: 'grandma', p: [-0.55, 0, -0.15],
        ...seq(lf, [[0, 'crouch', 'proud'], [Math.round(s.len * 0.45), 'angkat', 'grin']]),
        gaze: [0.55, 1.5, -0.7]});
      break;
    case 'tungkuapi':
      // Kiln yard: shoving the wood cart into the kiln mouth, flames bursting, then fanning.
      P.push({who: 'grandma', p: [-0.85, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'push', 'tired'], [Math.round(s.len * 0.6), 'wave', 'surprised']]),
        sweat: true, gaze: [0.95, 1.0, -0.7]});
      break;
    case 'tanggarak':
      // Shelf store: climbing the ladder with the finished jug, placing it on the top shelf.
      P.push({who: 'grandma', p: [-0.4, 0, -0.1],
        ...seq(lf, [[0, 'panjat', 'proud'], [Math.round(s.len * 0.6), 'present', 'grin']]),
        gaze: [0.45, 2.4, -0.95]});
      break;
    case 'pelukkendi':
      // Warung: buyer hawks/points, she refuses then hugs the last small jug to her chest.
      P.push({who: 'shopper2', p: [-0.7, 0, -0.4], view: 'side', dir: 1, act: 'jaja', expr: 'surprised', gaze: [0.5, 1.0, -0.15]},
        {who: 'grandma', p: [0.5, 0, -0.15],
          ...seq(lf, [[0, 'tolak', 'worried'], [Math.round(s.len * 0.45), 'present', 'sad']]),
          gaze: [-0.7, 1.0, -0.4]});
      break;
    case 'kebakaran':
      // Nah / past: workshop burning, neighbours dousing flames with buckets, she rescues a jug.
      P.push({who: 'man', p: [-0.75, 0, -0.3], view: 'side', dir: 1, act: 'siram', expr: 'worried', gaze: [0.4, 1.6, -1.2]},
        {who: 'youngman', p: [-1.35, 0, -0.7], view: 'side', dir: 1, act: 'siram', expr: 'surprised', bg: true},
        {who: 'grandma', p: [0.72, 0, -0.15],
          ...seq(lf, [[0, 'slump', 'sad'], [Math.round(s.len * 0.5), 'angkat', 'surprised']]),
          gaze: [-0.75, 1.0, -0.3]});
      break;
    case 'insertukiran':
      // Pure insert: names carved into the base of a jug.
      break;
    case 'insertbuku':
      // Pure insert: notebook of names with ticks, the last jug beside it.
      break;
    case 'datangsendiri': {
      // Dawn door: the first helper walks in himself; she hands him the last jug.
      const [cx] = pathAt([[0, -1.35, -0.3], [Math.round(s.len * 0.55), -0.6, -0.3], [s.len, -0.6, -0.3]], lf);
      P.push({who: 'oldman', p: [cx, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'walk', 'happy'], [Math.round(s.len * 0.58), 'present', 'surprised']]),
          pace: 0.95, gaze: [0.55, 1.0, -0.15]},
        {who: 'grandma', p: [0.55, 0, -0.15],
          ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.55), 'serah', 'grin']]),
          gaze: [-0.6, 1.0, -0.3]});
      break; }
    case 'bagikampung': {
      // Travel: carrying a stack of jugs through the village street, neighbours receiving.
      const [cx] = pathAt([[0, -1.25, -0.1], [s.len, 0.3, -0.1]], lf);
      P.push({who: 'grandma', p: [cx, 0, -0.1], view: 'side', dir: 1, act: 'walk', expr: 'grin', pace: 1.0},
        {who: 'woman', p: [1.0, 0, -0.45], act: 'cheer', expr: 'grin', gaze: [0.3, 1.0, -0.1]},
        {who: 'kid', p: [1.42, 0, -0.05], act: 'bounce', expr: 'happy'});
      break; }
    case 'rakkosong':
      // Outcome: empty shelves at night, she turns the wheel — first jug for herself.
      P.push({who: 'grandma', p: [-0.62, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'putar_jam', 'happy'], [Math.round(s.len * 0.7), 'present', 'grin']]),
        gaze: [0.35, 0.95, -0.35]});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 7 + f / 30 / 120, nStoryCars: K.length};
}
