import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li><Link to="/">Página Principal</Link></li>
        <li><Link to="/galeria">Galeria</Link></li>
        <li><Link to="/inquerito">Inquérito</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;