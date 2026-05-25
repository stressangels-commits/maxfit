import { useState, useEffect } from "react";
import React from "react";
import api from "axios";
import '../css/style.css';

const Usuario = () => {
  const [usuarios, setUsuario] = useState([]);

  // ==================== CAMPOS DO FORMULÁRIO ====================
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nivelAcesso, setNivelAcesso] = useState("");
  const [status, setStatus] = useState("ativo");
  const [imagem, setImagem] = useState("");

  // ==================== EDIÇÃO ====================
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // ==================== BUSCAR USUÁRIOS ====================
  useEffect(() => {
    api.get("http://localhost:3001/usuario")
      .then(res => setUsuario(res.data))
      .catch(() => console.error("Erro ao buscar usuários"));
  }, []);
 
  // ==================== CADASTRAR OU ATUALIZAR USUÁRIO ====================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = {
      nome,
      email,
      senha,
      nivel_acesso: nivelAcesso,
      status,
      imagem
    };

    try {
      if (isEditing) {
        await api.put(`http://localhost:3001/usuario/${editingId}`, dataToSend);
      } else {
        await api.post("http://localhost:3001/usuario", dataToSend);
      }

      const res = await api.get("http://localhost:3001/usuario");
      setUsuario(res.data);
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  // ==================== CARREGAR USUÁRIO PARA EDIÇÃO ====================
  const handleEdit = (user) => {
    setIsEditing(true);
    setEditingId(user.id);
    setNome(user.nome);
    setEmail(user.email);
    setSenha(user.senha);
    setNivelAcesso(user.nivel_acesso);
    setStatus(user.status);
    setImagem(user.imagem || "");
  };

  // ==================== DELETAR USUÁRIO ====================
  const handleDelete = async (id) => {
    try {
      await api.delete(`http://localhost:3001/usuario/${id}`);
      const res = await api.get("http://localhost:3001/usuario");
      setUsuario(res.data);
    } catch (err) {
      console.error("Erro ao deletar usuário", err);
    }
  };

  // ==================== RESETAR FORMULÁRIO ====================
  const resetForm = () => {
    setIsEditing(false);
    setEditingId(null);
    setNome("");
    setEmail("");
    setSenha("");
    setNivelAcesso("");
    setStatus("ativo");
    setImagem("");
  };
 
  return (
    <div>
      <div className="app-container">
        <div className="main-content">Cadastro de <span>Usuário</span></div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nome</label>
            <input type="text" value={nome} required onChange={(e) => setNome(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} required onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Senha</label>
            <input type="password" value={senha} required onChange={(e) => setSenha(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Nível de Acesso</label>
            <select value={nivelAcesso} required onChange={(e) => setNivelAcesso(e.target.value)}>
              <option value="">Selecione</option>
              <option value="admin">Admin</option>
              <option value="usuario">Usuário</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select value={status} required onChange={(e) => setStatus(e.target.value)}>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>

          <div className="form-group">
            <label>Imagem</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onloadend = () => setImagem(reader.result);
                if (file) reader.readAsDataURL(file);
              }}
            />
          </div>

          <div className="form-group">
            <button type="submit">{isEditing ? "Atualizar" : "Cadastrar"}</button>
          </div>

          {isEditing && (
            <div className="form-group">
              <button type="button" className="btn-outline" onClick={resetForm}>Cancelar</button>
            </div>
          )}
        </form>
      </div>

      <div className="app-container">
        <div className="main-content">Usuários <span>Cadastrados</span></div>
        <ul>
          {usuarios.map(usuario => (
            <li key={usuario.id}>
              {usuario.nome} - {usuario.email} - {usuario.nivel_acesso}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => handleEdit(usuario)} style={{ background: 'rgba(0,230,118,0.15)', color: '#00e676', border: '1px solid rgba(0,230,118,0.3)', borderRadius: '6px', padding: '6px 14px', fontSize: '0.8rem', fontWeight: 600 }}>Editar</button>
                <button onClick={() => handleDelete(usuario.id)} style={{ background: 'rgba(255,82,82,0.1)', color: '#ff5252', border: '1px solid rgba(255,82,82,0.25)', borderRadius: '6px', padding: '6px 14px', fontSize: '0.8rem', fontWeight: 600 }}>Deletar</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Usuario;
 