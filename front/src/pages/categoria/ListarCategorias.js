import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';

function ListarCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensagem, setMensagem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    buscarCategorias();
  }, []);

  const buscarCategorias = async () => {
    try {
      const res = await api.get('/categoria');
      setCategorias(res.data);
    } catch (error) {
      setMensagem({ tipo: 'danger', texto: 'Erro ao carregar categorias.' });
    } finally {
      setLoading(false);
    }
  };

  const excluir = async (id) => {
    if (window.confirm('Deseja realmente excluir esta categoria?')) {
      try {
        await api.delete(`/categoria/${id}`);
        setCategorias(categorias.filter(c => c.id !== id));
        setMensagem({ tipo: 'success', texto: 'Categoria excluída com sucesso!' });
      } catch (error) {
        setMensagem({ tipo: 'danger', texto: 'Erro ao excluir a categoria.' });
      }
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2><i className="bi bi-tags-fill me-2"></i>Categorias</h2>
        <Link to="/categorias/novo" className="btn btn-dark">
          <i className="bi bi-plus-lg me-1"></i> Nova Categoria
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
      ) : categorias.length === 0 ? (
        <div className="alert alert-info">Nenhuma categoria cadastrada.</div>
      ) : (
        <div className="card">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Nome</th>
                <th>Valor Mensal</th>
                <th className="text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map(cat => (
                <tr key={cat.id}>
                  <td>{cat.id}</td>
                  <td>{cat.nome}</td>
                  <td>R$ {parseFloat(cat.valor_mensal).toFixed(2)}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() => navigate(`/categorias/editar/${cat.id}`)}
                    >
                      <i className="bi bi-pencil-fill"></i> Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => excluir(cat.id)}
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

export default ListarCategorias;
