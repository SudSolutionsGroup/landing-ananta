import React from "react";
import { motion } from "framer-motion";

// Correo que recibe las solicitudes de eliminación de datos.
// Si cambia, se cambia solo aquí.
const CORREO_SOLICITUDES = "ventas@sudsolutions.mx";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Seccion = ({ titulo, children }) => (
  <section className="container mx-auto px-6 py-10">
    <motion.div
      className="max-w-4xl mx-auto"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
    >
      <h2 className="text-3xl font-bold mb-6">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9BBF5F] to-[#4A6D1A]">
          {titulo}
        </span>
      </h2>
      {children}
    </motion.div>
  </section>
);

const Parrafo = ({ children }) => (
  <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">{children}</p>
);

const Lista = ({ children, ordenada = false }) => {
  const Tag = ordenada ? "ol" : "ul";
  return (
    <Tag className={`${ordenada ? "list-decimal" : "list-disc"} pl-6 text-gray-300 text-lg mb-4 space-y-2`}>
      {children}
    </Tag>
  );
};

const DataDeletion = () => {
  return (
    <div className="bg-[#0a0a0a] text-white overflow-hidden py-12">
      {/* Encabezado */}
      <section className="relative h-[40vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#0a0a0a]"></div>
        <motion.div
          className="relative z-10 text-center px-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
          }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9BBF5F] to-[#4A6D1A]">
              Eliminación de datos
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Cómo desconectar sus cuentas y pedir que borremos su información
          </p>
        </motion.div>
      </section>

      <Seccion titulo="¿A quién aplica?">
        <Parrafo>
          Esta página aplica a las empresas que conectan sus cuentas de Facebook, Instagram o
          WhatsApp Business a Ananta ERP, la plataforma de Sud Solutions, y a las personas que
          nos escriben por esos canales.
        </Parrafo>
        <Parrafo>
          Cuando una empresa conecta sus cuentas, Ananta ERP puede guardar, según lo que la empresa
          autorice:
        </Parrafo>
        <Lista>
          <li>El nombre y el identificador de sus páginas, cuentas de Instagram y números de WhatsApp.</li>
          <li>Las publicaciones que programa o publica desde Ananta ERP.</li>
          <li>Los mensajes que recibe y envía por Messenger, Instagram y WhatsApp.</li>
          <li>Los datos que dejan sus clientes potenciales en los formularios de sus anuncios.</li>
          <li>Las métricas de sus campañas de publicidad.</li>
          <li>Las llaves de acceso que permiten la conexión.</li>
        </Lista>
        <Parrafo>
          Usamos esta información solo para dar el servicio que la empresa contrató. No la vendemos
          ni la compartimos con terceros para fines de publicidad.
        </Parrafo>
      </Seccion>

      <Seccion titulo="Cómo borrar sus datos de Ananta ERP (Facebook, Instagram y WhatsApp)">
        <Lista ordenada>
          <li>
            Para dejar de compartir datos, desconecte sus cuentas en Ananta:{" "}
            <strong>CRM → Configuración del CRM → Conexiones de Meta → Desconectar</strong>. También puede quitar
            la app <strong>«Ananta ERP»</strong> desde la configuración de su cuenta de Facebook, en{" "}
            <strong>«Integraciones comerciales»</strong>.
          </li>
          <li>
            Para pedir que se borren los datos ya guardados, escriba a{" "}
            <a href={`mailto:${CORREO_SOLICITUDES}?subject=Eliminaci%C3%B3n%20de%20datos`} className="text-[#9BBF5F] underline">
              {CORREO_SOLICITUDES}
            </a>{" "}
            con el asunto <strong>«Eliminación de datos»</strong>, el nombre de su empresa y la página, cuenta de
            Instagram o número de WhatsApp conectado.
          </li>
          <li>Le confirmamos por correo cuando los datos queden borrados, en un máximo de 30 días.</li>
        </Lista>
      </Seccion>

      <Seccion titulo="Opción 1: desconectar Ananta ERP de sus cuentas">
        <Parrafo>
          Puede quitarle a Ananta ERP el acceso a sus cuentas en cualquier momento, desde Facebook o
          Instagram:
        </Parrafo>
        <h3 className="text-xl font-semibold mb-3 text-[#9BBF5F]">En Facebook</h3>
        <Lista ordenada>
          <li>Entre a Facebook y abra el menú de su perfil.</li>
          <li>Vaya a <strong>Configuración y privacidad → Configuración</strong>.</li>
          <li>Busque <strong>Integraciones comerciales</strong>.</li>
          <li>Seleccione <strong>Ananta ERP</strong> y dé clic en <strong>Eliminar</strong>.</li>
        </Lista>
        <h3 className="text-xl font-semibold mb-3 text-[#9BBF5F]">En Instagram</h3>
        <Lista ordenada>
          <li>Entre a su perfil de Instagram y abra el menú.</li>
          <li>Vaya a <strong>Configuración → Apps y sitios web</strong>.</li>
          <li>Seleccione <strong>Ananta ERP</strong> y dé clic en <strong>Eliminar</strong>.</li>
        </Lista>
        <Parrafo>
          Al desconectar, Ananta ERP deja de recibir información nueva de esas cuentas. Para borrar
          también la información que ya teníamos guardada, siga la opción 2.
        </Parrafo>
      </Seccion>

      <Seccion titulo="Opción 2: pedir que borremos su información">
        <Parrafo>
          Envíe un correo a{" "}
          <a href={`mailto:${CORREO_SOLICITUDES}?subject=Eliminaci%C3%B3n%20de%20datos`} className="text-[#9BBF5F] underline">
            {CORREO_SOLICITUDES}
          </a>{" "}
          con el asunto <strong>«Eliminación de datos»</strong> e incluya:
        </Parrafo>
        <Lista>
          <li>El nombre de su empresa y el correo con el que entra a Ananta ERP.</li>
          <li>La página de Facebook, la cuenta de Instagram o el número de WhatsApp de los que quiere borrar los datos.</li>
          <li>Si quiere borrar toda la información o solo una parte.</li>
        </Lista>
        <Parrafo>
          Le contestaremos para confirmar que recibimos su solicitud y le daremos un número de
          seguimiento. Una vez que confirmemos que la solicitud viene del dueño de la cuenta,
          borraremos la información y le avisaremos por correo cuando esté hecho.
        </Parrafo>
        <Parrafo>
          Solo conservaremos lo que la ley nos obligue a guardar, como las facturas y los registros
          fiscales, durante el tiempo que la ley marque.
        </Parrafo>
      </Seccion>

      <Seccion titulo="Más información">
        <Parrafo>
          Para saber más sobre cómo tratamos sus datos personales, consulte nuestra{" "}
          <a href="/politicas" className="text-[#9BBF5F] underline">Política de privacidad</a>.
        </Parrafo>
      </Seccion>
    </div>
  );
};

export default DataDeletion;
