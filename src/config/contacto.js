// Datos de contacto que usa toda la página. Cambiar aquí cambia todos los botones.

// wa.me necesita el número con código de país (Guatemala = 502, México = 52) y sin '+' ni espacios.
// WhatsApp de ventas (Guatemala).
export const WHATSAPP_NUMERO = '50230088453';
// Cómo se muestra el número en la página (pie de página). Cambiar junto con WHATSAPP_NUMERO.
export const WHATSAPP_TEXTO = '+502 3008 8453';

// Conmutador de Monitoreo (México). Se muestra en el pie de página; TELEFONO_MONITOREO es para el enlace tel:.
export const TELEFONO_MONITOREO = '+529939800228';
export const TELEFONO_MONITOREO_TEXTO = '+52 993 980 0228';

export const WHATSAPP_MENSAJE = '¡Hola! me interesa saber más sobre el ERP 🌐';

export function urlWhatsapp(mensaje = WHATSAPP_MENSAJE) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}
