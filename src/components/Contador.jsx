import { useState, useEffect } from 'react';

function Contador() {
  const [tempo, setTempo] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0
  });

  useEffect(() => {
    const dataEvento = new Date("2026-06-13T18:00:00").getTime();

    const calcularTempo = () => {
      const agora = new Date().getTime();
      const dif = Math.floor((dataEvento - agora) / 1000);

      if (dif > 0) {
        setTempo({
          dias: Math.floor(dif / (60 * 60 * 24)),
          horas: Math.floor((dif % (60 * 60 * 24)) / (60 * 60)),
          minutos: Math.floor((dif % (60 * 60)) / 60),
          segundos: dif % 60
        });
      }
    };

    const temporizador = setInterval(calcularTempo, 1000);

    calcularTempo();

    return () => clearInterval(temporizador);
  }, []);

  return (
    <div style={{ padding: '20px', backgroundColor: '#f4f4f4', borderRadius: '8px', textAlign: 'center' }}>
      <h3>Contagem Decrescente para o Evento:</h3>
      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
        Faltam {tempo.dias} dias, {tempo.horas}h {tempo.minutos}m {tempo.segundos}s
      </p>
    </div>
  );
}

export default Contador;