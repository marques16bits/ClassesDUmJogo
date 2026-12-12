class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        if (this.tipo === "mago") {
            ataque = "magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        } else {
            console.log("Tipo de heroi invalido.");
            return;
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

let herois = [
    new Heroi("Marques", 21, "mago"),
    new Heroi("Arthur", 25, "guerreiro"),
    new Heroi("Akira", 30, "monge"),
    new Heroi("Kenji", 23, "ninja")
];

function iniciarBatalha(herois) {
    for (let i = 0; i < herois.length; i++) {
        herois[i].atacar();
    }
}

iniciarBatalha(herois);
