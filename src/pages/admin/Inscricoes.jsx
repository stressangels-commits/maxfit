import { useEffect, useState } from 'react';
import './admin.css';

const planoBadge = { basic: 'badge-blue', pro: 'badge-green', elite: 'badge-yellow' };

export default function AdminInscricoes() {
  const [inscricoes, setInscricoes] = useState([]);
  const [selecionado, setSelecionado] = useState(null);
  const [busca, setBusca] = useState('');
  const [toast, setToast] = useState('');

  const load = () => fetch('http://localhost:3001/Generico').then(r => r.json()).then(setInscricoes).catch(() => {});
  useEffect(() => { load(); }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const handleDelete = async (id) => {
    if (!confirm('Remover esta inscrição?')) return;
    await fetch(`http://localhost:3001/Generico/${id}`, { method: 'DELETE' });
    setSelecionado(null); load(); showToast('Inscrição removida.');
  };

  const filtrados = inscricoes.filter(i =>
    i.nomeCompleto?.toLowerCase().includes(busca.toLowerCase()) ||
    i.email?.toLowerCase().includes(busca.toLowerCase())
  );

  const precos = { basic: 89.90, pro: 149.90, elite: 249.90 };
  const receitaTotal = inscricoes.reduce((acc, i) => acc + (precos[i.plano] || 0), 0);

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Inscrições <span>Academia</span></h1>
          <p>{inscricoes.length} inscrição(ões) recebida(s)</p>
        </div>
      </div>

      {/* RESUMO */}
      <div className="inscricoes-stats">
        {[
          { label: 'Total', value: inscricoes.length, badge: 'badge-blue' },
          { label: 'Plano Basic', value: inscricoes.filter(i => i.plano === 'basic').length, badge: 'badge-blue' },
          { label: 'Plano Pro', value: inscricoes.filter(i => i.plano === 'pro').length, badge: 'badge-green' },
          { label: 'Plano Elite', value: inscricoes.filter(i => i.plano === 'elite').length, badge: 'badge-yellow' },
          { label: 'Receita Estimada', value: `R$ ${receitaTotal.toFixed(2)}`, badge: 'badge-green', big: true },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className={`stat-value ${s.big ? 'green' : ''}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 20 }}>
        <div className="search-bar" style={{ maxWidth: 360 }}>
          <span className="search-icon">🔍</span>
          <input placeholder="Buscar por nome ou email..." value={busca} onChange={e => setBusca(e.target.value)} />
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Nome</th><th>Email</th><th>Plano</th><th>Gênero</th><th>Objetivos</th><th>Ações</th></tr>
          </thead>
          <tbody>
            {filtrados.length === 0 ? (
              <tr><td colSpan={6}><div className="empty-state"><div className="empty-icon">📋</div><p>Nenhuma inscrição encontrada.</p></div></td></tr>
            ) : filtrados.map((i, idx) => (
              <tr key={idx}>
                <td style={{ color: 'var(--t1)', fontWeight: 600 }}>{i.nomeCompleto || '—'}</td>
                <td>{i.email || '—'}</td>
                <td><span className={`badge ${planoBadge[i.plano] || 'badge-blue'}`}>{i.plano || '—'}</span></td>
                <td>{i.genero || '—'}</td>
                <td style={{ maxWidth: 180 }}>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {(i.objetivos || []).map(o => <span key={o} className="badge badge-blue">{o}</span>)}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => setSelecionado(i)}>Ver</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(i.id)}>Deletar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL DETALHES */}
      {selecionado && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setSelecionado(null)}>
          <div className="modal" style={{ maxWidth: 560 }}>
            <div className="modal-header">
              <h3>Detalhes da Inscrição</h3>
              <button className="modal-close" onClick={() => setSelecionado(null)}>✕</button>
            </div>
            <div className="inscricao-detail">
              {[
                ['Nome', selecionado.nomeCompleto],
                ['Email', selecionado.email],
                ['Telefone', selecionado.telefone],
                ['CPF', selecionado.cpf],
                ['Data de Nascimento', selecionado.dataNascimento],
                ['Gênero', selecionado.genero],
                ['Plano', selecionado.plano],
                ['Contato Emergência', selecionado.contatoEmergencia],
                ['Tel. Emergência', selecionado.telefoneEmergencia],
                ['Condição Médica', selecionado.condicaoMedica],
                ['Descrição Condição', selecionado.descricaoCondicao],
                ['Objetivos', (selecionado.objetivos || []).join(', ')],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="detail-row">
                  <span className="detail-key">{k}</span>
                  <span className="detail-val">{v}</span>
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button className="btn btn-danger" onClick={() => handleDelete(selecionado.id)}>Deletar Inscrição</button>
              <button className="btn btn-secondary" onClick={() => setSelecionado(null)}>Fechar</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
