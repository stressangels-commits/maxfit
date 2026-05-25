import { useEffect, useState } from 'react';

const empty = { nome: '', descricao: '', precovenda: '', categoria_id: '', imagem: '', status: 'Ativo' };

export default function AdminProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [busca, setBusca] = useState('');
  const [toast, setToast] = useState('');

  const load = () => {
    fetch('http://localhost:3001/produto').then(r => r.json()).then(setProdutos).catch(() => {});
    fetch('http://localhost:3001/categoria').then(r => r.json()).then(setCategorias).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const openNew = () => { setForm(empty); setEditId(null); setModal(true); };
  const openEdit = (p) => { setForm({ nome: p.nome, descricao: p.descricao, precovenda: p.precovenda, categoria_id: p.categoria_id || '', imagem: p.imagem || '', status: p.status || 'Ativo' }); setEditId(p.id); setModal(true); };

  const handle = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
  };

  const handleImg = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm(p => ({ ...p, imagem: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editId ? `http://localhost:3001/produto/${editId}` : 'http://localhost:3001/produto';
    const method = editId ? 'PUT' : 'POST';
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    load(); setModal(false);
    showToast(editId ? 'Produto atualizado!' : 'Produto cadastrado!');
  };

  const handleDelete = async (id, nome) => {
    if (!confirm(`Deletar "${nome}"?`)) return;
    await fetch(`http://localhost:3001/produto/${id}`, { method: 'DELETE' });
    load(); showToast('Produto removido.');
  };

  const filtrados = produtos.filter(p => p.nome?.toLowerCase().includes(busca.toLowerCase()));

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Gerenciar <span>Produtos</span></h1>
          <p>{produtos.length} produto(s) cadastrado(s)</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Novo Produto</button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div className="search-bar" style={{ maxWidth: 360 }}>
          <span className="search-icon">🔍</span>
          <input placeholder="Buscar produto..." value={busca} onChange={e => setBusca(e.target.value)} />
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Status</th><th>Ações</th></tr>
          </thead>
          <tbody>
            {filtrados.length === 0 ? (
              <tr><td colSpan={5}><div className="empty-state"><div className="empty-icon">📦</div><p>Nenhum produto encontrado.</p></div></td></tr>
            ) : filtrados.map(p => (
              <tr key={p.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, background: 'var(--bg3)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', overflow: 'hidden', flexShrink: 0 }}>
                      {p.imagem ? <img src={p.imagem} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '📦'}
                    </div>
                    <div>
                      <div style={{ color: 'var(--t1)', fontWeight: 600, fontSize: '0.875rem' }}>{p.nome}</div>
                      <div style={{ color: 'var(--t3)', fontSize: '0.78rem' }}>{p.descricao?.slice(0, 40)}{p.descricao?.length > 40 ? '...' : ''}</div>
                    </div>
                  </div>
                </td>
                <td>{categorias.find(c => String(c.id) === String(p.categoria_id))?.nome || '—'}</td>
                <td style={{ color: 'var(--g)', fontWeight: 700 }}>R$ {Number(p.precovenda).toFixed(2)}</td>
                <td><span className={`badge ${p.status === 'Ativo' ? 'badge-green' : 'badge-red'}`}>{p.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(p)}>Editar</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id, p.nome)}>Deletar</button>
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
              <h3>{editId ? 'Editar Produto' : 'Novo Produto'}</h3>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-field"><label>Nome</label><input name="nome" value={form.nome} onChange={handle} required /></div>
              <div className="form-field"><label>Descrição</label><textarea name="descricao" value={form.descricao} onChange={handle} /></div>
              <div className="form-row">
                <div className="form-field"><label>Preço (R$)</label><input name="precovenda" type="number" step="0.01" value={form.precovenda} onChange={handle} required /></div>
                <div className="form-field">
                  <label>Categoria</label>
                  <select name="categoria_id" value={form.categoria_id} onChange={handle} required>
                    <option value="">Selecione</option>
                    {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label>Status</label>
                  <select name="status" value={form.status} onChange={handle}>
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                </div>
                <div className="form-field"><label>Imagem</label><input type="file" accept="image/*" onChange={handleImg} /></div>
              </div>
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
