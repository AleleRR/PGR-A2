import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api';

function FormAluguel() {
  const [cliente, setCliente] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataTermino, setDataTermino] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    // Busca as categorias para popular o select
    api.get('/categoria')
      .then(res => setCategorias(res.data))
      .catch(() => setMensagem({ tipo: 'danger', texto: 'Erro ao carregar categorias.' }));

    // Se for edição, busca os dados do aluguel
    if (id) {
      api.get(`/aluguel/${id}`)
        .then(res => {
          setCliente(res.data.cliente);
          setDataInicio(res.data.data_inicio);
          setDataTermino(res.data.data_termino);
          setCategoriaId(res.data.categoria_id);
        })
        .catch(() => setMensagem({ tipo: 'danger', texto: 'Erro ao carregar aluguel.' }));
    }
  }, [id]);

  const salvar = async () => {
    if (!cliente || !dataInicio || !dataTermino || !categoriaId) {
      setMensagem({ tipo: 'warning', texto: 'Preencha todos os campos.' });
      return;
    }

    if (dataTermino <= dataInicio) {
      setMensagem({ tipo: 'warning', texto: 'A data de término deve ser posterior à data de início.' });
      return;
    }

    setLoading(true);
    try {
      const dados = {
        cliente,
        data_inicio: dataInicio,
        data_termino: dataTermino,
        categoria_id: categoriaId
      };

      if (id) {
        // Edição: PUT /aluguel/:id
        await api.put(`/aluguel/${id}`, dados);
        setMensagem({ tipo: 'success', texto: 'Aluguel alterado com sucesso!' });
      } else {
        // Criação: POST /alugar (rota específica do back-end)
        await api.post('/alugar', dados);
        setMensagem({ tipo: 'success', texto: 'Aluguel cadastrado com sucesso! O valor total foi calculado automaticamente.' });
      }

      setTimeout(() => navigate('/alugueis'), 1800);
    } catch (error) {
      setMensagem({ tipo: 'danger', texto: 'Erro ao salvar aluguel. Verifique os dados e tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-7">
        <div className="card">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">
              <i className="bi bi-clipboard-plus-fill me-2"></i>
              {id ? 'Editar Aluguel' : 'Novo Aluguel'}
            </h5>
          </div>
          <div className="card-body">
            {mensagem && (
              <div className={`alert alert-${mensagem.tipo}`} role="alert">
                {mensagem.texto}
              </div>
            )}

            <div className="mb-3">
              <label className="form-label fw-semibold">Nome do Cliente</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ex: João da Silva"
                value={cliente}
                onChange={e => setCliente(e.target.value)}
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Data de Início</label>
                <input
                  type="date"
                  className="form-control"
                  value={dataInicio}
                  onChange={e => setDataInicio(e.target.value)}
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Data de Término</label>
                <input
                  type="date"
                  className="form-control"
                  value={dataTermino}
                  onChange={e => setDataTermino(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Categoria do Móvel</label>
              <select
                className="form-select"
                value={categoriaId}
                onChange={e => setCategoriaId(e.target.value)}
              >
                <option value="">Selecione uma categoria...</option>
                {categorias.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nome} — R$ {parseFloat(cat.valor_mensal).toFixed(2)}/mês
                  </option>
                ))}
              </select>
            </div>

            {!id && (
              <div className="alert alert-info py-2">
                <i className="bi bi-info-circle me-1"></i>
                O valor total será calculado automaticamente com base na categoria e período selecionados.
              </div>
            )}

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
              <Link to="/alugueis" className="btn btn-outline-secondary">
                <i className="bi bi-arrow-left me-1"></i>Cancelar
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormAluguel;
