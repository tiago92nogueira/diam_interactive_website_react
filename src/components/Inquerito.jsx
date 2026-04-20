import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Inquerito() {
  const [escolha, setEscolha] = useState("");
  const navigate = useNavigate(); // Hook para mudar de página

  const submeter = (e) => {
  e.preventDefault();
  if (!escolha) return alert("Escolha uma banda!");

  // 1. Vai buscar os votos que já existem no computador
  const votosAntigos = JSON.parse(localStorage.getItem('votos')) || {};
  
  // 2. Soma o novo voto aqui mesmo (no clique do botão)
  const novosVotos = {
    ...votosAntigos,
    [escolha]: (votosAntigos[escolha] || 0) + 1
  };

  // 3. Guarda no computador
  localStorage.setItem('votos', JSON.stringify(novosVotos));

  // 4. Vai para a página de resultados (levando apenas a escolha para mostrar)
  navigate('/resultados', { state: { escolha: escolha } });
};

  return (
    <form onSubmit={submeter} className="container-principal">
      <fieldset>
        <legend>Banda favorita:</legend>
        {["The Black Mamba", "Expensive Soul", "Dead Combo"].map((banda) => (
          <label key={banda} style={{ display: 'block' }}>
            <input 
              type="radio" 
              name="banda" 
              value={banda} 
              onChange={(e) => setEscolha(e.target.value)} 
            /> {banda}
          </label>
        ))}
      </fieldset>
      <button type="submit">Submeter</button>
    </form>
  );
}
export default Inquerito;