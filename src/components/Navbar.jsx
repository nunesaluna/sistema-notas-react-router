import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="menu-fixo">
      <div className="logo">🎓 EduGestão</div>
      <ul>
        <li><Link to="/">Início</Link></li>
        <li><Link to="/notas">Gerenciar Notas</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;