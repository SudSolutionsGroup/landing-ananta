import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { urlWhatsapp } from '../../config/contacto';
import { registrarContactoWhatsapp } from '../../utils/medicion';

const FloatingWhatsappButton = () => {
  // URL de WhatsApp con el mensaje predeterminado
  const whatsappUrl = urlWhatsapp();

  // Manejador del clic para el ícono de WhatsApp
  const handleIconClick = () => {
    // Abre la URL de WhatsApp directamente en una nueva pestaña
    registrarContactoWhatsapp('boton_flotante');
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2">
      <button
        onClick={handleIconClick}
        className="bg-[#25D366] hover:bg-[#1DA851] text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
        aria-label="Chatear con un asesor por WhatsApp"
      >
        <FaWhatsapp className="w-8 h-8" />
      </button>
    </div>
  );
};

export default FloatingWhatsappButton;