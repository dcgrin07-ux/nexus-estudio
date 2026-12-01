export const ITEMS_H = [
'Planifico mis actividades académicas con anticipación.',
'Tengo un horario fijo para estudiar.',
'Preparo todo el material necesario antes de comenzar a estudiar.',
'Reviso lo aprendido ese mismo día.',
'No dejo las tareas para último momento.',
'Me esfuerzo por cumplir con mis tareas aunque no me gusten.',
'Me siento motivado/a al estudiar.',
'Siento que estudiar me va a servir en el futuro.',
'Me entusiasmo al aprender cosas nuevas.',
'Tengo objetivos personales claros en relación al estudio.',
'Hago resúmenes, cuadros o mapas para estudiar.',
'Subrayo o destaco lo importante cuando leo.',
'Repito en voz alta o explico a otros lo que aprendí.',
'Aplico lo aprendido a ejemplos de la vida real.',
'Utilizo distintos recursos para estudiar (videos, esquemas, juegos, etc.).',
'Estudio en un lugar tranquilo y sin distracciones.',
'Apago el celular u otros dispositivos al estudiar.',
'Me cuesta concentrarme si estudio solo/a.',
'Me distraigo con facilidad al estudiar.',
'Elijo estudiar cuando estoy más descansado/a.',
'Reviso si comprendí lo que estudié.',
'Pido ayuda cuando no entiendo algo.',
'Me frustro fácilmente si no me sale a la primera.',
'Confío en que puedo mejorar con práctica.',
'Me comparo mucho con el desempeño de otros.'];

// Agrupación de ítems por dimensión (según el contenido real de las preguntas).
export const DIMS_H = [
 { id: 1, n: 'Organización del estudio', items: [1,2,3,4,5], d: 'Evalúa la capacidad para planificar, estructurar y distribuir los tiempos y materiales de estudio. Implica mantener un orden físico y mental que facilite el aprendizaje.' },
 { id: 2, n: 'Motivación y actitud', items: [6,7,8,9,10], d: 'Explora el interés, la disposición y la energía con la que se enfrentan las tareas académicas, y la percepción del estudio como una oportunidad de crecimiento y logro personal.' },
 { id: 3, n: 'Técnicas de estudio', items: [11,12,13,14,15], d: 'Hace referencia al uso de estrategias efectivas para comprender, retener y aplicar la información: resúmenes, esquemas, explicación a otros y recursos de apoyo.' },
 { id: 4, n: 'Condiciones externas y entorno', items: [16,17,18,19,20], d: 'Analiza la influencia del ambiente físico y de los distractores sobre el estudio: el lugar, el uso del celular, la concentración y el momento del día elegido.' },
 { id: 5, n: 'Autorregulación y actitud ante las dificultades', items: [21,22,23,24,25], d: 'Explora cómo se supervisa la propia comprensión, se pide ayuda y se enfrentan la frustración, la confianza en el progreso y la comparación con otros.' }
];
