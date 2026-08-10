const { Musica } = require('../musica');

class MusicaDAO {

    constructor() {
        this.musicas = [];
        this.proximoId = 1;

        this._carregarDadosIniciais();
    }

    listarTodas() {
        return this.musicas;
    }

    buscarPorId(id) {
        return this.musicas.find(musica => musica.id === id) || null;
    }

    inserir(nome, artista) {
        const musica = new Musica(nome, artista);

        musica.id = this.proximoId++;

        this.musicas.push(musica);

        return musica;
    }

    atualizar(id, nome, artista) {
        const musica = this.buscarPorId(id);

        if (!musica) {
            return null;
        }

        musica.nome = nome;
        musica.artista = artista;

        return musica;
    }

    remover(id) {
        const indice = this.musicas.findIndex(musica => musica.id === id);

        if (indice === -1) {
            return null;
        }

        return this.musicas.splice(indice, 1)[0];
    }

    _carregarDadosIniciais() {
        const musica = this.inserir('Do For Love', '2Pac');

        musica.addParte("Turn it up loud", 2000);
        musica.addParte("Hahaha, hahaha (hey, man)", 2500);
        musica.addParte("You a little sucker for love, Pac (I can't lie)", 3000);
        musica.addParte("Word up (I'ma sucker for love), hahahahaha", 3000);

        // Cole aqui o restante dos seus addParte(...)
    }
}

module.exports = new MusicaDAO();