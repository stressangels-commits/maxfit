import api from "axios";
import React, { useState, useEffect } from "react";
import './equipamentos.css';

function Equipamentos() {
    const [produtos, setProdutos] = useState([]);
    const [filtro, setFiltro] = useState('Todos');

    const categorias = ['Todos', 'Halteres', 'Barras', 'Máquinas', 'Acessórios'];

    useEffect(() => {
        api.get("http://localhost:3001/produto")
            .then((response) => setProdutos(response.data))
            .catch(err => console.error("Erro ao buscar produtos", err));
    }, []);

    const produtosFiltrados = filtro === 'Todos'
        ? produtos
        : produtos.filter(p => p.categoria === filtro);

    return (
        <div className="equip-container">
            {/* Banner */}
            <section className="equip-banner">
                <div className="equip-banner-overlay"></div>
                <div className="equip-banner-content">
                    <div className="equip-badge">EQUIPAMENTOS</div>
                    <h1>Equipamentos de <span className="equip-highlight">Alta Performance</span></h1>
                    <p>Halteres, barras, máquinas e acessórios para seu treino</p>
                </div>
            </section>

            {/* Filtros */}
            <section className="equip-filters-section">
                <div className="equip-container-inner">
                    <div className="equip-filters">
                        {categorias.map(cat => (
                            <button
                                key={cat}
                                className={`filter-btn ${filtro === cat ? 'active' : ''}`}
                                onClick={() => setFiltro(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Produtos */}
            <section className="equip-products-section">
                <div className="equip-container-inner">
                    <div className="equip-section-header">
                        <h2>🏋️ Nossos Equipamentos</h2>
                        <p>{produtosFiltrados.length} produto(s) encontrado(s)</p>
                    </div>
                    <div className="equip-products-grid">
                        {produtosFiltrados.length > 0 ? produtosFiltrados.map(produto => (
                            <div key={produto.id} className="equip-product-card">
                                <div className="equip-product-image">🏋️</div>
                                <div className="equip-product-info">
                                    <h4>{produto.nome}</h4>
                                    <p>{produto.descricao}</p>
                                    <div className="equip-product-footer">
                                        <span className="equip-price">R$ {produto.precovenda}</span>
                                        <button className="equip-btn">Comprar</button>
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div className="equip-empty">
                                <span>🏋️</span>
                                <p>Nenhum produto encontrado nesta categoria.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Equipamentos;
