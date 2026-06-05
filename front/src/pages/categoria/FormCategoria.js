import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api';

function FormCategoria() {
  const [nome, setNome] = useState('');
  const [valorMensal, setValorMensal] = useState('');
  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      api.get(`/categoria/${id}`)
        .then(res => {
          setNome(res.data.nome);
          setValorMensal(res.data.valor_mensal);
        })
        .catch(() => {
          setMensagem({ tipo: 'danger', texto: 'Erro ao carregar categoria.' });
        });
    }
  }, [id]);

  const salvar = async () => {
    if (!nome || !valorMensal) {
      setMensagem({ tipo: 'warning', texto: 'Preencha todos os campos.' });
      return;
    }

    setLoading(true);
    try {
      const dados = { nome, valor_mensal: valorMensal };

      if (id) {
        await api.put(`/categoria/${id}`, dados);
        setMensagem({ tipo: 'success', texto: 'Categoria alterada com sucesso!' });
      } else {
        await api.post('/categoria', dados);
        setMensagem({ tipo: 'success', texto: 'Categoria cadastrada com sucesso!' });
      }

      setTimeout(() => navigate('/categorias'), 1500);
    } catch (error) {
      setMensagem({ tipo: 'danger', texto: 'Erro ao salvar categoria.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">
              <i className="bi bi-tag-fill me-2"></i>
              {id ? 'Editar Categoria' : 'Nova Categoria'}
            </h5>
          </div>
          <div className="card-body">
            {mensagem && (
              <div className={`alert alert-${mensagem.tipo}`} role="alert">
                {mensagem.texto}
              </div>
            )}

            <div className="mb-3">
              <label className="form-label fw-semibold">Nome da Categoria</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ex: Cadeiras, Sofás, Mesas..."
                value={nome}
                onChange={e => setNome(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Valor Mensal (R$)</label>
              <input
                type="number"
                className="form-control"
                placeholder="Ex: 150.00"
                step="0.01"
                min="0"
                value={valorMensal}
                onChange={e => setValorMensal(e.target.value)}
              />
            </div>

            <div className="d-flex gap-2 mt-4">
              <button
                className="btn btn-dark"
                onClick={salvar}
                disabled={loading}
              >
                {loading
                  ? <><span className="spinner-border spinner-border-sm me-2"></span>Salvando...</>
                  : <><i className="bi bi-check-lg me-1"></i>Salvar</>
                }
              </button>
              <Link to="/categorias" className="btn btn-outline-secondary">
                <i className="bi bi-arrow-left me-1"></i>Cancelar
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormCategoria;
