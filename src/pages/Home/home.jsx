import api from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import '../Home/home.css'

function Home() {
    const [produtos, setProduto] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.get("http://localhost:3001/produto")
            .then((response) => {
                setProduto(response.data.slice(0, 6));
            })
            .catch(err => console.error("Erro ao buscar produtos", err));
    }, []);

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <div className="hero-badge">PREMIUM FITNESS STORE</div>
                    <h1>Transforme Seu <span className="highlight">Corpo</span></h1>
                    <p className="hero-subtitle">Equipamentos profissionais e suplementos premium para atletas de elite</p>
                    <div className="hero-buttons">
                        <button className="btn-primary">Explorar Produtos</button>
                        <button className="btn-secondary">Consulta Gratuita</button>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features-section">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-item">
                            <div className="feature-icon">🚚</div>
                            <h3>Entrega Rápida</h3>
                            <p>Receba em 24h na região metropolitana</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">🏆</div>
                            <h3>Qualidade Premium</h3>
                            <p>Produtos certificados e testados</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">💬</div>
                            <h3>Suporte Expert</h3>
                            <p>Consultoria especializada 24/7</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">💳</div>
                            <h3>Pagamento Seguro</h3>
                            <p>Parcelamento em até 12x sem juros</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="categories-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Categorias Premium</h2>
                        <p>Seleção exclusiva para profissionais</p>
                    </div>
                    <div className="categories-grid">
                        <div className="category-card" onClick={() => navigate('/suplementacao')} style={{ cursor: 'pointer' }}>
                            <div className="category-image">💊</div>
                            <div className="category-content">
                                <h3>Suplementação</h3>
                                <p>Whey, Creatina, BCAA, Vitaminas</p>
                                <span className="category-count">150+ produtos</span>
                            </div>
                        </div>
                        <div className="category-card" onClick={() => navigate('/equipamentos')} style={{ cursor: 'pointer' }}>
                            <div className="category-image">🏋️</div>
                            <div className="category-content">
                                <h3>Equipamentos</h3>
                                <p>Halteres, Barras, Máquinas</p>
                                <span className="category-count">80+ produtos</span>
                            </div>
                        </div>
                        <div className="category-card" onClick={() => navigate('/vestuario')} style={{ cursor: 'pointer' }}>
                            <div className="category-image">👕</div>
                            <div className="category-content">
                                <h3>Vestuário</h3>
                                <p>Roupas técnicas e acessórios</p>
                                <span className="category-count">200+ produtos</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products */}
            <section className="products-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Produtos em Destaque</h2>
                        <p>Selecionados pelos nossos especialistas</p>
                    </div>
                    <div className="products-grid">
                        {produtos.map(produto => (
                            <div key={produto.id} className="product-card">
                                <div className="product-badge">DESTAQUE</div>
                                <div className="product-image">📦</div>
                                <div className="product-info">
                                    <h4>{produto.nome}</h4>
                                    <p>{produto.descricao}</p>
                                    <div className="product-price">
                                        <span className="price-current">R$ {produto.precovenda}</span>
                                    </div>
                                    <button className="product-btn">Ver Detalhes</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-number">15K+</div>
                            <div className="stat-label">Clientes Ativos</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">500+</div>
                            <div className="stat-label">Produtos Premium</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">98%</div>
                            <div className="stat-label">Satisfação</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">Suporte</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Pronto para Transformar Seus Resultados?</h2>
                        <p>Junte-se a milhares de atletas que confiam na nossa qualidade</p>
                        <button className="btn-cta">Começar Agora</button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
 