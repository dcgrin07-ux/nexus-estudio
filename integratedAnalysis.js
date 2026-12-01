import { MODS } from './learningStylesQuestions.js';
export const TXT_NIVEL = {
 'Muy desarrollado': 'Demuestra autonomía, constancia y eficacia en esta dimensión. Sus hábitos favorecen de forma óptima el aprendizaje y la autorregulación.',
 'Adecuado': 'Posee hábitos consolidados, aunque pueden observarse algunos aspectos susceptibles de mejora.',
 'En desarrollo': 'Evidencia avances parciales, pero requiere orientación y práctica para fortalecer sus estrategias y mantener la constancia.',
 'Necesita atención': 'Presenta dificultades en esta dimensión, lo que puede afectar su organización y rendimiento en el estudio. Sería conveniente acompañarla con estrategias concretas.'
};
export const REC = {
 1: ['Armar una agenda semanal con días y horarios de estudio definidos.', 'Preparar el material antes de empezar y revisar lo visto el mismo día.', 'Dividir las tareas grandes en pasos pequeños con fechas propias, para no dejarlas para último momento.'],
 2: ['Escribir objetivos concretos y cercanos (por semana o por mes) y revisarlos.', 'Conectar los contenidos con intereses personales y con el futuro que se imagina.', 'Reconocer los avances logrados, aunque sean pequeños.'],
 3: ['Incorporar resúmenes, cuadros o mapas conceptuales al estudiar.', 'Practicar explicando en voz alta lo aprendido y aplicándolo a ejemplos de la vida real.', 'Probar distintos recursos (videos, esquemas, juegos) y quedarse con los que más ayudan.'],
 4: ['Elegir un lugar fijo, ordenado y tranquilo para estudiar.', 'Dejar el celular fuera del alcance o apagado durante los bloques de estudio.', 'Estudiar en los momentos del día en que se tiene más energía.'],
 5: ['Revisar la comprensión al terminar cada tema, con preguntas propias o un breve resumen.', 'Pedir ayuda a tiempo cuando algo no se entiende, sin acumular dudas.', 'Mirar el propio progreso en lugar de compararse con otros, y usar la práctica como camino de mejora.']
};
const ADJ = { V: 'visuales', A: 'auditivas', K: 'kinestésicas', T: 'teórico-prácticas' };
const ESTR = {
 V: 'esquemas, mapas conceptuales, cuadros, colores, gráficos, imágenes, diagramas y organización visual de los contenidos',
 A: 'explicación oral, lectura en voz alta, conversaciones, grabaciones, exposición de contenidos y elaboración verbal de los conceptos',
 K: 'actividades prácticas, experimentación, manipulación, resolución de situaciones concretas, movimiento y participación activa',
 T: 'comprender los conceptos, relacionarlos entre sí y luego aplicarlos a situaciones concretas, problemas o ejemplos de la vida cotidiana'
};
const BENEF = {
 V: 'Puede beneficiarse de organizar la información mediante esquemas, cuadros, mapas conceptuales y recursos visuales.',
 A: 'Puede beneficiarse de explicar en voz alta, conversar sobre los temas, grabar resúmenes y escuchar explicaciones.',
 K: 'Puede beneficiarse de estudiar con actividades prácticas, experimentación, movimiento y situaciones concretas.',
 T: 'Puede beneficiarse de comprender primero las ideas centrales, relacionarlas entre sí y aplicarlas a ejemplos y problemas reales.'
};
const PUENTE = {
 1: 'Sería conveniente acompañar sus preferencias de aprendizaje con estrategias de planificación y distribución de los tiempos de estudio.',
 2: 'Podría ser útil vincular las actividades de estudio con objetivos personales claros, para sostener el interés y el esfuerzo.',
 3: 'Sería conveniente ampliar su repertorio de técnicas de estudio, adaptándolas a su modalidad de aprendizaje preferida.',
 4: 'Sería conveniente cuidar las condiciones del espacio y del momento de estudio, reduciendo los distractores.',
 5: 'Podría fortalecerse la autorregulación (revisar la comprensión, pedir ayuda, tolerar la frustración) con metas pequeñas y revisión de logros.'
};
const bajo = d => d.nivel === 'En desarrollo' || d.nivel === 'Necesita atención';
export const analisisH = h => ({ fort: h.dims.filter(d => !bajo(d)), fortalecer: h.dims.filter(bajo) });
export function perfilE(e) {
  const nom = e.principales.map(m => m.n);
  const base = e.tipo === 'predominante' ? 'Presenta una mayor tendencia hacia modalidades de aprendizaje ' + ADJ[e.principales[0].k] + '.'
    : e.tipo === 'combinado' ? 'Muestra una preferencia relativa por la combinación de las modalidades ' + nom.join(' y ') + '.'
    : 'Presenta un perfil relativamente equilibrado, sin una preferencia marcadamente dominante.';
  const sec = e.orden.filter(m => !e.principales.includes(m) && m !== e.menor || (e.tipo === 'equilibrado' && m !== e.menor));
  return { base, sec, menor: e.menor, estrategias: (e.tipo === 'equilibrado' ? e.orden : e.principales).map(m => m.n + ': ' + ESTR[m.k] + '.') };
}
export function integracion(h, e) {
  const out = [];
  if (e.tipo === 'equilibrado') out.push('Presenta preferencias de aprendizaje relativamente equilibradas, lo que le permite combinar distintas estrategias según el contenido y la situación de estudio.');
  else e.principales.forEach(m => out.push(BENEF[m.k]));
  const bajas = h.dims.filter(bajo);
  bajas.forEach(d => out.push(PUENTE[d.id]));
  if (!bajas.length) out.push('Sus hábitos de estudio constituyen un recurso para sostener el aprendizaje; el desafío es seguir ampliando su repertorio de estrategias.');
  if (bajas.some(d => d.id === 3) && e.principales.length) out.push('Para fortalecer sus técnicas puede apoyarse en su preferencia: ' + ESTR[e.principales[0].k] + '.');
  return out;
}
export function informeTexto(d, h, e) {
  const L = [], f = x => L.push(x), pe = perfilE(e), an = analisisH(h);
  f('NEXUS VOCACIONAL'); f('Hábitos de estudio · Estilos de aprendizaje'); f('INFORME DE ORIENTACIÓN'); f('');
  f('DATOS DEL EVALUADO');
  f('Nombre y apellido: ' + [d.nombre, d.apellido].filter(Boolean).join(' '));
  f('DNI: ' + (d.dni || '-') + ' · Edad: ' + (d.edad || '-')); f('Institución: ' + (d.inst || '-') + ' · Curso/año: ' + (d.curso || '-'));
  f('Fecha de evaluación: ' + (d.fecha || '-') + ' · Orientador/a: ' + (d.orientador || '-')); f('');
  f('1. HÁBITOS Y ACTITUDES HACIA EL ESTUDIO'); f('Resultado global: ' + h.total + ' / ' + h.max + ' (' + h.nivel + ')'); f('');
  h.dims.forEach(x => { f(x.id + '. ' + x.n + ': ' + x.puntaje + ' / 25 · ' + x.nivel); f(TXT_NIVEL[x.nivel]); f(''); });
  f('Fortalezas: ' + (an.fort.length ? an.fort.map(x => x.n).join('; ') + '.' : 'a seguir desarrollando.'));
  f('Aspectos a fortalecer: ' + (an.fortalecer.length ? an.fortalecer.map(x => x.n).join('; ') + '.' : 'no se destacan aspectos con necesidad marcada de apoyo.'));
  if (an.fortalecer.length) { f('Recomendaciones:'); an.fortalecer.forEach(x => REC[x.id].forEach(t => f('• ' + t))); }
  f('');
  f('2. ESTILOS DE APRENDIZAJE');
  f('Puntajes: ' + MODS.map(m => m.n + ' ' + e.p[m.k] + '/30').join(' · ')); f('');
  f(pe.base);
  if (e.tipo !== 'equilibrado' && pe.sec.length) f('También aparecen disponibles: ' + pe.sec.map(m => m.n + ' (' + m.puntaje + ')').join(', ') + '.');
  f('La modalidad con menor puntuación relativa es ' + pe.menor.n + ' (' + pe.menor.puntaje + '): puede considerarse un área posible de fortalecimiento, no una dificultad.');
  f('Estrategias que pueden favorecer el aprendizaje:'); pe.estrategias.forEach(t => f('• ' + t));
  f('Los resultados representan preferencias actuales, no capacidades fijas ni límites para el aprendizaje.'); f('');
  f('3. INTEGRACIÓN'); f(integracion(h, e).join(' ')); f('');
  f('4. ORIENTACIONES');
  f('• Sostener las estrategias que ya funcionan y sumar de a una por vez las que se proponen.');
  f('• Ampliar gradualmente el repertorio con la modalidad de menor puntuación (' + pe.menor.n + '), sin dejar de apoyarse en las preferidas.');
  f('• Revisar este informe junto con el resto del proceso de orientación vocacional.');
  if (e.prov) { f(''); f('Nota técnica: algunos ítems del cuestionario de estilos de aprendizaje son provisorios y deben revisarse antes de dar por definitivos estos resultados.'); }
  return L.join('\n');
}
