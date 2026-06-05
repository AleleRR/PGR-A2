import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';

function ListarAlugueis() {
  const [alugueis, setAlugueis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensagem, setMensagem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    buscarAlugueis();
  }, []);

  const buscarAlugueis = async () => {
    try {
      const res = await api.get('/aluguel');
      setAlugueis(res.data);
    } catch (error) {
      setMensagem({ tipo: 'danger', texto: 'Erro ao carregar aluguéis.' });
    } finally {
      setLoading(false);
    }
  };

  const excluir = async (id) => {
    if (window.confirm('Deseja realmente excluir este aluguel?')) {
      try {
        await api.delete(`/aluguel/${id}`);
        setAlugueis(alugueis.filter(a => a.id !== id));
        setMensagem({ tipo: 'success', texto: 'Aluguel excluído com sucesso!' });
      } catch (error) {
        setMensagem({ tipo: 'danger', texto: 'Erro ao excluir o aluguel.' });
      }
    }
  };

  const formatarData = (data) => {
    if (!data) return '-';
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2><i className="bi bi-clipboard-check-fill me-2"></i>Aluguéis</h2>
        <Link to="/alugueis/novo" className="btn btn-dark">
          <i className="bi bi-plus-lg me-1"></i> Novo Aluguel
        </Link>
      </div>

      {mensagem && (
        <div className={`alert alert-${mensagem.tipo} alert-dismissible`} role="alert">
          {mensagem.texto}
          <button type="button" className="btn-close" onClick={() => setMensagem(null)}></button>
        </div>
      )}

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
        </div>
      ) : alugueis.length === 0 ? (
        <div className="alert alert-info">Nenhum aluguel cadastrado.</div>
      ) : (
        <div className="card">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Cliente</th>
                <th>Data Início</th>
                <th>Data Término</th>
                <th>Valor Total</th>
                <th className="text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {alugueis.map(a => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.cliente}</td>
                  <td>{formatarData(a.data_inicio)}</td>
                  <td>{formatarData(a.data_termino)}</td>
                  <td>R$ {parseFloat(a.valor_total).toFixed(2)}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() => navigate(`/alugueis/editar/${a.id}`)}
                    >
                      <i className="bi bi-pencil-fill"></i> Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => excluir(a.id)}
                    >
                      <i className="bi bi-trash-fill"></i> Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ListarAlugueis;
