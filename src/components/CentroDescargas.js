import React from 'react';
import { Link } from 'react-router-dom';

const CentroDescargas = () => {
  const cardStyle = {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    textAlign: 'center',
    width: '400px',
    color: 'black'
  };

  const buttonStyle = (color) => ({
    display: 'block',
    width: '100%',
    padding: '12px',
    margin: '10px 0',
    borderRadius: '8px',
    border: 'none',
    color: 'white',
    backgroundColor: color,
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
    textDecoration: 'none',
    textAlign: 'center'
  });

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <div style={cardStyle}>
        <h2 style={{ color: '#007bff' }}>Centro de Descargas</h2>
        <p style={{ color: '#666' }}>Haz clic en los botones para obtener tus archivos PDF.</p>
        
        <a 
          href="https://docs.google.com/document/d/1NZlfhSRs4EjfDpiguHcgXGmUkkSGqoH85-gZBXjza7o/export?format=pdf" 
          style={buttonStyle('#007bff')}
        >
          COMANDOS BÁSICOS DE REACT
        </a>

        <a 
          href="/IEEE.pdf" 
          download="IEEE_Marquez_Itzel.pdf"
          style={buttonStyle('#198754')}
        >
          ISO / ESTANDAR IEEE
        </a>

        <a 
          href="/Cuadro Comparativo del desarrollo de software.pdf" 
          download="Requerimientos_Funcionales_NoFuncionales.pdf"
          style={buttonStyle('#212529')}
        >
          REQUERIMIENTOS FUNCIONALES Y NO FUNCIONALES
        </a>

        <a 
          href="/SHA-256.pdf" 
          download="Algoritmo_SHA256_Marquez_Itzel.pdf"
          style={buttonStyle('#212529')}
        >
          CÓDIGO PYTHON ALGORITMO SHA-256
        </a>
        
        <Link to="/" style={buttonStyle('#212529')}>
          REGRESAR AL PROYECTO PRINCIPAL
        </Link>
      </div>
    </div>
  );
};

export default CentroDescargas;