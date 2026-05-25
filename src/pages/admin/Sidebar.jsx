import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const navItems = [
  { to: '/admin', icon: '📊', label: 'Dashboard', exact: true },
  { to: '/admin/produtos', icon: '📦', label: 'Produtos' },
  { to: '/admin/categorias', icon: '🏷️', label: 'Categorias' },
  { to: '/admin/usuarios', icon: '👥', label: 'Usuários' },
  { to: '/admin/inscricoes', icon: '📋', label: 'Inscrições' },
  { to: '/admin/homeapi', icon: '🌐', label: 'Home API' },
  { to: '/admin/produto-api', icon: '🛒', label: 'Produto API' },
];

export default function AdminSidebar() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>⚡</span>
        <span>MAX<span className="sidebar-logo-accent">FIT</span></span>
        <span className="sidebar-admin-tag">Admin</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => {
          const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
          return (
            <Link key={item.to} to={item.to} className={`sidebar-link ${active ? 'active' : ''}`}>
              <span className="sidebar-link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">{user?.nome?.[0]?.toUpperCase()}</div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{user?.nome?.split(' ')[0]}</span>
            <span className="sidebar-user-role">Administrador</span>
          </div>
        </div>
        <button className="sidebar-logout" onClick={handleLogout} title="Sair">⏻</button>
      </div>
    </aside>
  );
}
