const HUD = (() => {
  const apps = new Map();
  const $ = (id) => document.getElementById(id);
  const riel = $('riel');
  const vistas = $('vistas');
  const tarjetas = $('tarjetas');
  const abrir = $('abrir-app');

  function registrar(a) {
    apps.set(a.id, a);

    const b = document.createElement('button');
    b.className = 'item';
    b.dataset.id = a.id;
    b.style.setProperty('--tinta', a.color);
    b.innerHTML = `<img src="assets/${a.id}_128.png" alt=""><span>${a.nombre}</span>${a.tecla ? `<i class="tecla">${a.tecla}</i>` : ''}`;
    b.addEventListener('click', () => ir(a.id));
    riel.appendChild(b);

    const t = document.createElement('button');
    t.className = 'tarjeta';
    t.style.setProperty('--tinta', a.color);
    t.innerHTML = `<img src="assets/${a.id}_256.png" alt=""><span><b>${a.nombre}</b><small>${a.desc}</small></span>${a.tecla ? `<i class="tecla">${a.tecla}</i>` : ''}`;
    t.addEventListener('click', () => ir(a.id));
    tarjetas.appendChild(t);

    const v = document.createElement('section');
    v.className = 'vista app';
    v.id = 'v-' + a.id;
    v.hidden = true;
    const tpl = $('tpl-' + a.id);
    if (tpl) v.append(tpl.content.cloneNode(true));
    vistas.appendChild(v);
  }

  function ir(id) {
    const a = apps.get(id);
    if (id !== 'inicio' && !a) return;
    document.querySelectorAll('.vista').forEach((v) => (v.hidden = v.id !== 'v-' + id));
    document.querySelectorAll('.item').forEach((i) => {
      const on = i.dataset.id === id;
      i.classList.toggle('on', on);
      if (on) i.setAttribute('aria-current', 'page');
      else i.removeAttribute('aria-current');
    });
    const vista = $('v-' + id);
    vista?.querySelectorAll('iframe[data-src]').forEach((f) => {
      if (!f.hasAttribute('src')) f.src = f.dataset.src;
    });
    $('sub').textContent = a ? a.nombre : 'Elige una herramienta';
    abrir.hidden = !a;
    if (a) abrir.href = a.id === 'combate' ? 'Combate/' : a.id === 'mapa' ? 'Mapa/' : `${a.id}/`;
  }

  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '0') return ir('inicio');
    const a = [...apps.values()].find((x) => x.tecla === e.key);
    if (a) ir(a.id);
  });

  document.querySelector('.item[data-id="inicio"]').addEventListener('click', () => ir('inicio'));
  return { registrar, ir };
})();

/* Dados rápidos de la barra */
(() => {
  const cont = document.getElementById('dados');
  const res = document.createElement('output');
  res.className = 'res';
  res.setAttribute('aria-live', 'polite');
  res.innerHTML = '<span>Tirada</span><b>–</b>';
  [4, 6, 8, 10, 12, 20].forEach((n) => {
    const b = document.createElement('button');
    b.textContent = 'd' + n;
    b.setAttribute('aria-label', 'Tirar d' + n);
    b.addEventListener('click', () => {
      const r = 1 + Math.floor(Math.random() * n);
      res.className = 'res' + (n === 20 && r === 20 ? ' crit' : n === 20 && r === 1 ? ' pifia' : '');
      res.innerHTML = `<span>d${n}</span><b>${r}</b>`;
      void res.offsetWidth;
      res.classList.add('tira');
    });
    cont.appendChild(b);
  });
  cont.appendChild(res);
})();

/* Para añadir otra herramienta: HUD.registrar({ id, nombre, desc, color, tecla }),
   con assets/<id>_128.png, assets/<id>_256.png y un <template id="tpl-<id>"> */
HUD.registrar({ id: 'combate', nombre: 'Combate', desc: 'Turnos, distancias en el tapete, daño y recargas.', color: '#e2574c', tecla: '1' });
HUD.registrar({ id: 'mapa', nombre: 'Mapa', desc: 'El mundo conocido y tus lugares marcados.', color: '#5fb878', tecla: '2' });
