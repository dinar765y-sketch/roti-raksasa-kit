// Camera for "Terkunci Berdua dengan Singa": 20 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// WS only for the aerial scale shot), camera always moving push 1.10-1.18,
// ECU x4 (lion yawn, padlock, collar key, toothless mouth).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  singa: [[0, 1.05, -0.7], 0.85],    // lion head ECU (yawn)
  gembok: [[0, 1.05, -0.65], 0.8],   // door + padlock ECU
  kalung: [[0, 1.02, -0.65], 0.82],  // collar + spare key insert
  mulut: [[0, 1.0, -0.65], 0.85],    // toothless mouth ECU
  terkunci: [[0.15, 0.95, -0.7], 1.18],
  gerbang: [[0, 1.25, -1.0], 1.23],
  gajah: [[0.05, 1.0, -0.85], 1.04],
  monyet: [[0.15, 1.15, -0.85], 1.25],
  kunciluar: [[0, 1.0, -0.75], 1.04],
  merangkak: [[0.25, 0.75, -0.65], 0.95],
  sentuh: [[0.3, 0.9, -0.7], 0.95],
  panjat: [[0.2, 1.05, -0.8], 1.02],
  loket: [[0.1, 1.05, -0.9], 1.06],
  jinak: [[0.1, 0.95, -0.75], 1.0],
  makan: [[0.05, 0.9, -0.7], 1.12],
  bebas: [[0.25, 1.0, -0.8], 1.04],
  suvenir: [[0.15, 1.05, -0.85], 1.06],
  jeruji: [[0.1, 1.0, -0.7], 0.98],
  klinik: [[0.2, 1.1, -0.9], 1.06],
  pulang: [[0, 1.0, -0.8], 1.1],
};
export const TAKES: Take[] = [
  {name: 'terkunci', why: 'HOOK: keeper locked in with the waking lion, through bars', keys: [K(R.terkunci, 'prop:terkunci', 'MS', -12, 5, 42, {push: 1.14})]},
  {name: 'singaecu', why: 'ECU lion yawns wide, toothless', keys: [K(R.singaecu, 'prop:singa', 'MCU', -8, 6, 40, {push: 1.12})]},
  {name: 'jeruji', why: 'question: shaking the bars, no spare key; arc reframe', keys: [
    K(R.jeruji, 'prop:jeruji', 'MS', 12, 5, 42, {push: 1.12}),
    K(mid(R.jeruji, R.gerbang, 0.55), 'rancher', 'FS', -14, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'gerbang', why: 'morning: through the zoo gate with meat bucket; arc reframe', keys: [
    K(R.gerbang, 'prop:gerbang', 'MS', -12, 5, 42, {push: 1.12, track: 3}),
    K(mid(R.gerbang, R.gajah, 0.55), 'rancher', 'FS', 14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'gajah', why: 'feeding the elephant, trunk spray', keys: [K(R.gajah, 'prop:gajah', 'MS', -12, 6, 42, {push: 1.14})]},
  {name: 'monyet', why: 'shooing the hat-stealing monkey', keys: [K(R.monyet, 'prop:monyet', 'MS', 12, 6, 42, {push: 1.12})]},
  {name: 'kunciluar', why: 'key drops inside the cage, shock point', keys: [K(R.kunciluar, 'prop:kunciluar', 'MS', -12, 5, 42, {push: 1.14})]},
  {name: 'merangkak', why: 'crawling in low toward the key, lion asleep', keys: [K(R.merangkak, 'prop:merangkak', 'MS', 14, 3, 42, {push: 1.16, track: 3})]},
  {name: 'sentuhkunci', why: 'touches the key, door swings shut behind', keys: [K(R.sentuhkunci, 'prop:sentuh', 'MS', -12, 5, 42, {push: 1.14})]},
  {name: 'pintuslam', why: 'ECU door slams, padlock clicks from outside', keys: [K(R.pintuslam, 'prop:gembok', 'MCU', 8, 6, 40, {push: 1.12})]},
  {name: 'panjat', why: 'climbing the bars shouting for help', keys: [K(R.panjat, 'prop:panjat', 'MS', -14, 8, 42, {push: 1.16})]},
  {name: 'loket', why: 'excursion: visitors flee the ticket booth', keys: [K(R.loket, 'prop:loket', 'MS', 12, 5, 42, {push: 1.12, track: 3})]},
  {name: 'klinik', why: 'vet dialogue clue: dia ompong; arc reframe', keys: [
    K(R.klinik, 'prop:klinik', 'MS', -12, 5, 42, {push: 1.12}),
    K(mid(R.klinik, R.singajinak, 0.55), 'nurse', 'MCU', 14, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'singajinak', why: 'Nah: empty hand presented, lion comes tame', keys: [K(R.singajinak, 'prop:jinak', 'MS', -12, 5, 42, {push: 1.14})]},
  {name: 'kalungecu', why: 'INSERT spare key on the lion collar', keys: [K(R.kalungecu, 'prop:kalung', 'MCU', 8, 6, 40, {push: 1.12})]},
  {name: 'berimakan', why: 'trembling hand offers the big meat', keys: [K(R.berimakan, 'prop:makan', 'MS', 12, 5, 42, {push: 1.14})]},
  {name: 'mulutecu', why: 'ECU toothless mouth chewing at his palm', keys: [K(R.mulutecu, 'prop:mulut', 'MCU', -8, 6, 40, {push: 1.12})]},
  {name: 'lepaskunci', why: 'key off the collar, door opens, walks out; arc', keys: [
    K(R.lepaskunci, 'prop:bebas', 'MS', -12, 5, 42, {push: 1.12, track: 3}),
    K(mid(R.lepaskunci, R.suvenir, 0.6), 'rancher', 'MS', 14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'suvenir', why: 'outcome: lion plush sold out in souvenir shop', keys: [K(R.suvenir, 'prop:suvenir', 'MS', -12, 5, 42, {push: 1.12})]},
  {name: 'pulang', why: 'sunset road home, wave; arc reframe', keys: [
    K(R.pulang, 'prop:pulang', 'MS', -14, 5, 42, {push: 1.12, track: 3}),
    K(mid(R.pulang, R.pulang + 6, 0.55), 'rancher', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.singaecu, R.jeruji, R.gerbang, R.gajah, R.monyet, R.kunciluar, R.merangkak, R.sentuhkunci, R.pintuslam, R.panjat, R.loket, R.klinik, R.singajinak, R.kalungecu, R.berimakan, R.mulutecu, R.lepaskunci, R.suvenir, R.pulang];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
