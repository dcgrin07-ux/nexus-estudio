import { APP, OPC_H, OPC_E } from './config.js';
import { ITEMS_H } from './habitsQuestions.js';
import { ITEMS_E, MODS } from './learningStylesQuestions.js';
import { scoreH } from './habitsScoring.js';
import { scoreE } from './learningStylesScoring.js';
import { TXT_NIVEL, REC, analisisH, perfilE, integracion, informeTexto } from './integratedAnalysis.js';
import { cargar, guardarTodo } from './storage.js';

const $ = id => document.getElementById(id);
const REM = !!window.NX_REMOTE;

const esc = s => String(s == null ? '' : s)
  .replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  }[c]));

const show = id => {
  document.querySelectorAll('.screen').forEach(e => {
    e.hidden = e.id !== id;
  });
  window.scrollTo(0, 0);
};

const hoy = () => new Date().toLocaleDateString('es-AR');
const safeFile = s => String(s || 'sin_nombre')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-zA-Z0-9_-]+/g, '_')
  .replace(/^_+|_+$/g, '') || 'sin_nombre';
const fileBase = () => [
  'Nexus-Estudio',
  safeFile([S.datos.apellido, S.datos.nombre].filter(Boolean).join('_')),
  safeFile(S.datos.orientador || 'sin_orientador'),
  new Date().toISOString().slice(0, 10)
].join('_');

const nuevo = () => ({
  datos: {},
  h: Array(25).fill(null),
  e: Array(24).fill(null),
  i: 0,
  fase: 'h',
  id: null,
  modo: 'nueva'
});

let S = nuevo();

const CAMPOS = [
  'nombre',
  'apellido',
  'dni',
  'edad',
  'inst',
  'curso',
  'fecha',
  'orientador'
];

function irDatos() {
  CAMPOS.forEach(c => {
    $('d-' + c).value =
      S.datos[c] || (c === 'fecha' ? hoy() : '');
  });

  $('d-err').textContent = '';
  $('d-btn').textContent =
    S.modo === 'codigo' ? 'Ver resultados' : 'Comenzar';

  show('s-datos');
}

function drawQ() {
  const h = S.fase === 'h';
  const N = h ? 25 : 24;
  const arr = h ? S.h : S.e;
  const opts = h ? OPC_H : OPC_E;

  $('qt').textContent =
    h
      ? 'Hábitos y actitudes hacia el estudio'
      : 'Estilos de aprendizaje';

  $('qn').textContent =
    'Pregunta ' + (S.i + 1) + ' de ' + N;

  $('qb').style.width =
    arr.filter(x => x !== null).length / N * 100 + '%';

  $('qq').textContent =
    h ? ITEMS_H[S.i] : ITEMS_E[S.i].t;

  $('qo').innerHTML = opts.map(([v, l]) =>
    '<button class="opt big' +
    (arr[S.i] === v ? ' on' : '') +
    '" data-act="resp" data-v="' + v + '">' +
    (h ? v + ' · ' : '') +
    esc(l) +
    '</button>'
  ).join('');

  $('qback').hidden = S.i === 0;

  show('s-q');
}

function vistaH() {
  const r = scoreH(S.h);
  const an = analisisH(r);

  let x =
    '<h2>Hábitos y actitudes hacia el estudio</h2>' +
    '<p>Resultado global: <b class="hl">' +
    r.total +
    ' / ' +
    r.max +
    '</b> · ' +
    r.nivel +
    '</p>';

  r.dims.forEach(d => {
    x +=
      '<div class="dimc">' +
      '<b>' +
      d.id +
      '. ' +
      esc(d.n) +
      '</b>' +

      '<div class="mut">' +
      esc(d.d) +
      '</div>' +

      '<div class="bar">' +
      '<b style="width:' +
      d.puntaje / 25 * 100 +
      '%"></b>' +
      '</div>' +

      '<div>Resultado: <b>' +
      d.puntaje +
      ' / 25</b> · ' +
      '<span class="hl">' +
      d.nivel +
      '</span></div>' +

      '<p class="mut">' +
      TXT_NIVEL[d.nivel] +
      '</p>' +

      '</div>';
  });

  x +=
    '<h2>Fortalezas</h2>' +
    '<p>' +
    (
      an.fort.length
        ? an.fort.map(d => esc(d.n)).join('; ')
        : 'A seguir desarrollando.'
    ) +
    '</p>';

  x +=
    '<h2>Aspectos a fortalecer</h2>' +
    '<p>' +
    (
      an.fortalecer.length
        ? an.fortalecer.map(d => esc(d.n)).join('; ')
        : 'No se destacan aspectos con necesidad marcada de apoyo.'
    ) +
    '</p>';

  if (an.fortalecer.length) {
    x += '<h2>Recomendaciones</h2>';

    an.fortalecer.forEach(d => {
      x +=
        '<p><b>' +
        esc(d.n) +
        '</b></p>' +

        '<ul>' +

        REC[d.id].map(t =>
          '<li>' +
          esc(t) +
          '</li>'
        ).join('') +

        '</ul>';
    });
  }

  $('rH').innerHTML = x;

  show('s-resH');
}

function radar(p) {
  const R = 78;

  const ax = ['V', 'A', 'K', 'T'];

  const pt = (i, v, k = 1) => {
    const a =
      (-90 + i * 90) *
      Math.PI /
      180;

    return [
      150 +
      R *
      k *
      v /
      30 *
      Math.cos(a),

      150 +
      R *
      k *
      v /
      30 *
      Math.sin(a)
    ].map(n => n.toFixed(1));
  };

  let s =
    '<svg viewBox="0 0 300 300" class="radar">';

  [10, 20, 30].forEach(v => {
    s +=
      '<polygon points="' +
      ax.map((k, i) =>
        pt(i, v).join(',')
      ).join(' ') +
      '" fill="none" stroke="var(--line)"/>';
  });

  ax.forEach((k, i) => {
    const e = pt(i, 30);
    const l = pt(i, 30, 1.3);
    const m = MODS.find(q => q.k === k);

    s +=
      '<line x1="150" y1="150" x2="' +
      e[0] +
      '" y2="' +
      e[1] +
      '" stroke="var(--line)"/>' +

      '<text x="' +
      l[0] +
      '" y="' +
      l[1] +
      '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--tx)">' +
      m.n +
      '</text>' +

      '<text x="' +
      l[0] +
      '" y="' +
      (+l[1] + 14) +
      '" text-anchor="middle" font-size="11" fill="var(--ac)">' +
      p[k] +
      ' / 30</text>';
  });

  return s +
    '<polygon points="' +
    ax.map((k, i) =>
      pt(i, Math.max(p[k], 1)).join(',')
    ).join(' ') +
    '" fill="#19d3ff" fill-opacity=".25" stroke="#19d3ff" stroke-width="2"/>' +
    '</svg>';
}

function vistaE() {
  const e = scoreE(S.e);
  const pe = perfilE(e);

  let x =
    '<h2>Estilos de aprendizaje</h2>' +
    radar(e.p) +
    '<h2>Preferencias de aprendizaje</h2>';

  MODS.forEach(m => {
    x +=
      '<div class="mut">' +
      m.n +
      ' · ' +
      e.p[m.k] +
      ' / 30 (' +
      Math.round(e.p[m.k] / 30 * 100) +
      '%)</div>' +

      '<div class="bar">' +
      '<b style="width:' +
      e.p[m.k] / 30 * 100 +
      '%"></b>' +
      '</div>';
  });

  x +=
    '<p>' +
    esc(pe.base) +
    '</p>' +

    '<p class="mut">' +
    'Menor puntuación relativa: ' +
    pe.menor.n +
    ' (posible área de fortalecimiento, no una dificultad).' +
    '</p>' +

    '<h2>Estrategias recomendadas</h2>' +

    '<ul>' +
    pe.estrategias.map(t =>
      '<li>' +
      esc(t) +
      '</li>'
    ).join('') +
    '</ul>' +

    '<p class="mut">' +
    'Los resultados representan preferencias actuales, no capacidades fijas ni límites para el aprendizaje.' +
    (e.prov
      ? ' Algunos ítems de este cuestionario son provisorios.'
      : '') +
    '</p>';

  $('rE').innerHTML = x;

  show('s-resE');
}

function vistaInforme(texto) {
  const h = scoreH(S.h);
  const e = scoreE(S.e);

  $('integ').innerHTML =
    '<h2>Integración</h2>' +
    '<p>' +
    integracion(h, e)
      .map(esc)
      .join(' ') +
    '</p>';

  $('orientadorInforme').value = S.datos.orientador || '';

  $('inf').value =
    texto ||
    informeTexto(S.datos, h, e);

  show('s-rep');

  guardar(true);
}

function guardar(silencioso) {
  const lista = cargar();

  const r = {
    id: S.id || String(Date.now()),
    datos: S.datos,
    h: S.h,
    e: S.e,
    informe: $('inf').value,
    actualizado: new Date().toISOString()
  };

  S.id = r.id;

  const k =
    lista.findIndex(x => x.id === r.id);

  if (k >= 0) {
    lista[k] = r;
  } else {
    lista.unshift(r);
  }

  const ok = guardarTodo(lista);

  if (!silencioso) {
    $('rmsg').textContent =
      ok
        ? 'Guardado en el historial de este dispositivo.'
        : 'No se pudo guardar en este dispositivo.';
  }
}

function historial() {
  const q =
    $('buscar').value
      .trim()
      .toLowerCase();

  const lista =
    cargar().filter(r =>
      !q ||
      [
        r.datos.apellido,
        r.datos.nombre,
        r.datos.dni
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );

  $('hlista').innerHTML =
    lista.length
      ? lista.map(r =>
        '<div class="row">' +

        '<b>' +
        esc(r.datos.apellido) +
        ', ' +
        esc(r.datos.nombre) +
        '</b>' +

        '<div class="mut">' +
        'DNI ' +
        esc(r.datos.dni || '-') +
        ' · ' +
        esc(r.datos.fecha || '') +
        '</div>' +

        '<button class="btn sec" data-act="abrir" data-id="' +
        esc(r.id) +
        '">Abrir</button>' +

        '<button class="btn sec" data-act="borrar" data-id="' +
        esc(r.id) +
        '">Eliminar</button>' +

        '</div>'
      ).join('')

      : '<p class="mut">No hay evaluaciones guardadas.</p>';
}

const textoPlano = () => {
  const d = S.datos;
  return $('inf').value;
};

/* =========================================================
   GENERACIÓN DEL CÓDIGO DE RESPUESTAS
   ========================================================= */

function codigo() {
  return btoa(
    unescape(
      encodeURIComponent(
        JSON.stringify({
          v: 1,

          d: {
            nombre: S.datos.nombre,
            apellido: S.datos.apellido,
            edad: S.datos.edad,
            inst: S.datos.inst,
            curso: S.datos.curso,
            fecha: S.datos.fecha
          },

          h: S.h.join(''),
          e: S.e.join('')
        })
      )
    )
  );
}

/* =========================================================
   WHATSAPP
   ========================================================= */

function whatsappUrl(texto) {
  return (
    'https://api.whatsapp.com/send?text=' +
    encodeURIComponent(texto)
  );
}

/* =========================================================
   COPIAR TEXTO
   ========================================================= */

async function cp(t, id) {
  const m = $(id);
  const texto = String(t);

  /*
   Primero intentamos Clipboard API.
  */
  try {
    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {
      await navigator.clipboard.writeText(texto);

      if (m) {
        m.textContent = 'Copiado.';
      }

      return;
    }
  } catch (e) {
    // Continúa con método alternativo.
  }

  /*
   Método alternativo compatible con Android.
  */
  try {
    const ta =
      document.createElement('textarea');

    ta.value = texto;

    ta.setAttribute('readonly', '');

    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';

    document.body.appendChild(ta);

    ta.focus();
    ta.select();
    ta.setSelectionRange(
      0,
      ta.value.length
    );

    const ok =
      document.execCommand('copy');

    document.body.removeChild(ta);

    if (m) {
      m.textContent =
        ok
          ? 'Copiado.'
          : 'No se pudo copiar automáticamente. Mantené presionado el texto y seleccioná Copiar.';
    }

  } catch (e) {

    if (m) {
      m.textContent =
        'No se pudo copiar automáticamente. Mantené presionado el texto y seleccioná Copiar.';
    }
  }
}

/* =========================================================
   FINAL DE EVALUACIÓN REMOTA
   ========================================================= */

function finRemoto() {
  const c = codigo();

  const m =
    'Código de respuestas de ' +
    S.datos.nombre +
    ' ' +
    S.datos.apellido +
    ' (Nexus Vocacional · Estudio):\n' +
    c;

  $('code').value = c;

  /*
   WhatsApp del alumno.
  */
  $('wa').href =
    whatsappUrl(m);

  /*
   Correo electrónico.
  */
  $('ml').href =
    'mailto:?subject=' +
    encodeURIComponent(
      'Nexus Vocacional: respuestas'
    ) +
    '&body=' +
    encodeURIComponent(m);

  show('s-fin');
}

/* =========================================================
   IMPRESIÓN
   ========================================================= */

function guardarPDF() {
  if (!validarOrientador()) return;
  imprimir();
}

function validarOrientador() {
  if (S.datos.orientador && S.datos.orientador.trim()) return true;
  $('rmsg').textContent = 'Completá el nombre del orientador o la orientadora antes de guardar.';
  $('orientadorInforme').focus();
  return false;
}

function imprimir() {
  const d = S.datos;

  $('print').innerHTML =
    '<div class="ph">' +
    '<h1>NEXUS VOCACIONAL</h1>' +
    '<div>' +
    esc(APP.sub) +
    '</div>' +
    '</div>' +

    '<pre>' +
    esc($('inf').value) +
    '</pre>' +

    '<div class="firmas">' +

    '<div>' +
    'Orientador/a: ' +
    esc(d.orientador || '') +
    '<span class="ln"></span>' +
    '</div>' +

    '<div>' +
    'Fecha: ' +
    esc(d.fecha || hoy()) +
    '</div>' +

    '<div>' +
    'Firma<span class="ln"></span>' +
    '</div>' +

    '</div>';

  const title = document.title;
  document.title = fileBase();

  try {
    window.print();
  } catch (e) {}

  setTimeout(() => {
    document.title = title;
  }, 1000);
}

/* =========================================================
   JSON PARA INTEGRACIÓN
   ========================================================= */

function exportarJSON() {
  if (!validarOrientador()) return;
  guardar(true);

  const registro = {
    schemaVersion: 1,
    appId: 'nexus-estudio',
    appName: 'Nexus Estudio',
    appVersion: APP.version || '1.0',
    evaluatedPerson: {
      name: [S.datos.nombre, S.datos.apellido].filter(Boolean).join(' '),
      age: S.datos.edad || '',
      currentOccupation: S.datos.curso || '',
      assessmentDate: S.datos.fecha || '',
      source: { ...S.datos }
    },
    counselor: { name: S.datos.orientador || '' },
    responses: {
      habitos: S.h.slice(),
      estilosAprendizaje: S.e.slice()
    },
    results: {
      habitos: scoreH(S.h),
      estilosAprendizaje: scoreE(S.e)
    },
    observations: '',
    report: {
      text: $('integ').innerText + '\n\n' + $('inf').value,
      html: $('s-rep').innerHTML,
      habitosVisuales: $('rH').innerHTML,
      estilosVisuales: $('rE').innerHTML
    },
    id: S.id,
    exportedAt: new Date().toISOString()
  };

  const a = document.createElement('a');
  const url = URL.createObjectURL(
    new Blob(
      [JSON.stringify(registro, null, 2)],
      { type: 'application/json;charset=utf-8' }
    )
  );

  a.href = url;
  a.download = fileBase() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* =========================================================
   WORD
   ========================================================= */

function word() {
  const d = S.datos;

  const h =
    '<html>' +
    '<head>' +
    '<meta charset="utf-8">' +
    '<title>Informe</title>' +
    '</head>' +

    '<body style="font-family:Georgia,serif">' +

    '<h1>NEXUS VOCACIONAL</h1>' +

    '<p>' +
    esc(APP.sub) +
    '</p>' +

    '<pre style="font-family:Georgia,serif;white-space:pre-wrap;font-size:12pt">' +
    esc($('inf').value) +
    '</pre>' +

    '<p>' +
    '<br>' +
    'Orientador/a: ' +
    esc(d.orientador || '') +
    ' ______________________ &nbsp; ' +

    'Fecha: ' +
    esc(d.fecha || '') +
    ' &nbsp; ' +

    'Firma: ______________________' +

    '</p>' +

    '</body>' +
    '</html>';

  const a =
    document.createElement('a');

  a.href =
    URL.createObjectURL(
      new Blob(
        ['\ufeff' + h],
        {
          type: 'application/msword'
        }
      )
    );

  a.download =
    fileBase() +
    '.doc';

  document.body.appendChild(a);

  a.click();

  a.remove();
}

/* =========================================================
   LEER CÓDIGO
   ========================================================= */

function leerCodigo() {
  try {

    const o =
      JSON.parse(
        decodeURIComponent(
          escape(
            atob(
              $('cin')
                .value
                .trim()
            )
          )
        )
      );

    if (
      !o.d ||
      o.h.length !== 25 ||
      o.e.length !== 24
    ) {
      throw 0;
    }

    S = nuevo();

    S.datos = o.d;

    S.h = [
      ...o.h
    ];

    S.e =
      [...o.e].map(Number);

    S.modo = 'codigo';

    irDatos();

  } catch (e) {

    $('cerr').textContent =
      'El código no es válido. Pedí que lo reenvíen completo.';
  }
}

/* =========================================================
   TERMINAR PREGUNTAS
   ========================================================= */

function terminarQ() {

  if (S.fase === 'h') {

    if (REM) {

      S.fase = 'e';
      S.i = 0;

      drawQ();

    } else {

      vistaH();
    }

  } else {

    if (REM) {

      finRemoto();

    } else {

      vistaE();
    }
  }
}

/* =========================================================
   ENLACE DE EVALUACIÓN A DISTANCIA
   ========================================================= */

const enlace = () => {

  try {

    return new URL(
      'distancia.html',
      location.href
    ).href;

  } catch (e) {

    return 'distancia.html';
  }
};

/* =========================================================
   MENSAJE PARA EL ALUMNO
   ========================================================= */

const mensaje = () => {

  const n =
    $('dnom').value.trim();

  return (
    'Hola' +
    (n ? ' ' + n : '') +
    '. Te comparto una prueba de hábitos de estudio y estilos de aprendizaje (Nexus Vocacional). Son 49 preguntas. Hacela en un lugar tranquilo y respondé con sinceridad: no hay respuestas buenas ni malas.' +

    '\n\n' +

    'Tocá este enlace para empezar:' +

    '\n\n' +

    enlace() +

    '\n\n' +

    'Al final tocá "Enviar por WhatsApp" y mandame el código que se genera.'
  );
};

/* =========================================================
   ACTUALIZAR BOTÓN DE WHATSAPP DEL PROFESIONAL
   ========================================================= */

const refrescar = () => {

  $('dwa').href =
    whatsappUrl(
      mensaje()
    );
};

/* =========================================================
   ACCIONES
   ========================================================= */

const ACT = {

  nueva() {
    S = nuevo();
    irDatos();
  },

  hist() {
    $('buscar').value = '';
    historial();
    show('s-hist');
  },

  codigo() {
    $('cin').value = '';
    $('cerr').textContent = '';
    show('s-code');
  },

  leer:
    leerCodigo,

  home() {
    show('s-home');
  },

  datosOk() {

    const d = {};

    CAMPOS.forEach(c => {
      d[c] =
        $('d-' + c)
          .value
          .trim();
    });

    if (
      !d.nombre ||
      !d.apellido ||
      (REM && !$('d-ok').checked)
    ) {

      $('d-err').textContent =
        REM
          ? 'Completá nombre y apellido y aceptá el consentimiento.'
          : 'Completá al menos nombre y apellido.';

      return;
    }

    S.datos = {
      ...S.datos,
      ...d
    };

    if (
      S.modo === 'codigo'
    ) {

      vistaH();

    } else {

      S.fase = 'h';
      S.i = 0;

      drawQ();
    }
  },

  resp(b) {

    const h =
      S.fase === 'h';

    const arr =
      h ? S.h : S.e;

    const N =
      arr.length;

    arr[S.i] =
      h
        ? b.dataset.v
        : +b.dataset.v;

    if (
      S.i < N - 1
    ) {

      S.i++;

      drawQ();

      return;
    }

    if (
      arr.includes(null)
    ) {

      S.i =
        arr.indexOf(null);

      drawQ();

      return;
    }

    terminarQ();
  },

  atras() {

    if (S.i > 0) {

      S.i--;

      drawQ();
    }
  },

  contH() {

    if (
      S.modo === 'codigo'
    ) {

      vistaE();

    } else {

      S.fase = 'e';
      S.i = 0;

      drawQ();
    }
  },

  contE() {
    vistaInforme();
  },

  guardar() {
    guardar(false);
  },

  imprimir,
  pdf: guardarPDF,
  word,
  json: exportarJSON,

  copiar() {
    cp(
      $('inf').value,
      'rmsg'
    );
  },

  /* COPIAR ENLACE PROFESIONAL */

  copiarEnlace() {
    cp(
      enlace(),
      'dmsg'
    );
  },

  /* COPIAR MENSAJE PROFESIONAL */

  copiarMsg() {
    cp(
      mensaje(),
      'dmsg'
    );
  },

  /* COPIAR CÓDIGO DEL ALUMNO */

  copiarCodigo() {
    cp(
      $('code').value,
      'cm'
    );
  },

  abrir(b) {

    const r =
      cargar().find(
        x => x.id === b.dataset.id
      );

    if (!r) return;

    S = nuevo();

    S.id = r.id;
    S.datos = r.datos;
    S.h = r.h;
    S.e = r.e;

    vistaInforme(
      r.informe
    );
  },

  borrar(b) {

    if (
      !confirm(
        '¿Eliminar esta evaluación del historial? No se puede deshacer.'
      )
    ) {
      return;
    }

    guardarTodo(
      cargar().filter(
        x => x.id !== b.dataset.id
      )
    );

    historial();
  },

  regenerar() {

    if (
      confirm(
        'Se reemplazará el texto actual por el informe automático. ¿Continuar?'
      )
    ) {

      $('inf').value =
        informeTexto(
          S.datos,
          scoreH(S.h),
          scoreE(S.e)
        );
    }
  }
};

/* =========================================================
   EVENTOS
   ========================================================= */

document.addEventListener(
  'click',
  e => {

    const b =
      e.target.closest(
        '[data-act]'
      );

    if (
      b &&
      ACT[b.dataset.act]
    ) {

      ACT[b.dataset.act](b);
    }
  }
);

$('orientadorInforme').addEventListener(
  'input',
  e => {
    S.datos.orientador = e.target.value.trim();
    guardar(true);
  }
);

$('buscar').addEventListener(
  'input',
  historial
);

$('dnom').addEventListener(
  'input',
  refrescar
);

/* =========================================================
   INICIO
   ========================================================= */

refrescar();

if (REM) {

  document
    .querySelectorAll('.solo-pro')
    .forEach(e => {
      e.hidden = true;
    });

  S.modo = 'nueva';

  irDatos();

} else {

  document
    .querySelectorAll('.solo-rem')
    .forEach(e => {
      e.hidden = true;
    });

  show('s-home');
}
