// Datos de contacto que usa toda la página. Cambiar aquí cambia todos los botones.

// PENDIENTE: confirmar el número de WhatsApp de ventas. wa.me necesita el número
// con código de país (México = 52), por ejemplo '529932779253'. Hoy se deja igual
// que estaba en la página para no cambiar a dónde llegan los mensajes.
export const WHATSAPP_NUMERO = '9932779253';

export const WHATSAPP_MENSAJE = '¡Hola! me interesa saber más sobre el ERP 🌐';

export function urlWhatsapp(mensaje = WHATSAPP_MENSAJE) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}
