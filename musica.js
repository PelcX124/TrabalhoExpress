class Musica {

    constructor(nome, artista, id) {
        this.nome = nome;
        this.artista = artista;
        this.partes = []; 
        this.parte = ""
        if(!id){ 
            this.id=null;
        }else{
            this.id = id;
        }
    }

    addParte(letra, tempo) { 
        try {
            if( tempo === undefined || tempo === null ){
                throw new Error("Parte da Musica com problema!");
                
            }
            this.parte = {letra, tempo}

            this.partes.push(this.parte);

        } catch (error) {
            console.log("Erro ao addParte: " + error.message);
        }
    }

    getLetraInteira(){

        let letra = "";

        this.partes.forEach((parte) => {
            letra += parte.letra;
        });
        return letra;
    }
}

module.exports = {Musica};