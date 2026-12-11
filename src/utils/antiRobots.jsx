import { useRef, useState } from 'react';

// Filtro contra robots para los formularios que guardan contactos.
// 1) Campo trampa: oculto para las personas; los robots que llenan todo lo llenan.
// 2) Tiempo: cuántos milisegundos pasaron desde que se mostró el formulario.
// El servidor revisa los dos (src/middleware/filtroRobots.js en backend-ananta).
export const CAMPO_TRAMPA = 'confirmacion_hp';

export function useAntiRobots() {
  const inicio = useRef(Date.now());
  const [trampa, setTrampa] = useState('');

  const datosAntiRobots = () => ({
    [CAMPO_TRAMPA]: trampa,
    t_form: Date.now() - inicio.current,
  });

  const campoAntiRobots = (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}
    >
      <label htmlFor={CAMPO_TRAMPA}>No llenar este campo</label>
      <input
        id={CAMPO_TRAMPA}
        name={CAMPO_TRAMPA}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={trampa}
        onChange={(e) => setTrampa(e.target.value)}
      />
    </div>
  );

  return { campoAntiRobots, datosAntiRobots };
}
