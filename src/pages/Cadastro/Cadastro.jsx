import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Cadastro.css';

export default function Cadastro() {
  const [form, setForm] = useState({ nome: '', email: '', senha: '', confirmar: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.senha !== form.confirmar) { setError('As senhas não coincidem.'); return; }
    if (form.senha.length < 6) { setError('A senha deve ter pelo menos 6 caracteres.'); return; }
    setLoading(true);
    try {
      const check = await fetch(`http://localhost:3001/usuario?email=${form.email}`);
      const existing = await check.json();
      if (existing.length > 0) { setError('Este email já está cadastrado.'); return; }

      await fetch('http://localhost:3001/usuario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: form.nome, email: form.email, senha: form.senha, nivel_acesso: 'usuario', status: 'ativo' })
      });
      navigate('/');
    } catch {
      setError('Erro ao conectar com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cadastro-page">
      <div className="cadastro-box">
        <Link to="/" className="cadastro-brand">
          <span>⚡</span> MAX<span>FIT</span>
        </Link>
        <h2>Criar conta</h2>
        <p>Junte-se a milhares de atletas</p>

        <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
          <div className="form-field">
            <label>Nome completo</label>
            <input name="nome" placeholder="Seu nome" value={form.nome} required onChange={handle} />
          </div>
          <div className="form-field">
            <label>Email</label>
            <input name="email" type="email" placeholder="seu@email.com" value={form.email} required onChange={handle} />
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Senha</label>
              <input name="senha" type="password" placeholder="••••••••" value={form.senha} required onChange={handle} />
            </div>
            <div className="form-field">
              <label>Confirmar senha</label>
              <input name="confirmar" type="password" placeholder="••••••••" value={form.confirmar} required onChange={handle} />
            </div>
          </div>
          {error && <div className="form-error">{error}</div>}
          <button type="submit" className="btn btn-primary btn-full btn-lg" style={{ marginTop: 8 }} disabled={loading}>
            {loading ? 'Criando conta...' : 'Criar conta'}
          </button>
        </form>

        <p className="cadastro-login-link">
          Já tem uma conta? <Link to="/">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
