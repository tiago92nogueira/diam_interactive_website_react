import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css'; // Ou o nome exato do teu ficheiro CSS
import Resultados from './components/Resultados';
import SobreEvento from './components/SobreEvento';
import Noticias from './components/Noticias';
import Galeria from './components/Galeria';
import Inquerito from './components/Inquerito';
import Contador from './components/Contador';

function App() {
  return (
    <Router>
      {/* Estes ficam fora das Routes para aparecerem sempre */}
      <Header />
      <Navbar />

      <main className="container-principal">
        <Routes>
          {/* Homepage: mostra o Sobre e as Notícias */}
          <Route path="/" element={
            <>
              <SobreEvento />
              <Contador />
              <Noticias />
            </>
          } />
          
          {/* Página da Galeria */}
          <Route path="/galeria" element={<Galeria />} />
          
          {/* Página do Inquérito */}
          <Route path="/inquerito" element={<Inquerito />} />
          <Route path="/resultados" element={<Resultados />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;