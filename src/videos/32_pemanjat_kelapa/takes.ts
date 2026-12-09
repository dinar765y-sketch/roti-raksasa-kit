// Camera for "Pemanjat Kelapa Paling Banyak, Padahal Takut Ketinggian": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default),
// camera always moving push 1.12-1.16, ECU x3 document inserts, low angles for crown shots.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  catatan: [[0, 1.12, -0.65], 0.78],   // harvest note insert
  harga: [[0, 1.08, -0.65], 0.8],      // price board insert
  karung: [[0, 1.1, -0.65], 0.8],      // sack tally insert
};
export const TAKES: Take[] = [
  {name: 'panjathook', why: 'HOOK: climber high on tallest trunk at dawn, coconuts falling', keys: [K(R.panjathook, 'youngman', 'FS', -14, -3, 42, {push: 1.14})]},
  {name: 'insertcatatan', why: 'INSERT harvest note: 120 coconuts, most in village', keys: [K(R.insertcatatan, 'prop:catatan', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'tanyatangga', why: 'question: villagers point up, he refuses the ladder', keys: [K(R.tanyatangga, ['youngman', 'woman'], 'MS', 12, 3, 42, {push: 1.12})]},
  {name: 'tanggagoyang', why: 'halfway up the wobbling ladder, trembling', keys: [K(R.tanggagoyang, 'youngman', 'FS', -10, -2, 42, {push: 1.14})]},
  {name: 'turunlari', why: 'travel: runs from rolling coconut along grove path', keys: [K(R.turunlari, 'youngman', 'MS', -10, 4, 42, {push: 1.14, track: 3})]},
  {name: 'hujankelapa', why: 'coconut rain in yard, villagers dodge, sack lifted', keys: [K(R.hujankelapa, ['youngman', 'woman'], 'FS', 12, 3, 42, {push: 1.14})]},
  {name: 'gerobakjalan', why: 'travel: heaves sack on cart, pushes heaviest cart home', keys: [K(R.gerobakjalan, 'youngman', 'WS', -12, 4, 42, {push: 1.14, track: 3})]},
  {name: 'pasar', why: 'market: hawking coconuts, buyers grabbing', keys: [K(R.pasar, ['youngman', 'shopper'], 'MS', 12, 3, 42, {push: 1.12})]},
  {name: 'insertharga', why: 'INSERT price board: young coconut best seller', keys: [K(R.insertharga, 'prop:harga', 'MCU', 8, 8, 40, {push: 1.12})]},
  {name: 'pucuktertutup', why: 'fronds cover the crown, hands never seen picking', keys: [K(R.pucuktertutup, 'youngman', 'FS', -14, -5, 42, {push: 1.16})]},
  {name: 'kelapajatuh', why: 'coconuts falling non-stop, kid dodges then cheers', keys: [K(R.kelapajatuh, 'kid', 'WS', 10, 2, 42, {push: 1.14, track: 3})]},
  {name: 'insertkarung', why: 'INSERT sack tally: full at 120', keys: [K(R.insertkarung, 'prop:karung', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'nahmonyet', why: 'Nah: monkey picks in crown, he signals halfway', keys: [K(R.nahmonyet, 'youngman', 'FS', -12, -5, 42, {push: 1.14})]},
  {name: 'sembunyi', why: 'hiding crouched in middle fronds, signalling', keys: [K(R.sembunyi, 'youngman', 'MS', 12, -2, 40, {push: 1.14})]},
  {name: 'monyetjatuhkan', why: 'monkey drops coconuts into sack he heaves', keys: [K(R.monyetjatuhkan, 'youngman', 'WS', 12, 2, 42, {push: 1.14})]},
  {name: 'upahmonyet', why: 'wage: monkey drinks biggest young coconut on porch', keys: [K(R.upahmonyet, 'youngman', 'WS', -12, 3, 40, {push: 1.12})]},
  {name: 'mogok', why: 'monkey on strike in crown, he pleads below', keys: [K(R.mogok, ['youngman', 'kid'], 'FS', 12, -4, 42, {push: 1.14})]},
  {name: 'panjatpucuk', why: 'climbs to the very top first time, trembling', keys: [K(R.panjatpucuk, 'youngman', 'FS', -14, -5, 42, {push: 1.16})]},
  {name: 'sorakakhir', why: 'victory coconut lifted, cheer, monkey drinks below', keys: [K(R.sorakakhir, ['youngman', 'kid'], 'WS', -10, 3, 42, {push: 1.12})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.insertcatatan, R.tanyatangga, R.tanggagoyang, R.turunlari, R.hujankelapa, R.gerobakjalan, R.pasar, R.insertharga, R.pucuktertutup, R.kelapajatuh, R.insertkarung, R.nahmonyet, R.sembunyi, R.monyetjatuhkan, R.upahmonyet, R.mogok, R.panjatpucuk, R.sorakakhir];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
