import React from 'react';
import { urlWhatsapp } from '../../config/contacto';
import { registrarContactoWhatsapp } from '../../utils/medicion';

const FixedAdvisorBar = () => {
  const whatsappUrl = urlWhatsapp();

  const handleClick = () => {
    // Abre el enlace de WhatsApp en una nueva pestaña
    registrarContactoWhatsapp('barra_consultor');
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed top-0 left-0 w-full bg-gradient-to-r from-[#9BBF5F] via-[#73963C] to-[#4A6D1A] text-white py-2 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <span className="hidden md:inline text-sm md:text-base font-medium">
            ¿Necesitas ayuda? Habla con uno de nuestros asesores
          </span>
          <span className="md:hidden text-sm font-medium">
            ¿Necesitas ayuda?
          </span>
          <button 
            onClick={handleClick}
            className="bg-white text-[#4A6D1A] px-4 py-1 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors shadow-sm"
            aria-label="Chatear con un asesor de ERP a través de WhatsApp"
          >
            Chatear con un asesor
          </button>
        </div>
      </div>
    </div>
  );
};

export default FixedAdvisorBar;