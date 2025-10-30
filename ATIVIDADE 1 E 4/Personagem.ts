export class Personagem {
    private nome: string;
    private forca: number;
    private habilidadeMental: number;
    private poderDeAtaque: number;
    private esquiva: number;
    private resistencia: number;
    private vidaAtual: number;
    private vidaMaxima: number;

    constructor(
        nome: string,
        forca: number,
        habilidadeMental: number,
        poderDeAtaque: number,
        esquiva: number,
        resistencia: number,
        vidaMaxima: number
    ) {
        this.nome = nome;
        this.forca = forca;
        this.habilidadeMental = habilidadeMental;
        this.poderDeAtaque = poderDeAtaque;
        this.esquiva = esquiva;
        this.resistencia = resistencia;
        this.vidaAtual = vidaMaxima;
        this.vidaMaxima = vidaMaxima;
    }

    public getNome(): string {
        return this.nome;
    }

    public setNome(nome: string): void {
        this.nome = nome;
    }

    public getVidaAtual(): number {
        return this.vidaAtual;
    }

    public setVidaAtual(vida: number): void {
        this.vidaAtual = Math.min(vida, this.vidaMaxima);
    }

    public getVidaMaxima(): number {
        return this.vidaMaxima;
    }

    public setVidaMaxima(vidaMaxima: number): void {
        this.vidaMaxima = vidaMaxima;
    }

    public getPoderDeAtaque(): number {
        return this.poderDeAtaque;
    }

    public setPoderDeAtaque(poderDeAtaque: number): void {
        this.poderDeAtaque = poderDeAtaque;
    }

    public atacar(oponente: Personagem): void {
        console.log(`${this.nome} atacou ${oponente.getNome()}.`);
    }

    public contraAtacar(oponente: Personagem): void {
        console.log(`${this.nome} contra-atacou ${oponente.getNome()}.`);
    }

    public aprimorarHabilidade(): void {
        console.log(`${this.nome} tentou aprimorar sua habilidade.`);
    }

    public regenerarVida(): void {
        console.log(`${this.nome} regenerou vida.`);
    }
}
