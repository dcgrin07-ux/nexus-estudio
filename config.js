// Toda la puntuación y los criterios de interpretación se modifican desde este archivo.
export const APP = { nombre: 'Nexus Vocacional', sub: 'Hábitos de estudio · Estilos de aprendizaje' };
export const STORAGE_KEY = 'nexus_estudio_historial';

// Cuestionario de hábitos: alternativas y puntos de cada una (único lugar para cambiarlos).
export const OPC_H = [['A','Siempre'],['B','Casi siempre'],['C','A veces'],['D','Casi nunca'],['E','Nunca']];
export const PUNTOS_H = { A: 5, B: 4, C: 3, D: 2, E: 1 };
// Ítems redactados en negativo: puntúan al revés (6 - puntos).
export const INVERSOS_H = [18, 19, 23, 25];
// Niveles: [nombre, puntaje máximo del nivel]. Por dimensión (5 a 25) y global (25 a 125).
export const NIVELES = [['Necesita atención', 11], ['En desarrollo', 16], ['Adecuado', 21], ['Muy desarrollado', 25]];
export const NIVELES_GLOBAL = [['Necesita atención', 55], ['En desarrollo', 80], ['Adecuado', 105], ['Muy desarrollado', 125]];

// Cuestionario de estilos: escala y criterios de perfil.
export const OPC_E = [[1,'Nunca'],[2,'Rara vez'],[3,'A veces'],[4,'Casi siempre'],[5,'Siempre']];
export const EQUILIBRIO = 4;  // si la diferencia entre la mayor y la menor es <= 4, perfil equilibrado
export const COMBINADO = 2;   // si las dos mayores difieren <= 2, perfil combinado
