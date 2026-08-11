const express = require("express");

const app = express();

app.use(express.json());

app.get("/api/musicas", (req, res) => {
    const musicas = musicaDAO.listarTodas();

    const resumo = [];

    for (let i = 0; i < musicas.length; i++) {
        const musica = musicas[i];

        resumo.push({
            id: musica.id,
            nome: musica.nome,
            artista: musica.artista,
            totalPartes: musica.partes.length
        });
    }

    res.status(200).json(resumo);
});

app.get("/api/musicas/:id", (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({
            erro: "ID inválido"
        });
    }

    const musica = musicaDAO.buscarPorId(id);

    if (!musica) {
        return res.status(404).json({
            erro: `Música com id ${id} não encontrada`
        });
    }

    res.status(200).json(musica);
});

app.post("/api/musicas", (req, res) => {
    const { nome, artista } = req.body;

    if (!nome || !artista) {
        return res.status(400).json({
            erro: "Campos obrigatórios: nome, artista"
        });
    }

    const musica = musicaDAO.inserir(nome, artista);

    res.status(201).json(musica);
});

app.put("/api/musicas/:id", (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({
            erro: "ID inválido"
        });
    }

    const { nome, artista } = req.body;

    if (!nome || !artista) {
        return res.status(400).json({
            erro: "Campos obrigatórios: nome, artista"
        });
    }

    const musica = musicaDAO.atualizar(id, nome, artista);

    if (!musica) {
        return res.status(404).json({
            erro: `Música com id ${id} não encontrada`
        });
    }

    res.status(200).json(musica);
});

app.delete("/api/musicas/:id", (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({
            erro: "ID inválido"
        });
    }

    const musica = musicaDAO.remover(id);

    if (!musica) {
        return res.status(404).json({
            erro: `Música com id ${id} não encontrada`
        });
    }

    res.status(200).json(musica);
});

app.use((err, req, res, next) => {
    console.error("Erro no servidor:", err.message);

    res.status(500).json({
        erro: "Erro interno do servidor"
    });
});