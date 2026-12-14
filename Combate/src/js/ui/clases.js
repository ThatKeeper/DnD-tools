import { app, on, update, S } from '../app.js';
import { esc, abrirModal, cerrarModal, toast } from './util.js';
import { porId, activo, uid } from '../state.js';
import { STAT, TIPOS_ACCION } from '../rules.js';

let CLASES = null;
async function cargar() {
  if (!CLASES) CLASES = (await import('../data/clases.js')).CLASES;
  return CLASES;
}

const sel = () => porId(S(), S().seleccion) || activo(S());

/** Detecta dados extra ("+1d5", "1d10") en el texto de una habilidad. */
function dadoDe(texto) {
  const m = String(texto).match(/[+]\s*(\d*d\d+)/i) || String(texto).match(/\b(\d+d\d+)\b/i);
  return m ? m[1].replace(/^d/, '1d') : '';
}

function tipoDe(texto) {
  const t = String(texto).toLowerCase();
  const tipos = ['cortante', 'carnífice', 'tóxico', 'eléctrico', 'gélido', 'anómalo', 'debilitante', 'contundente', 'perforante', 'sísmico', 'psíquico', 'sagrado', 'corrupto', 'verdadero', 'temporal', 'sangrado', 'radiante', 'ácido'];
  const claves = ['cortante', 'carnifice', 'toxico', 'electrico', 'gelido', 'anomalo', 'debilitante', 'contundente', 'perforante', 'sismico', 'psiquico', 'sagrado', 'corrupto', 'verdadero', 'temporal', 'sangrado', 'radiante', 'acido'];
  const i = tipos.findIndex((x) => t.includes(`daño ${x}`));
  return i >= 0 ? claves[i] : '';
}

export async function abrirCatalogo() {
  const c = sel();
  if (!c) return toast('Selecciona un combatiente primero', { tipo: 'aviso' });
  const lista = await cargar();
  let filtro = '';
  let elegida = lista[0].id;
  let tierMax = 8;

  const pintar = () => {
    const visibles = lista.filter((k) => !filtro || k.nombre.toLowerCase().includes(filtro) || k.stats.some((s) => STAT[s].nombre.toLowerCase().includes(filtro)));
    const k = lista.find((x) => x.id === elegida) || visibles[0];
    const ya = (c.clases || []).find((x) => x.clase === k?.id);
    return `<header class="m-cab"><div><span class="m-eti">${esc(c.nombre)}</span><h2>Catálogo de clases</h2></div><button class="ico cerrar" data-act="cerrar-modal" aria-label="Cerrar">✕</button></header>
    <div class="catalogo">
      <aside>
        <input id="cl-f" placeholder="Buscar clase o stat…" value="${esc(filtro)}" autocomplete="off">
        <ul class="cl-lista">${visibles.map((x) => `<li><button class="${x.id === k?.id ? 'on' : ''}" data-clase="${x.id}"><b>${esc(x.nombre)}</b><span>${x.stats.map((s) => `<i style="color:${STAT[s].color}">${STAT[s].abbr}</i>`).join(' · ')}</span></button></li>`).join('')}</ul>
      </aside>
      ${
        k
          ? `<section class="cl-detalle">
        <h3>${esc(k.nombre)} <small>${k.stats.map((s) => STAT[s].nombre).join(' | ')}</small></h3>
        <p class="cl-desc">${esc(k.descripcion)}</p>
        <div class="cl-tier"><label>Tier alcanzado <input type="range" id="cl-tier" min="0" max="8" value="${tierMax}"><b>${tierMax}</b></label>
          <button class="btn primario" data-anadir="${k.id}">${ya ? 'Actualizar' : 'Añadir'} a ${esc(c.nombre)}</button></div>
        <ol class="cl-tiers">${k.tiers
          .map(
            (t) => `<li class="${t.tier > tierMax ? 'fuera' : ''} t-${t.tipo}">
            <div class="ct-cab"><b>${t.tier === 0 ? 'Pasiva' : `Tier ${t.tier}`}</b><span>${esc(t.nombre)}</span>${t.requisitos ? `<small>${esc(t.requisitos)}</small>` : ''}</div>
            ${t.habilidades
              .map((h) => {
                const ta = TIPOS_ACCION[h.accion] || TIPOS_ACCION.pasiva;
                return `<div class="ct-hab"><b>${esc(h.nombre)}</b> <span class="tag" style="--c:${ta.color}">${ta.corto}</span>${h.cd ? `<span class="tag">CD ${h.cd === 'combate' ? '1×combate' : h.cd}</span>` : ''}<p>${esc(h.texto).replace(/\n/g, '<br>')}</p></div>`;
              })
              .join('')}
          </li>`,
          )
          .join('')}</ol>
      </section>`
          : '<p class="nota">Sin resultados.</p>'
      }
    </div>`;
  };

  const vuelta = app.ui.fichaId;
  const m = abrirModal(pintar(), { clase: 'modal-catalogo', alCerrar: () => vuelta && setTimeout(() => import('./ficha.js').then((f) => f.abrirFicha(vuelta))) });
  const repintar = () => {
    const pos = m.querySelector('#cl-f')?.selectionStart;
    m.innerHTML = pintar();
    const f = m.querySelector('#cl-f');
    if (document.activeElement === document.body || pos != null) {
      f.focus();
      f.setSelectionRange(pos ?? f.value.length, pos ?? f.value.length);
    }
  };
  m.addEventListener('input', (e) => {
    if (e.target.id === 'cl-f') {
      filtro = e.target.value.toLowerCase().trim();
      repintar();
    }
    if (e.target.id === 'cl-tier') {
      tierMax = +e.target.value;
      m.innerHTML = pintar();
    }
  });
  m.addEventListener('click', (e) => {
    const b = e.target.closest('[data-clase]');
    if (b) {
      elegida = b.dataset.clase;
      const actual = (c.clases || []).find((x) => x.clase === elegida);
      tierMax = actual ? actual.tier : 8;
      m.innerHTML = pintar();
      return;
    }
    const a = e.target.closest('[data-anadir]');
    if (a) anadir(lista.find((x) => x.id === a.dataset.anadir), tierMax);
  });
}

function anadir(k, tierMax) {
  const c = sel();
  const habs = [];
  for (const t of k.tiers) {
    if (t.tier > tierMax) continue;
    for (const h of t.habilidades) {
      if (t.tipo === 'bono') continue; // los bonos de stat ya van en la ficha
      const dado = dadoDe(h.texto);
      const tipo = tipoDe(h.texto);
      habs.push({
        id: uid('h'),
        nombre: h.nombre,
        accion: h.accion || 'regular',
        cd: h.cd || 0,
        dado: h.accion === 'pasiva' ? '' : dado,
        tipoDano: tipo,
        stat: '',
        ataque: /ataque|ataca|daño/i.test(h.texto) && h.accion !== 'pasiva',
        texto: h.texto,
        origen: `${k.nombre} · ${t.tier === 0 ? 'Pasiva' : `Tier ${t.tier}`}`,
        claseId: k.id,
      });
    }
  }
  const bonos = k.tiers.filter((t) => t.tipo === 'bono' && t.tier <= tierMax).flatMap((t) => t.habilidades.map((h) => h.texto));
  update((s) => {
    const p = porId(s, c.id);
    p.clases = (p.clases || []).filter((x) => x.clase !== k.id);
    p.clases.push({ clase: k.id, nombre: k.nombre, tier: tierMax });
    p.habilidades = [...p.habilidades.filter((h) => h.claseId !== k.id), ...habs];
  }, `clase ${k.nombre}`);
  cerrarModal();
  toast(`${k.nombre} (tier ${tierMax}): ${habs.length} habilidades añadidas${bonos.length ? '. Recuerda sumar sus bonos de stat a la ficha.' : ''}`, { tipo: 'ok', ms: 5000 });
}

on('abrir-clases', () => abrirCatalogo());
