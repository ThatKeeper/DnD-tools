import { app, on, update, S } from '../app.js';
import { esc, abrirModal, cerrarModal, toast, num } from './util.js';
import { estadoInicial, nuevoCombatiente, migrar, uid, CLAVE_ENCUENTROS, iniciarCombate, siguienteTurno, terminarCombate, activo, registrar } from '../state.js';
import { leerPlantillas, guardarPlantillas } from './ficha.js';
import { BANDOS } from '../state.js';

/* ---------- Encuentros guardados ---------- */

function leerEncuentros() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_ENCUENTROS) || '[]');
  } catch {
    return [];
  }
}

function abrirMenu() {
  const s = S();
  const enc = leerEncuentros();
  const html = `<header class="m-cab"><h2>Encuentros</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button></header>
  <div class="m-cuerpo">
    <div class="menu-acciones">
      <button class="btn" data-act="enc-guardar">💾 Guardar «${esc(s.nombre)}»</button>
      <button class="btn" data-act="enc-nuevo">✚ Nuevo encuentro</button>
      <button class="btn ghost" data-act="enc-exportar">⇩ Exportar JSON</button>
      <label class="btn ghost">⇧ Importar JSON<input type="file" accept="application/json,.json" id="enc-import" hidden></label>
      <button class="btn ghost" data-act="cargar-demo">🎭 Encuentro de ejemplo</button>
    </div>
    <h3>Guardados en este navegador</h3>
    ${enc.length ? `<ul class="lista-guardados">${enc.map((e, i) => `<li><div><b>${esc(e.nombre)}</b><small>${e.datos.combatientes.length} combatientes · ${new Date(e.t).toLocaleString('es')}</small></div><button class="btn mini" data-act="enc-cargar" data-i="${i}">Cargar</button><button class="ico" data-act="enc-borrar" data-i="${i}" title="Borrar">✕</button></li>`).join('')}</ul>` : '<p class="pista">Guarda encuentros preparados (por ejemplo, las criaturas de una misión) para cargarlos en la sesión.</p>'}
    <p class="pista">Los datos se guardan en este navegador. Exporta una copia antes de limpiar los datos del sitio o cambiar de dispositivo.</p>
  </div>`;
  const m = abrirModal(html, { clase: 'estrecho' });
  m.querySelector('#enc-import').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (Array.isArray(d.plantillas)) {
        guardarPlantillas([...leerPlantillas(), ...d.plantillas]);
        toast(`${d.plantillas.length} plantillas importadas`, { tipo: 'ok' });
      }
      if (d.encuentro || d.combatientes) {
        app.store.reemplazar(d.encuentro || d);
        toast('Encuentro importado', { tipo: 'ok' });
      }
      cerrarModal();
    } catch (err) {
      toast(`No se pudo leer el archivo: ${err.message}`, { tipo: 'error' });
    }
  });
}

on('menu', abrirMenu);

on('enc-guardar', () => {
  const s = S();
  const lista = leerEncuentros().filter((e) => e.nombre !== s.nombre);
  lista.unshift({ nombre: s.nombre, t: Date.now(), datos: JSON.parse(JSON.stringify(s)) });
  localStorage.setItem(CLAVE_ENCUENTROS, JSON.stringify(lista.slice(0, 30)));
  toast(`«${s.nombre}» guardado`, { tipo: 'ok' });
  abrirMenu();
});
on('enc-cargar', (el) => {
  const e = leerEncuentros()[+el.dataset.i];
  if (!e) return;
  app.store.reemplazar(e.datos);
  cerrarModal();
  toast(`«${e.nombre}» cargado`, { tipo: 'ok', accion: { texto: 'Deshacer', fn: () => app.store.deshacer() } });
});
on('enc-borrar', (el) => {
  const l = leerEncuentros();
  l.splice(+el.dataset.i, 1);
  localStorage.setItem(CLAVE_ENCUENTROS, JSON.stringify(l));
  abrirMenu();
});
on('enc-nuevo', () => {
  if (S().combatientes.length && !confirm('¿Empezar un encuentro nuevo? El actual se puede recuperar con Deshacer.')) return;
  app.store.reemplazar(estadoInicial());
  cerrarModal();
});
on('enc-exportar', () => {
  const s = S();
  const blob = new Blob([JSON.stringify({ app: 'gestor-de-combate', version: 1, encuentro: s, plantillas: leerPlantillas() }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${s.nombre.replace(/[^\w\-áéíóúñ ]+/gi, '').trim() || 'encuentro'}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});

/* ---------- Plantillas ---------- */

function abrirPlantillas() {
  const l = leerPlantillas();
  const html = `<header class="m-cab"><h2>Plantillas</h2><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button></header>
  <div class="m-cuerpo">
    ${
      l.length
        ? `<ul class="lista-guardados">${l
            .map(
              (p, i) => `<li style="--bando:${(BANDOS[p.bando] || BANDOS.neutral).color}"><div><b>${esc(p.nombre)}</b><small>${BANDOS[p.bando]?.nombre || ''} · ${p.vidaMax} PV · FUE ${p.stats.fue} CON ${p.stats.con} DES ${p.stats.des} ARC ${p.stats.arc}</small></div>
          <input type="number" min="1" max="20" value="1" class="corto" id="pl-n-${i}" aria-label="Cuántos" title="Cuántos añadir">
          <button class="btn mini" data-act="pl-anadir" data-i="${i}">Añadir</button><button class="ico" data-act="pl-borrar" data-i="${i}" title="Borrar plantilla">✕</button></li>`,
            )
            .join('')}</ul>`
        : '<p class="pista">Aún no hay plantillas. Abre la ficha de un combatiente y pulsa «Guardar como plantilla» para reutilizar PJ y bestias.</p>'
    }
  </div>`;
  abrirModal(html, { clase: 'estrecho' });
}

on('abrir-plantillas', abrirPlantillas);
on('pl-anadir', (el) => {
  const p = leerPlantillas()[+el.dataset.i];
  const n = Math.max(1, Math.min(20, Math.round(num(document.getElementById(`pl-n-${el.dataset.i}`)?.value, 1))));
  update((s) => {
    for (let k = 0; k < n; k++) {
      const copia = JSON.parse(JSON.stringify(p));
      delete copia.idPlantilla;
      const c = nuevoCombatiente({ ...copia, nombre: n > 1 ? `${p.nombre} ${k + 1}` : p.nombre, pos: { x: p.bando === 'enemigo' ? 1 : 0, y: k } });
      c.habilidades = (c.habilidades || []).map((h) => ({ ...h, id: uid('h') }));
      s.combatientes.push(c);
      if (s.iniciado) s.orden.push(c.id);
      s.seleccion = c.id;
    }
  }, 'añadir plantilla');
  cerrarModal();
  toast(`${n}× ${p.nombre} añadido${n > 1 ? 's' : ''}`, { tipo: 'ok' });
});
on('pl-borrar', (el) => {
  const l = leerPlantillas();
  l.splice(+el.dataset.i, 1);
  guardarPlantillas(l);
  abrirPlantillas();
});

/* ---------- Turnos ---------- */

on('iniciar', () => {
  update((s) => iniciarCombate(s), 'iniciar combate');
  app.ui.tab = 'turno';
  app.render();
});
on('siguiente', () => {
  if (!S().iniciado) return;
  app.ui.mover = null;
  update((s) => siguienteTurno(s), 'siguiente turno');
  const c = activo(S());
  if (c) toast(`Turno de ${c.nombre}`, { ms: 1400 });
});
on('terminar', () => {
  if (!confirm('¿Terminar el combate? Se borrarán las recargas y los estados temporales.')) return;
  update((s) => terminarCombate(s), 'terminar combate');
});
on('renombrar', () => {
  const n = prompt('Nombre del encuentro', S().nombre);
  if (n && n.trim()) update((s) => (s.nombre = n.trim()), 'renombrar');
});

/* ---------- Encuentro de ejemplo ---------- */

on('cargar-demo', () => {
  const s = estadoInicial();
  s.nombre = 'Emboscada en el Paso Gris';
  const mk = (d) => nuevoCombatiente(d);
  s.combatientes = [
    mk({
      nombre: 'Lyra',
      retrato: '🏹',
      bando: 'pj',
      nivel: 6,
      stats: { fue: 8, con: 12, int: 10, arc: 5, car: 7, des: 28 },
      tiposDano: ['perforante'],
      pos: { x: -2, y: 1 },
      clases: [{ clase: 'cazador', nombre: 'Cazador', tier: 6 }],
      habilidades: [
        { id: uid('h'), nombre: 'Clavar', accion: 'regular', cd: 6, dado: '1d5', stat: 'des', tipoDano: '', ataque: true, origen: 'Cazador · Tier 4', claseId: 'cazador', texto: 'Ataque de Destreza. +1d5 por metro de distancia (máx. 1d20). Si acierta, el objetivo retrocede 1 m.' },
        { id: uid('h'), nombre: 'Combate Distante', accion: 'pasiva', cd: 0, origen: 'Cazador · Tier 2', claseId: 'cazador', texto: 'Alejar puede usar la Acción Menor.' },
      ],
    }),
    mk({
      nombre: 'Thorin',
      retrato: '🪓',
      bando: 'pj',
      nivel: 5,
      stats: { fue: 24, con: 18, int: 6, arc: 5, car: 6, des: 8 },
      bonos: { fue: '1d5', con: '3', int: '', arc: '', car: '', des: '' },
      reduccion: 2,
      tiposDano: ['cortante'],
      pos: { x: 0, y: 0 },
      clases: [{ clase: 'guerrero', nombre: 'Guerrero', tier: 4 }],
      habilidades: [
        { id: uid('h'), nombre: 'Poder Marcial', accion: 'pasiva', cd: 0, origen: 'Guerrero · Pasiva', claseId: 'guerrero', texto: 'Toda acción que utilice Fuerza añade 1d5 adicional.' },
        { id: uid('h'), nombre: 'Sacar Provecho a tus Armas', accion: 'menor', cd: 10, origen: 'Guerrero · Tier 2', claseId: 'guerrero', texto: 'Cortante: Sangrado · Contundente: Aturdimiento 1d3 turnos · Normal: Ruptura.' },
      ],
    }),
    mk({
      nombre: 'Brann',
      retrato: '🎻',
      bando: 'pj',
      nivel: 4,
      stats: { fue: 5, con: 10, int: 8, arc: 6, car: 22, des: 12 },
      tiposDano: ['psiquico'],
      pos: { x: -1, y: -1 },
      clases: [{ clase: 'interprete', nombre: 'Intérprete', tier: 2 }],
    }),
    mk({ nombre: 'Jefe goblin', retrato: '👺', bando: 'enemigo', stats: { fue: 18, con: 14, int: 8, arc: 2, car: 5, des: 12 }, bonos: { fue: '', con: '2', int: '', arc: '', car: '', des: '' }, tiposDano: ['contundente'], pos: { x: 2, y: 0 } }),
    mk({ nombre: 'Goblin arquero', retrato: '🏹', bando: 'enemigo', stats: { fue: 6, con: 6, int: 6, arc: 2, car: 3, des: 14 }, tiposDano: ['toxico'], pos: { x: 4, y: 2 } }),
    mk({ nombre: 'Lobo sombrío', retrato: '🐺', bando: 'enemigo', bestiaOMaldito: true, stats: { fue: 16, con: 10, int: 4, arc: 2, car: 2, des: 16 }, tiposDano: ['sangrado'], pos: { x: 1, y: -2 }, sobrearmadura: 8 }),
  ];
  s.vista = 'ambos';
  s.modoDistancia = 'cuadricula';
  s.seleccion = s.combatientes[0].id;
  registrar(s, 'Encuentro de ejemplo cargado. Tira la iniciativa y pulsa «Comenzar combate».', { tipo: 'info' });
  app.store.reemplazar(s);
  cerrarModal();
  toast('Encuentro de ejemplo cargado', { tipo: 'ok', accion: { texto: 'Deshacer', fn: () => app.store.deshacer() } });
});

export { migrar };
