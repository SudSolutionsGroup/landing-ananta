import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { aplicarCookies, eleccionCookies, guardarEleccionCookies } from '../utils/medicion';

// Aviso de cookies: aparece hasta que la persona acepta o rechaza.
// Si rechaza, se apagan el píxel de Meta y Google Analytics, y se recuerda.
export default function AvisoCookies() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const eleccion = eleccionCookies();
    if (eleccion) aplicarCookies(eleccion);
    else setVisible(true);
  }, []);

  if (!visible) return null;

  const elegir = (eleccion) => {
    guardarEleccionCookies(eleccion);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[9999] p-4 sm:p-6"
    >
      <div className="mx-auto max-w-3xl sm:ml-2 lg:ml-6 rounded-2xl border border-white/10 bg-[#111111]/95 p-5 shadow-2xl backdrop-blur-md sm:flex sm:items-center sm:gap-6">
        <p className="text-sm leading-relaxed text-gray-300">
          Usamos cookies propias y de terceros (Meta y Google) para medir las visitas y mostrarte
          información relevante. Puedes aceptarlas o rechazarlas. Más detalles en nuestro{' '}
          <Link to="/politicas" className="text-[#9BBF5F] underline underline-offset-2 hover:text-white">
            aviso de privacidad
          </Link>
          .
        </p>
        <div className="mt-4 flex shrink-0 gap-3 sm:mt-0">
          <button
            type="button"
            onClick={() => elegir('rechazado')}
            className="rounded-full border border-white/20 px-5 py-2 text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => elegir('aceptado')}
            className="rounded-full bg-[#9BBF5F] px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#b3d47a]"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
