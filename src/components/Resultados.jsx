import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Resultados() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Lê os votos do armário (uma única vez ao abrir a página)
  const estatisticas = JSON.parse(localStorage.getItem('votos')) || {};
  const escolhaAtual = location.state?.escolha || "Nenhuma";

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>O teu artista favorito:</h2>
      <p><strong>{escolhaAtual}</strong></p>

      <h3>Resultados acumulados:</h3>
      {Object.entries(estatisticas).map(([banda, votos]) => (
        <p key={banda}>{banda}: {votos} votos</p>
      ))}

      <button onClick={() => navigate('/inquerito')}>Voltar</button>
    </div>
  );
}
export default Resultados;