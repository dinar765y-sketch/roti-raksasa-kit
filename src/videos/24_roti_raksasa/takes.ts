// Camera for "Roti Sebesar Rumah": 21 shots, every join a ~6-frame cross-dissolve
// (DISSOLVES). Subjects 50-85% of frame height (single WS ~50% so set+sign+hero prop stay in frame,
// MS close beats ~80%, group FS ~60%), camera always moving push 1.12-1.16, ECU insert adonan.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  adonan: [[0, 1.22, -0.6], 0.95],   // small dough bowl insert
};
export const TAKES: Take[] = [
  {name: 'tokopenuh', why: 'HOOK: baker shoves house-sized loaf swelling in shop', keys: [K(R.tokopenuh, 'koordinator', 'WS', -14, 5, 42, {push: 1.14})]},
  {name: 'jalanroti', why: 'scale: loaf bulges out of shop into street', keys: [K(R.jalanroti, 'koordinator', 'WS', 14, 6, 42, {push: 1.14})]},
  {name: 'adonan', why: 'INSERT small dough + double yeast question', keys: [K(R.adonan, 'prop:adonan', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'dapur', why: 'dawn kitchen kneading giant dough', keys: [K(R.dapur, 'koordinator', 'WS', 12, 6, 42, {push: 1.14})]},
  {name: 'pasar', why: 'flour market lifts full sack', keys: [K(R.pasar, 'koordinator', 'WS', -12, 5, 42, {push: 1.14})]},
  {name: 'gang', why: 'carries sack home through alley', keys: [K(R.gang, 'koordinator', 'WS', 10, 6, 42, {push: 1.12, track: 3})]},
  {name: 'giling', why: 'pushes mill grinding wheel', keys: [K(R.giling, 'koordinator', 'WS', -14, 5, 42, {push: 1.14})]},
  {name: 'ragi', why: 'ECU pours double yeast', keys: [K(R.ragi, 'koordinator', 'WS', 12, 5, 40, {push: 1.12})]},
  {name: 'loyang', why: 'pushes door-sized tray into brick oven', keys: [K(R.loyang, 'koordinator', 'WS', -12, 4, 42, {push: 1.16, track: 3})]},
  {name: 'oven', why: 'crouch peeking through oven slit', keys: [K(R.oven, 'koordinator', 'WS', 14, 4, 40, {push: 1.12})]},
  {name: 'sembul', why: 'dough swells filling shop, shoved back', keys: [K(R.sembul, 'koordinator', 'WS', -14, 6, 42, {push: 1.14})]},
  {name: 'trotoar', why: 'display case on sidewalk, neighbour runs', keys: [K(R.trotoar, 'woman', 'WS', 12, 6, 42, {push: 1.14, track: 3})]},
  {name: 'warga', why: 'neighbours run out of houses', keys: [K(R.warga, 'shopper', 'WS', -10, 6, 42, {push: 1.12, track: 3})]},
  {name: 'juri', why: 'judge stares at loaf blocking road', keys: [K(R.juri, 'banker', 'WS', 12, 5, 40, {push: 1.14})]},
  {name: 'terjepit', why: 'Nah: loaf wedged, too big to get out', keys: [K(R.terjepit, 'koordinator', 'WS', -14, 5, 42, {push: 1.14})]},
  {name: 'potong', why: 'saws a door into the loaf side', keys: [K(R.potong, 'koordinator', 'WS', 12, 5, 40, {push: 1.14})]},
  {name: 'masuk', why: 'neighbours file through bread door', keys: [K(R.masuk, 'shopper', 'WS', -12, 6, 42, {push: 1.12, track: 3})]},
  {name: 'dalamroti', why: 'inside-the-loaf cutaway feast; arc', keys: [
    K(R.dalamroti, ['grandma', 'koordinator'], 'FS', 12, 6, 42, {push: 1.12}),
    K(mid(R.dalamroti, R.alun, 0.55), ['grandma', 'koordinator'], 'FS', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'alun', why: 'scale: village square contest, loses', keys: [K(R.alun, ['banker', 'koordinator'], 'FS', -12, 7, 42, {push: 1.12})]},
  {name: 'antri', why: 'queue of new customers at shop', keys: [K(R.antri, ['koordinator', 'shopper'], 'FS', 12, 5, 42, {push: 1.14})]},
  {name: 'pesta', why: 'night bread party outcome; arc', keys: [
    K(R.pesta, ['koordinator', 'grandma'], 'FS', -14, 6, 42, {push: 1.12}),
    K(mid(R.pesta, R.pesta + 5.1, 0.55), ['koordinator', 'grandma'], 'FS', 14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.jalanroti, R.adonan, R.dapur, R.pasar, R.gang, R.giling, R.ragi, R.loyang, R.oven, R.sembul, R.trotoar, R.warga, R.juri, R.terjepit, R.potong, R.masuk, R.dalamroti, R.alun, R.antri, R.pesta];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
