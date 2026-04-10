import db from './DatabaseInstance';

export default class GestorDados {

  constructor() {
    this.criarTabela();
  }

  criarTabela() {
    db.execAsync(`
      CREATE TABLE IF NOT EXISTS PRODUTO (
        CODIGO INTEGER PRIMARY KEY NOT NULL,
        NOME TEXT,
        QUANTIDADE INTEGER
      );
    `);
  }

  async adicionarProduto(produto) {
    await db.runAsync(
      'INSERT INTO PRODUTO (CODIGO, NOME, QUANTIDADE) VALUES (?, ?, ?)',
      [produto.codigo, produto.nome, produto.quantidade]
    );
  }

  async removerProduto(codigo) {
    await db.runAsync(
      'DELETE FROM PRODUTO WHERE CODIGO = ?',
      [codigo]
    );
  }

  async obterTodos() {
    const result = await db.getAllAsync('SELECT * FROM PRODUTO');
    return result;
  }
}