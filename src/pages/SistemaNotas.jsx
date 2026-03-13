import React, { useState } from 'react';
import "../App.css";

const SistemaNotas = () => {
  const [alunos, setAlunos] = useState([
    { id: 1, nome: "Mariana Silva", nota: 9.5 },
    { id: 2, nome: "João Pedro", nota: 7.0 }
  ]);
  
  const [novoNome, setNovoNome] = useState('');
  const [novaNota, setNovaNota] = useState('');

  const adicionarAluno = (e) => {
    e.preventDefault();
    if (novoNome && novaNota !== '') {
      const novoRegistro = {
        id: Date.now(),
        nome: novoNome,
        nota: parseFloat(novaNota)
      };
      setAlunos([...alunos, novoRegistro]);
      setNovoNome('');
      setNovaNota('');
    }
  };

  const editarNota = (id) => {
    const aluno = alunos.find(a => a.id === id);
    const novoValor = prompt(`Nova nota para ${aluno.nome}:`, aluno.nota);
    
    if (novoValor !== null && novoValor !== "") {
      setAlunos(alunos.map(a => 
        a.id === id ? { ...a, nota: parseFloat(novoValor) } : a
      ));
    }
  };

  const removerAluno = (id) => {
    if (window.confirm("Tem certeza que deseja excluir este registro?")) {
      setAlunos(alunos.filter(aluno => aluno.id !== id));
    }
  };

  return (
    <div className="container">
      <h2 className="titulo">🎓 Sistema de Gestão Escolar</h2>

      <form onSubmit={adicionarAluno} className="form-cadastro">
        <input
          className="input-field"
          type="text"
          placeholder="Nome do Aluno"
          value={novoNome}
          onChange={(e) => setNovoNome(e.target.value)}
          required
        />
        <input
          className="input-field"
          type="number"
          step="0.1"
          max="10"
          min="0"
          placeholder="Nota"
          value={novaNota}
          onChange={(e) => setNovaNota(e.target.value)}
          required
        />
        <button type="submit" className="botao-add">Cadastrar</button>
      </form>

      <table className="tabela-alunos">
        <thead>
          <tr>
            <th>Aluno</th>
            <th>Nota</th>
            <th style={{ textAlign: 'center' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno) => (
            <tr key={aluno.id}>
              <td>{aluno.nome}</td>
              <td className="nota-destaque">{aluno.nota.toFixed(1)}</td>
              <td style={{ textAlign: 'center' }}>
                <div className="acoes">
                  <button onClick={() => editarNota(aluno.id)} className="btn-acao">✏️</button>
                  <button onClick={() => removerAluno(aluno.id)} className="btn-acao">🗑️</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {alunos.length === 0 && <p className="vazio">Nenhum aluno encontrado.</p>}
    </div>
  );
};

export default SistemaNotas; 
