import React, { useState } from "react";
import { Link } from "react-router-dom";

// IMPORTACIONES (Asegúrate de que los nombres coincidan con tus archivos en assets)
import imgCascada from "../assets/cascada.jpeg";
import imgModeloV from "../assets/modeloV.jpeg";
import imgAgiles from "../assets/metodosAgiles.jpeg";
import imgScrum from "../assets/scrum.jpeg";
import imgKanban from "../assets/kanban.jpeg";
import imgXP from "../assets/xp.jpeg";
import imgHibridas from "../assets/hibridasymodernas.jpeg";

const Parcial2 = () => {
  const [metodologiaSeleccionada, setMetodologiaSeleccionada] = useState(null);

  const containerStyle = {
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: "center",
    color: "#23272f",
    backgroundColor: "#ffffff",
    minHeight: "100vh",
  };

  // --- ESTILOS DEL MODAL (VENTANA FLOTANTE) ---
  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalStyle = {
    backgroundColor: "white",
    borderRadius: "10px",
    width: "700px",
    maxWidth: "90%",
    position: "relative",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
    overflow: "hidden",
  };

  // --- ESTILO BOTONES AZULES (GUIONES) ---
  const blueBtnStyle = {
    display: "inline-block",
    padding: "10px 30px",
    border: "1px solid #007bff",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#007bff",
    fontSize: "1rem",
    backgroundColor: "white",
    cursor: "pointer",
  };

  const hrStyle = {
    border: "0",
    borderTop: "1px solid #ddd",
    margin: "40px 0",
  };

  return (
    <div style={containerStyle}>
      {/* SECCIÓN TÍTULOS (Imagen 936b98) */}
      <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
        METODOLOGÍAS DE DESARROLLO DE SW
      </h1>
      <h2 style={{ fontSize: "1.8rem", marginBottom: "20px" }}>
        ¿Qué es una metodología de desarrollo de software?
      </h2>
      <p
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          fontSize: "1.1rem",
          lineHeight: "1.4",
        }}
      >
        Las metodologías de desarrollo de software son un conjunto de técnicas y
        métodos organizativos que se aplican para diseñar soluciones de software
        informático. El objetivo de las distintas metodologías es el de intentar
        organizar los equipos de trabajo para que estos desarrollen las
        funciones de un programa de la mejor manera posible.
      </p>

      <h2 style={{ fontSize: "2.2rem", marginTop: "40px" }}>
        TIPOS DE METODOLOGÍAS
      </h2>

      <hr style={hrStyle} />

      {/* CUADRÍCULA DE BOTONES (Imagen 936039) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "40px",
        }}
      >
        <button
          onClick={() =>
            setMetodologiaSeleccionada({
              img: imgCascada,
              titulo: "Vista de Cascada",
            })
          }
          style={{
            padding: "12px 35px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          CASCADA
        </button>
        <button
          onClick={() =>
            setMetodologiaSeleccionada({
              img: imgModeloV,
              titulo: "Vista de Modelo V",
            })
          }
          style={{
            padding: "12px 35px",
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          MODELO V
        </button>
        <button
          onClick={() =>
            setMetodologiaSeleccionada({
              img: imgAgiles,
              titulo: "Vista de Ágiles",
            })
          }
          style={{
            padding: "12px 35px",
            backgroundColor: "#198754",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          ÁGILES
        </button>
        <button
          onClick={() =>
            setMetodologiaSeleccionada({
              img: imgScrum,
              titulo: "Vista de Scrum",
            })
          }
          style={{
            padding: "12px 35px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          SCRUM
        </button>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "40px",
        }}
      >
        <button
          onClick={() =>
            setMetodologiaSeleccionada({
              img: imgKanban,
              titulo: "Vista de Kanban",
            })
          }
          style={{
            padding: "12px 35px",
            backgroundColor: "#ffc107",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          KANBAN
        </button>
        <button
          onClick={() =>
            setMetodologiaSeleccionada({ img: imgXP, titulo: "Vista de XP" })
          }
          style={{
            padding: "12px 35px",
            backgroundColor: "#0dcaf0",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          XP
        </button>
        <button
          onClick={() =>
            setMetodologiaSeleccionada({
              img: imgHibridas,
              titulo: "Vista de Híbridas",
            })
          }
          style={{
            padding: "12px 35px",
            backgroundColor: "#212529",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          HÍBRIDAS
        </button>
      </div>

      <hr style={hrStyle} />

      {/* LINK JIRA (Imagen 93729a) */}
      <h2 style={{ fontSize: "1.8rem", marginBottom: "20px" }}>
        LINK A TABLERO DE TRABAJO
      </h2>
      <a
        href="https://ingreyeslara.atlassian.net/jira/software/projects/VR/boards/213"
        target="_blank"
        rel="noreferrer"
        style={blueBtnStyle}
      >
        ---- JIRA ----
      </a>

      <hr style={hrStyle} />

      {/* BOTÓN REGRESAR (Imagen 936017) */}
      <Link to="/" style={blueBtnStyle}>
        ---- REGRESAR MENÚ PRINCIPAL ----
      </Link>

      {/* SECCIÓN FINAL (Imagen 936017) */}
      <h2 style={{ fontSize: "1.8rem", marginTop: "40px" }}>
        Florece a tu propio ritmo, la vida no tiene prisa.
      </h2>
      <h2 style={{ fontSize: "1.8rem", margin: "20px 0" }}>
        Alumno: Marquez Vazquez Itzel Naomi
      </h2>

      <hr style={hrStyle} />

      {/* --- VENTANA FLOTANTE (MODAL - Imagen 937315) --- */}
      {metodologiaSeleccionada && (
        <div
          style={overlayStyle}
          onClick={() => setMetodologiaSeleccionada(null)}
        >
          <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "15px 20px",
                borderBottom: "1px solid #eee",
              }}
            >
              <span style={{ fontSize: "1.2rem", fontWeight: "500" }}>
                {metodologiaSeleccionada.titulo}
              </span>
              <button
                onClick={() => setMetodologiaSeleccionada(null)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.8rem",
                  cursor: "pointer",
                  color: "#999",
                }}
              >
                ×
              </button>
            </div>
            <div style={{ padding: "20px" }}>
              <img
                src={metodologiaSeleccionada.img}
                alt="metodologia"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Parcial2;
