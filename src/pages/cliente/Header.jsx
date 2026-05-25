import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const links = [
  { to: '/home', label: 'Início' },
  { to: '/loja', label: 'Loja' },
  { to: '/planos', label: 'Planos' },
  { to: '/inscricao', label: 'Inscrição' },
];

export default function ClienteHeader() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <header className="c-header">
      <div className="c-header-inner">
        <Link to="/home" className="c-logo">
          <span>⚡</span>MAX<span className="c-logo-accent">FIT</span>
        </Link>

        <nav className="c-nav">
          {links.map(l => (
            <Link key={l.to} to={l.to} className={`c-nav-link ${pathname === l.to ? 'active' : ''}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="c-header-right">
          <span className="c-user-name">Olá, {user?.nome?.split(' ')[0]}</span>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Sair</button>
        </div>
      </div>
    </header>
  );
}
