// Camera for "Bendera Sebesar Lapangan dari Kain Sumbangan Seluruh Desa": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// FS only for street-spread + aerial scale shots), camera always moving push 1.10-1.18, ECU x3 inserts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  pola: [[0, 1.12, -0.65], 0.78],    // paper pattern insert
  label: [[0, 1.05, -0.65], 0.8],    // price tag insert
  lubang: [[0, 1.08, -0.65], 0.85],  // flag hole insert
};
export const TAKES: Take[] = [
  {name: 'bengkelukur', why: 'HOOK: tailor crouch-measures giant red cloth on workshop floor', keys: [K(R.bengkelukur, 'oldman', 'FS', -14, 5, 42, {push: 1.14})]},
  {name: 'insertpola', why: 'INSERT pattern: flag 12x8 m, cloth from whole village', keys: [K(R.insertpola, 'prop:pola', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'pasarkain', why: 'question: cloth market rolls, vendor hawks', keys: [K(R.pasarkain, ['oldman', 'shopper2'], 'MCU', 12, 3, 42, {push: 1.14, track: 3})]},
  {name: 'labelharga', why: 'INSERT price tag on red roll', keys: [K(R.labelharga, 'prop:label', 'MCU', 8, 8, 40, {push: 1.12})]},
  {name: 'jalanpulang', why: 'travel: walks home along village road, head shake', keys: [K(R.jalanpulang, 'oldman', 'MS', -12, 5, 42, {push: 1.14, track: 3})]},
  {name: 'teraswarga', why: 'porch house A: red cloth handed over and lifted', keys: [K(R.teraswarga, ['woman', 'oldman'], 'MCU', 12, 3, 42, {push: 1.12})]},
  {name: 'dapurwarga', why: 'kitchen house B: grandmother tablecloth handed over', keys: [K(R.dapurwarga, ['grandma', 'oldman'], 'MCU', -12, 3, 42, {push: 1.12})]},
  {name: 'sekolahsumbang', why: 'schoolyard kids cheer, white cloth lifted', keys: [K(R.sekolahsumbang, ['oldman', 'kid'], 'MS', 12, 3, 42, {push: 1.12})]},
  {name: 'lumbung', why: 'barn: farmer lifts cloth from sack, hands over', keys: [K(R.lumbung, ['man', 'oldman'], 'MS', -12, 3, 42, {push: 1.14})]},
  {name: 'balaidesa', why: 'village hall: measuring the half-made flag, then silence; arc', keys: [
    K(R.balaidesa, 'oldman', 'MS', 12, 7, 42, {push: 1.12, track: 3}),
    K(mid(R.balaidesa, R.insertlubang, 0.62), 'oldman', 'MCU', -14, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'insertlubang', why: 'INSERT shirt-sized hole in flag middle', keys: [K(R.insertlubang, 'prop:lubang', 'MCU', -8, 8, 40, {push: 1.12})]},
  {name: 'bengkelmalam', why: 'night workshop: cranking big sewing machine', keys: [K(R.bengkelmalam, 'oldman', 'MS', 14, 5, 42, {push: 1.14})]},
  {name: 'fajarluar', why: 'dawn yard: rooster crows, he listens and waves', keys: [K(R.fajarluar, 'oldman', 'MS', -12, 5, 42, {push: 1.12})]},
  {name: 'kamarlemari', why: 'Nah: wardrobe, late wife floral dress lifted; arc', keys: [
    K(R.kamarlemari, 'oldman', 'MS', 12, 5, 42, {push: 1.12}),
    K(mid(R.kamarlemari, R.jahitbunga, 0.58), 'oldman', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.12})]},
  {name: 'jahitbunga', why: 'close: floral piece sewn between red and white', keys: [K(R.jahitbunga, 'oldman', 'MS', -14, 5, 42, {push: 1.14})]},
  {name: 'jalanbentang', why: 'scale: flag spread across whole street, high angle', keys: [K(R.jalanbentang, ['oldman', 'kid'], 'WS', -16, 8, 44, {push: 1.12})]},
  {name: 'tiangkerek', why: 'hauling flagpole rope, low angle effort', keys: [K(R.tiangkerek, ['oldman', 'kid'], 'MS', 16, 6, 42, {push: 1.16})]},
  {name: 'sekolahupacara', why: 'ceremony rows cheer under the flag', keys: [K(R.sekolahupacara, ['teacher', 'kid'], 'MS', -12, 6, 42, {push: 1.12})]},
  {name: 'aerialbendera', why: 'outcome aerial: giant flag over green field, tiny tailor waves', keys: [K(R.aerialbendera, 'oldman', 'WS', 10, 10, 44, {push: 1.12})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.insertpola, R.pasarkain, R.labelharga, R.jalanpulang, R.teraswarga, R.dapurwarga, R.sekolahsumbang, R.lumbung, R.balaidesa, R.insertlubang, R.bengkelmalam, R.fajarluar, R.kamarlemari, R.jahitbunga, R.jalanbentang, R.tiangkerek, R.sekolahupacara, R.aerialbendera];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
