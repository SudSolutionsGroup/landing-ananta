import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from 'react';
import TagManager from 'react-gtm-module';
import InicioPage from "./pages/InicioPage";
import FuncionalidadesPage from "./pages/FuncionalidadesPage";
import AnantaPage from "./pages/AnantaPage";
import NosotrosPage from "./pages/NosotrosPage";
import DashCamPage from "./pages/DashCamPage";
import GPSPage from "./pages/GPSPage";
import ContactoPage from "./pages/ContactoPage";
import PymesPage from "./pages/PymesPage";
import CompraPage from "./pages/CompraPage";
import LandingPymes from "./pages/LandingPymes";
import PoliticasPage from "./pages/PoliticasPage";
import TerminosPage from "./pages/TerminosPage";
import EliminacionDatosPage from "./pages/EliminacionDatosPage";
import InformacionContactoPage from "./pages/InformacionContactoPage";
import SociosPage from "./pages/SociosPage";
import GuiasPage from "./pages/GuiasPage";
import InstitucionalPage from "./pages/InstitucionalesPage";
import AvisoCookies from "./components/AvisoCookies";
import MetaSeccion from "./components/MetaSeccion";

function TrackPageViews() {
  const location = useLocation();

  useEffect(() => {
    TagManager.dataLayer({
      dataLayer: {
        event: 'pageview',
        pagePath: location.pathname,
      },
    });
  }, [location]);

  return null;
}

function App() {
  return (
    <Router>
      <TrackPageViews />
      <MetaSeccion />
      <AvisoCookies />
      <Routes>
        <Route path="/" element={<InicioPage />} />
        <Route path="/funcionalidades" element={<FuncionalidadesPage />} />
        <Route path="/ananta" element={<AnantaPage />} />
        <Route path="/plataforma-ananta" element={<AnantaPage />} />
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/dashcam" element={<DashCamPage />} />
        <Route path="/gps" element={<GPSPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/erp-empresarial" element={<PymesPage />} />

        <Route path="/soluciones-pymes" element={<LandingPymes />} />
        <Route path="/pymes" element={<LandingPymes />} />
        <Route path="/plan-pymes" element={<LandingPymes />} />

        <Route path="/politicas" element={<PoliticasPage />} />
        <Route path="/terminos" element={<TerminosPage />} />
        <Route path="/eliminacion-de-datos" element={<EliminacionDatosPage />} />
        <Route path="/compra/:id" element={<CompraPage />} />
        <Route path="/gracias/:id" element={<InformacionContactoPage />} />

        <Route path="/socios" element={<SociosPage />} />
        <Route path="/guias-practicas" element={<GuiasPage />} />
        <Route path="/videos-institucionales" element={<InstitucionalPage />} />
      </Routes>
    </Router>
  );
}

export default App;