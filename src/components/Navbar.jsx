import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="menu-fixo">
      <div className="logo">EduGestão</div>
      <ul>
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Início
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/notas" 
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Gerenciar Notas
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
