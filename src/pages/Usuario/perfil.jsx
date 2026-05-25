import api from "axios";
import React, { useState, useEffect } from "react";
import '../../pages/css/style.css';

function Perfil() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    api.get("http://localhost:3001/usuario")
      .then(res => setUsuarios(res.data))
      .catch(err => console.error("Erro ao buscar usuários", err));
  }, []);

  return (
    <div style={{ padding: '40px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f0f0f0' }}>
          Perfis <span style={{ color: '#00e676' }}>Cadastrados</span>
        </h1>
        <p style={{ color: '#666', marginTop: '6px' }}>{usuarios.length} usuário(s) encontrado(s)</p>
      </div>

      <div className="cards-container">
        {usuarios.map(usuario => (
          <div key={usuario.id} className="produto-card">
            {usuario.imagem ? (
              <img src={usuario.imagem} alt={usuario.nome} className="produto-imagem" />
            ) : (
              <div style={{
                width: '100%', height: '120px', background: '#222',
                borderRadius: '8px', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '3rem', marginBottom: '12px'
              }}>👤</div>
            )}
            <h3>{usuario.nome}</h3>
            <p>{usuario.email}</p>
            <span style={{
              display: 'inline-block', marginTop: '8px',
              background: 'rgba(0,230,118,0.1)', color: '#00e676',
              border: '1px solid rgba(0,230,118,0.25)',
              padding: '3px 10px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 600
            }}>{usuario.nivel_acesso || 'usuário'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Perfil;
