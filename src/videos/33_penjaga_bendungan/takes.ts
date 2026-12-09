// Camera for "Bendungan Ditutup, Tapi Rodanya Berputar Tiap Malam": 19 shots, every join a
// ~6-frame cross-dissolve (DISSOLVES). Subjects 50-85% of frame height (MS/MCU default,
// FS only for gate-of-water / hometown / dawn scale shots), camera always moving push 1.10-1.18, ECU x3 inserts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  buku: [[0, 1.34, -0.65], 0.78],    // water-level logbook insert
  papan: [[0, 1.32, -0.65], 0.82],   // BENDUNGAN DITUTUP sign insert
  foto: [[0, 1.34, -0.65], 0.78],    // father's photo insert
};
export const TAKES: Take[] = [
  {name: 'rodamalam', why: 'HOOK: kakek pushes giant red wheel at midnight in rain; arc', keys: [
    K(R.rodamalam, 'kakek', 'WS', -14, 5, 42, {push: 1.16}),
    K(mid(R.rodamalam, R.posjaga, 0.55), 'kakek', 'WS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'posjaga', why: 'question: empty guard post, empty pay envelope', keys: [K(R.posjaga, 'kakek', 'WS', 12, 3, 42, {push: 1.12, track: 3})]},
  {name: 'bukucatatan', why: 'INSERT water-level logbook 2019-2026', keys: [K(R.bukucatatan, 'prop:buku', 'ECU', -8, 8, 40, {push: 1.12})]},
  {name: 'insertpapan', why: 'INSERT BENDUNGAN DITUTUP sign with chain', keys: [K(R.insertpapan, 'prop:papan', 'ECU', 8, 8, 40, {push: 1.12})]},
  {name: 'gerbanggembok', why: 'pulls gate chain, climbs side fence', keys: [K(R.gerbanggembok, 'kakek', 'WS', -12, 5, 42, {push: 1.14})]},
  {name: 'laritanggul', why: 'travel: runs the embankment in heavy rain with lantern', keys: [K(R.laritanggul, 'kakek', 'FS', 12, 5, 42, {push: 1.16, track: 3})]},
  {name: 'karungbawa', why: 'lifts sandbag to shoulder in storehouse', keys: [K(R.karungbawa, 'kakek', 'WS', -12, 5, 42, {push: 1.14})]},
  {name: 'tumpukkarung', why: 'heaves sandbag onto leaking embankment wall', keys: [K(R.tumpukkarung, 'kakek', 'WS', 14, 5, 42, {push: 1.14})]},
  {name: 'lonceng', why: 'hauls warning bell rope, low angle effort', keys: [K(R.lonceng, 'kakek', 'WS', -14, 4, 42, {push: 1.16})]},
  {name: 'desahilir', why: 'villagers hear bell, run uphill with children; track', keys: [K(R.desahilir, ['woman', 'kid'], 'MS', 12, 2, 42, {push: 1.14, track: 3})]},
  {name: 'pintuair', why: 'scale: pulls lever, sluice opens, water blasts out', keys: [K(R.pintuair, 'kakek', 'WS', -14, 4, 44, {push: 1.14})]},
  {name: 'rodamacet', why: 'rusted gear in workshop will not budge', keys: [K(R.rodamacet, 'kakek', 'WS', 12, 5, 42, {push: 1.14})]},
  {name: 'fotoayah', why: 'Nah INSERT father photo at same wheel', keys: [K(R.fotoayah, 'prop:foto', 'ECU', -8, 8, 40, {push: 1.12})]},
  {name: 'kampunghalaman', why: 'scale: hometown village below the hill', keys: [K(R.kampunghalaman, 'kakek', 'WS', 12, 4, 44, {push: 1.12, track: 3})]},
  {name: 'rodatiapmalam', why: 'machine room: wheel turns smooth, oils the axle; arc', keys: [
    K(R.rodatiapmalam, 'kakek', 'WS', 14, 5, 42, {push: 1.16}),
    K(mid(R.rodatiapmalam, R.banjirbesar, 0.6), 'kakek', 'WS', -14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.14})]},
  {name: 'banjirbesar', why: 'biggest flood night: runs embankment, hauls emergency lever', keys: [K(R.banjirbesar, 'kakek', 'WS', -12, 4, 42, {push: 1.18, track: 3})]},
  {name: 'pintuairbuka', why: 'dawn scale: sluice fully open, village saved', keys: [K(R.pintuairbuka, 'kakek', 'WS', 14, 4, 44, {push: 1.14})]},
  {name: 'warganaik', why: 'travel: villagers climb up with lanterns and food', keys: [K(R.warganaik, ['woman', 'kakek'], 'MCU', -12, 2, 42, {push: 1.14, track: 3})]},
  {name: 'putarbersama', why: 'outcome: everyone pushes the red wheel together, morning', keys: [K(R.putarbersama, ['kakek', 'kid'], 'MCU', 12, 2, 42, {push: 1.16})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.posjaga, R.bukucatatan, R.insertpapan, R.gerbanggembok, R.laritanggul, R.karungbawa, R.tumpukkarung, R.lonceng, R.desahilir, R.pintuair, R.rodamacet, R.fotoayah, R.kampunghalaman, R.rodatiapmalam, R.banjirbesar, R.pintuairbuka, R.warganaik, R.putarbersama];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
