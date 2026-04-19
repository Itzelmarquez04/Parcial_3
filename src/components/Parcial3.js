import React from "react";
import { useNavigate } from "react-router-dom";

const Parcial3 = () => {
  const navigate = useNavigate(); // Esta es la herramienta para cambiar de página

  // Esta función es la que hace que el botón de cerrar sesión funcione
  const handleSignOut = () => {
    navigate("/"); // Te manda directo al Login
  };

  const buttonStyle = {
    backgroundColor: "white",
    color: "black",
    border: "none",
    padding: "10px 20px",
    margin: "10px",
    width: "400px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "0.9rem",
    textTransform: "uppercase",
    fontFamily: "monospace",
  };

  return (
    <div
      style={{
        backgroundColor: "#24292e",
        color: "white",
        minHeight: "100vh",
        textAlign: "center",
        paddingTop: "50px",
        fontFamily: "sans-serif",
      }}
    >
      <img
        src="/t.jpg"
        alt="Perfil"
        style={{
          width: "200px",
          height: "250px",
          objectFit: "cover",
          marginBottom: "20px",
          borderRadius: "8px",
        }}
      />

      <h1>Bienvenido(a), Itzel Marquez</h1>
      <h2>EVALUACIÓN PARCIAL 3</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Botón ERS */}
        <button
          style={buttonStyle}
          onClick={() => window.open("/ERS_Proyecto.pdf", "_blank")}
        >
          DESCARGAR DOCUMENTO ERS DEL PROYECTO
        </button>

        {/* Botón JIRA */}
        <button
          style={buttonStyle}
          onClick={() =>
            window.open(
              "https://ingreyeslara.atlassian.net/jira/software/projects/DOC/boards/557/backlog",
              "_blank",
            )
          }
        >
          TABLERO JIRA PROYECTO SIBA
        </button>

        {/* BOTÓN CERRAR SESIÓN */}
        <button
          onClick={handleSignOut}
          style={{
            ...buttonStyle,
            backgroundColor: "#f85149",
            color: "white",
            marginTop: "20px",
          }}
        >
          CERRAR SESIÓN PARCIAL 3
        </button>
      </div>
    </div>
  );
};

export default Parcial3;
