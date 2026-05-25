import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function PersonalHome() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div style={{ padding: 40 }}>
      <h1>Bem-vindo, <span style={{ color: 'var(--g)' }}>{user?.nome}</span>!</h1>
      <p>Área do Personal Trainer</p>
      <button className="btn btn-secondary" onClick={handleLogout} style={{ marginTop: 24 }}>Sair</button>
    </div>
  );
}
