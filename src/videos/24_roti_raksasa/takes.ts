// Camera for "Roti Sebesar Rumah": 21 shots, every join a ~6-frame cross-dissolve
// (DISSOLVES). RESTAGE 2026-12-09: all-WS (motion 8.0) -> FS/MS tight, push 1.14-1.17,
// track on every travelling/retreating action so the camera moves WITH the verb.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  adonan: [[0, 1.17, -0.6], 0.95],   // small dough bowl insert
};
export const TAKES: Take[] = [
  {name: 'tokopenuh', why: 'HOOK: baker shoved back by swelling house-loaf', keys: [K(R.tokopenuh, 'koordinator', 'WS', -14, 5, 42, {push: 1.2, track: 2})]},
  {name: 'jalanroti', why: 'scale: loaf bulges out of shop into street', keys: [K(R.jalanroti, ['koordinator', 'shopper'], 'FS', 14, 6, 42, {push: 1.15})]},
  {name: 'adonan', why: 'INSERT small dough + double yeast question', keys: [K(R.adonan, 'prop:adonan', 'MCU', -8, 8, 40, {push: 1.15})]},
  {name: 'dapur', why: 'dawn kitchen KNEADING giant dough, flour bursts', keys: [K(R.dapur, 'koordinator', 'WS', 10, 6, 42, {push: 1.2})]},
  {name: 'pasar', why: 'flour market lifts full sack', keys: [K(R.pasar, ['koordinator', 'shopper2'], 'WS', -10, 5, 42, {push: 1.18})]},
  {name: 'gang', why: 'carries sack home through alley, kid runs behind', keys: [K(R.gang, 'koordinator', 'WS', 10, 6, 42, {push: 1.14, track: 3})]},
  {name: 'giling', why: 'cranks mill wheel round, grain+flour flow', keys: [K(R.giling, 'koordinator', 'WS', -12, 5, 42, {push: 1.15})]},
  {name: 'ragi', why: 'pours double yeast then stirs it in', keys: [K(R.ragi, 'koordinator', 'WS', 12, 5, 40, {push: 1.15})]},
  {name: 'loyang', why: 'pushes door-sized tray into brick oven', keys: [K(R.loyang, 'koordinator', 'WS', -12, 4, 42, {push: 1.17, track: 3})]},
  {name: 'oven', why: 'crouch peeking through oven slit, bounces', keys: [K(R.oven, 'koordinator', 'WS', 14, 4, 40, {push: 1.15})]},
  {name: 'sembul', why: 'dough swells filling shop, drives him back', keys: [K(R.sembul, 'koordinator', 'WS', -14, 6, 42, {push: 1.2, track: 2})]},
  {name: 'trotoar', why: 'display case on sidewalk, neighbours run past', keys: [K(R.trotoar, 'woman', 'WS', 12, 6, 42, {push: 1.14, track: 3})]},
  {name: 'warga', why: 'three neighbours RUN out of houses', keys: [K(R.warga, 'shopper', 'WS', -10, 6, 42, {push: 1.14, track: 3})]},
  {name: 'juri', why: 'judge stares at loaf blocking road', keys: [K(R.juri, ['banker', 'koordinator'], 'FS', 12, 5, 40, {push: 1.15})]},
  {name: 'terjepit', why: 'Nah: loaf wedged, too big to get out', keys: [K(R.terjepit, 'koordinator', 'WS', -14, 5, 42, {push: 1.2, track: 2})]},
  {name: 'potong', why: 'SAWS a door into the loaf side, crumbs fall', keys: [K(R.potong, 'koordinator', 'WS', 8, 5, 40, {push: 1.2})]},
  {name: 'masuk', why: 'neighbours file through bread door', keys: [K(R.masuk, 'shopper', 'WS', -12, 6, 42, {push: 1.14, track: 3})]},
  {name: 'dalamroti', why: 'inside-the-loaf feast: eating, lifting slices; arc', keys: [
    K(R.dalamroti, ['grandma', 'koordinator'], 'FS', 12, 6, 42, {push: 1.14}),
    K(mid(R.dalamroti, R.alun, 0.55), ['grandma', 'koordinator'], 'FS', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'alun', why: 'scale: village square contest, loses', keys: [K(R.alun, ['banker', 'koordinator'], 'FS', -12, 7, 42, {push: 1.14})]},
  {name: 'antri', why: 'queue of new customers shuffling forward', keys: [K(R.antri, ['koordinator', 'shopper'], 'FS', 12, 5, 42, {push: 1.15})]},
  {name: 'pesta', why: 'night bread party: eating+cheering crowd; gentle arc, sign whole', keys: [
    K(R.pesta, ['koordinator', 'grandma'], 'WS', -8, 6, 42, {push: 1.12}),
    K(mid(R.pesta, R.pesta + 5.1, 0.55), ['koordinator', 'grandma'], 'WS', 2, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.jalanroti, R.adonan, R.dapur, R.pasar, R.gang, R.giling, R.ragi, R.loyang, R.oven, R.sembul, R.trotoar, R.warga, R.juri, R.terjepit, R.potong, R.masuk, R.dalamroti, R.alun, R.antri, R.pesta];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
