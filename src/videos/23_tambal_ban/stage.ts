// "Tukang Tambal Ban yang Menyebar Paku" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 8 physically different places:
// dawn road -> repair shop -> market -> bridge -> inside shop -> police post -> coffee
// stall -> home yard -> night road -> village road -> bright shop (state changed).
// Cast: man = tukang tambal ban (flat cap, moustache, leather apron prop in set),
// youngman = motor customer, shopper = market mother, shopper2 = car driver,
// cop = police, oldman/kakek = coffee-stall residents, woman/kid = final customers.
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
    case 'taburhook':
      // HOOK: crouched at dawn scattering nails from the biscuit tin, smirking.
      P.push({who: 'man', p: [-0.35, 0, -0.25], view: 'side', dir: 1, act: 'tanam', expr: 'smirk'});
      break;
    case 'pelanggan': {
      // Customers come by themselves: motor customer pushes his flat bike in.
      const [cx] = pathAt([[0, -1.25, -0.2], [s.len, -0.55, -0.2]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'push', expr: 'tired', pace: 0.9},
        {who: 'man', p: [0.7, 0, -0.5], act: 'present', expr: 'grin', gaze: [-0.7, 1.0, -0.2]});
      break; }
    case 'antre':
      // Why is the tiny shop never empty: queue, hero lifts a wheel.
      P.push({who: 'man', p: [-0.5, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'proud'},
        {who: 'woman', p: [0.55, 0, -0.6], act: 'dengar', expr: 'worried', gaze: [-0.5, 1.0, -0.25]},
        {who: 'kid', p: [1.05, 0, -0.9], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'aspal':
      // Pure insert: fresh asphalt, one nail glinting, ground level.
      break;
    case 'taburclose':
      // Scattering close, low angle: tin tipped, nails falling.
      P.push({who: 'man', p: [-0.25, 0, -0.15], view: 'side', dir: 1, act: 'tanam', expr: 'smug'});
      break;
    case 'melirik':
      // Glancing left-right, then ducking as a headlight approaches.
      P.push({who: 'man', p: [-0.25, 0, -0.25],
        ...seq(lf, [[0, 'lookSide', 'worried'], [Math.round(s.len * 0.55), 'crouch', 'surprised']]),
        gaze: 'cam'});
      break;
    case 'motorbocor': {
      // First motor of the morning stops, flat tyre, rider grumbling.
      const [cx] = pathAt([[0, -1.2, -0.2], [Math.round(s.len * 0.6), -0.6, -0.2], [s.len, -0.6, -0.2]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'push', 'tired'], [Math.round(s.len * 0.62), 'talk', 'angry']]), pace: 0.9},
        {who: 'man', p: [0.65, 0, -0.45], view: 'side', dir: -1,
          ...seq(lf, [[0, 'present', 'grin'], [Math.round(s.len * 0.5), 'dig', 'proud']]),
          gaze: [-0.6, 0.8, -0.2]});
      break; }
    case 'pasar': {
      // Market: mother pushes her punctured bicycle through the stalls.
      const [cx] = pathAt([[0, -1.25, -0.1], [s.len, 0.15, -0.1]], lf);
      P.push({who: 'shopper', p: [cx, 0, -0.1], view: 'side', dir: 1, act: 'push', expr: 'tired', pace: 0.9},
        {who: 'kid', p: [0.95, 0, -0.85], act: 'bounce', expr: 'happy', bg: true});
      break; }
    case 'jembatan': {
      // Bridge: car stopped, tyre hissing; hero runs in with the pump.
      const [cx] = pathAt([[0, -1.45, -0.25], [s.len, -0.15, -0.25]], lf);
      P.push({who: 'man', p: [cx, 0, -0.25], view: 'side', dir: 1, act: 'lari', expr: 'proud', pace: 1.2},
        {who: 'shopper2', p: [0.85, 0, -0.55], act: 'point', expr: 'worried', gaze: [0.4, 0.4, -0.4]});
      break; }
    case 'pompacabut':
      // Pumping a big tyre inside the shop, then pulling the nail out with pliers.
      P.push({who: 'man', p: [-0.6, 0, -0.25], view: 'side', dir: 1, sweat: true,
        ...seq(lf, [[0, 'dig', 'proud'], [Math.round(s.len * 0.45), 'pull', 'worried'], [Math.round(s.len * 0.8), 'present', 'grin']]),
        gaze: [0.35, 0.75, -0.45]});
      break;
    case 'angkatroda':
      // Lifting the finished wheel like a late hero; customer cheers.
      P.push({who: 'man', p: [-0.4, 0, -0.25], view: 'side', dir: 1, act: 'angkat', expr: 'grin'},
        {who: 'youngman', p: [0.75, 0, -0.55], act: 'cheer', expr: 'happy', gaze: [-0.4, 1.1, -0.25]});
      break;
    case 'pospolisi':
      // Police post: officer asks why every tyre bursts here; hero shrugs, sweating.
      P.push({who: 'man', p: [-0.65, 0, -0.25], act: 'shrug', expr: 'worried', sweat: true, gaze: [0.55, 1.1, -0.45]},
        {who: 'cop', p: [0.55, 0, -0.45], view: 'side', dir: -1,
          ...seq(lf, [[0, 'talk', 'angry'], [Math.round(s.len * 0.55), 'point', 'angry']]),
          gaze: [-0.65, 1.0, -0.25]});
      break;
    case 'warungkopi':
      // Coffee stall: residents plan a camera; hero listens, nervous.
      P.push({who: 'oldman', p: [-0.7, 0, -0.55], talk: lf < s.len * 0.8, act: 'talk', expr: 'angry', gaze: [0.1, 1.0, -0.5]},
        {who: 'kakek', p: [0.05, 0, -0.75], act: 'dengar', expr: 'surprised', bg: true},
        {who: 'man', p: [0.7, 0, -0.25], act: 'dengar', expr: 'worried', sweat: true, gaze: [-0.7, 1.0, -0.55]});
      break;
    case 'nahsepeda': {
      // Nah: the most-punctured tyre is his own bicycle, pushed home every morning.
      const [cx] = pathAt([[0, -1.15, -0.2], [s.len, 0.05, -0.2]], lf);
      P.push({who: 'man', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'push', expr: 'surprised', pace: 0.85});
      break; }
    case 'tambalsendiri':
      // Patching his own bicycle in the yard.
      P.push({who: 'man', p: [-0.55, 0, -0.25], view: 'side', dir: 1, act: 'dig', expr: 'tired', sweat: true});
      break;
    case 'kalengbayar':
      // Pure insert: coin drops into his own biscuit tin. Paying himself.
      break;
    case 'sapumalam': {
      // Night: sweeping every nail off the road, sack filling up.
      const [cx] = pathAt([[0, -0.75, -0.2], [s.len, 0.3, -0.2]], lf);
      P.push({who: 'man', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'sapu', expr: 'tired', sweat: true, pace: 0.8});
      break; }
    case 'pelangganlagi': {
      // Customers still come from the market and the next village.
      const [cx] = pathAt([[0, -1.3, -0.15], [s.len, -0.45, -0.15]], lf);
      const [sx] = pathAt([[0, -0.2, -0.8], [s.len, 0.45, -0.8]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'push', expr: 'happy', pace: 0.95},
        {who: 'shopper', p: [sx, 0, -0.8], view: 'side', dir: 1, act: 'push', expr: 'happy', bg: true, pace: 0.9},
        {who: 'man', p: [1.0, 0, -0.45], act: 'wave', expr: 'grin', gaze: [-0.6, 1.0, -0.15]});
      break; }
    case 'bengkelramai':
      // Outcome: busy shop, no nails, biscuit tin now holds cookies.
      P.push({who: 'man', p: [-0.5, 0, -0.25], act: 'present', expr: 'grin', gaze: 'cam'},
        {who: 'woman', p: [0.18, 0, -0.7], act: 'cheer', expr: 'happy', gaze: [-0.5, 1.0, -0.25]},
        {who: 'kid', p: [0.58, 0, -0.95], act: 'bounce', expr: 'grin', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 5 + f / 30 / 120, nStoryCars: K.length};
}
