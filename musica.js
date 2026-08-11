const { Parte } = require('./parte');

class Musica {
    constructor(nome, artista) {
        this.id = null;
        this.nome = nome;
        this.artista = artista;
        this.partes = [];
    }

    addParte(parte, tempo) {
        const novaParte = new Parte(parte, tempo);

        this.partes.push(novaParte);

        return novaParte;
    }
}

module.exports = { Musica };