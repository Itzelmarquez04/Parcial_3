import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Parcial1 from "./components/Parcial1";
import Parcial2 from "./components/Parcial2";
import Parcial3 from "./components/Parcial3"; // Solo usamos este

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/parcial1" element={<Parcial1 />} />
      <Route path="/parcial2" element={<Parcial2 />} />

      {/* Aquí le decimos que la ruta de Google (/bienvenida) 
          ahora cargue el componente Parcial3 */}
      <Route path="/bienvenida" element={<Parcial3 />} />
    </Routes>
  );
}

export default App;
