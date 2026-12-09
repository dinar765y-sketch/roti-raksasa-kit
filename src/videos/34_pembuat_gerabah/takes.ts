// Camera for "Kendi Kecil yang Tidak Pernah Dijual": 20 shots, every join a ~6-frame
// cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default, no WS),
// camera always moving push 1.10-1.18, ECU x3 inserts (board, carving, notebook).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  papan: [[0, 1.12, -0.65], 0.78],    // not-for-sale board insert
  ukiran: [[0, 1.1, -0.65], 0.8],     // carved-names jug base insert
  buku: [[0, 1.08, -0.65], 0.82],     // notebook of names insert
  rak: [[0.55, 1.65, -1.3], [0.85, 1.05, 0.3]],      // ceiling-high jug shelf
  kainrak: [[-0.35, 1.7, -1.1], [0.95, 1.05, 0.3]],  // shelf + cover cloth
  roda: [[0.55, 0.65, -0.38], 0.48],                 // pottery wheel
  jemur: [[0.78, 1.15, -1.05], [0.75, 0.75, 0.3]],     // drying rack
  tungku: [[1.05, 0.95, -1.05], 0.65],                // brick kiln
};
export const TAKES: Take[] = [
  {name: 'bengkelrak', why: 'HOOK: climbing ladder, jug to ceiling-high shelf', keys: [K(R.bengkelrak, ['grandma', 'prop:rak'], 'MCU', -14, 5, 42, {push: 1.14})]},
  {name: 'insertpapan', why: 'INSERT board: small jugs not for sale', keys: [K(R.insertpapan, 'prop:papan', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'pasarpembeli', why: 'question: money offered, refused two-handed', keys: [K(R.pasarpembeli, ['shopper', 'grandma'], 'MCU', 12, 3, 42, {push: 1.14})]},
  {name: 'teraspembeli', why: 'porch queue waving money, refused at door', keys: [K(R.teraspembeli, ['grandma', 'shopper2'], 'MS', -12, 5, 42, {push: 1.12, track: 3})]},
  {name: 'lapakbesar', why: 'person-sized jug heaved up, low angle scale', keys: [K(R.lapakbesar, ['grandma', 'man'], 'MS', 14, 4, 42, {push: 1.14})]},
  {name: 'tutuprak', why: 'hauling big cloth across the small-jug shelf', keys: [K(R.tutuprak, ['grandma', 'prop:kainrak'], 'MCU', -14, 5, 42, {push: 1.12})]},
  {name: 'sungai', why: 'travel: hauling river clay sack on her back', keys: [K(R.sungai, 'grandma', 'FS', 12, 5, 50, {push: 1.14, track: 3})]},
  {name: 'injaktanah', why: 'stomping wet clay mound whole-body', keys: [K(R.injaktanah, 'grandma', 'FS', -12, 6, 50, {push: 1.14})]},
  {name: 'rodagerabah', why: 'turning giant pottery wheel whole body', keys: [K(R.rodagerabah, ['grandma', 'prop:roda'], 'MCU', 14, 5, 42, {push: 1.14})]},
  {name: 'bentukkendi', why: 'big circular strokes shaping jug at window', keys: [K(R.bentukkendi, ['grandma', 'prop:roda'], 'MCU', -14, 5, 42, {push: 1.16})]},
  {name: 'jemurkendi', why: 'lifting wet jug high onto sun rack', keys: [K(R.jemurkendi, ['grandma', 'prop:jemur'], 'MCU', 12, 5, 42, {push: 1.12})]},
  {name: 'tungkuapi', why: 'shoving wood cart into kiln, flames burst', keys: [K(R.tungkuapi, ['grandma', 'prop:tungku'], 'MCU', -14, 5, 42, {push: 1.16})]},
  {name: 'tanggarak', why: 'ladder climb, jug placed on top shelf, low angle', keys: [K(R.tanggarak, ['grandma', 'prop:rak'], 'MCU', 14, 4, 42, {push: 1.14})]},
  {name: 'pelukkendi', why: 'refusing buyer, hugging last small jug', keys: [K(R.pelukkendi, ['shopper2', 'grandma'], 'MCU', -12, 3, 42, {push: 1.12})]},
  {name: 'kebakaran', why: 'Nah past: neighbours dousing burning workshop', keys: [K(R.kebakaran, ['man', 'grandma'], 'MS', 14, 5, 42, {push: 1.16})]},
  {name: 'insertukiran', why: 'INSERT names carved in jug base', keys: [K(R.insertukiran, 'prop:ukiran', 'MCU', 8, 8, 40, {push: 1.12})]},
  {name: 'insertbuku', why: 'INSERT notebook of names, last jug beside', keys: [K(R.insertbuku, 'prop:buku', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'datangsendiri', why: 'first helper walks in at dawn, last jug handed', keys: [K(R.datangsendiri, ['oldman', 'grandma'], 'MS', 12, 5, 42, {push: 1.14, track: 3})]},
  {name: 'bagikampung', why: 'travel: carrying jug stack through village street', keys: [K(R.bagikampung, ['grandma', 'woman'], 'MS', -12, 5, 42, {push: 1.14, track: 3})]},
  {name: 'rakkosong', why: 'outcome: empty shelves, first jug for herself', keys: [K(R.rakkosong, ['grandma', 'prop:roda'], 'MCU', 14, 5, 42, {push: 1.14})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.insertpapan, R.pasarpembeli, R.teraspembeli, R.lapakbesar, R.tutuprak, R.sungai, R.injaktanah, R.rodagerabah, R.bentukkendi, R.jemurkendi, R.tungkuapi, R.tanggarak, R.pelukkendi, R.kebakaran, R.insertukiran, R.insertbuku, R.datangsendiri, R.bagikampung, R.rakkosong];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
