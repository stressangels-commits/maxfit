import { useEffect, useState } from 'react';

const empty = { nome: '', descricao: '', tipo: 'Suplemento' };

export default function AdminCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [toast, setToast] = useState('');

  const load = () => fetch('http://localhost:3001/categoria').then(r => r.json()).then(setCategorias).catch(() => {});
  useEffect(() => { load(); }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };
  const openNew = () => { setForm(empty); setEditId(null); setModal(true); };
  const openEdit = (c) => { setForm({ nome: c.nome, descricao: c.descricao || '', tipo: c.tipo || 'Suplemento' }); setEditId(c.id); setModal(true); };
  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editId ? `http://localhost:3001/categoria/${editId}` : 'http://localhost:3001/categoria';
    const method = editId ? 'PUT' : 'POST';
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    load(); setModal(false);
    showToast(editId ? 'Categoria atualizada!' : 'Categoria criada!');
  };

  const handleDelete = async (id, nome) => {
    if (!confirm(`Deletar categoria "${nome}"?`)) return;
    await fetch(`http://localhost:3001/categoria/${id}`, { method: 'DELETE' });
    load(); showToast('Categoria removida.');
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Gerenciar <span>Categorias</span></h1>
          <p>{categorias.length} categoria(s) cadastrada(s)</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Nova Categoria</button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>Nome</th><th>Tipo</th><th>Descrição</th><th>Ações</th></tr>
          </thead>
          <tbody>
            {categorias.length === 0 ? (
              <tr><td colSpan={4}><div className="empty-state"><div className="empty-icon">🏷️</div><p>Nenhuma categoria cadastrada.</p></div></td></tr>
            ) : categorias.map((c, i) => (
              <tr key={c.id}>
                <td style={{ color: 'var(--t4)', fontWeight: 600 }}>{i + 1}</td>
                <td style={{ color: 'var(--t1)', fontWeight: 600 }}>{c.nome}</td>
                <td><span className={`badge ${c.tipo === 'Equipamento' ? 'badge-blue' : 'badge-green'}`}>{c.tipo || '—'}</span></td>
                <td>{c.descricao || <span style={{ color: 'var(--t4)' }}>—</span>}</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(c)}>Editar</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id, c.nome)}>Deletar</button>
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
              <h3>{editId ? 'Editar Categoria' : 'Nova Categoria'}</h3>
              <button className="modal-close" onClick={() => setModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-field"><label>Nome</label><input name="nome" value={form.nome} onChange={handle} required /></div>
              <div className="form-field">
                <label>Tipo</label>
                <select name="tipo" value={form.tipo} onChange={handle} required>
                  <option value="Suplemento">Suplemento</option>
                  <option value="Equipamento">Equipamento</option>
                </select>
              </div>
              <div className="form-field"><label>Descrição</label><textarea name="descricao" value={form.descricao} onChange={handle} /></div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModal(false)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">{editId ? 'Atualizar' : 'Criar'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
