export const MODS = [{ k: 'V', n: 'Visual' }, { k: 'A', n: 'Auditivo' }, { k: 'K', n: 'Kinestésico' }, { k: 'T', n: 'Teórico-práctico' }];
// Los ítems con p:1 son PROVISORIOS (el original estaba pendiente de recuperación). Reemplazar el texto y quitar p cuando se recuperen.
const RAW = {
 V: ['Prefiero ver imágenes, mapas o gráficos para entender mejor los temas.',
     'Me cuesta aprender solo escuchando, necesito ver lo que me explican.',
     'Me va mejor cuando uso colores, esquemas o resaltadores para estudiar.',
     'Recuerdo mejor lo que leo que lo que escucho.',
     'Me resulta fácil seguir una clase si el docente usa pizarrón o presentaciones.',
     'Me gusta representar ideas con dibujos o diagramas.'],
 A: ['Recuerdo con facilidad lo que escucho en clases o charlas.',
     'Me ayuda leer en voz alta o grabarme para estudiar.',
     'Me distraigo si hay mucho ruido al estudiar.',
     'Entiendo mejor cuando me explican oralmente.',
     'Prefiero escuchar podcasts o clases habladas.',
     'Me gusta participar en conversaciones para aprender.'],
 K: ['Me cuesta estar mucho tiempo quieto mientras estudio.',
     'Aprendo mejor si puedo hacer actividades con el cuerpo.',
     'Me ayuda a aprender moverme, caminar o manipular objetos.',
     'Prefiero estudiar con juegos, dramatizaciones o actividades prácticas.',
     'Me canso rápido con métodos de estudio tradicionales.',
     { t: 'Retengo mejor los contenidos cuando los practico o los pruebo con mis propias manos.', p: 1 }],
 T: [{ t: 'Me gusta entender el porqué de las cosas antes de ponerlas en práctica.', p: 1 },
     { t: 'Relaciono los conceptos nuevos con lo que ya sé.', p: 1 },
     { t: 'Cuando estudio busco ejemplos o casos concretos donde aplicar la teoría.', p: 1 },
     { t: 'Me resulta útil resolver ejercicios o problemas después de leer la teoría.', p: 1 },
     { t: 'Me ayuda elaborar mis propias conclusiones a partir de lo que estudio.', p: 1 },
     'Me resulta más fácil entender cuando se relaciona con la vida diaria.']
};
// Orden de presentación: se intercalan las cuatro modalidades.
export const ITEMS_E = [];
for (let i = 0; i < 6; i++) for (const k of 'VAKT') { const r = RAW[k][i]; ITEMS_E.push(typeof r === 'string' ? { m: k, t: r } : { m: k, t: r.t, p: 1 }); }
