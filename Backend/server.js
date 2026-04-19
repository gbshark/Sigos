const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Libera o acesso para o seu frontend
app.use(express.json()); // Permite que o Node entenda quando você envia dados em JSON

// --- ESPAÇO PARA O FUTUnRO BANCO DE DADOS ---
// Se for Mock, os dados ficam aqui. 
// Se for MySQL, a conexão entra aqui.
let sugestoes = [
    { id: 1, titulo: "Melhorar Wi-Fi da Fábrica", votos: 15, autor: "Carlos" }
];

// Rota que o seu Mural vai usar para listar as sugestões
app.get('/api/sugestoes', (req, res) => {
    res.json(sugestoes);
});

// Rota para o Dashboard pegar os Top 2 (Destaques)
app.get('/api/destaques', (req, res) => {
    const ordenadas = [...sugestoes].sort((a, b) => b.votos - a.votos);
    res.json(ordenadas.slice(0, 2));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}. O motor está pronto!`);
});