import Artista from './Artista'; 
import dadosArtistas from '../artistas.json'; 

function Galeria() {
  return (
    <section>
      <h2>Galeria de Artistas</h2>
      
      <div className="galeria-container">
        
        {dadosArtistas.map((artista, index) => (
          <Artista 
            key={index}
            nome={artista.nome}
            imagem={artista.imagem}
            data={artista.data}
            descricao={artista.descricao}
          />
        ))}

      </div> 
      
    </section>
  );
}

export default Galeria;