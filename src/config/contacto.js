// Datos de contacto que usa toda la página. Cambiar aquí cambia todos los botones.

// wa.me necesita el número con código de país (México = 52) y sin '+' ni espacios.
// Sin el 52, WhatsApp lo leía como +993 y decía que el número no existe.
export const WHATSAPP_NUMERO = '529932779253';

export const WHATSAPP_MENSAJE = '¡Hola! me interesa saber más sobre el ERP 🌐';

export function urlWhatsapp(mensaje = WHATSAPP_MENSAJE) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}
