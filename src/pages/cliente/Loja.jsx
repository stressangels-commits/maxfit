import { useEffect, useState } from 'react';
import './Loja.css';

export default function Loja() {
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [tipo, setTipo] = useState('');
  const [busca, setBusca] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/produto').then(r => r.json()).then(setProdutos).catch(() => {});
    fetch('http://localhost:3001/categoria').then(r => r.json()).then(setCategorias).catch(() => {});
  }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const categoriasFiltradas = categorias.filter(c => !tipo || c.tipo === tipo);

  const filtrados = produtos.filter(p => {
    const cat = categorias.find(c => String(c.id) === String(p.categoria_id));
    const matchTipo = !tipo || cat?.tipo === tipo;
    const matchCat = !filtro || String(p.categoria_id) === String(filtro);
    const matchBusca = !busca || p.nome?.toLowerCase().includes(busca.toLowerCase());
    return matchTipo && matchCat && matchBusca;
  });

  return (
    <div className="loja-page page-content">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Nossa <span>Loja</span></h1>
          <p>{filtrados.length} produto(s) encontrado(s)</p>
        </div>
      </div>

      <div className="loja-toolbar">
        <div className="search-bar" style={{ flex: 1, maxWidth: 340 }}>
          <span className="search-icon">🔍</span>
          <input placeholder="Buscar produto..." value={busca} onChange={e => setBusca(e.target.value)} />
        </div>
        <div className="loja-filters">
          <button className={`btn btn-sm ${!tipo ? 'btn-primary' : 'btn-ghost'}`} onClick={() => { setTipo(''); setFiltro(''); }}>Todos</button>
          <button className={`btn btn-sm ${tipo === 'Suplemento' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => { setTipo('Suplemento'); setFiltro(''); }}>💊 Suplementos</button>
          <button className={`btn btn-sm ${tipo === 'Equipamento' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => { setTipo('Equipamento'); setFiltro(''); }}>🏋️ Equipamentos</button>
        </div>
      </div>

      {tipo && (
        <div className="loja-filters" style={{ marginBottom: 16 }}>
          <button className={`btn btn-sm ${!filtro ? 'btn-secondary' : 'btn-ghost'}`} onClick={() => setFiltro('')}>Todas as categorias</button>
          {categoriasFiltradas.map(c => (
            <button key={c.id} className={`btn btn-sm ${String(filtro) === String(c.id) ? 'btn-secondary' : 'btn-ghost'}`} onClick={() => setFiltro(String(c.id))}>
              {c.nome}
            </button>
          ))}
        </div>
      )}

      {filtrados.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <p>Nenhum produto encontrado.</p>
        </div>
      ) : (
        <div className="loja-grid">
          {filtrados.map(p => (
            <div key={p.id} className="loja-card">
              <div className="loja-card-img">
                <img
                  src={p.imagem || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80'}
                  alt={p.nome}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#fff' }}
                />
              </div>
              <div className="loja-card-body">
                <span className="badge badge-green" style={{ marginBottom: 8 }}>
                  {categorias.find(c => String(c.id) === String(p.categoria_id))?.nome || 'Produto'}
                </span>
                <h4>{p.nome}</h4>
                <p>{p.descricao}</p>
                <div className="loja-card-footer">
                  <span className="loja-price">R$ {Number(p.precovenda).toFixed(2)}</span>
                  <button className="btn btn-primary btn-sm" onClick={() => showToast(`"${p.nome}" adicionado ao carrinho!`)}>
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
