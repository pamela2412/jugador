class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido";
    }

    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

const heroi1 = new Heroi("Gandalf", 2019, "mago");
heroi1.atacar();
const heroi2 = new Heroi("Conan", 35, "guerreiro");
heroi2.atacar();

const heroi3 = new Heroi("Lee", 28, "monge");
heroi3.atacar();

const heroi4 = new Heroi("Ryu", 22, "ninja");
heroi4.atacar();
