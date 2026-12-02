 const categoriaService = require("../services/categoriaService");

 async function listar(req, res) {
  const categorias = await categoriaService.listarCategorias(req.query);
  res.status(200).json(categorias);
}

async function buscarPorId(req, res) {
  const categorias = await categoriaService.buscarCategoriaPorId(req.params.id);
  if (!categorias) {
    res.status(404).json({ erro: "Categoria nao encontrada" });
    return;
  }
  res.status(200).json(categorias);
}

async function criar(req, res) {
  const erro = categoriaService.validarCategoria(req.body, true);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

  const novaCategoria = await categoriaService.criarCategoria(req.body);
  res.status(201).json(novaCategoria);
}

async function deletar(req, res) {
  const deletou = await categoriaService.deletarCategoria(req.params.id);
  if (!deletou) {
    res.status(404).json({ erro: "Categoria nao encontrada" });
    return;
  }
  res.status(204).send();
}

async function atualizarCategoria(id, dados) {
const [resultado] = await db.query("UPDATE categorias SET nome = ? WHERE id = ?", [
dados.nome,
id,
]);
if (resultado.affectedRows === 0) return null;
return await buscarCategoriaPorId(id);
}

async function atualizar(req, res) {
  const { id } = req.params;
  const { nome } = req.body;

  const categoriaAtualizada = await atualizarCategoria(id, { nome });

  if (!categoriaAtualizada) {
    return res.status(404).json({ erro: "Categoria não encontrada" });
  }

  return res.status(200).json(categoriaAtualizada);
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  deletar,
  atualizar,
};
