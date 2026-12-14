/** Contexto compartido entre módulos de la interfaz. */
export const app = {
  store: null,
  ui: {
    tab: 'turno', // turno | ficha | registro | dados
    mover: null, // { id, metros, accion } cuando hay un movimiento pendiente de colocar
    hover: null,
    filtroLog: 'todo',
    historialDados: [],
  },
  handlers: {},
  cambios: {},
  renderers: [],
  render() {
    const s = app.store.get();
    for (const r of app.renderers) r(s);
  },
};

/** Registra un manejador para elementos con data-act="nombre". */
export function on(nombre, fn) {
  app.handlers[nombre] = fn;
}

/** Registra un manejador para cambios en inputs con data-cambio="nombre". */
export function onCambio(nombre, fn) {
  app.cambios[nombre] = fn;
}

export const S = () => app.store.get();
export const update = (fn, etiqueta, deshacer = true) => app.store.update(fn, { etiqueta, deshacer });
