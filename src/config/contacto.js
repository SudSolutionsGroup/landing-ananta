// Datos de contacto que usa toda la página. Cambiar aquí cambia todos los botones.

// wa.me necesita el número con código de país (Guatemala = 502, México = 52) y sin '+' ni espacios.
// WhatsApp de ventas (Guatemala).
export const WHATSAPP_NUMERO = '50230088453';

export const WHATSAPP_MENSAJE = '¡Hola! me interesa saber más sobre el ERP 🌐';

export function urlWhatsapp(mensaje = WHATSAPP_MENSAJE) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}
