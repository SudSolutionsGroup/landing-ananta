// Datos de contacto que usa toda la página. Cambiar aquí cambia todos los botones.

// wa.me necesita el número con código de país (México = 52) y sin '+' ni espacios.
// TEMPORAL: número de Gestión comercial mientras se define el WhatsApp de ventas.
export const WHATSAPP_NUMERO = '529934306180';

export const WHATSAPP_MENSAJE = '¡Hola! me interesa saber más sobre el ERP 🌐';

export function urlWhatsapp(mensaje = WHATSAPP_MENSAJE) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}
