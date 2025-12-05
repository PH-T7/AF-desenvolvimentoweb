// 1. Importar as ferramentas [cite: 3081-3083, 2160-2163]
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

// 2. Configurar para aceitar JSON e permitir o Angular (CORS) [cite: 3085, 2166, 2170]
app.use(express.json());
app.use(cors());

// 3. Conectar ao Banco de Dados [cite: 3087]
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Conectado ao MongoDB!"))
  .catch((err) => console.error("Erro ao conectar:", err));

// 4. Criar o Molde (Schema) das Transações [cite: 3095]
// A AF pede: Receitas/Despesas, Categoria, Data e Valor [cite: 3584]
const transacaoSchema = new mongoose.Schema({
  descricao: { type: String, required: true }, // Ex: "Salário"
  valor: { type: Number, required: true }, // Ex: 2500.00
  tipo: { type: String, required: true }, // "receita" ou "despesa"
  categoria: { type: String, required: true }, // Ex: "Moradia"
  data: { type: Date, default: Date.now }, // Data automática
});

// Criar o Modelo baseado no Molde
const Transacao = mongoose.model("Transacao", transacaoSchema);

// 5. As Rotas (O "Cardápio" da sua API)

// Rota GET: Listar todas as transações [cite: 3116]
app.get("/transacoes", async (req, res) => {
  try {
    const lista = await Transacao.find();
    res.json(lista);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// Rota POST: Criar uma nova transação [cite: 3108]
app.post("/transacoes", async (req, res) => {
  try {
    const nova = await Transacao.create(req.body);
    res.status(201).json(nova);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
});

// Rota DELETE: Apagar uma transação [cite: 2258, 3257]
app.delete("/transacoes/:id", async (req, res) => {
  try {
    await Transacao.findByIdAndDelete(req.params.id);
    res.json({ mensagem: "Deletado com sucesso!" });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// 6. Ligar o Servidor [cite: 3122]
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000!");
});
