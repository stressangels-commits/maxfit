import { Link, useNavigate } from 'react-router-dom';
import './header.css';

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-logo" onClick={() => navigate('/home')}>
        <span className="logo-icon">⚡</span>
        <span className="logo-text">MAX<span className="logo-accent">FIT</span></span>
      </div>
      <nav className="header-nav">
        <Link to="/home">Home</Link>
        <Link to="/produto">Produtos</Link>
        <Link to="/equipamentos">Equipamentos</Link>
        <Link to="/categoria">Categorias</Link>
        <Link to="/perfil">Perfil</Link>
      </nav>
      <button className="header-btn" onClick={() => navigate('/')}>Sair</button>
    </header>
  );
}

export default Header;
