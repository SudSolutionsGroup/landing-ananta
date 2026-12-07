// Medición de la página: píxel de Meta, Google Analytics y Google Tag Manager.
// Las visitas (PageView) ya las cuentan solos el píxel y Analytics, incluso al
// cambiar de sección, así que aquí solo se mandan los momentos importantes:
// prospecto (Lead), contacto por WhatsApp (Contact) y compra (Purchase).

const CLAVE_COOKIES = 'sud_cookies'; // 'aceptado' | 'rechazado'

function leer(almacen, clave) {
  try {
    return window[almacen].getItem(clave);
  } catch {
    return null;
  }
}

function guardar(almacen, clave, valor) {
  try {
    window[almacen].setItem(clave, valor);
  } catch {
    // Navegación privada o almacenamiento bloqueado: la elección no se recuerda.
  }
}

export function eleccionCookies() {
  return leer('localStorage', CLAVE_COOKIES);
}

function medicionPermitida() {
  return eleccionCookies() !== 'rechazado';
}

export function aplicarCookies(eleccion) {
  const permitido = eleccion !== 'rechazado';
  const estado = permitido ? 'granted' : 'denied';
  if (typeof window.fbq === 'function') window.fbq('consent', permitido ? 'grant' : 'revoke');
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: estado,
      ad_storage: estado,
      ad_user_data: estado,
      ad_personalization: estado,
    });
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'consentimiento_cookies', estado: permitido ? 'aceptado' : 'rechazado' });
}

export function guardarEleccionCookies(eleccion) {
  guardar('localStorage', CLAVE_COOKIES, eleccion);
  aplicarCookies(eleccion);
}

function enviar({ meta, metaDatos, metaOpciones, google, googleDatos }) {
  if (!medicionPermitida()) return;
  if (typeof window.fbq === 'function') window.fbq('track', meta, metaDatos || {}, metaOpciones || {});
  if (typeof window.gtag === 'function') window.gtag('event', google, googleDatos || {});
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: google, ...(googleDatos || {}) });
}

// Prospecto: se llama al llegar a la página de «gracias». Se cuenta una sola vez
// por prospecto aunque la persona recargue la página.
export function registrarProspecto({ id, origen }) {
  const clave = `sud_prospecto_${id || 'sin-id'}`;
  if (leer('sessionStorage', clave)) return;
  guardar('sessionStorage', clave, '1');
  enviar({
    meta: 'Lead',
    metaDatos: { content_category: origen },
    metaOpciones: id ? { eventID: `lead-${id}` } : undefined,
    google: 'generate_lead',
    googleDatos: { origen },
  });
}

// Clic en un botón de WhatsApp. «ubicacion» dice cuál botón fue.
export function registrarContactoWhatsapp(ubicacion) {
  enviar({
    meta: 'Contact',
    metaDatos: { content_name: 'whatsapp', content_category: ubicacion },
    google: 'contact',
    googleDatos: { method: 'whatsapp', ubicacion },
  });
}

// Compra pagada en línea (PayPal).
export function registrarCompra({ id, valor, moneda }) {
  enviar({
    meta: 'Purchase',
    metaDatos: { value: valor, currency: moneda },
    metaOpciones: id ? { eventID: `compra-${id}` } : undefined,
    google: 'purchase',
    googleDatos: { transaction_id: id, value: valor, currency: moneda },
  });
}
