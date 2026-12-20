import React from "react";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <div className="bg-[#0a0a0a] text-white overflow-hidden py-12">
      {/* Hero */}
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
              Política de Privacidad
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            Comprometidos con la protección de sus datos
          </p>
          <p className="text-sm text-gray-400 mt-4">Última actualización: 19 de diciembre de 2026</p>
        </motion.div>
      </section>

      {/* Introducción */}
      <section className="container mx-auto px-6 py-16">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p className="text-gray-300 mb-8 leading-relaxed text-lg text-justify">
            Sud Solutions S.A. de C.V. pone a su disposición el presente AVISO DE PRIVACIDAD de conformidad 
            con lo previsto en la Ley Federal de Protección de Datos Personales en Posesión de los Particulares 
            (LFPDPPP) y demás disposiciones aplicables, vigentes en los Estados Unidos Mexicanos.
          </p>
          <p className="text-gray-300 leading-relaxed text-lg text-justify">
            Este aviso describe los datos personales que recopilamos, cómo los usamos y compartimos, 
            así como las opciones que usted tiene con respecto a ellos. Le recomendamos que lo lea 
            detalladamente ya que es aplicable por el simple uso o acceso a cualquiera de las páginas 
            y aplicaciones web o móviles, suscripción a membresías, acceso a cursos o talleres, 
            softwares y aplicaciones en general que integran el sitio www.sudsolutions.mx, así como a la 
            aplicación móvil Ananta (Android y iOS), por lo que entenderemos que acepta el presente aviso de privacidad y acuerda en obligarse en su cumplimiento.
          </p>
        </motion.div>
      </section>

      {/* Responsable */}
      <section className="py-12 bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] border-y border-[#2a2a2a]">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9BBF5F] to-[#4A6D1A]">
                Responsable del Tratamiento
              </span>
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg text-justify">
              Sud Solutions S.A. de C.V. (en lo sucesivo Sud Solutions), es el único responsable del tratamiento 
              de los datos personales que los usuarios y suscriptores proporcionan al registrarse y 
              suscribirse en alguna de las membresías que ofrecemos, así como de los datos que proporcione 
              para el acceso a los cursos o talleres de su elección y de los datos recopilados a través de 
              la aplicación móvil Ananta.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg text-justify">
              La seguridad es muy importante para nosotros, por lo que estamos comprometidos con la 
              protección de sus datos personales manteniendo las más altas técnicas y medidas de seguridad, 
              tanto físicas, como administrativas y legales.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Datos recopilados */}
      <section className="container mx-auto px-6 py-16">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9BBF5F] to-[#4A6D1A]">
              Datos Personales Recopilados
            </span>
          </h2>
          
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-[#9BBF5F]">1. Información básica</h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              Los datos personales que Sud Solutions puede recopilar de usted al crear una cuenta, 
              acceder a un curso y/o taller, de manera enunciativa más no limitativa son:
            </p>
            <ul className="list-disc pl-6 text-gray-300 mb-6 text-lg">
              <li className="mb-2">Nombre</li>
              <li className="mb-2">Email</li>
              <li>Número de teléfono</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#9BBF5F]">2. Información de pago</h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              Si usted desea contratar alguno de nuestros planes, Sud Solutions únicamente recabará 
              para el procesamiento de pago los siguientes datos:
            </p>
            <ul className="list-disc pl-6 text-gray-300 text-lg">
              <li className="mb-2">Método de pago</li>
              <li className="mb-2">Número de la tarjeta bancaria con la que desea efectuar el pago</li>
              <li className="mb-2">Código CVC</li>
              <li className="mb-2">Fecha de caducidad de la tarjeta bancaria</li>
              <li>Medios de pago y país de compra</li>
            </ul>
            <p className="text-gray-300 mt-4 leading-relaxed text-lg text-justify">
              Estos datos <span className="font-semibold text-[#9BBF5F]">NO</span> serán almacenados o utilizados por Sud Solutions. 
              Serán utilizados únicamente por la empresa procesadora de pagos que usted seleccione dentro 
              de las opciones que ofrecemos para ello.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4 text-[#9BBF5F]">3. Datos recopilados por la aplicación móvil Ananta</h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              La aplicación Ananta es utilizada por el personal operativo de las empresas que contratan 
              nuestros servicios (choferes, técnicos y personal de campo). Además de la información básica, 
              la aplicación puede recopilar:
            </p>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              <span className="font-semibold text-[#9BBF5F]">Ubicación precisa y aproximada.</span> Coordenadas GPS 
              (latitud y longitud), fecha y hora de cada registro y precisión de la lectura. Se recopila:
            </p>
            <ul className="list-disc pl-6 text-gray-300 mb-4 text-lg">
              <li className="mb-2">Durante una jornada o ruta de reparto activa, desde que el usuario toca "Iniciar ruta" hasta que cierra la jornada. Durante este tiempo la ubicación se registra incluso cuando la aplicación está cerrada o no se está usando, y el dispositivo muestra una notificación permanente ("Ruta en curso") mientras el registro está activo.</li>
              <li>Al registrar asistencia, confirmar entregas, capturar evidencias o usar los mapas dentro de la aplicación.</li>
            </ul>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              El usuario puede negar o retirar el permiso de ubicación en cualquier momento desde los ajustes 
              de su dispositivo; en ese caso, las funciones que dependen de la ubicación no estarán disponibles.
            </p>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              <span className="font-semibold text-[#9BBF5F]">Fotografías y firmas.</span> Imágenes tomadas con la cámara 
              o elegidas de la galería, y firmas capturadas como evidencia de entregas, servicios o recepciones.
            </p>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              <span className="font-semibold text-[#9BBF5F]">Audio.</span> Notas de voz que el usuario graba y envía 
              voluntariamente en el chat de la aplicación.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg text-justify">
              <span className="font-semibold text-[#9BBF5F]">Identificadores del dispositivo.</span> Identificador para 
              el envío de notificaciones push.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Finalidades */}
      <section className="py-12 bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] border-y border-[#2a2a2a]">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9BBF5F] to-[#4A6D1A]">
                Finalidades del Tratamiento
              </span>
            </h2>
            
            <p className="text-gray-300 mb-6 leading-relaxed text-lg text-justify">
              Los datos personales que Sud Solutions recabe serán utilizados para atender las siguientes finalidades:
            </p>
            
            <ul className="list-disc pl-6 text-gray-300 mb-6 text-lg">
              <li className="mb-3">Crear y registrar su cuenta en www.sudsolutions.mx así como hacerle llegar información sobre la misma.</li>
              <li className="mb-3">Identificar su tipo de plan y otorgarle los beneficios que usted obtiene por las características de su suscripción.</li>
              <li className="mb-3">Brindarle correctamente los productos, servicios y beneficios que solicite o suscriba con nosotros.</li>
              <li className="mb-3">Integrar bases de datos de uso interno, así como expedientes y sistemas necesarios para la correcta operación del sitio web.</li>
              <li className="mb-3">Registrar y validar las rutas de reparto, dar seguimiento a entregas y unidades, y registrar la asistencia del personal operativo a través de la aplicación Ananta.</li>
              <li>Brindar seguridad operativa a los conductores y a las unidades de las empresas que contratan nuestros servicios.</li>
            </ul>
            
            <h3 className="text-xl font-semibold mb-4 mt-8 text-[#9BBF5F]">Finalidades secundarias</h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              De manera adicional, se podrán utilizar sus datos personales para:
            </p>
            <ul className="list-disc pl-6 text-gray-300 text-lg">
              <li className="mb-2">Mercadotecnia, publicidad y prospección comercial</li>
              <li className="mb-2">Ofrecerle otros productos y servicios propios de Sud Solutions</li>
              <li className="mb-2">Remitirle promociones de otros bienes, servicios y/o productos</li>
              <li className="mb-2">Realizar análisis estadísticos y generación de modelos de información</li>
              <li>Hacerlo partícipe en encuestas, sorteos y promociones</li>
            </ul>
            <p className="text-gray-300 mt-6 leading-relaxed text-lg text-justify">
              Los datos de ubicación, fotografías, firmas y audio recopilados por la aplicación Ananta no se 
              utilizan para mercadotecnia, publicidad ni prospección comercial, y no se venden a terceros.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Derechos ARCO */}
      <section className="container mx-auto px-6 py-16">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9BBF5F] to-[#4A6D1A]">
              Sus Derechos ARCO
            </span>
          </h2>
          
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-[#9BBF5F]">Limitación de uso de datos</h3>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg text-justify">
              Usted en cualquier momento podrá limitar el uso o divulgación de sus datos personales 
              enviando un correo electrónico a <span className="text-[#9BBF5F]">contacto@sudsolutions.mx</span> indicándonos 
              en el cuerpo del correo su nombre completo y qué dato desea que no sea divulgado.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#9BBF5F]">Ejercicio de derechos ARCO</h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              En términos de la normatividad aplicable, Usted tiene derecho en todo momento a acceder, 
              actualizar, corregir y tener confidencialidad sobre su información personal. También puede 
              pedir que dejemos de enviarle publicidad, ofertas y promociones, suprimir sus datos y 
              oponerse a que usemos sus datos para una o varias finalidades.
            </p>
            <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
              Para ejercer los Derechos ARCO, usted deberá enviarnos solicitud al correo electrónico 
              <span className="text-[#9BBF5F]"> contacto@sudsolutions.mx</span> identificándose con la siguiente información:
            </p>
            <ul className="list-disc pl-6 text-gray-300 text-lg">
              <li className="mb-2">Correo electrónico registrado en la plataforma</li>
              <li className="mb-2">Nombre de usuario o seudónimo registrado</li>
              <li className="mb-2">Número telefónico u otro medio para comunicarle la respuesta</li>
              <li>Descripción de la información sobre la que está tratando de ejercer sus derechos ARCO</li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* Más información */}
      <section className="py-12 bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] border-y border-[#2a2a2a]">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9BBF5F] to-[#4A6D1A]">
                Información Adicional
              </span>
            </h2>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-[#9BBF5F]">Transferencia de datos</h3>
              <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
                Los datos recopilados por la aplicación Ananta se envían de forma cifrada (HTTPS) a nuestros 
                servidores y solo pueden consultarlos la empresa para la que trabaja el usuario y el personal 
                autorizado de Sud Solutions para brindar soporte técnico. Conservamos estos datos mientras la 
                empresa cliente mantenga su cuenta activa o durante el tiempo necesario para cumplir con las 
                finalidades descritas.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg text-justify">
                Sud Solutions puede divulgar su información a las autoridades competentes en términos 
                de la legislación aplicable; cualquier transferencia de sus datos personales sin 
                consentimiento se realizará de acuerdo con el Artículo 36 de la LFPDPPP.
              </p>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-[#9BBF5F]">Cookies y Web Beacons</h3>
              <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
                Hacemos de su conocimiento que contamos con tecnologías electrónicas (cookies y web beacons) 
                que nos permiten recabar datos de su actividad de manera electrónica y simultánea al tiempo 
                que usted accede a nuestras plataformas.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#9BBF5F]">Modificaciones</h3>
              <p className="text-gray-300 leading-relaxed text-lg text-justify">
                El presente aviso de privacidad puede sufrir modificaciones, cambios o actualizaciones 
                por nuevos requerimientos legales, necesidades propias de Sud Solutions, por los cursos 
                o talleres, productos o servicios actuales o futuros que ofrecemos.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Datos de Meta (Facebook, Instagram y WhatsApp) en Ananta ERP: requisito de la revisión de la app «Ananta ERP» en Meta. */}
      <section className="container mx-auto px-6 py-16">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9BBF5F] to-[#4A6D1A]">
              Datos de Facebook, Instagram y WhatsApp en Ananta ERP
            </span>
          </h2>
          <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
            Cuando una empresa conecta su página de Facebook, su cuenta profesional de Instagram, su cuenta
            publicitaria o su número de WhatsApp Business a Ananta ERP, Ananta recibe y guarda, solo para esa empresa:
          </p>
          <ul className="list-disc pl-6 text-gray-300 mb-6 text-lg">
            <li className="mb-2">Los mensajes que sus clientes le envían por Messenger, Instagram Direct y WhatsApp, con el nombre público y el identificador de quien escribe, y las respuestas que la empresa envía desde Ananta.</li>
            <li className="mb-2">Las respuestas de los formularios de sus anuncios (clientes potenciales), para registrarlos como prospectos en su CRM.</li>
            <li className="mb-2">El nombre, la foto y el identificador de sus páginas y cuentas conectadas.</li>
            <li className="mb-2">Las publicaciones que la empresa crea en Ananta para publicar en Facebook e Instagram.</li>
            <li>Los resultados de sus campañas (gasto, impresiones, clics y clientes potenciales) y los anuncios que crea desde Ananta.</li>
          </ul>
          <p className="text-gray-300 mb-4 leading-relaxed text-lg text-justify">
            Estos datos se usan únicamente para que la empresa atienda a sus clientes, dé seguimiento a sus ventas
            y administre sus redes desde Ananta. No se venden ni se comparten con otras empresas. Para operar,
            Ananta usa proveedores de servidores, automatización e inteligencia artificial que procesan los datos
            solo para prestar el servicio.
          </p>
          <p className="text-gray-300 leading-relaxed text-lg text-justify">
            La empresa puede desconectar sus cuentas en cualquier momento desde CRM → Configuración del CRM. Para
            pedir que se borren estos datos, escriba a{" "}
            <a href="mailto:ventas@sudsolutions.mx?subject=Eliminaci%C3%B3n%20de%20datos" className="text-[#9BBF5F] underline">
              ventas@sudsolutions.mx
            </a>{" "}
            con el nombre de su empresa y la página o cuenta conectada; se borran en un máximo de 30 días. Más
            detalles en{" "}
            <a href="/eliminacion-de-datos" className="text-[#9BBF5F] underline">Eliminación de datos</a>.
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default PrivacyPolicy;