import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Home.css';

export default function Home() {
  const [destaques, setDestaques] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3001/produto')
      .then(r => r.json())
      .then(d => setDestaques(d.slice(0, 3)))
      .catch(() => {});
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-glow" />
        <div className="home-hero-content">
          <div className="home-hero-badge">⚡ Academia Premium</div>
          <h1>Transforme seu<br /><span>corpo e resultados</span></h1>
          <p>Equipamentos profissionais, suplementação de elite e planos de academia personalizados para atletas sérios.</p>
          <div className="home-hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/loja')}>Explorar Loja</button>
            <button className="btn btn-ghost btn-lg" onClick={() => navigate('/planos')}>Ver Planos</button>
          </div>
        </div>
        <div className="home-hero-visual">
          <div className="hero-ring hero-ring-1" />
          <div className="hero-ring hero-ring-2" />
          <div className="hero-ring hero-ring-3" />
          <div className="hero-center-icon">🏋️</div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="home-features">
        <div className="home-features-grid">
          {[
            { icon: '🚚', title: 'Entrega Rápida', desc: 'Receba em até 24h na região metropolitana' },
            { icon: '🏆', title: 'Qualidade Premium', desc: 'Produtos certificados e testados por atletas' },
            { icon: '💬', title: 'Suporte 24/7', desc: 'Consultoria especializada sempre disponível' },
            { icon: '💳', title: 'Parcelamento', desc: 'Em até 12x sem juros no cartão' },
          ].map(f => (
            <div key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="home-section">
        <div className="home-section-inner">
          <div className="home-section-header">
            <h2>Categorias</h2>
            <p>Tudo que você precisa para evoluir</p>
          </div>
          <div className="home-cats-grid">
            {[
              { icon: '💊', name: 'Suplementação', desc: 'Whey, Creatina, BCAA, Vitaminas', onClick: () => navigate('/loja') },
              { icon: '🏋️', name: 'Equipamentos', desc: 'Halteres, Barras, Máquinas', onClick: () => navigate('/loja') },
              { icon: '👕', name: 'Vestuário', desc: 'Roupas técnicas e acessórios', onClick: () => navigate('/loja') },
            ].map(c => (
              <div key={c.name} className="cat-card" onClick={c.onClick}>
                <span className="cat-icon">{c.icon}</span>
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                </div>
                <span className="cat-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTAQUES */}
      {destaques.length > 0 && (
        <section className="home-section home-section-dark">
          <div className="home-section-inner">
            <div className="home-section-header">
              <h2>Produtos em Destaque</h2>
              <p>Selecionados pelos nossos especialistas</p>
            </div>
            <div className="home-products-grid">
              {destaques.map(p => (
                <div key={p.id} className="home-product-card">
                  <div className="home-product-img">
                    {p.imagem ? <img src={p.imagem} alt={p.nome} /> : <span>📦</span>}
                  </div>
                  <div className="home-product-info">
                    <span className="badge badge-green">Destaque</span>
                    <h4>{p.nome}</h4>
                    <p>{p.descricao}</p>
                    <div className="home-product-footer">
                      <span className="home-product-price">R$ {Number(p.precovenda).toFixed(2)}</span>
                      <button className="btn btn-primary btn-sm" onClick={() => navigate('/loja')}>Ver mais</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* STATS */}
      <section className="home-stats">
        <div className="home-stats-inner">
          {[
            { value: '15K+', label: 'Clientes Ativos' },
            { value: '500+', label: 'Produtos' },
            { value: '98%', label: 'Satisfação' },
            { value: '24/7', label: 'Suporte' },
          ].map(s => (
            <div key={s.label} className="home-stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="home-cta-inner">
          <h2>Pronto para começar?</h2>
          <p>Escolha seu plano e comece a transformação hoje mesmo.</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/planos')}>Ver Planos de Academia</button>
        </div>
      </section>
    </div>
  );
}
