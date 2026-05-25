import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import './Inscricao.css';

const objetivosOpts = [
  { value: 'perderPeso', label: 'Perder peso' },
  { value: 'ganharMassa', label: 'Ganhar massa muscular' },
  { value: 'condicionamento', label: 'Melhorar condicionamento' },
  { value: 'estresse', label: 'Reduzir estresse' },
  { value: 'outro', label: 'Outro' },
];

export default function Inscricao() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    nomeCompleto: user?.nome || '', dataNascimento: '', genero: '',
    cpf: '', email: user?.email || '', telefone: '',
    contatoEmergencia: '', telefoneEmergencia: '',
    condicaoMedica: 'nao', descricaoCondicao: '',
    objetivos: [], descricaoOutroObjetivo: '', plano: '',
  });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handle = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
  };

  const handleObjetivo = (value, checked) => {
    setForm(p => ({
      ...p,
      objetivos: checked ? [...p.objetivos, value] : p.objetivos.filter(o => o !== value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.plano) { setError('Selecione um plano.'); return; }
    setLoading(true);
    try {
      await fetch('http://localhost:3001/Generico', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, usuario_id: user?.id }),
      });
      setSuccess(true);
    } catch {
      setError('Erro ao enviar inscrição. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div className="inscricao-success page-content">
      <div className="success-box">
        <div className="success-icon">🎉</div>
        <h2>Inscrição enviada!</h2>
        <p>Sua inscrição foi recebida com sucesso. Em breve entraremos em contato para confirmar seu plano.</p>
        <button className="btn btn-primary btn-lg" onClick={() => setSuccess(false)}>Nova inscrição</button>
      </div>
    </div>
  );

  return (
    <div className="inscricao-page page-content">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Inscrição na <span>Academia</span></h1>
          <p>Preencha seus dados para começar</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="inscricao-form">
        <div className="inscricao-section">
          <h3>Dados Pessoais</h3>
          <div className="form-row">
            <div className="form-field">
              <label>Nome completo</label>
              <input name="nomeCompleto" value={form.nomeCompleto} onChange={handle} required />
            </div>
            <div className="form-field">
              <label>Data de nascimento</label>
              <input type="date" name="dataNascimento" value={form.dataNascimento} onChange={handle} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Gênero</label>
              <select name="genero" value={form.genero} onChange={handle} required>
                <option value="">Selecione</option>
                <option value="masculino">Masculino</option>
                <option value="feminino">Feminino</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div className="form-field">
              <label>CPF</label>
              <input name="cpf" placeholder="000.000.000-00" value={form.cpf} onChange={handle} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handle} required />
            </div>
            <div className="form-field">
              <label>Telefone</label>
              <input name="telefone" placeholder="(DD) 99999-9999" value={form.telefone} onChange={handle} required />
            </div>
          </div>
        </div>

        <div className="inscricao-section">
          <h3>Contato de Emergência</h3>
          <div className="form-row">
            <div className="form-field">
              <label>Nome do contato</label>
              <input name="contatoEmergencia" value={form.contatoEmergencia} onChange={handle} required />
            </div>
            <div className="form-field">
              <label>Telefone do contato</label>
              <input name="telefoneEmergencia" placeholder="(DD) 99999-9999" value={form.telefoneEmergencia} onChange={handle} required />
            </div>
          </div>
        </div>

        <div className="inscricao-section">
          <h3>Saúde e Objetivos</h3>
          <div className="form-field">
            <label>Possui condição médica preexistente?</label>
            <div className="radio-group">
              <label className="radio-label">
                <input type="radio" name="condicaoMedica" value="nao" checked={form.condicaoMedica === 'nao'} onChange={handle} /> Não
              </label>
              <label className="radio-label">
                <input type="radio" name="condicaoMedica" value="sim" checked={form.condicaoMedica === 'sim'} onChange={handle} /> Sim
              </label>
            </div>
          </div>
          {form.condicaoMedica === 'sim' && (
            <div className="form-field">
              <label>Descreva a condição</label>
              <textarea name="descricaoCondicao" value={form.descricaoCondicao} onChange={handle} required />
            </div>
          )}
          <div className="form-field">
            <label>Objetivos na academia</label>
            <div className="checkbox-group">
              {objetivosOpts.map(o => (
                <label key={o.value} className="checkbox-label">
                  <input type="checkbox" checked={form.objetivos.includes(o.value)} onChange={e => handleObjetivo(o.value, e.target.checked)} />
                  {o.label}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="inscricao-section">
          <h3>Plano Escolhido</h3>
          <div className="plano-select-grid">
            {[
              { value: 'basic', label: 'Basic', preco: 'R$ 89,90/mês' },
              { value: 'pro', label: 'Pro', preco: 'R$ 149,90/mês' },
              { value: 'elite', label: 'Elite', preco: 'R$ 249,90/mês' },
            ].map(p => (
              <label key={p.value} className={`plano-option ${form.plano === p.value ? 'selected' : ''}`}>
                <input type="radio" name="plano" value={p.value} checked={form.plano === p.value} onChange={handle} />
                <strong>{p.label}</strong>
                <span>{p.preco}</span>
              </label>
            ))}
          </div>
        </div>

        {error && <div className="form-error">{error}</div>}

        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar Inscrição'}
        </button>
      </form>
    </div>
  );
}
