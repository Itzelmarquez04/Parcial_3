import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    /* global google */
    const handleCallbackResponse = (response) => {
      // Si el login es exitoso, imprimimos el token en consola para verificar
      console.log("Acceso concedido por Google");

      // Saltamos a la pantalla del Parcial 3
      navigate("/bienvenida");
    };

    google.accounts.id.initialize({
      // Este es el ID que aparece en tu captura de pantalla de Google Cloud
      client_id:
        "307716707769-sn97h638ln17evc55ordntrco0qgnldr.apps.googleusercontent.com",
      callback: handleCallbackResponse,
    });

    // Dibujamos el botón en el div con id "signInDiv"
    google.accounts.id.renderButton(document.getElementById("signInDiv"), {
      theme: "outline",
      size: "large",
      shape: "pill",
    });
  }, [navigate]);

  const linkStyle = {
    color: "#58a6ff",
    display: "block",
    margin: "15px",
    fontWeight: "bold",
    textDecoration: "underline",
    fontSize: "1.2rem",
    cursor: "pointer",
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
      {/* Tu foto de perfil */}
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

      <h2>ANÁLISIS Y DISEÑO DE SOFTWARE</h2>
      <h3>Alumno(a): Marquez Vazquez Itzel Naomi</h3>

      <div style={{ marginBottom: "30px" }}>
        <a
          href="https://www.linkedin.com/in/itzel-marquez-8027803a4/"
          target="_blank"
          rel="noreferrer"
          style={linkStyle}
        >
          LINKED IN DE MI PROFILE
        </a>
        <Link to="/parcial1" style={linkStyle}>
          DOCUMENTACION PARCIAL 1
        </Link>
        <Link to="/parcial2" style={linkStyle}>
          DOCUMENTACION PARCIAL 2
        </Link>
      </div>

      {/* Aquí es donde Google pondrá el botón automáticamente */}
      <div
        id="signInDiv"
        style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}
      ></div>
    </div>
  );
};

export default Login;
