function Agenda() {
  return (
    <section>
      <h2>Agenda do Evento</h2>
      <table>
        <thead>
          <tr><th>Hora</th><th>Atividade</th><th>Local</th></tr>
        </thead>
        <tbody>
          <tr><td>14:00</td><td>Abertura dos portões</td><td>Entrada principal</td></tr>
          <tr><td>15:00</td><td>Atuação: The Black Mamba</td><td>Palco Principal</td></tr>
          <tr><td>16:30</td><td>Workshop de Guitarra</td><td>Palco Secundário</td></tr>
          <tr><td>18:00</td><td>Debate: O Futuro da Música Portuguesa</td><td>Sala de Conferências</td></tr>
          <tr><td>20:00</td><td>Atuação: Expensive Soul</td><td>Palco Principal</td></tr>
          <tr><td>22:00</td><td>Atuação Surpresa</td><td>Palco Principal</td></tr>
        </tbody>
      </table>
    </section>
  );
}

export default Agenda;