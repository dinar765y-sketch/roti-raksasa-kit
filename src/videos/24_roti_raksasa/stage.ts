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
  const s = shotAt(f), lf = s.lf, u = lf / Math.max(1, s.len), P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'tokopenuh':
      // HOOK: baker shoves against the house-sized loaf still swelling inside his shop.
      P.push({who: 'koordinator', p: [-0.45 - u * 0.35, 0, -0.15], view: 'side', dir: 1, act: 'push', expr: 'worried', sweat: true, pace: 1.2}); // loaf swelling shoves him backwards
      break;
    case 'jalanroti':
      // The loaf bulges out of the shop door into the street; a neighbour points.
      P.push({who: 'koordinator', p: [-0.55 - u * 0.3, 0, -0.05], view: 'side', dir: 1, act: 'push', expr: 'surprised', sweat: true, pace: 1.2},
        {who: 'shopper', p: [0.95, 0, -0.65], act: 'point', expr: 'surprised', gaze: [-0.2, 1.2, -0.4]});
      break;
    case 'adonan':
      // Pure insert: small dough bowl + double yeast, dough rising.
      break;
    case 'dapur':
      // Dawn kitchen: KNEADING — dig stroke (hands lift to waist, strike down into dough),
      // body presses forward on the down-stroke (syncs dough squash + flour burst in set),
      // then throws arms up dreaming of the trophy.
      const down = 0.5 - 0.5 * Math.sin((lf % 24) / 24 * Math.PI * 2 - 1.0);
      P.push({who: 'koordinator', p: [lf < 108 ? -0.82 + 0.2 * down : -0.62, 0, 0.02], view: 'side', dir: 1,
        ...seq(lf, [[0, 'dig', 'grin'], [108, 'cheer', 'grin']]), sweat: lf < 108, gaze: [-0.15, 0.7, 0.1]});
      break;
    case 'pasar':
      // Flour market: lifts a full sack; vendor hawks behind.
      P.push({who: 'koordinator', p: [-0.5, 0, -0.18], view: 'side', dir: 1, act: 'angkat', expr: 'proud'},
        {who: 'shopper2', p: [0.45, 0, -0.85], act: 'jaja', expr: 'grin', gaze: 'cam', bg: true});
      break;
    case 'gang': {
      // Carries the sack home on his shoulder through the narrow alley.
      const [cx] = pathAt([[0, -1.3, -0.18], [s.len, 0.45, -0.18]], lf);
      const [kx] = pathAt([[0, -1.85, -0.75], [s.len, -0.15, -0.75]], lf);
      P.push({who: 'koordinator', p: [cx, 0, -0.18], view: 'side', dir: 1, act: 'tiredWalk', expr: 'proud', sweat: true, pace: 1.25},
        {who: 'kid', p: [kx, 0, -0.75], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.45, bg: true});
      break; }
    case 'giling':
      // Mill: pushes the great grinding wheel round.
      const ph = (lf % 36) / 36 * Math.PI * 2;
      P.push({who: 'koordinator', p: [-0.66 + 0.08 * Math.sin(ph), 0, -0.02], view: 'side', dir: 1, act: 'putar_jam', expr: 'tired', sweat: true, pace: 1.2}); // body rocks into each crank turn; set syncs crank centre to hands
      break;
    case 'ragi':
      // Pours double yeast from a big jar into the dough (siram = pouring).
      P.push({who: 'koordinator', p: [-0.6 + 0.09 * Math.sin(lf * 0.21), 0, -0.05], view: 'side', dir: 1, ...seq(lf, [[0, 'siram', 'grin'], [42, 'aduk', 'grin']]), sweat: lf >= 42, gaze: [0.15, 0.9, -0.1]});
      break;
    case 'loyang': {
      // Pushes the door-sized tray into the brick oven.
      const [cx] = pathAt([[0, -1.15, -0.15], [s.len, -0.2, -0.15]], lf);
      P.push({who: 'koordinator', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'push', expr: 'tired', sweat: true, pace: 1.3});
      break; }
    case 'oven':
      // Crouches peeking through the oven slit at the fire.
      const recoil = lf < 26 ? 0 : Math.min(1, (lf - 26) / 10);
      P.push({who: 'koordinator', p: [-0.35 - recoil * 0.42 + (lf >= 44 ? Math.sin((lf - 44) * 0.5) * 0.05 : 0), 0, 0.0], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'surprised'], [26, 'bounce', 'surprised']]), sweat: lf >= 26, gaze: [0.7, 0.8, -0.5]});
      break;
    case 'sembul':
      // Dough swells out of the oven and fills the shop; he shoves it back.
      P.push({who: 'koordinator', p: [-0.4 - u * 0.4, 0, -0.12], view: 'side', dir: 1, act: 'push', expr: 'worried', sweat: true, pace: 1.25}); // swelling dough drives him back across the shop
      break;
    case 'trotoar': {
      // Display case shoved onto the sidewalk; a neighbour runs past.
      const [cx] = pathAt([[0, -1.55, 0.28], [s.len, 1.05, 0.28]], lf);
      const [kx] = pathAt([[0, 1.35, -0.95], [s.len, -1.15, -0.95]], lf);
      P.push({who: 'woman', p: [cx, 0, 0.28], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.55},
        {who: 'kid', p: [kx, 0, -0.95], view: 'side', dir: -1, act: 'lari', expr: 'surprised', pace: 1.4, bg: true},
        {who: 'koordinator', p: [-0.65, 0, -0.55], ...seq(lf, [[0, 'point', 'worried'], [Math.round(s.len * 0.55), 'wave', 'worried']]), gaze: [0.3, 1.0, 0.1]});
      break; }
    case 'warga': {
      // Neighbours run out of their houses.
      const [cx] = pathAt([[0, -1.55, -0.05], [s.len, 1.05, -0.05]], lf);
      const [wx] = pathAt([[0, -1.95, -0.6], [s.len, 0.5, -0.6]], lf);
      const [kx] = pathAt([[0, -1.1, 0.3], [s.len, 1.3, 0.3]], lf);
      P.push({who: 'shopper', p: [cx, 0, -0.05], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.6},
        {who: 'woman', p: [wx, 0, -0.6], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.5, bg: true},
        {who: 'kid', p: [kx, 0, 0.3], view: 'side', dir: 1, act: 'lari', expr: 'surprised', pace: 1.7, bg: true});
      break; }
    case 'juri':
      // The contest judge can only stare at the loaf blocking the road.
      P.push({who: 'banker', p: [-0.2 - Math.min(1, lf / 18) * 0.3, 0, -0.2], ...seq(lf, [[0, 'bounce', 'surprised'], [Math.round(s.len * 0.5), 'point', 'surprised']]), gaze: [0.8, 1.3, -0.6]},
        {who: 'koordinator', p: [0.42 + Math.sin(lf * 0.16) * 0.06, 0, -0.6], ...seq(lf, [[0, 'shrug', 'worried'], [Math.round(s.len * 0.6), 'slump', 'sad']]), gaze: [-0.4, 1.0, -0.2]});
      break;
    case 'terjepit':
      // Nah: the loaf is wedged in the shop door, far too big to get out.
      P.push({who: 'koordinator', p: [-0.45 - u * 0.35, 0, -0.12], view: 'side', dir: 1, act: 'push', expr: 'tired', sweat: true, pace: 1.1});
      break;
    case 'potong':
      // Saws a door into the side of the loaf with a giant saw.
      P.push({who: 'koordinator', p: [-0.62, 0, -0.12], view: 'side', dir: 1, ...seq(lf, [[0, 'sapu', 'grin'], [72, 'cheer', 'grin']]), sweat: lf < 72, pace: 1.2}); // sapu = two-handed grip, torso twists with each saw stroke (set syncs blade)
      break;
    case 'masuk': {
      // Neighbours file in through the bread door; baker waves them in.
      const [cx] = pathAt([[0, -1.3, -0.05], [s.len, 0.5, -0.05]], lf);
      const [wx] = pathAt([[0, -2.15, -0.5], [s.len, -0.15, -0.5]], lf);
      P.push({who: 'shopper', p: [cx, 0, -0.05], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 1.2},
        {who: 'woman', p: [wx, 0, -0.5], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 1.15, bg: true},
        {who: 'koordinator', p: [-0.85, 0, -1.05], ...seq(lf, [[0, 'wave', 'grin'], [Math.round(s.len * 0.6), 'cheer', 'grin']]), gaze: [0.3, 1.0, -0.05]});
      break; }
    case 'dalamroti':
      // Inside the warm loaf: neighbours sit tasting bread like at home.
      P.push({who: 'grandma', p: [-0.48 + Math.sin(lf * 0.18) * 0.05, 0, -0.25], view: 'side', dir: 1, act: 'cicip', expr: 'happy', gaze: [0.2, 0.9, -0.2]},
        {who: 'kid', p: [0.1, 0, -0.3], ...seq(lf, [[0, 'cicip', 'grin'], [44, 'cheer', 'grin']])},
        {who: 'koordinator', p: [0.66, 0, -0.25], view: 'side', dir: -1, ...seq(lf, [[0, 'angkat', 'proud'], [48, 'serah', 'grin']]), gaze: [-0.4, 0.9, -0.35]},
        {who: 'woman', p: [0.85, 0, -0.7], act: 'cicip', expr: 'happy', bg: true});
      break;
    case 'alun':
      // Village square: judge refuses, trophy goes to another contestant, baker slumps.
      P.push({who: 'banker', p: [-0.78, 0, -0.45], act: 'tolak', expr: 'worried', gaze: [0.85, 1.0, -0.25]},
        {who: 'youngman', p: [0.08, 0, -0.45], ...seq(lf, [[0, 'bounce', 'grin'], [40, 'cheer', 'grin']])},
        {who: 'koordinator', p: [0.88 + Math.sin(lf * 0.12) * 0.05, 0, -0.22], act: 'slump', expr: 'sad'});
      break;
    case 'antri':
      // But the shop is full of new customers queueing; he hands out slices.
      P.push({who: 'koordinator', p: [-0.72, 0, -0.22], view: 'side', dir: 1, act: 'serah', expr: 'grin', gaze: [0.2, 1.0, -0.3]},
        {who: 'shopper', p: [0.18, 0, -0.32], ...seq(lf, [[0, 'present', 'happy'], [Math.round(s.len * 0.55), 'bounce', 'grin']]), gaze: [-0.72, 1.0, -0.22]},
        {who: 'woman', p: [1.25 - u * 0.55, 0, -0.55], view: 'side', dir: -1, act: 'walk', expr: 'happy', pace: 1.15, bg: true},
        {who: 'kid', p: [1.45 - u * 0.5, 0, -0.9], act: 'bounce', expr: 'grin', bg: true});
      break;
    case 'pesta':
      // Night bread party at the shop: everyone cheers.
      P.push({who: 'koordinator', p: [-0.5 + Math.sin(lf * 0.22) * 0.07, 0, -0.18], ...seq(lf, [[0, 'cheer', 'grin'], [55, 'angkat', 'grin']])},
        {who: 'grandma', p: [0.32, 0, -0.42], ...seq(lf, [[0, 'cicip', 'happy'], [48, 'cheer', 'happy']])},
        {who: 'woman', p: [0.8, 0, -0.62], act: 'cheer', expr: 'happy', bg: true},
        {who: 'shopper', p: [-0.95, 0, -0.62], act: 'cicip', expr: 'grin', bg: true},
        {who: 'kid', p: [0.72, 0, 0.05], act: 'bounce', expr: 'grin', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 5 + f / 30 / 120, nStoryCars: K.length};
}
