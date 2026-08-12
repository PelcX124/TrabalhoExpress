const { Musica } = require('../musica.js');

class MusicaDAO {
    constructor() {
        this.musicas = [];
        this.proximoId = 1;

        this._carregarDadosIniciais();
    }

    _carregarDadosIniciais() {
        const blindingLights = this.inserir("Blinding Lights", "The Weeknd");

        blindingLights.addParte("I've been tryna call", 0);
        blindingLights.addParte("I've been on my own for long enough", 4000);
        blindingLights.addParte("Maybe you can show me how to love, maybe", 8000);
        blindingLights.addParte("I'm going through withdrawals", 13000);
        blindingLights.addParte("You don't even have to do too much", 17000);
        blindingLights.addParte("You can turn me on with just a touch, baby", 21000);
        blindingLights.addParte("I look around and", 26000);
        blindingLights.addParte("Sin city's cold and empty (oh)", 29000);
        blindingLights.addParte("No one's around to judge me (oh)", 33000);
        blindingLights.addParte("I can't see clearly when you're gone", 37000);

        blindingLights.addParte("I said: Ooh, I'm blinded by the lights", 42000);
        blindingLights.addParte("No, I can't sleep until I feel your touch", 46000);
        blindingLights.addParte("I said: Ooh, I'm drowning in the night", 51000);
        blindingLights.addParte("Oh, when I'm like this, you're the one I trust", 55000);

        blindingLights.addParte("Hey, hey, hey", 60000);
        blindingLights.addParte("I'm running out of time", 63000);
        blindingLights.addParte("'Cause I can see the Sun light up the sky", 67000);
        blindingLights.addParte("So I hit the road in overdrive, baby, oh", 72000);

        blindingLights.addParte("The city's cold and empty (oh)", 78000);
        blindingLights.addParte("No one's around to judge me (oh)", 82000);
        blindingLights.addParte("I can't see clearly when you're gone", 86000);

        blindingLights.addParte("I said: Ooh, I'm blinded by the lights", 91000);
        blindingLights.addParte("No, I can't sleep until I feel your touch", 95000);
        blindingLights.addParte("I said: Ooh, I'm drowning in the night", 100000);
        blindingLights.addParte("Oh, when I'm like this, you're the one I trust", 104000);

        blindingLights.addParte("I'm just coming back to let you know (back to let you know)", 112000);
        blindingLights.addParte("I can never say it on the phone (say it on the phone)", 117000);
        blindingLights.addParte("Will never let you go this time (ooh)", 122000);

        blindingLights.addParte("I said: Ooh, I'm blinded by the lights", 128000);
        blindingLights.addParte("No, I can't sleep until I feel your touch", 132000);

        blindingLights.addParte("Hey, hey, hey", 137000);
        blindingLights.addParte("Hey, hey, hey", 141000);

        blindingLights.addParte("I said: Ooh, I'm blinded by the lights", 145000);
        blindingLights.addParte("No, I can't sleep until I feel your touch", 150000);

    }

    listarTodas() {
        return this.musicas;
    }

    buscarPorId(id) {
        return this.musicas.find(m => m.id === id) || null;
    }

    inserir(nome, artista) {
        const novaMusica = new Musica(nome, artista);

        novaMusica.id = this.proximoId++;

        this.musicas.push(novaMusica);

        return novaMusica;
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
        const indice = this.musicas.findIndex(m => m.id === id);

        if (indice === -1) {
            return null;
        }

        return this.musicas.splice(indice, 1)[0];
    }
}

module.exports = new MusicaDAO();