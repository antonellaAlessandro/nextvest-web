import { useOutletContext } from "react-router-dom";
import Dashboard from "./Dashboard.jsx";
import Learn from "./Learn.jsx";

// Inicio: mientras el chico no esté habilitado para operar, ve su ruta de
// aprendizaje. Después ve el resumen de siempre. Si no se pudo leer el estado
// de la ruta, se muestra el resumen (el servidor igual bloquea operar).
export default function Home() {
  const { learning } = useOutletContext();
  if (learning && !learning.enabled) return <Learn />;
  return <Dashboard />;
}
