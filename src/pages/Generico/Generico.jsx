
// npx json-server --watch db.json --port 3001
// npm run dev

import api from "axios";

import React, { useState, useEffect } from "react";

import './acad.css';

function FormularioAcademia() {

  const [formData, setFormData] = useState({

    nomeCompleto: '',

    dataNascimento: '',

    genero: '',

    cpf: '',

    email: '',

    telefone: '',

    contatoEmergencia: '',

    telefoneEmergencia: '',

    condicaoMedica: 'nao',

    descricaoCondicao: '',

    objetivos: [],

    descricaoOutroObjetivo: '',

  });

  const [mostrarDescricaoCondicao, setMostrarDescricaoCondicao] = useState(false);

  const [mostrarDescricaoOutroObjetivo, setMostrarDescricaoOutroObjetivo] = useState(false);

  // NOVO: estado para listar e controlar a UI de exclusão

  const [registros, setRegistros] = useState([]);

  const [carregando, setCarregando] = useState(false);

  const [erro, setErro] = useState("");

  // Buscar registros salvos

  const buscarRegistros = async () => {

    try {

      setCarregando(true);

      setErro("");

      const { data } = await api.get("http://localhost:3001/Generico");

      setRegistros(Array.isArray(data) ? data : []);

    } catch (err) {

      console.error("Erro ao buscar os dados genéricos:", err);

      setErro("Não foi possível carregar os registros.");

    } finally {

      setCarregando(false);

    }

  };

  useEffect(() => {

    buscarRegistros();

  }, []);

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData(prevData => ({

      ...prevData,

      [name]: type === 'checkbox' ? checked : value

    }));

  };

  const handleCondicaoMedicaChange = (e) => {

    const { value } = e.target;

    setFormData(prevData => ({

      ...prevData,

      condicaoMedica: value,

      descricaoCondicao: value === 'nao' ? '' : prevData.descricaoCondicao

    }));

    setMostrarDescricaoCondicao(value === 'sim');

  };

  const handleObjetivosChange = (e) => {

    const { value, checked } = e.target;

    setFormData(prevData => {

      const newObjetivos = checked

        ? [...prevData.objetivos, value]

        : prevData.objetivos.filter(obj => obj !== value);

      if (value === 'outro') {

        setMostrarDescricaoOutroObjetivo(checked);

        if (!checked) {

          return { ...prevData, objetivos: newObjetivos, descricaoOutroObjetivo: '' };

        }

      }

      return { ...prevData, objetivos: newObjetivos };

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (formData.condicaoMedica === 'sim' && !formData.descricaoCondicao.trim()) {

      alert('Por favor, descreva sua condição médica.');

      return;

    }

    if (formData.objetivos.includes('outro') && !formData.descricaoOutroObjetivo.trim()) {

      alert('Por favor, descreva seu outro objetivo.');

      return;

    }

    try {

      const response = await api.post("http://localhost:3001/Generico", formData);

      console.log('Formulário enviado com sucesso!', response.data);

      alert('Inscrição enviada com sucesso!');

      // Limpar formulário

      setFormData({

        nomeCompleto: '',

        dataNascimento: '',

        genero: '',

        cpf: '',

        email: '',

        telefone: '',

        contatoEmergencia: '',

        telefoneEmergencia: '',

        condicaoMedica: 'nao',

        descricaoCondicao: '',

        objetivos: [],

        descricaoOutroObjetivo: '',

      });

      setMostrarDescricaoCondicao(false);

      setMostrarDescricaoOutroObjetivo(false);

      // Atualizar lista

      buscarRegistros();

    } catch (err) {

      console.error("Erro ao enviar o formulário:", err);

      alert("Erro ao enviar a inscrição. Tente novamente mais tarde.");

    }

  };

  // NOVO: deletar um registro pelo id

  const handleDelete = async (id) => {

    const confirmar = window.confirm("Tem certeza que deseja excluir este registro?");

    if (!confirmar) return;

    try {

      await api.delete(`http://localhost:3001/Generico/${id}`);

      // Atualiza a lista no estado sem precisar refazer o GET

      setRegistros(prev => prev.filter(reg => reg.id !== id));

    } catch (err) {

      console.error("Erro ao deletar o registro:", err);

      alert("Não foi possível excluir. Tente novamente.");

    }

  };

  return (
<div className="container">
<h1>Formulário de Inscrição na Academia</h1>
<form onSubmit={handleSubmit}>
<fieldset>
<legend>Dados Pessoais</legend>
<label htmlFor="nomeCompleto">Nome Completo:</label>
<input

            type="text"

            id="nomeCompleto"

            name="nomeCompleto"

            value={formData.nomeCompleto}

            onChange={handleChange}

            required

          />
<label htmlFor="dataNascimento">Data de Nascimento:</label>
<input

            type="date"

            id="dataNascimento"

            name="dataNascimento"

            value={formData.dataNascimento}

            onChange={handleChange}

            required

          />
<label htmlFor="genero">Gênero:</label>
<select

            id="genero"

            name="genero"

            value={formData.genero}

            onChange={handleChange}

            required
>
<option value="">Selecione</option>
<option value="feminino">Feminino</option>
<option value="masculino">Masculino</option>
<option value="outro">Outro</option>
</select>
<label htmlFor="cpf">CPF:</label>
<input

            type="text"

            id="cpf"

            name="cpf"

            pattern="\d{3}\.\d{3}\.\d{3}-\d{2}"

            placeholder="000.000.000-00"

            value={formData.cpf}

            onChange={handleChange}

            required

          />
<label htmlFor="email">E-mail:</label>
<input

            type="email"

            id="email"

            name="email"

            value={formData.email}

            onChange={handleChange}

            required

          />
<label htmlFor="telefone">Telefone Principal:</label>
<input

            type="tel"

            id="telefone"

            name="telefone"

            pattern="\(\d{2}\)\s?\d{4,5}-\d{4}"

            placeholder="(DD) 99999-9999"

            value={formData.telefone}

            onChange={handleChange}

            required

          />
</fieldset>
<fieldset>
<legend>Informações de Emergência</legend>
<label htmlFor="contatoEmergencia">Nome do Contato de Emergência:</label>
<input

            type="text"

            id="contatoEmergencia"

            name="contatoEmergencia"

            value={formData.contatoEmergencia}

            onChange={handleChange}

            required

          />
<label htmlFor="telefoneEmergencia">Telefone do Contato de Emergência:</label>
<input

            type="tel"

            id="telefoneEmergencia"

            name="telefoneEmergencia"

            pattern="\(\d{2}\)\s?\d{4,5}-\d{4}"

            placeholder="(DD) 99999-9999"

            value={formData.telefoneEmergencia}

            onChange={handleChange}

            required

          />
</fieldset>
<fieldset>
<legend>Histórico de Saúde e Metas</legend>
<label>Você possui alguma condição médica preexistente?</label>
<div>
<input

              type="radio"

              id="condicaoSim"

              name="condicaoMedica"

              value="sim"

              checked={formData.condicaoMedica === 'sim'}

              onChange={handleCondicaoMedicaChange}

            />{' '}
<label htmlFor="condicaoSim">Sim</label>
<input

              type="radio"

              id="condicaoNao"

              name="condicaoMedica"

              value="nao"

              checked={formData.condicaoMedica === 'nao'}

              onChange={handleCondicaoMedicaChange}

            />{' '}
<label htmlFor="condicaoNao">Não</label>
</div>

          {mostrarDescricaoCondicao && (
<textarea

              id="descricaoCondicao"

              name="descricaoCondicao"

              rows="3"

              placeholder="Descreva a condição, se sim."

              value={formData.descricaoCondicao}

              onChange={handleChange}

              required={mostrarDescricaoCondicao}
></textarea>

          )}
<label>Quais são seus principais objetivos na academia?</label>
<div>
<input

              type="checkbox"

              id="perderPeso"

              name="objetivos"

              value="perderPeso"

              checked={formData.objetivos.includes('perderPeso')}

              onChange={handleObjetivosChange}

            />{' '}
<label htmlFor="perderPeso">Perder peso</label><br />
<input

              type="checkbox"

              id="ganharMassa"

              name="objetivos"

              value="ganharMassa"

              checked={formData.objetivos.includes('ganharMassa')}

              onChange={handleObjetivosChange}

            />{' '}
<label htmlFor="ganharMassa">Ganhar massa muscular</label><br />
<input

              type="checkbox"

              id="condicionamento"

              name="objetivos"

              value="condicionamento"

              checked={formData.objetivos.includes('condicionamento')}

              onChange={handleObjetivosChange}

            />{' '}
<label htmlFor="condicionamento">Melhorar condicionamento físico</label><br />
<input

              type="checkbox"

              id="estresse"

              name="objetivos"

              value="estresse"

              checked={formData.objetivos.includes('estresse')}

              onChange={handleObjetivosChange}

            />{' '}
<label htmlFor="estresse">Reduzir estresse</label><br />
<input

              type="checkbox"

              id="outroObjetivo"

              name="objetivos"

              value="outro"

              checked={formData.objetivos.includes('outro')}

              onChange={handleObjetivosChange}

            />{' '}
<label htmlFor="outroObjetivo">Outro:</label>
</div>

          {mostrarDescricaoOutroObjetivo && (
<input

              type="text"

              id="descricaoOutroObjetivo"

              name="descricaoOutroObjetivo"

              placeholder="Descreva seu objetivo, se 'Outro'."

              value={formData.descricaoOutroObjetivo}

              onChange={handleChange}

              required={mostrarDescricaoOutroObjetivo}

            />

          )}
</fieldset>
<button type="submit">Enviar Inscrição</button>
</form>

      {/* NOVO: Lista de registros com botão de delete */}
<div style={{ marginTop: 24 }}>
<h2>Inscrições Salvas</h2>

        {carregando && <p>Carregando...</p>}

        {erro && <p style={{ color: "red" }}>{erro}</p>}

        {!carregando && !erro && registros.length === 0 && <p>Nenhum registro encontrado.</p>}

        {!carregando && !erro && registros.length > 0 && (
<ul style={{ listStyle: "none", padding: 0 }}>

            {registros.map((r) => (
<li key={r.id} style={{

                display: "flex",

                alignItems: "center",

                gap: 12,

                padding: "8px 0",

                borderBottom: "1px solid #eee"

              }}>
<span>
<strong>{r.nomeCompleto || "(sem nome)"}</strong>

                  {r.email ? ` — ${r.email}` : ""} {r.id ? ` (id: ${r.id})` : ""}
</span>
<button

                  onClick={() => handleDelete(r.id)}

                  style={{

                    marginLeft: "auto",

                    background: "red",

                    color: "white",

                    border: "none",

                    padding: "6px 10px",

                    borderRadius: 4,

                    cursor: "pointer",

                  }}
>

                  Excluir
</button>
</li>

            ))}
</ul>

        )}
</div>
</div>

  );

}

export default FormularioAcademia;
 