// "Garam Seputih Salju di Tengah Musim Hujan" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 17 visual backgrounds:
// rainy salt pan -> crystal ECU -> aerial pans -> raking -> salt warehouse -> market ->
// coffee stall -> night dock -> behind boat -> bund road home -> inside house -> old
// well -> father's photo ECU -> dry-season beach -> inside-well cutaway -> well door
// in rain -> brine channel -> shallow pan ECU -> sparkling night pan.
// Cast: man = petani garam (wide caping + rolled trousers props in set),
// oldman/shopper2/kakek = tetangga, woman/shopper = pedagang pasar/warung.
// Every shot's action = the narration verb at that second; sack/rake props track him.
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
    case 'tambakhujan': {
      // HOOK: in pouring rain he heaves a big white salt sack up onto his shoulder.
      const [cx, cz] = pathAt([[0, -0.55, -0.3], [Math.round(s.len * 0.55), -0.55, -0.3], [s.len, 0.45, -0.15]], lf);
      P.push({who: 'man', p: [cx, 0, cz], view: lf < s.len * 0.55 ? 'side' : 'front', dir: 1,
        ...seq(lf, [[0, 'angkat', 'proud'], [Math.round(s.len * 0.55), 'walk', 'proud']]), pace: 1.0});
      break; }
    case 'kristal':
      // Pure insert: giant sparkling salt crystal fills the frame, rain drops on it.
      break;
    case 'aerial':
      // Scale: tiny farmer rakes his one white pan among brown failed pans.
      P.push({who: 'man', p: [-0.35, 0, -0.55], view: 'side', dir: 1, act: 'sapu', expr: 'proud', pace: 1.0},
        {who: 'oldman', p: [0.62, 0, -0.85], act: 'slump', expr: 'sad', bg: true});
      break;
    case 'garuk':
      // Raking: both hands on the big wooden rake, torso twisting with each stroke.
      P.push({who: 'man', p: [-0.3, 0, -0.3], view: 'side', dir: 1, act: 'sapu', expr: 'proud', pace: 1.05});
      break;
    case 'gudang': {
      // Carries the full sack into the salt warehouse, heaves it onto the scale.
      const [cx] = pathAt([[0, -1.15, -0.2], [Math.round(s.len * 0.55), -0.35, -0.25], [s.len, -0.35, -0.25]], lf);
      P.push({who: 'man', p: [cx, 0, -0.22], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'proud'], [Math.round(s.len * 0.55), 'angkat', 'proud']]), pace: 1.05});
      break; }
    case 'pasar':
      // Market: traders scramble for his salt while rain keeps falling.
      P.push({who: 'man', p: [-0.55, 0, -0.25], view: 'side', dir: 1, act: 'serah', expr: 'grin', gaze: [0.55, 1.0, -0.4]},
        {who: 'woman', p: [0.55, 0, -0.45], act: 'jaja', expr: 'grin', gaze: [-0.55, 1.0, -0.25]},
        {who: 'shopper', p: [0.88, 0, -0.95], act: 'cheer', expr: 'happy', bg: true});
      break;
    case 'warung':
      // Neighbours whisper the theft accusation, pointing at the far pan.
      P.push({who: 'oldman', p: [-0.5, 0, -0.3], talk: lf < s.len * 0.7,
        ...seq(lf, [[0, 'talk', 'worried'], [Math.round(s.len * 0.6), 'point', 'worried']]), gaze: 'cam'},
        {who: 'kakek', p: [0.55, 0, -0.5], act: 'dengar', expr: 'surprised', gaze: [-0.5, 1.0, -0.3]});
      break;
    case 'dermaga':
      // Night dock: three neighbours crouch and spy between the salt boats.
      P.push({who: 'oldman', p: [-0.75, 0, -0.35], act: 'crouch', expr: 'worried', gaze: [0.6, 0.8, -0.6]},
        {who: 'shopper2', p: [0.05, 0, -0.5], act: 'crouch', expr: 'surprised', gaze: [0.8, 0.8, -0.6]},
        {who: 'kakek', p: [0.58, 0, -0.6], act: 'dengar', expr: 'worried', gaze: [1.4, 0.9, -0.6]});
      break;
    case 'perahu':
      // Behind the big boat: they point at the empty dock — nobody comes.
      P.push({who: 'oldman', p: [-0.45, 0, -0.3],
        ...seq(lf, [[0, 'dengar', 'worried'], [Math.round(s.len * 0.5), 'point', 'surprised']]), gaze: [0.9, 0.9, -0.7]},
        {who: 'shopper2', p: [0.45, 0, -0.55], act: 'shrug', expr: 'surprised', gaze: [-0.45, 1.0, -0.3]});
      break;
    case 'jalanpulang': {
      // Journey: he simply walks home along the bund in the rain, rake on shoulder.
      const [cx] = pathAt([[0, -1.25, -0.2], [s.len, 0.55, -0.2]], lf);
      P.push({who: 'man', p: [cx, 0, -0.2], view: 'side', dir: 1, act: 'walk', expr: 'happy', pace: 1.05});
      break; }
    case 'dalamrumah':
      // Inside: eats dinner, then slumps asleep at the table (earlier than the chicken).
      P.push({who: 'man', p: [-0.25, 0, -0.35],
        ...seq(lf, [[0, 'cicip', 'happy'], [Math.round(s.len * 0.55), 'slump', 'happy']]),
        gaze: [0.25, 0.75, -0.1]});
      break;
    case 'sumurtua':
      // Nah: he pulls open the heavy door of the old stone well behind the house.
      P.push({who: 'man', p: [-0.55, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'pull', 'proud'], [Math.round(s.len * 0.6), 'present', 'proud']]),
        gaze: [0.55, 1.0, -0.6]});
      break;
    case 'fotoayah':
      // Pure insert: father's framed photo, the well's inheritance.
      break;
    case 'pantai':
      // Dry season flashback: he scoops the saltiest seawater with a bucket.
      P.push({who: 'man', p: [-0.35, 0, -0.3], view: 'side', dir: 1,
        ...seq(lf, [[0, 'siram', 'proud'], [Math.round(s.len * 0.55), 'angkat', 'proud']]),
        gaze: [0.45, 0.5, -0.2]});
      break;
    case 'dalamsumur':
      // Cutaway diagram: brine rises inside the stone well until full.
      break;
    case 'pintusumur':
      // Rain returns: he pulls the well door open, brine starts to flow.
      P.push({who: 'man', p: [-0.5, 0, -0.25], view: 'side', dir: 1, act: 'pull', expr: 'proud', gaze: [0.55, 0.9, -0.6]});
      break;
    case 'aliran': {
      // Journey: he walks beside the brine channel as it runs to his small pan.
      const [cx] = pathAt([[0, -1.15, -0.15], [s.len, 0.45, -0.15]], lf);
      P.push({who: 'man', p: [cx, 0, -0.15], view: 'side', dir: 1,
        ...seq(lf, [[0, 'walk', 'proud'], [Math.round(s.len * 0.7), 'point', 'grin']]), pace: 1.05});
      break; }
    case 'petak':
      // ECU top-down pan: he crouches and presents the sparkling white crystal.
      P.push({who: 'man', p: [-0.35, 0, -0.35],
        ...seq(lf, [[0, 'crouch', 'proud'], [Math.round(s.len * 0.5), 'present', 'grin']]),
        gaze: [0.35, 0.45, 0.05]});
      break;
    case 'tambakmalam':
      // Outcome: sparkling night pan, neighbours cheer beside the white sack.
      P.push({who: 'man', p: [-0.45, 0, -0.25], act: 'present', expr: 'grin', gaze: 'cam'},
        {who: 'oldman', p: [0.6, 0, -0.45], act: 'cheer', expr: 'happy', gaze: [-0.45, 1.0, -0.25]},
        {who: 'kakek', p: [0.92, 0, -0.9], act: 'bounce', expr: 'happy', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 8 + f / 30 / 120, nStoryCars: K.length};
}
