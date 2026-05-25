import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Planos.css';

const planos = [
  {
    id: 'basic', nome: 'Basic', preco: 89.90, periodo: 'mês',
    desc: 'Ideal para quem está começando',
    features: ['Acesso à academia', 'Horário comercial (6h–22h)', 'Vestiário completo', 'Avaliação física inicial'],
    destaque: false,
  },
  {
    id: 'pro', nome: 'Pro', preco: 149.90, periodo: 'mês',
    desc: 'O mais popular entre nossos alunos',
    features: ['Acesso ilimitado 24/7', 'Aulas coletivas inclusas', 'Personal trainer 2x/semana', 'Avaliação física mensal', 'Acesso ao app exclusivo'],
    destaque: true,
  },
  {
    id: 'elite', nome: 'Elite', preco: 249.90, periodo: 'mês',
    desc: 'Para atletas que buscam o máximo',
    features: ['Tudo do plano Pro', 'Personal trainer ilimitado', 'Nutricionista incluso', 'Suplementos mensais', 'Acesso a todas as unidades', 'Prioridade em agendamentos'],
    destaque: false,
  },
];

export default function Planos() {
  const [selecionado, setSelecionado] = useState(null);
  const [toast, setToast] = useState('');
  const navigate = useNavigate();

  const assinar = (plano) => {
    setSelecionado(plano.id);
    setToast(`Plano ${plano.nome} selecionado! Redirecionando para inscrição...`);
    setTimeout(() => { navigate('/inscricao'); }, 2000);
  };

  return (
    <div className="planos-page page-content">
      <div className="planos-header">
        <h1>Planos de <span>Academia</span></h1>
        <p>Escolha o plano ideal para seus objetivos. Cancele quando quiser.</p>
      </div>

      <div className="planos-grid">
        {planos.map(p => (
          <div key={p.id} className={`plano-card ${p.destaque ? 'destaque' : ''}`}>
            {p.destaque && <div className="plano-badge">⭐ Mais Popular</div>}
            <div className="plano-header">
              <h3>{p.nome}</h3>
              <p>{p.desc}</p>
            </div>
            <div className="plano-preco">
              <span className="plano-valor">R$ {p.preco.toFixed(2)}</span>
              <span className="plano-periodo">/{p.periodo}</span>
            </div>
            <ul className="plano-features">
              {p.features.map(f => (
                <li key={f}><span className="check">✓</span>{f}</li>
              ))}
            </ul>
            <button
              className={`btn btn-full btn-lg ${p.destaque ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => assinar(p)}
            >
              {selecionado === p.id ? 'Selecionado ✓' : 'Assinar Agora'}
            </button>
          </div>
        ))}
      </div>

      <div className="planos-garantia">
        <span>🔒</span>
        <p>Pagamento 100% seguro · Cancele a qualquer momento · Sem taxa de adesão</p>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
