// "Terkunci Berdua dengan Singa" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 9 physically different places:
// lion cage in/out -> zoo gate -> aerial zoo -> elephant cage -> monkey cage -> ticket
// booth -> vet clinic -> souvenir shop -> sunset road home. Cast: rancher = penjaga zoo
// (safari hat + boots props in set), nurse = dokter hewan, shopper/kid/youngman = pengunjung.
// Animals (lion/elephant/monkey) are set primitives. Every action = narration verb.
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
    case 'terkunci':
      // HOOK: keeper frozen in shock inside the cage, lion waking behind him.
      P.push({who: 'rancher', p: [-0.45, 0, -0.25],
        ...seq(lf, [[0, 'present', 'shock'], [Math.round(s.len * 0.5), 'pull', 'shock']]),
        gaze: [0.85, 0.95, -1.1], sweat: true});
      break;
    case 'singaecu':
      // Pure ECU insert: the old lion yawns wide — no teeth.
      break;
    case 'jeruji':
      // Question: keeper shakes the bars, sweating, no spare key in hand.
      P.push({who: 'rancher', p: [-0.15, 0, -0.25], act: 'pull', expr: 'worried', sweat: true,
        gaze: 'cam'});
      break;
    case 'gerbang': {
      // Morning: keeper walks in through the zoo gate carrying the meat bucket.
      const [cx] = pathAt([[0, -1.25, -0.2], [s.len, 0.55, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'walk', expr: 'proud', pace: 1.05});
      break; }
    case 'gajah':
      // Feeds the elephant; it sprays water from its trunk.
      P.push({who: 'rancher', p: [-0.75, 0, -0.2], view: 'side', dir: 1, act: 'serah', expr: 'happy',
        gaze: [0.55, 1.15, -0.8]});
      break;
    case 'monyet':
      // Shoos the monkey that stole a visitor's hat; visitor points up.
      P.push({who: 'rancher', p: [-0.7, 0, -0.2], view: 'side', dir: 1,
          ...seq(lf, [[0, 'point', 'angry'], [Math.round(s.len * 0.55), 'cheer', 'grin']]),
          gaze: [0.75, 1.85, -1.0]},
        {who: 'shopper', p: [0.35, 0, -0.5], act: 'point', expr: 'surprised', gaze: [0.75, 1.85, -1.0]});
      break;
    case 'kunciluar':
      // Outside the lion cage: the big key drops inside, he points in shock.
      P.push({who: 'rancher', p: [-0.8, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'happy'], [Math.round(s.len * 0.45), 'point', 'shock']]),
        gaze: [0.45, 0.15, -0.75], sweat: true});
      break;
    case 'merangkak': {
      // Crawls slowly inside toward the key; lion asleep on the rock.
      const [cx] = pathAt([[0, -1.15, -0.2], [s.len, 0.05, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'crawl', expr: 'worried',
        pace: 0.8, sweat: true, gaze: [0.75, 0.15, -0.55]});
      break; }
    case 'sentuhkunci':
      // Crouches, touches the key — the iron door starts swinging shut behind him.
      P.push({who: 'rancher', p: [-0.25, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'worried'], [Math.round(s.len * 0.6), 'present', 'shock']]),
        gaze: [0.55, 0.2, -0.5], sweat: true});
      break;
    case 'pintuslam':
      // Pure ECU insert: door slams, padlock clicks shut from outside.
      break;
    case 'panjat':
      // Climbs the bars shouting for help; lion yawns below.
      P.push({who: 'rancher', p: [-0.35, 0, -0.35], act: 'panjat', expr: 'shock', talk: true,
        sweat: true, gaze: 'cam'});
      break;
    case 'loket': {
      // Excursion reaction: visitors at the ticket booth hear the shout and run.
      const [cx] = pathAt([[0, 0.65, -0.3], [s.len, -1.35, -0.3]], lf);
      P.push({who: 'youngman', p: [cx, 0, -0.3], view: 'side', dir: -1,
          ...seq(lf, [[0, 'dengar', 'surprised'], [Math.round(s.len * 0.4), 'lari', 'shock']]), pace: 1.2},
        {who: 'kid', p: [1.05, 0, -0.65], act: 'bounce', expr: 'surprised', bg: true});
      break; }
    case 'klinik':
      // Vet shouts the clue from the clinic: "Santai, dia ompong!"
      P.push({who: 'nurse', p: [-0.2, 0, -0.25], talk: lf < s.len * 0.7,
        ...seq(lf, [[0, 'talk', 'grin'], [Math.round(s.len * 0.55), 'point', 'happy']]),
        gaze: 'cam'});
      break;
    case 'singajinak':
      // Nah: keeper presents an empty hand; the toothless lion comes tame.
      P.push({who: 'rancher', p: [-0.75, 0, -0.2], view: 'side', dir: 1, act: 'serah', expr: 'surprised',
        gaze: [0.7, 0.85, -0.85]});
      break;
    case 'kalungecu':
      // Pure insert: the spare key hanging on the lion's collar.
      break;
    case 'berimakan':
      // Trembling, he offers the big meat; the lion chews from his hand.
      P.push({who: 'rancher', p: [-0.8, 0, -0.2], view: 'side', dir: 1, act: 'serah', expr: 'worried',
        sweat: true, gaze: [0.45, 0.8, -0.7]});
      break;
    case 'mulutecu':
      // Pure ECU insert: toothless mouth chewing slowly at his palm.
      break;
    case 'lepaskunci': {
      // Removes the key from the collar, unlocks the door, walks out free.
      const u = Math.min(1, Math.max(0, (s.t - 0.45) / 0.55));
      const cx = -0.55 + u * 1.25;
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: s.t < 0.45 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'putar_kunci', 'worried'], [Math.round(s.len * 0.45), 'walk', 'grin'],
          [Math.round(s.len * 0.8), 'cheer', 'grin']]), pace: 1.05});
      break; }
    case 'suvenir':
      // Outcome: souvenir shop, lion plush shelf sold out, keeper waves.
      P.push({who: 'rancher', p: [-0.55, 0, -0.2],
          ...seq(lf, [[0, 'present', 'proud'], [Math.round(s.len * 0.5), 'wave', 'grin']]),
          gaze: 'cam'},
        {who: 'shopper', p: [0.85, 0, -0.55], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'pulang': {
      // Sunset road home, empty bucket, waving.
      const pu = Math.min(1, s.t / 0.55);
      const [cx] = pathAt([[0, -1.05, -0.2], [Math.round(s.len * 0.55), 0.1, -0.2], [s.len, 0.1, -0.2]], lf);
      P.push({who: 'rancher', p: [cx, 0, -0.2], view: s.t < 0.55 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'walk', 'proud'], [Math.round(s.len * 0.55), 'wave', 'grin']]), pace: 1.05});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
