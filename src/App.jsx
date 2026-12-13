import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Pending from "./pages/Pending.jsx";
import AppLayout from "./components/AppLayout.jsx";
import Home from "./pages/Home.jsx";
import Learn from "./pages/Learn.jsx";
import LearnStage from "./pages/LearnStage.jsx";
import LearnExam from "./pages/LearnExam.jsx";
import Market from "./pages/Market.jsx";
import Profile from "./pages/Profile.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Activity from "./pages/Activity.jsx";
import Admin from "./pages/Admin.jsx";
import AdminInstruments from "./pages/AdminInstruments.jsx";
import Account from "./pages/Account.jsx";
import Legal from "./pages/Legal.jsx";
import Instrument from "./pages/Instrument.jsx";
import Authorize from "./pages/Authorize.jsx";

// Pantalla provisoria para las secciones que todavía no están armadas.
function Placeholder({ title }) {
  return (
    <div style={{ padding: 24 }}>
      {title && <h1 style={{ fontWeight: 400 }}>{title}</h1>}
      <p className="muted">Esta pantalla se arma en el próximo paso.</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />
      <Route path="/pendiente" element={<Pending />} />
      <Route path="/autorizar/:uuid" element={<Authorize />} />
      <Route path="/terminos" element={<Legal page="terminos" />} />
      <Route path="/privacidad" element={<Legal page="privacidad" />} />
      <Route path="/contacto" element={<Legal page="contacto" />} />
      <Route path="/instrumentos/:slug" element={<Instrument />} />

      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="aprender" element={<Learn />} />
        <Route path="aprender/etapa/:n" element={<LearnStage />} />
        <Route path="aprender/examen" element={<LearnExam />} />
        <Route path="mercado" element={<Market />} />
        <Route path="actividad" element={<Activity />} />
        <Route path="portafolio" element={<Portfolio />} />
        <Route path="perfil" element={<Profile />} />
        <Route path="cuenta" element={<Account />} />
        <Route path="admin" element={<Admin />} />
        <Route path="admin/instrumentos" element={<AdminInstruments />} />
      </Route>

      <Route path="*" element={<Placeholder title="Página no encontrada" />} />
    </Routes>
  );
}