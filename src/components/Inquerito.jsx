import { useState } from 'react';

function Inquerito() {
  // 1. Criar uma "memória" para guardar a banda escolhida
  const [escolha, setEscolha] = useState("");

  // 2. Função que dispara o alerta ao clicar no botão
  const submeter = (event) => {
    event.preventDefault(); // Impede a página de recarregar
    alert("Escolheu a banda: " + escolha);
  };

  return (
    <form onSubmit={submeter} style={{ border: '1px solid #ccc', padding: '20px', width: '300px' }}>
      <fieldset>
        <legend>Banda favorita:</legend>

        {/* Opção 1 */}
        <label>
          <input 
            type="radio" 
            name="banda" 
            value="The Black Mamba" 
            onChange={(e) => setEscolha(e.target.value)} 
          /> The Black Mamba
        </label><br />

        {/* Opção 2 */}
        <label>
          <input 
            type="radio" 
            name="banda" 
            value="Expensive Soul" 
            onChange={(e) => setEscolha(e.target.value)} 
          /> Expensive Soul
        </label><br />

        {/* Opção 3 */}
        <label>
          <input 
            type="radio" 
            name="banda" 
            value="Dead Combo" 
            onChange={(e) => setEscolha(e.target.value)} 
          /> Dead Combo
        </label>
      </fieldset>

      <button type="submit" style={{ marginTop: '10px' }}>Submeter</button>
    </form>
  );
}

export default Inquerito;