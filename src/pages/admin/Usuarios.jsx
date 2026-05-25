import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const empty = { nome: '', email: '', senha: '', nivel_acesso: 'usuario', status: 'ativo' };

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [busca, setBusca] = useState('');
  const [toast, setToast] = useState('');

  const { user: currentUser } = useAuth();

  const load = () => fetch('http://localhost:3001/usuario').then(r => r.json()).then(setUsuarios).catch(() => {});
  useEffect(() => { load(); }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };
  const openNew = () => { setForm(empty); setEditId(null); setModal(true); };
  const openEdit = (u) => { setForm({ nome: u.nome, email: u.email, senha: u.senha, nivel_acesso: u.nivel_acesso, status: u.status }); setEditId(u.id); setModal(true); };
  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleImg = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm(p => ({ ...p, imagem: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editId ? `http://localhost:3001/usuario/${editId}` : 'http://localhost:3001/usuario';
    const method = editId ? 'PUT' : 'POST';
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    load(); setModal(false);
    showToast(editId ? 'Usuário atualizado!' : 'Usuário cadastrado!');
  };

  const toggleAdmin = async (u) => {
    if (u.id === currentUser?.id) {
      showToast('Você não pode alterar seu próprio nível de acesso.');
      return;
    }
    const novoNivel = u.nivel_acesso === 'admin' ? 'usuario' : 'admin';
    const acao = novoNivel === 'admin' ? 'promover' : 'rebaixar';
    if (!confirm(`Deseja ${acao} "${u.nome}" ${novoNivel === 'admin' ? 'a Admin' : 'para Usuário'}?`)) return;
    await fetch(`http://localhost:3001/usuario/${u.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nivel_acesso: novoNivel }),
    });
    load();
    showToast(`"${u.nome}" agora é ${novoNivel === 'admin' ? 'Administrador' : 'Usuário'}.`);
  };

  const handleDelete = async (id, nome) => {
    if (!confirm(`Deletar usuário "${nome}"?`)) return;
    await fetch(`http://localhost:3001/usuario/${id}`, { method: 'DELETE' });
    load(); showToast('Usuário removido.');
  };

  const filtrados = usuarios.filter(u =>
    u.nome?.toLowerCase().includes(busca.toLowerCase()) ||
    u.email?.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Gerenciar <span>Usuários</span></h1>
          <p>{usuarios.length} usuário(s) cadastrado(s)</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Novo Usuário</button>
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
            <tr><th>Usuário</th><th>Email</th><th>Nível</th><th>Status</th><th>Ações</th></tr>
          </thead>
          <tbody>
            {filtrados.length === 0 ? (
              <tr><td colSpan={5}><div className="empty-state"><div className="empty-icon">👥</div><p>Nenhum usuário encontrado.</p></div></td></tr>
            ) : filtrados.map(u => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, background: 'var(--g3)', border: '1px solid var(--gborder)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, color: 'var(--g)', flexShrink: 0, overflow: 'hidden' }}>
                      {u.imagem ? <img src={u.imagem} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : u.nome?.[0]?.toUpperCase()}
                    </div>
                    <span style={{ color: 'var(--t1)', fontWeight: 600, fontSize: '0.875rem' }}>{u.nome}</span>
                  </div>
                </td>
                <td>{u.email}</td>
                <td><span className={`badge ${u.nivel_acesso === 'admin' ? 'badge-yellow' : u.nivel_acesso === 'personal' ? 'badge-blue' : 'badge-green'}`}>{u.nivel_acesso}</span></td>
                <td><span className={`badge ${u.status === 'ativo' ? 'badge-green' : 'badge-red'}`}>{u.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(u)}>Editar</button>
                    <button
                      className="btn btn-sm"
                      style={u.nivel_acesso === 'admin'
                        ? { background: 'rgba(255,193,7,0.1)', color: 'var(--yellow)', border: '1px solid rgba(255,193,7,0.25)' }
                        : { background: 'var(--g3)', color: 'var(--g)', border: '1px solid var(--gborder)' }
                      }
                      onClick={() => toggleAdmin(u)}
                      disabled={u.id === currentUser?.id}
                      title={u.id === currentUser?.id ? 'Não é possível alterar seu próprio nível' : u.nivel_acesso === 'admin' ? 'Remover Admin' : 'Tornar Admin'}
                    >
                      {u.nivel_acesso === 'admin' ? '⬇ Remover Admin' : '⬆ Tornar Admin'}
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id, u.nome)}>Deletar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h3>{editId ? 'Editar Usuário' : 'Novo Usuário'}</h3>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-field"><label>Nome</label><input name="nome" value={form.nome} onChange={handle} required /></div>
              <div className="form-field"><label>Email</label><input name="email" type="email" value={form.email} onChange={handle} required /></div>
              <div className="form-field"><label>Senha</label><input name="senha" type="password" value={form.senha} onChange={handle} required={!editId} placeholder={editId ? 'Deixe em branco para manter' : ''} /></div>
              <div className="form-row">
                <div className="form-field">
                  <label>Nível de Acesso</label>
                  <select name="nivel_acesso" value={form.nivel_acesso} onChange={handle}>
                    <option value="usuario">Usuário</option>
                    <option value="personal">Personal</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>Status</label>
                  <select name="status" value={form.status} onChange={handle}>
                    <option value="ativo">Ativo</option>
                    <option value="inativo">Inativo</option>
                  </select>
                </div>
              </div>
              <div className="form-field"><label>Foto de Perfil</label><input type="file" accept="image/*" onChange={handleImg} /></div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModal(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">{editId ? 'Atualizar' : 'Cadastrar'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
