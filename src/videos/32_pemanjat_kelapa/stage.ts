// "Pemanjat Kelapa Paling Banyak, Padahal Takut Ketinggian" (fiction, comedy): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 13 physically different places:
// dawn grove -> under-tree morning -> wobbling ladder -> grove path -> village yard ->
// village road cart -> market -> frond-hidden crown -> under-trunk sack -> open crown ->
// middle fronds -> house porch -> sore grove yard. The monkey (set prop) is hidden until
// the "Nah," reveal. Cast: youngman = pemanjat (yellow vest, straw boater, red headband +
// climbing rope prop in set), woman/kid/man/shopper/grandma = villagers & buyers.
// Elevated climbing uses sit:true (FLOOR-gate exempt, same pattern as 07/28 panjat).
// Every shot's action = the narration verb at that second, full-body + prop.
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
    case 'panjathook':
      // HOOK: climber high on the tallest trunk at dawn, coconuts already falling.
      P.push({who: 'youngman', p: [-0.25, 0.95, -0.55], sit: true, view: 'side', dir: -1, act: 'panjat', expr: 'proud',
          gaze: [0.45, 2.6, -0.8]},
        {who: 'kid', p: [0.5, 0, 0.25], act: 'cheer', expr: 'grin', gaze: [-0.25, 1.9, -0.55]});
      break;
    case 'insertcatatan':
      // Pure insert: harvest note, 120 coconuts, most in the village.
      break;
    case 'tanyatangga':
      // Question: villagers point up asking; he pushes the ladder away, shrugs scared.
      P.push({who: 'woman', p: [-0.85, 0, -0.35], view: 'side', dir: 1, act: 'point', expr: 'surprised',
          pointUp: true, gaze: [0.45, 1.2, -0.2]},
        {who: 'youngman', p: [0.45, 0, -0.2],
          ...seq(lf, [[0, 'tolak', 'worried'], [Math.round(s.len * 0.55), 'shrug', 'sad']]),
          gaze: [-0.7, 1.0, -0.35]},
        {who: 'kid', p: [-0.05, 0, 0.35], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'tanggagoyang':
      // He tried the village ladder once: halfway up, legs shaking, sweating.
      P.push({who: 'youngman', p: [0.0, 0.95, -0.5], sit: true, view: 'side', dir: 1, act: 'panjat', expr: 'shock',
          sweat: true, gaze: [0.6, 0.4, 0.2]},
        {who: 'kid', p: [0.58, 0, 0.2], act: 'bounce', expr: 'grin', gaze: [0.0, 1.9, -0.5]});
      break;
    case 'turunlari': {
      // He scrambles down and runs off; a coconut rolls after him. Travel shot.
      const [cx] = pathAt([[0, -1.2, 0.0], [s.len, 0.65, 0.0]], lf);
      const [wx] = pathAt([[0, 1.25, -0.9], [s.len, 0.15, -0.9]], lf);
      P.push({who: 'youngman', p: [cx, 0, 0.0], view: 'side', dir: 1, act: 'lari', expr: 'shock', pace: 1.15},
        {who: 'woman', p: [wx, 0, -0.9], view: 'side', dir: -1, act: 'lari', expr: 'surprised', bg: true});
      break; }
    case 'hujankelapa': {
      // Coconut rain in the village yard: villagers dodge, he lifts his sack.
      const [wx] = pathAt([[0, 1.15, -0.55], [s.len, 0.5, -0.55]], lf);
      P.push({who: 'youngman', p: [-0.6, 0, -0.2],
          ...seq(lf, [[0, 'crouch', 'shock'], [Math.round(s.len * 0.5), 'angkat', 'proud']]),
          gaze: [0.3, 2.4, -0.7]},
        {who: 'woman', p: [wx, 0, -0.55], view: 'side', dir: -1, act: 'lari', expr: 'shock'},
        {who: 'kid', p: [0.8, 0, -1.05], act: 'bounce', expr: 'grin', bg: true});
      break; }
    case 'gerobakjalan': {
      // Sack full first: he heaves it onto the cart, then pushes the heaviest cart home.
      const [cx] = pathAt([[Math.round(s.len * 0.38), -0.85, -0.1], [s.len, 0.4, -0.1]], lf);
      P.push({who: 'youngman', p: [lf < s.len * 0.38 ? -0.85 : cx, 0, -0.1], view: 'side', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.38), 'push', 'grin']]),
        pace: 0.9, sweat: lf >= s.len * 0.38});
      break; }
    case 'pasar':
      // Market: he hawks coconuts, buyers grab and lift them, queue bouncing.
      P.push({who: 'youngman', p: [-0.6, 0, -0.3], act: 'jaja', expr: 'grin', gaze: [0.5, 1.0, -0.25]},
        {who: 'shopper', p: [0.45, 0, -0.25], view: 'side', dir: -1,
          ...seq(lf, [[0, 'serah', 'happy'], [Math.round(s.len * 0.55), 'angkat', 'grin']]),
          gaze: [-0.6, 1.0, -0.3]},
        {who: 'woman', p: [0.82, 0, -0.9], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'insertharga':
      // Pure insert: young-coconut price board, best seller.
      break;
    case 'pucuktertutup':
      // Nobody ever sees his hands pick: fronds always cover the crown.
      P.push({who: 'youngman', p: [-0.2, 0.9, -0.55], sit: true, view: 'side', dir: -1,
          act: 'panjat', expr: 'shock', sweat: true, gaze: [0.4, 2.7, -0.8]},
        {who: 'kid', p: [0.85, 0, -0.1], act: 'dengar', expr: 'surprised', gaze: [0.1, 2.5, -0.8]});
      break;
    case 'kelapajatuh': {
      // From below: only a swaying trunk and coconuts falling non-stop into the sack.
      const [kx] = pathAt([[0, -0.75, 0.05], [s.len, 0.55, 0.05]], lf);
      P.push({who: 'kid', p: [kx, 0, 0.05], view: 'side', dir: 1,
          ...seq(lf, [[0, 'lari', 'shock'], [Math.round(s.len * 0.65), 'cheer', 'grin']]), pace: 1.1},
        {who: 'woman', p: [-0.92, 0, -0.65], act: 'cheer', expr: 'happy', bg: true,
          gaze: [0.35, 2.4, -0.8]});
      break; }
    case 'insertkarung':
      // Pure insert: sack tally board, full at 120.
      break;
    case 'nahmonyet':
      // Nah: the pet monkey picks in the crown; he signals from halfway up.
      P.push({who: 'youngman', p: [-0.6, 0.75, -0.5], sit: true, act: 'wave', expr: 'grin',
        pointUp: true, gaze: [0.55, 2.1, -0.7]});
      break;
    case 'sembunyi':
      // He hides crouched in the middle fronds, signalling again and again.
      P.push({who: 'youngman', p: [-0.05, 0.85, -0.45], sit: true,
        ...seq(lf, [[0, 'crouch', 'smirk'], [Math.round(s.len * 0.45), 'wave', 'grin'],
          [Math.round(s.len * 0.75), 'crouch', 'smirk']]),
        pointUp: true, gaze: [0.7, 2.5, -0.8]});
      break;
    case 'monyetjatuhkan':
      // The monkey drops coconuts one by one; he catches and heaves the sack.
      P.push({who: 'youngman', p: [0.4, 0, -0.2],
        ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.55), 'cheer', 'grin']]),
        gaze: [-0.2, 1.8, -0.7]});
      break;
    case 'upahmonyet':
      // The wage: the biggest young coconut, drunk through a straw on the porch.
      P.push({who: 'youngman', p: [-0.45, 0, -0.25], act: 'present', expr: 'proud',
        gaze: [0.55, 0.95, -0.4]});
      break;
    case 'mogok':
      // Strike: monkey arms-crossed in the crown, he pleads below, villagers laugh.
      P.push({who: 'youngman', p: [-0.5, 0, -0.2],
          ...seq(lf, [[0, 'wave', 'worried'], [Math.round(s.len * 0.5), 'shrug', 'sad']]),
          pointUp: true, gaze: [0.45, 2.6, -0.8]},
        {who: 'kid', p: [0.55, 0, -0.35], act: 'bounce', expr: 'grin', gaze: [0.45, 2.6, -0.8]},
        {who: 'woman', p: [0.85, 0, -0.8], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'panjatpucuk':
      // Forced to climb to the very top himself, first time ever, trembling.
      P.push({who: 'youngman', p: [-0.15, 1.05, -0.55], sit: true, view: 'side', dir: -1, act: 'panjat', expr: 'shock',
          sweat: true, gaze: [0.4, 2.8, -0.8]},
        {who: 'kid', p: [0.42, 0, 0.15], act: 'cheer', expr: 'grin', gaze: [-0.15, 2.0, -0.55]},
        {who: 'woman', p: [-0.88, 0, -0.75], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'sorakakhir':
      // Irony ending: he lifts the victory coconut, villagers cheer, monkey drinks below.
      P.push({who: 'youngman', p: [-0.3, 0, -0.2], act: 'cheer', expr: 'grin', gaze: 'cam'},
        {who: 'kid', p: [0.48, 0, 0.12], act: 'cheer', expr: 'grin'},
        {who: 'woman', p: [0.95, 0, -0.55], act: 'bounce', expr: 'happy', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 6 + f / 30 / 120, nStoryCars: K.length};
}
