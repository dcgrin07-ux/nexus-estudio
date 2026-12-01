import { PUNTOS_H, INVERSOS_H, NIVELES, NIVELES_GLOBAL } from './config.js';
import { DIMS_H } from './habitsQuestions.js';
export const nivelDe = (s, tabla) => tabla.find(([, max]) => s <= max)[0];
export const puntosItem = (n, letra) => { const p = PUNTOS_H[letra]; return INVERSOS_H.includes(n) ? 6 - p : p; };
// resp: arreglo de 25 letras (A a E).
export function scoreH(resp) {
  const dims = DIMS_H.map(d => { const puntaje = d.items.reduce((a, n) => a + puntosItem(n, resp[n - 1]), 0); return { ...d, puntaje, max: 25, nivel: nivelDe(puntaje, NIVELES) }; });
  const total = dims.reduce((a, d) => a + d.puntaje, 0);
  return { dims, total, max: 125, nivel: nivelDe(total, NIVELES_GLOBAL) };
}
