import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';

export default function Dashboard() {
  const [stats, setStats] = useState({ usuarios: 0, produtos: 0, inscricoes: 0, renda: 0 });
  const [inscricoes, setInscricoes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const precos = { basic: 89.90, pro: 149.90, elite: 249.90 };

    Promise.all([
      fetch('http://localhost:3001/usuario').then(r => r.json()),
      fetch('http://localhost:3001/produto').then(r => r.json()),
      fetch('http://localhost:3001/Generico').then(r => r.json()),
    ]).then(([u, p, i]) => {
      const renda = i.reduce((acc, ins) => acc + (precos[ins.plano] || 0), 0);
      setStats({ usuarios: u.length, produtos: p.length, inscricoes: i.length, renda });
      setInscricoes(i.slice(-5).reverse());
      setUsuarios(u.slice(-5).reverse());
    }).catch(() => {});
  }, []);

  const statCards = [
    { icon: '💰', label: 'Receita Mensal', value: `R$ ${stats.renda.toFixed(2)}`, green: true, sub: 'Total de assinaturas ativas' },
    { icon: '👥', label: 'Usuários', value: stats.usuarios, sub: 'Cadastrados na plataforma' },
    { icon: '📦', label: 'Produtos', value: stats.produtos, sub: 'Disponíveis na loja' },
    { icon: '📋', label: 'Inscrições', value: stats.inscricoes, sub: 'Formulários recebidos' },
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Dashboard <span>Admin</span></h1>
          <p>Bem-vindo de volta, {user?.nome?.split(' ')[0]}. Aqui está o resumo do dia.</p>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="dash-stats-grid">
        {statCards.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-value ${s.green ? 'green' : ''}`}>{s.value}</div>
            <div className="stat-change">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="dash-grid">
        {/* ÚLTIMAS INSCRIÇÕES */}
        <div className="card">
          <div className="dash-card-header">
            <h3>Últimas Inscrições</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/inscricoes')}>Ver todas →</button>
          </div>
          {inscricoes.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">📋</div><p>Nenhuma inscrição ainda.</p></div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Nome</th><th>Plano</th><th>Email</th></tr></thead>
                <tbody>
                  {inscricoes.map((i, idx) => (
                    <tr key={idx}>
                      <td style={{ color: 'var(--t1)', fontWeight: 500 }}>{i.nomeCompleto || '—'}</td>
                      <td><span className={`badge ${i.plano === 'elite' ? 'badge-yellow' : i.plano === 'pro' ? 'badge-green' : 'badge-blue'}`}>{i.plano || '—'}</span></td>
                      <td>{i.email || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ÚLTIMOS USUÁRIOS */}
        <div className="card">
          <div className="dash-card-header">
            <h3>Últimos Usuários</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/usuarios')}>Ver todos →</button>
          </div>
          {usuarios.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">👥</div><p>Nenhum usuário ainda.</p></div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Nome</th><th>Email</th><th>Nível</th></tr></thead>
                <tbody>
                  {usuarios.map(u => (
                    <tr key={u.id}>
                      <td style={{ color: 'var(--t1)', fontWeight: 500 }}>{u.nome}</td>
                      <td>{u.email}</td>
                      <td><span className={`badge ${u.nivel_acesso === 'admin' ? 'badge-yellow' : 'badge-green'}`}>{u.nivel_acesso}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* ATALHOS */}
      <div className="dash-shortcuts">
        <h3>Ações Rápidas</h3>
        <div className="dash-shortcuts-grid">
          {[
            { icon: '📦', label: 'Novo Produto', to: '/admin/produtos' },
            { icon: '🏷️', label: 'Nova Categoria', to: '/admin/categorias' },
            { icon: '👤', label: 'Novo Usuário', to: '/admin/usuarios' },
            { icon: '📋', label: 'Ver Inscrições', to: '/admin/inscricoes' },
          ].map(s => (
            <button key={s.label} className="shortcut-btn" onClick={() => navigate(s.to)}>
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
