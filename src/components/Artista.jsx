function Artista(props) {
  return (
    <div className="artista-card"> {}
      <img src={props.imagem} alt={props.nome} />
      <h3>{props.nome}</h3>
      <p><strong>Atuação: {props.data}</strong></p>
      <p>{props.descricao}</p>
    </div>
  );
}
export default Artista;