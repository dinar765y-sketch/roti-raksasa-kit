// Camera for "Tukang Tambal Ban yang Menyebar Paku": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// FS only for bridge/village scale shots), camera always moving push 1.10-1.18,
// ECU inserts x2 (asphalt, tin) + CU glance.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  aspal: [[0, 0.5, -0.55], 0.85],    // fresh asphalt + glinting nail insert
  kaleng: [[0, 0.95, -0.55], 0.78],   // biscuit tin insert (paying himself)
  ban: [[0.62, 0.58, -0.6], 0.55],     // giant tyre in the shop
  sepeda: [[0.68, 0.5, -0.55], 0.6],   // his own bicycle in the yard
};
export const TAKES: Take[] = [
  {name: 'taburhook', why: 'HOOK: crouched scattering nails at dawn', keys: [K(R.taburhook, 'man', 'MS', -14, 5, 42, {push: 1.14, track: 3, sy: -0.3})]},
  {name: 'pelanggan', why: 'customer pushes flat motorbike into the shop by himself', keys: [K(R.pelanggan, ['youngman', 'man'], 'MS', 12, 5, 42, {push: 1.12, track: 3, sy: -0.3})]},
  {name: 'antre', why: 'question: tiny shop queue, hero lifts a wheel', keys: [K(R.antre, ['man', 'woman'], 'MS', -12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'aspal', why: 'INSERT fresh asphalt ECU ground level, nail glinting', keys: [K(R.aspal, 'prop:aspal', 'MCU', -8, 4, 40, {push: 1.12, ecu: true, sy: -0.18})]},
  {name: 'taburclose', why: 'scattering close, low angle, tin tipped', keys: [K(R.taburclose, 'man', 'MS', -18, 2, 42, {push: 1.16, sy: -0.3})]},
  {name: 'melirik', why: 'CU glancing left-right then ducking from headlight', keys: [K(R.melirik, 'man', 'MCU', -10, 4, 40, {push: 1.12, sy: -0.3})]},
  {name: 'motorbocor', why: 'first flat motorbike of the morning, rider grumbles', keys: [
    K(R.motorbocor, ['youngman', 'man'], 'MS', 12, 5, 42, {push: 1.12, track: 3, sy: -0.3}),
    K(mid(R.motorbocor, R.pasar, 0.58), 'man', 'MS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12, sy: -0.3})]},
  {name: 'pasar', why: 'market mother pushes punctured bicycle', keys: [K(R.pasar, 'shopper', 'MS', -12, 6, 42, {push: 1.14, track: 3, sy: -0.3})]},
  {name: 'jembatan', why: 'scale: bridge, car hissing, hero runs with pump, high angle', keys: [K(R.jembatan, ['man', 'shopper2'], 'FS', 14, 13, 44, {push: 1.12, track: 3, sy: -0.14})]},
  {name: 'pompacabut', why: 'inside shop: pumping then pulling nail from giant tyre', keys: [K(R.pompacabut, ['man', 'prop:ban'], 'MS', -12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'angkatroda', why: 'lifting finished wheel like a late hero', keys: [K(R.angkatroda, ['man', 'youngman'], 'MS', 12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'pospolisi', why: 'police post interrogation, hero shrugs sweating', keys: [K(R.pospolisi, ['man', 'cop'], 'MS', -12, 5, 42, {push: 1.12, sy: -0.3})]},
  {name: 'warungkopi', why: 'coffee stall: residents plan a camera, hero listens', keys: [K(R.warungkopi, ['oldman', 'man'], 'MS', 12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'nahsepeda', why: 'Nah: pushing his own flat bicycle home; arc reframe', keys: [
    K(R.nahsepeda, 'man', 'MS', -14, 5, 42, {push: 1.12, track: 3, sy: -0.3}),
    K(mid(R.nahsepeda, R.tambalsendiri, 0.58), 'man', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'tambalsendiri', why: 'patching his own bicycle in the yard', keys: [K(R.tambalsendiri, ['man', 'prop:sepeda'], 'MS', 12, 5, 42, {push: 1.14, sy: -0.3})]},
  {name: 'kalengbayar', why: 'INSERT biscuit tin: paying himself', keys: [K(R.kalengbayar, 'prop:kaleng', 'MCU', 8, 8, 40, {push: 1.12, ecu: true, sy: -0.18})]},
  {name: 'sapumalam', why: 'night road sweeping nails; arc reframe', keys: [
    K(R.sapumalam, 'man', 'MS', -14, 5, 42, {push: 1.12, track: 3, sy: -0.3}),
    K(mid(R.sapumalam, R.pelangganlagi, 0.58), 'man', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
  {name: 'pelangganlagi', why: 'customers still come from market and next village', keys: [K(R.pelangganlagi, ['youngman', 'man'], 'FS', -12, 6, 44, {push: 1.12, track: 3, sy: -0.14})]},
  {name: 'bengkelramai', why: 'outcome: busy bright shop, cookie tin; arc', keys: [
    K(R.bengkelramai, ['man', 'woman'], 'MS', 12, 5, 42, {push: 1.12, sy: -0.3}),
    K(mid(R.bengkelramai, R.bengkelramai + 5, 0.55), 'man', 'MS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14, sy: -0.3})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.pelanggan, R.antre, R.aspal, R.taburclose, R.melirik, R.motorbocor, R.pasar, R.jembatan, R.pompacabut, R.angkatroda, R.pospolisi, R.warungkopi, R.nahsepeda, R.tambalsendiri, R.kalengbayar, R.sapumalam, R.pelangganlagi, R.bengkelramai];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
