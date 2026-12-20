import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Título y descripción de cada sección, para Google y para la pestaña del navegador.
// Actualiza las etiquetas que ya trae index.html, para no duplicarlas.
const DOMINIO = 'https://www.sudsolutions.mx';

const GENERAL = {
  titulo: 'Sud Solutions | Ananta ERP, rastreo GPS y dashcams para tu empresa',
  descripcion:
    'Administra tu empresa en un solo sistema con Ananta ERP: facturación, inventario, bancos, CRM, recursos humanos y flotillas, más rastreo GPS y dashcams con IA. México y Centroamérica.',
};

const SECCIONES = {
  '/': GENERAL,
  '/funcionalidades': {
    titulo: 'Funcionalidades de Ananta ERP | Sud Solutions',
    descripcion:
      'Conoce los módulos de Ananta ERP: facturación, contabilidad, inventario, compras, bancos, CRM, recursos humanos, mantenimiento, combustible, viajes y más, en un solo sistema.',
  },
  '/ananta': {
    titulo: 'Ananta ERP: todo tu negocio en un solo sistema | Sud Solutions',
    descripcion:
      'Ananta es el ERP en la nube de Sud Solutions: concentra tu operación y tu administración en una sola plataforma, con asistente de inteligencia artificial y capacitación sin costo.',
  },
  '/erp-empresarial': {
    titulo: 'ERP empresarial en la nube | Ananta by Sud Solutions',
    descripcion:
      'Un ERP en la nube para empresas que quieren dejar de usar varios programas sueltos: facturación, inventario, bancos, CRM y operación en un solo lugar.',
  },
  '/pymes': {
    titulo: 'ERP para pymes | Ananta by Sud Solutions',
    descripcion:
      'Ananta ERP para pequeñas y medianas empresas: elige tus módulos y administra tu negocio desde un solo sistema en la nube.',
  },
  '/gps': {
    titulo: 'Rastreo GPS para flotillas | Sud Solutions',
    descripcion:
      'Rastreo GPS satelital para tus unidades, con monitoreo, alertas y reportes, conectado a Ananta ERP.',
  },
  '/dashcam': {
    titulo: 'Dashcams con inteligencia artificial para flotillas | Sud Solutions',
    descripcion:
      'Video en vivo y alertas de conducción con dashcams con IA para tus unidades, visibles desde Ananta.',
  },
  '/nosotros': {
    titulo: 'Nosotros | Sud Solutions',
    descripcion: 'Conoce a Sud Solutions, la empresa detrás de Ananta ERP, rastreo GPS y dashcams.',
  },
  '/contacto': {
    titulo: 'Contacto | Sud Solutions',
    descripcion: 'Escríbenos y agenda una demostración de Ananta ERP, rastreo GPS o dashcams.',
  },
  '/socios': {
    titulo: 'Programa de socios y distribuidores | Sud Solutions',
    descripcion: 'Distribuye Ananta ERP, rastreo GPS y dashcams en tu región con Sud Solutions.',
  },
  '/guias-practicas': {
    titulo: 'Guías prácticas | Sud Solutions',
    descripcion: 'Guías para aprovechar Ananta ERP y las soluciones de Sud Solutions.',
  },
  '/videos-institucionales': {
    titulo: 'Videos institucionales | Sud Solutions',
    descripcion: 'Videos de Sud Solutions y de Ananta ERP.',
  },
  '/politicas': {
    titulo: 'Aviso de privacidad | Sud Solutions',
    descripcion: 'Aviso de privacidad de Sud Solutions.',
  },
  '/eliminacion-de-datos': {
    titulo: 'Eliminación de datos | Sud Solutions',
    descripcion: 'Cómo desconectar sus cuentas de Facebook, Instagram y WhatsApp de Ananta ERP y pedir que se borren sus datos.',
  },
  '/terminos': {
    titulo: 'Términos y condiciones | Sud Solutions',
    descripcion: 'Términos y condiciones de Sud Solutions.',
  },
};

// Otras direcciones que muestran la misma sección.
const ALIAS = {
  '/plataforma-ananta': '/ananta',
  '/soluciones-pymes': '/pymes',
  '/plan-pymes': '/pymes',
};

// Páginas que no deben aparecer en Google (confirmaciones y compras de cada cliente).
const PRIVADAS = ['/gracias/', '/compra/'];

function etiqueta(selector, crear) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = crear();
    document.head.appendChild(el);
  }
  return el;
}

export default function MetaSeccion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const ruta = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const principal = ALIAS[ruta] || ruta;
    const privada = PRIVADAS.some((p) => ruta.startsWith(p));
    const { titulo, descripcion } = SECCIONES[principal] || GENERAL;

    document.title = titulo;
    etiqueta('meta[name="description"]', () => {
      const m = document.createElement('meta');
      m.name = 'description';
      return m;
    }).setAttribute('content', descripcion);

    const canonical = etiqueta('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.rel = 'canonical';
      return l;
    });
    canonical.setAttribute('href', `${DOMINIO}${principal}`);

    const robots = document.head.querySelector('meta[name="robots"]');
    if (privada && !robots) {
      const m = document.createElement('meta');
      m.name = 'robots';
      m.content = 'noindex';
      document.head.appendChild(m);
    } else if (!privada && robots) {
      robots.remove();
    }
  }, [pathname]);

  return null;
}
