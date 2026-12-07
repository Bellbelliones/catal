import { useState } from 'react';

export function OcorrenciasPage() {
  const [data, setData] = useState('');
  const [tipo, setTipo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [alunosSelecionados, setAlunosSelecionados] = useState<number[]>([]);

  // Dados fictícios para testar a selecção múltipla.
  const alunos = [
    { id: 1, nome: 'Ana' },
    { id: 2, nome: 'Paulo' },
    { id: 3, nome: 'Maria' },
    { id: 4, nome: 'Carlos' },
  ];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (alunosSelecionados.length === 0) {
      alert('Seleccione pelo menos um aluno.');
      return;
    }

    console.log({
      data,
      tipo,
      descricao,
      alunosSelecionados,
    });

    alert('Formulário validado! Os dados estão disponíveis para teste.');
  }

  return (
    <section className="card" aria-labelledby="ocorrencias-title">
      <span className="badge">Módulo 3 · Issue #4</span>

      <h1 id="ocorrencias-title">
        Registo de Ocorrências
      </h1>

      <p className="muted">
        Registe uma ocorrência escolar e identifique os alunos envolvidos.
      </p>

      <form className="ocorrencias-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="data">Data da ocorrência</label>
          <input
            id="data"
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tipo">Tipo de ocorrência</label>
          <select
            id="tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            required
          >
            <option value="">Seleccione o tipo</option>
            <option value="comportamento">Comportamento inadequado</option>
            <option value="conflito">Conflito entre alunos</option>
            <option value="indisciplina">Indisciplina</option>
            <option value="outro">Outro</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição da ocorrência</label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva o que aconteceu..."
            rows={4}
            required
          />
        </div>

        <div className="form-group">
          <fieldset>
            <legend>Alunos envolvidos</legend>

            {alunos.map((aluno) => (
              <label key={aluno.id}>
                <input
                  type="checkbox"
                  checked={alunosSelecionados.includes(aluno.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setAlunosSelecionados((anteriores) => [
                        ...anteriores,
                        aluno.id,
                      ]);
                    } else {
                      setAlunosSelecionados((anteriores) =>
                        anteriores.filter((id) => id !== aluno.id)
                      );
                    }
                  }}
                />
                {aluno.nome}
              </label>
            ))}
          </fieldset>
        </div>

        <button type="submit" className="btn btn-primary">
          Registar ocorrência
        </button>
      </form>
    </section>
  );
}