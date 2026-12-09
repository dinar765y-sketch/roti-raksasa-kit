// "Layangan Raksasa yang Tiga Tahun Tidak Pernah Turun" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx) into 12 physically different places:
// sky aerial -> banyan -> village hall -> kite workshop -> rice field -> wind hill ->
// sunset market -> schoolyard -> village road -> rooftop -> porch night -> field.
// Cast: kakek = old kite maker (black kopiah + red scarf props in set), rudi = adult son
// home from merantau (purple vest + big suitcase prop), youngman = climber,
// woman/shopper/shopper2/kid/paperboy = villagers. Every shot's action = narration verb.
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
    case 'aerial':
      // HOOK extreme scale: the giant kite itself fills the sunset sky, no character.
      break;
    case 'beringin':
      // Kakek points at the rope knot tied on the banyan trunk; villager listens.
      P.push({who: 'kakek', p: [-0.45, 0, -0.25], view: 'side', dir: 1, act: 'point', pointUp: true, expr: 'proud', gaze: [0.55, 1.9, -0.8]},
        {who: 'woman', p: [0.62, 0, -0.55], act: 'dengar', expr: 'surprised', gaze: [-0.45, 1.0, -0.25]});
      break;
    case 'larang':
      // Question: villager offers big scissors, kakek refuses with both palms.
      P.push({who: 'kakek', p: [-0.5, 0, -0.25], view: 'side', dir: 1, act: 'tolak', expr: 'worried', gaze: [0.6, 1.0, -0.4]},
        {who: 'shopper2', p: [0.55, 0, -0.45], view: 'side', dir: -1, act: 'serah', expr: 'surprised', gaze: [-0.5, 1.0, -0.25]});
      break;
    case 'bengkel':
      // Splits bamboo / builds the frame at the workbench (sapu = both hands grip the long bamboo).
      P.push({who: 'kakek', p: [-0.35, 0, -0.3], view: 'side', dir: 1,
        ...seq(lf, [[0, 'sapu', 'proud'], [Math.round(s.len * 0.6), 'present', 'happy']]),
        gaze: [0.45, 0.85, -0.55]});
      break;
    case 'kertas':
      // Pure insert: half-finished colourful kite frame fills the frame.
      break;
    case 'sawah': {
      // Runs along the bund pulling the string, kite climbing behind him.
      const [cx] = pathAt([[0, -1.35, -0.15], [s.len, 0.95, -0.15]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.15], view: 'side', dir: 1, act: 'lari', expr: 'proud', pace: 1.05});
      break; }
    case 'bukit':
      // Wind hill: pulls the string as the giant kite lifts off into the sunset.
      P.push({who: 'kakek', p: [-0.55, 0, -0.25], view: 'side', dir: 1,
        ...seq(lf, [[0, 'pull', 'proud'], [Math.round(s.len * 0.55), 'present', 'grin']]),
        gaze: [0.9, 2.2, -1.2]});
      break;
    case 'pasar': {
      // Sunset market: villagers whisper and point at the sky; kakek walks through with a small kite.
      const [cx] = pathAt([[0, -1.25, -0.1], [s.len, 0.55, -0.1]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.1], view: 'side', dir: 1, act: 'walk', expr: 'worried', pace: 1.0},
        {who: 'shopper', p: [0.82, 0, -0.85], talk: lf < s.len * 0.7,
          ...seq(lf, [[0, 'talk', 'surprised'], [Math.round(s.len * 0.6), 'point', 'surprised']]),
          pointUp: true, gaze: [0.4, 2.4, -1.4], bg: true},
        {who: 'woman', p: [1.22, 0, -1.05], act: 'dengar', expr: 'worried', gaze: [0.95, 1.0, -0.75], bg: true});
      break; }
    case 'sekolah':
      // Schoolyard: kids point at the kite and run home cheering.
      P.push({who: 'kid', p: [-0.5, 0, -0.25], act: 'point', expr: 'grin', pointUp: true, gaze: [0.6, 2.6, -1.5]},
        {who: 'paperboy', p: [0.55, 0, -0.5], view: 'side', dir: 1, act: 'lari', expr: 'happy', pace: 1.1},
        {who: 'kakek', p: [0.84, 0, -0.85], act: 'wave', expr: 'happy', gaze: [-0.5, 0.8, -0.25], bg: true});
      break;
    case 'panjat':
      // Young man climbs the banyan trunk with scissors (sit exempts FLOOR gate, ladder-climb pattern).
      P.push({who: 'youngman', p: [0.15, 0.8, -0.75], sit: true, view: 'side', dir: 1, act: 'panjat', expr: 'smirk', gaze: [0.55, 2.1, -0.9]});
      break;
    case 'henti': {
      // Kakek runs in along the village road and stops him with the bamboo stick.
      const [cx] = pathAt([[0, -1.45, -0.2], [Math.round(s.len * 0.55), -0.35, -0.2], [s.len, -0.35, -0.2]], lf);
      P.push({who: 'kakek', p: [cx, 0, -0.2], view: lf < s.len * 0.55 ? 'side' : 'front', dir: 1,
          ...seq(lf, [[0, 'lari', 'worried'], [Math.round(s.len * 0.55), 'tolak', 'angry']]), pace: 1.15},
        {who: 'youngman', p: [0.8, 0, -0.55], act: 'shrug', expr: 'surprised', gaze: [-0.35, 1.0, -0.2]});
      break; }
    case 'atap':
      // Every sunset: kakek sits on the roof watching the kite (sit on roof ridge prop).
      P.push({who: 'kakek', p: [-0.4, 0.62, -0.45], sit: true,
        ...seq(lf, [[0, 'present', 'sad'], [Math.round(s.len * 0.55), 'dengar', 'sad']]),
        gaze: [1.0, 2.5, -1.6]});
      break;
    case 'ikatflash':
      // Nah / flashback (golden morning state): son ties the knot, kakek presents.
      P.push({who: 'rudi', p: [0.25, 0, -0.45], view: 'side', dir: 1, act: 'putar_kunci', expr: 'happy', gaze: [0.62, 1.15, -0.8]},
        {who: 'kakek', p: [-0.75, 0, -0.3], act: 'present', expr: 'happy', gaze: [0.25, 1.0, -0.45]});
      break;
    case 'janji':
      // Pure insert: the promise paper on the kite tail fills the frame.
      break;
    case 'terasmalam':
      // Night porch: father and son arms-wide hug beat, suitcase beside them.
      P.push({who: 'rudi', p: [0.55, 0, -0.35], view: 'side', dir: -1,
          ...seq(lf, [[0, 'present', 'sad'], [Math.round(s.len * 0.45), 'cheer', 'happy']]),
          gaze: [-0.55, 1.0, -0.3]},
        {who: 'kakek', p: [-0.55, 0, -0.3], view: 'side', dir: 1,
          ...seq(lf, [[0, 'present', 'sad'], [Math.round(s.len * 0.45), 'cheer', 'happy']]),
          gaze: [0.55, 1.0, -0.35]});
      break;
    case 'pergikoper': {
      // Son walks away down the night road with his suitcase, waving; kakek waves back.
      const [cx] = pathAt([[0, -0.7, -0.25], [s.len, 1.05, -0.45]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.35], view: 'side', dir: 1,
          ...seq(lf, [[0, 'walk', 'sad'], [Math.round(s.len * 0.6), 'wave', 'happy']]), pace: 1.0},
        {who: 'kakek', p: [-0.98, 0, -0.88], act: 'wave', expr: 'sad', gaze: [0.4, 1.0, -0.35], bg: true});
      break; }
    case 'lapangan': {
      // Homecoming: son runs into the field with suitcase, then arms-wide hug with father.
      const [cx] = pathAt([[0, -1.5, -0.2], [Math.round(s.len * 0.5), -0.15, -0.2], [s.len, -0.15, -0.2]], lf);
      P.push({who: 'rudi', p: [cx, 0, -0.2], view: lf < s.len * 0.5 ? 'side' : 'front', dir: 1,
          ...seq(lf, [[0, 'lari', 'grin'], [Math.round(s.len * 0.5), 'cheer', 'grin']]), pace: 1.2},
        {who: 'kakek', p: [0.75, 0, -0.4],
          ...seq(lf, [[0, 'present', 'surprised'], [Math.round(s.len * 0.5), 'cheer', 'grin']]),
          gaze: [-0.3, 1.0, -0.2]});
      break; }
    case 'tarik':
      // Father, son and villagers pull the rope together, bodies leaning back.
      P.push({who: 'kakek', p: [-0.95, 0, -0.2], view: 'side', dir: 1, act: 'pull', expr: 'proud', gaze: [1.2, 1.8, -0.9]},
        {who: 'rudi', p: [-0.15, 0, -0.35], view: 'side', dir: 1, act: 'pull', expr: 'grin', gaze: [1.2, 1.8, -0.9]},
        {who: 'shopper2', p: [0.3, 0, -0.85], view: 'side', dir: 1, act: 'pull', expr: 'happy', bg: true},
        {who: 'kid', p: [-1.12, 0, -0.6], view: 'side', dir: 1, act: 'pull', expr: 'grin', bg: true});
      break;
    case 'turun':
      // The giant kite comes down onto the field; villagers cheer.
      P.push({who: 'kakek', p: [-1.05, 0, -0.3], act: 'cheer', expr: 'grin', gaze: [0.5, 1.2, -0.8]},
        {who: 'rudi', p: [1.15, 0, -0.45], act: 'cheer', expr: 'grin', gaze: [0.2, 1.2, -0.8]},
        {who: 'kid', p: [0.15, 0, -0.95], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'gulung':
      // Workshop at dusk: father and son wind the string together (putar_jam = both arms circle).
      P.push({who: 'kakek', p: [-0.6, 0, -0.3], view: 'side', dir: 1, act: 'putar_jam', expr: 'happy', gaze: [0.15, 0.9, -0.4]},
        {who: 'rudi', p: [0.7, 0, -0.45], view: 'side', dir: -1, act: 'present', expr: 'happy', gaze: [-0.6, 1.0, -0.3]});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 17.5 + f / 30 / 120, nStoryCars: K.length};
}
