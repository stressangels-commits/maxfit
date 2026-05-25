import { useState } from 'react';
import axios from 'axios';

const initialState = {
    nome: '', tipo: '', descricao: '',
    precoCompra: 0, precoVenda: 0, quantidadeEstoque: 0,
    codStatus: true, categoria: null
};

export default function Produto() {
    const [produto, setProduto] = useState(initialState);
    const [toast, setToast] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduto(prev => ({
            ...prev,
            [name]: name === 'codStatus' ? value === 'true'
                  : ['precoCompra', 'precoVenda', 'quantidadeEstoque'].includes(name) ? Number(value)
                  : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://172.19.0.49/pizzariateste/api/v1/produtos', produto);
        setToast('Produto cadastrado!');
        setTimeout(() => setToast(''), 2500);
        setProduto(initialState);
    };

    return (
        <div className="page-content">
            <div className="page-header">
                <div className="page-header-left">
                    <h1>Cadastro de <span>Produto</span></h1>
                    <p>Preencha os dados para cadastrar um novo produto</p>
                </div>
            </div>

            <div className="card" style={{ maxWidth: 600 }}>
                <form onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label>Nome</label>
                        <input name="nome" type="text" placeholder="Nome do Produto" value={produto.nome} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label>Tipo</label>
                        <input name="tipo" type="text" placeholder="Tipo do Produto" value={produto.tipo} onChange={handleChange} />
                    </div>
                    <div className="form-field">
                        <label>Descrição</label>
                        <textarea name="descricao" placeholder="Descrição do Produto" value={produto.descricao} onChange={handleChange} />
                    </div>
                    <div className="form-row">
                        <div className="form-field">
                            <label>Preço de Compra (R$)</label>
                            <input name="precoCompra" type="number" step="0.01" placeholder="0.00" value={produto.precoCompra} onChange={handleChange} />
                        </div>
                        <div className="form-field">
                            <label>Preço de Venda (R$)</label>
                            <input name="precoVenda" type="number" step="0.01" placeholder="0.00" value={produto.precoVenda} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-field">
                            <label>Quantidade em Estoque</label>
                            <input name="quantidadeEstoque" type="number" placeholder="0" value={produto.quantidadeEstoque} onChange={handleChange} />
                        </div>
                        <div className="form-field">
                            <label>Status</label>
                            <select name="codStatus" value={produto.codStatus} onChange={handleChange}>
                                <option value="true">Ativo</option>
                                <option value="false">Inativo</option>
                            </select>
                        </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                        <button type="submit" className="btn btn-primary btn-lg">Cadastrar Produto</button>
                    </div>
                </form>
            </div>

            {toast && <div className="toast">{toast}</div>}
        </div>
    );
}
