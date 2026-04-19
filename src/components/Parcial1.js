import React from "react";
import { Link } from "react-router-dom";

const Parcial1 = () => {
  const containerStyle = {
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: "center",
    color: "#23272f",
    backgroundColor: "#ffffff", // Fondo blanco como el Parcial 2
    minHeight: "100vh",
  };

  const blueBtnStyle = {
    display: "inline-block",
    padding: "12px 35px",
    border: "1px solid #007bff",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#007bff",
    fontSize: "1rem",
    backgroundColor: "white",
    cursor: "pointer",
    fontWeight: "bold",
    marginBottom: "15px",
    width: "280px",
    transition: "all 0.3s ease",
  };

  const hrStyle = {
    border: "0",
    borderTop: "1px solid #eee",
    margin: "40px auto",
    maxWidth: "800px",
  };

  return (
    <div style={containerStyle}>
      <h1
        style={{
          fontSize: "2.5rem",
          marginBottom: "10px",
          textTransform: "uppercase",
        }}
      >
        Documentación Parcial 1
      </h1>
      <h2 style={{ fontSize: "1.5rem", color: "#666", marginBottom: "40px" }}>
        Centro de Descargas de Archivos
      </h2>

      <hr style={hrStyle} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <a href="/docs/ERS_Itzel.pdf" target="_blank" style={blueBtnStyle}>
          ---- DESCARGAR ERS ----
        </a>
        <a href="/docs/Diagramas_UML.pdf" target="_blank" style={blueBtnStyle}>
          ---- DIAGRAMAS UML ----
        </a>
        <a href="/docs/Prototipo.pdf" target="_blank" style={blueBtnStyle}>
          ---- PROTOTIPO DE INTERFAZ ----
        </a>
      </div>

      <hr style={hrStyle} />

      {/* Botón para volver al menú principal */}
      <Link
        to="/"
        style={{
          ...blueBtnStyle,
          backgroundColor: "#007bff",
          color: "white",
          marginTop: "20px",
        }}
      >
        ---- REGRESAR MENÚ PRINCIPAL ----
      </Link>

      <footer style={{ marginTop: "50px" }}>
        <p style={{ fontStyle: "italic", color: "#888" }}>
          "Florece a tu propio ritmo, la vida no tiene prisa."
        </p>
        <h3 style={{ fontSize: "1.2rem", marginTop: "10px" }}>
          Alumno: Marquez Vazquez Itzel Naomi
        </h3>
      </footer>
    </div>
  );
};

export default Parcial1;
