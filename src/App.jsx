import './App.css';
import Header from './components/Header';
import Navbar from './components/Navbar';
import SobreEvento from './components/SobreEvento';
import Noticias from './components/Noticias';
import Agenda from './components/Agenda';
import Galeria from './components/Galeria';
import Contactos from './components/Contactos';
import Footer from './components/Footer';
import Inquerito from './components/Inquerito';

function App() {
  return (
    <>
      <Header />
      <Navbar />

      <article>
        <SobreEvento />
        <Noticias />
        <Galeria />
        <Agenda />
        <Inquerito />
        <Contactos />
      </article>

      <Footer />
    </>
  );
}

export default App;