// "Roti Sebesar Rumah" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 18 visual backgrounds:
// shop full of bread -> street -> dough insert -> dawn kitchen -> flour market ->
// alley -> mill -> yeast ECU -> brick oven -> oven slit -> swelling shop ->
// sidewalk -> neighbours' street -> judge -> wedged loaf -> sawing a door ->
// entering the loaf -> inside-the-loaf cutaway -> village square -> queue -> night party.
// Cast: koordinator = tukang roti gemuk berkumis (tanpa topi bawaan, topi koki prop) (+ chef hat & checkered apron props in set),
// banker = juri lomba, shopper/shopper2/woman/grandma/kid/youngman = warga.
// Every shot's action = the narration verb at that second.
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
    case 'tokopenuh':
      // HOOK: baker shoves against the house-sized loaf still swelling inside his shop.
      P.push({who: 'koordinator', p: [-0.62, 0, -0.15], view: 'side', dir: 1, act: 'push', expr: 'worried', sweat: true, pace: 0.9});
      break;
    case 'jalanroti':
      // The loaf bulges out of the shop door into the street; a neighbour points.
      P.push({who: 'koordinator', p: [-0.78, 0, -0.05], view: 'side', dir: 1, act: 'push', expr: 'surprised', sweat: true, pace: 0.9},
        {who: 'shopper', p: [0.95, 0, -0.65], act: 'point', expr: 'surprised', gaze: [-0.2, 1.2, -0.4]});
      break;
    case 'adonan':
      // Pure insert: small dough bowl + double yeast, dough rising.
      break;
    case 'dapur':
      // Dawn kitchen: kneading the giant dough on the table (tanam = alternating press).
      P.push({who: 'koordinator', p: [-0.72, 0, -0.2], view: 'side', dir: 1, act: 'aduk', expr: 'grin', gaze: [0.45, 0.85, -0.4]});
      break;
    case 'pasar':
      // Flour market: lifts a full sack; vendor hawks behind.
      P.push({who: 'koordinator', p: [-0.5, 0, -0.18], view: 'side', dir: 1, act: 'angkat', expr: 'proud'},
        {who: 'shopper2', p: [0.45, 0, -0.85], act: 'jaja', expr: 'grin', gaze: 'cam', bg: true});
      break;
    case 'gang': {
      // Carries the sack home on his shoulder through the narrow alley.
      const [cx] = pathAt([[0, -1.15, -0.18], [s.len, 0.25, -0.18]], lf);
      P.push({who: 'koordinator', p: [cx, 0, -0.18], view: 'side', dir: 1, act: 'walk', expr: 'proud', pace: 1.05},
        {who: 'kid', p: [0.72, 0, -0.85], act: 'bounce', expr: 'happy', bg: true});
      break; }
    case 'giling':
      // Mill: pushes the great grinding wheel round.
      P.push({who: 'koordinator', p: [-0.68, 0, -0.15], view: 'side', dir: 1, act: 'push', expr: 'tired', sweat: true, pace: 0.85});
      break;
    case 'ragi':
      // Pours double yeast from a big jar into the dough (siram = pouring).
      P.push({who: 'koordinator', p: [-0.58, 0, -0.18], view: 'side', dir: 1, act: 'siram', expr: 'grin', gaze: [0.35, 0.8, 0]});
      break;
    case 'loyang': {
      // Pushes the door-sized tray into the brick oven.
      const [cx] = pathAt([[0, -1.05, -0.15], [s.len, -0.38, -0.15]], lf);
      P.push({who: 'koordinator', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'push', expr: 'tired', sweat: true, pace: 0.8});
      break; }
    case 'oven':
      // Crouches peeking through the oven slit at the fire.
      P.push({who: 'koordinator', p: [-0.42, 0, -0.1], view: 'side', dir: 1, act: 'crouch', expr: 'surprised', gaze: [0.7, 0.75, -0.5]});
      break;
    case 'sembul':
      // Dough swells out of the oven and fills the shop; he shoves it back.
      P.push({who: 'koordinator', p: [-0.68, 0, -0.12], view: 'side', dir: 1, act: 'push', expr: 'worried', sweat: true, pace: 0.95});
      break;
    case 'trotoar': {
      // Display case shoved onto the sidewalk; a neighbour runs past.
      const [cx] = pathAt([[0, -1.25, 0.28], [s.len, 0.75, 0.28]], lf);
      P.push({who: 'woman', p: [cx, 0, 0.28], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.2},
        {who: 'koordinator', p: [-0.65, 0, -0.55], act: 'point', expr: 'worried', gaze: [0.3, 1.0, 0.1]});
      break; }
    case 'warga': {
      // Neighbours run out of their houses.
      const [cx] = pathAt([[0, -1.2, -0.05], [s.len, 0.55, -0.05]], lf);
      P.push({who: 'shopper', p: [cx, 0, -0.05], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.2},
        {who: 'kid', p: [0.78, 0, -0.7], act: 'bounce', expr: 'surprised', bg: true});
      break; }
    case 'juri':
      // The contest judge can only stare at the loaf blocking the road.
      P.push({who: 'banker', p: [-0.28, 0, -0.28], ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.55), 'point', 'surprised']]), gaze: [0.8, 1.3, -0.6]},
        {who: 'koordinator', p: [0.62, 0, -0.68], act: 'shrug', expr: 'worried', gaze: [-0.28, 1.0, -0.28]});
      break;
    case 'terjepit':
      // Nah: the loaf is wedged in the shop door, far too big to get out.
      P.push({who: 'koordinator', p: [-0.72, 0, -0.12], view: 'side', dir: 1, act: 'push', expr: 'tired', sweat: true, pace: 0.8});
      break;
    case 'potong':
      // Saws a door into the side of the loaf with a giant saw.
      P.push({who: 'koordinator', p: [-0.66, 0, -0.12], view: 'side', dir: 1, act: 'push', expr: 'grin', sweat: true, pace: 1.15});
      break;
    case 'masuk': {
      // Neighbours file in through the bread door; baker waves them in.
      const [cx] = pathAt([[0, -1.15, -0.05], [s.len, 0.3, -0.05]], lf);
      P.push({who: 'shopper', p: [cx, 0, -0.05], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 1.0},
        {who: 'koordinator', p: [-0.55, 0, -0.68], act: 'wave', expr: 'grin', gaze: [0.3, 1.0, -0.05]});
      break; }
    case 'dalamroti':
      // Inside the warm loaf: neighbours sit tasting bread like at home.
      P.push({who: 'grandma', p: [-0.48, 0, -0.25], act: 'cicip', expr: 'happy', gaze: [0.2, 0.9, -0.2]},
        {who: 'kid', p: [0.14, 0, -0.3], act: 'cicip', expr: 'grin'},
        {who: 'koordinator', p: [0.68, 0, -0.25], act: 'present', expr: 'proud', gaze: [-0.4, 0.9, -0.35]});
      break;
    case 'alun':
      // Village square: judge refuses, trophy goes to another contestant, baker slumps.
      P.push({who: 'banker', p: [-0.78, 0, -0.45], act: 'tolak', expr: 'worried', gaze: [0.85, 1.0, -0.25]},
        {who: 'youngman', p: [0.08, 0, -0.55], act: 'cheer', expr: 'grin'},
        {who: 'koordinator', p: [0.88, 0, -0.22], act: 'slump', expr: 'sad'});
      break;
    case 'antri':
      // But the shop is full of new customers queueing; he hands out slices.
      P.push({who: 'koordinator', p: [-0.72, 0, -0.22], view: 'side', dir: 1, act: 'serah', expr: 'grin', gaze: [0.2, 1.0, -0.3]},
        {who: 'shopper', p: [0.18, 0, -0.32], act: 'present', expr: 'happy', gaze: [-0.72, 1.0, -0.22]},
        {who: 'woman', p: [0.88, 0, -0.72], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'pesta':
      // Night bread party at the shop: everyone cheers.
      P.push({who: 'koordinator', p: [-0.5, 0, -0.18], act: 'cheer', expr: 'grin'},
        {who: 'grandma', p: [0.38, 0, -0.42], act: 'cheer', expr: 'happy'},
        {who: 'kid', p: [0.98, 0, -0.65], act: 'bounce', expr: 'grin', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 5 + f / 30 / 120, nStoryCars: K.length};
}
