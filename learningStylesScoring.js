import { EQUILIBRIO, COMBINADO } from './config.js';
import { ITEMS_E, MODS } from './learningStylesQuestions.js';
// resp: arreglo de 24 números (1 a 5), en el orden de ITEMS_E.
export function scoreE(resp) {
  const p = { V: 0, A: 0, K: 0, T: 0 };
  ITEMS_E.forEach((it, i) => { p[it.m] += resp[i]; });
  const orden = MODS.map(m => ({ ...m, puntaje: p[m.k] })).sort((a, b) => b.puntaje - a.puntaje);
  let tipo, principales;
  if (orden[0].puntaje - orden[3].puntaje <= EQUILIBRIO) { tipo = 'equilibrado'; principales = []; }
  else if (orden[0].puntaje - orden[1].puntaje <= COMBINADO) { tipo = 'combinado'; principales = [orden[0], orden[1]]; }
  else { tipo = 'predominante'; principales = [orden[0]]; }
  return { p, orden, tipo, principales, menor: orden[3], prov: ITEMS_E.some(i => i.p) };
}
