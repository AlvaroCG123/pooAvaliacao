// Classe Guerreiro
class Guerreiro {
    nome: string;
    forca: number;
    habilidadeMental: number = 0;
    poderDeAtaque: number;
    esquiva: number;
    resistencia: number;
    vidaMaxima: number;
    vidaAtual: number;
  
    constructor(
      nome: string,
      forca: number,
      esquiva: number,
      resistencia: number,
      vidaMaxima: number
    ) {
      
      this.nome = nome.endsWith(" Warrior") ? nome : `${nome} Warrior`;
  
      
      this.forca = Math.min(Math.max(forca, 1), 1000);
      this.esquiva = Math.min(Math.max(esquiva, 0), 50);
      this.resistencia = Math.min(Math.max(resistencia, 0), 90);
      this.vidaMaxima = Math.min(Math.max(vidaMaxima, 1), 40000);
      this.vidaAtual = this.vidaMaxima;
  
      
      this.poderDeAtaque = this.forca * 10;
    }
  
   
    private acertou(esquivaOponente: number): boolean {
      const chance = Math.random() * 100;
      return chance > esquivaOponente; 
    }
  
   
    atacar(oponente: Guerreiro): void {
      console.log(`${this.nome} está atacando ${oponente.nome}...`);
  
      if (!this.acertou(oponente.esquiva)) {
        console.log(`${this.nome} errou o ataque!`);
      } else {
       
        const danoBruto = this.poderDeAtaque;
        const danoEfetivo = danoBruto * (1 - oponente.resistencia / 100);
        oponente.vidaAtual = Math.max(oponente.vidaAtual - danoEfetivo, 0);
        console.log(
          `${this.nome} acertou! ${oponente.nome} perdeu ${danoEfetivo.toFixed(
            2
          )} de vida.`
        );
      }
  
      
      if (oponente.vidaAtual > 0) {
        oponente.contraAtacar(this);
      }
    }
  
    
    contraAtacar(oponente: Guerreiro): void {
      console.log(`${this.nome} contra-ataca ${oponente.nome}!`);
  
      if (!this.acertou(oponente.esquiva)) {
        console.log(`${this.nome} errou o contra-ataque!`);
      } else {
        const danoBruto = this.poderDeAtaque;
        const danoEfetivo = danoBruto * (1 - oponente.resistencia / 100);
        oponente.vidaAtual = Math.max(oponente.vidaAtual - danoEfetivo, 0);
        console.log(
          `${this.nome} acertou o contra-ataque! ${oponente.nome} perdeu ${danoEfetivo.toFixed(
            2
          )} de vida.`
        );
      }
    }
  
    
    aprimorarHabilidadePrincipal(): void {
      const incremento = this.forca * 0.1;
      this.forca += incremento;
      this.poderDeAtaque = this.forca * 10;
      console.log(
        `${this.nome} aprimorou sua força! Nova força: ${this.forca.toFixed(
          2
        )}, poder de ataque: ${this.poderDeAtaque.toFixed(2)}`
      );
    }
  
    
    regenerarVida(): void {
      const recuperado = this.vidaMaxima * 0.05;
      this.vidaAtual = Math.min(this.vidaAtual + recuperado, this.vidaMaxima);
      console.log(
        `${this.nome} regenerou ${recuperado.toFixed(
          2
        )} de vida. Vida atual: ${this.vidaAtual.toFixed(2)}`
      );
    }
  
    status(): void {
      console.log(`
  ====== STATUS DE ${this.nome} ======
  Força: ${this.forca.toFixed(2)}
  Poder de Ataque: ${this.poderDeAtaque.toFixed(2)}
  Esquiva: ${this.esquiva}%
  Resistência: ${this.resistencia}%
  Vida: ${this.vidaAtual.toFixed(2)} / ${this.vidaMaxima}
  ===================================
      `);
    }
  }
  
 
  const guerreiro1 = new Guerreiro("Ragnar", 500, 20, 40, 20000);
const guerreiro2 = new Guerreiro("Loki", 450, 25, 30, 18000);

guerreiro1.status();
guerreiro2.status();

guerreiro1.atacar(guerreiro2);
guerreiro2.aprimorarHabilidadePrincipal();
guerreiro2.regenerarVida();

guerreiro1.status();
guerreiro2.status();
  