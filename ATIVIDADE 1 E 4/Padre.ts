export class Priest {
    nome: string;
    vida: number;
    ataque: number;

    constructor(nome: string, vida: number, ataque: number) {
        this.nome = nome;
        this.vida = vida;
        this.ataque = ataque;
    }

    atacar(oponente: Priest): string {
        const chance = Math.random();
        if (chance <= 0.4) {
            return `${this.nome} converteu ${oponente.nome} para o seu lado! ${this.nome} é o vencedor!`;
        } else {
            oponente.vida -= this.ataque;
            return `${this.nome} atacou ${oponente.nome}, causando ${this.ataque} de dano. Vida restante de ${oponente.nome}: ${oponente.vida}`;
        }
    }

    contraAtacar(oponente: Priest): string {
        const chance = Math.random();
        if (chance <= 0.4) {
            return `${this.nome} converteu ${oponente.nome} para o seu lado durante o contra-ataque! ${this.nome} é o vencedor!`;
        } else {
            oponente.vida -= this.ataque;
            return `${this.nome} contra-atacou ${oponente.nome}, causando ${this.ataque} de dano. Vida restante de ${oponente.nome}: ${oponente.vida}`;
        }
    }

    aprimorarHabilidade(): never {
        throw new Error("Este personagem não pode executar esta ação");
    }

    regenerarVida(): string {
        const vidaRecuperada = this.vida * 0.1;
        this.vida += vidaRecuperada;
        return `${this.nome} regenerou ${vidaRecuperada.toFixed(2)} de vida. Vida atual: ${this.vida.toFixed(2)}`;
    }
}