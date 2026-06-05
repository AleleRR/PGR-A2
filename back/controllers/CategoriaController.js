import Categoria from '../models/Categoria.js';

const index = async (req, res) => {
    const categorias = await Categoria.findAll();
    res.json(categorias);
};

const selecionarPorId = async (req, res) => {
    const { id } = req.params;
    const categoria = await Categoria.findByPk(id);
    res.json(categoria);
};

const store = async (req, res) => {
    const { nome, valor_mensal } = req.body;
    const nova = await Categoria.create({ nome, valor_mensal });
    res.json(nova);
};

const alterar = async (req, res) => {
    const { id } = req.params;
    const { nome, valor_mensal } = req.body;
    await Categoria.update({ nome, valor_mensal }, { where: { id } });
    res.json({ mensagem: "Categoria alterada com sucesso!" });
};

const excluir = async (req, res) => {
    const { id } = req.params;
    await Categoria.destroy({ where: { id } });
    res.json({ mensagem: "Categoria excluída com sucesso!" });
};

export default { index, selecionarPorId, store, alterar, excluir };