//npm install react-hook-form
//npm install axios
//npm install json-server
//npm install -g json-server
 
//Comandos de inicialização
//npx json-server --watch db.json --port 3001
//npm run dev

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/usuario');
      const data = await res.json();
      const user = data.find(u => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha);
      if (!user) { setError('Email ou senha inválidos.'); return; }
      login(user);
      if (user.nivel_acesso === 'admin') navigate('/admin');
      else if (user.nivel_acesso === 'personal') navigate('/personal');
      else navigate('/home');
    } catch {
      setError('Erro ao conectar com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <span className="brand-bolt">⚡</span>
          <span className="brand-text">MAX<span>FIT</span></span>
        </div>
        <h1>Eleve seu<br /><span>desempenho</span></h1>
        <p>A plataforma premium para quem leva o treino a sério. Equipamentos, suplementos e planos de academia em um só lugar.</p>
        <div className="login-pills">
          <span>🏋️ Equipamentos Pro</span>
          <span>💊 Suplementação</span>
          <span>📋 Planos Personalizados</span>
        </div>
        <div className="login-stats">
          <div><strong>15K+</strong><small>Clientes</small></div>
          <div><strong>500+</strong><small>Produtos</small></div>
          <div><strong>98%</strong><small>Satisfação</small></div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-box">
          <div className="login-box-header">
            <h2>Bem-vindo de volta</h2>
            <p>Entre na sua conta para continuar</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label>Email</label>
              <input type="text" placeholder="seu@email.com" value={email} required onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="form-field">
              <label>Senha</label>
              <input type="password" placeholder="••••••••" value={senha} required onChange={e => setSenha(e.target.value)} />
            </div>
            {error && <div className="form-error">{error}</div>}
            <button type="submit" className="btn btn-primary btn-full btn-lg" style={{ marginTop: 8 }} disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <p className="login-register-link">
            Não tem uma conta? <Link to="/cadastro">Cadastre-se grátis</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
