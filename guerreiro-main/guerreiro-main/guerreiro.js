// Classe Guerreiro
var Guerreiro = /** @class */ (function () {
    function Guerreiro(nome, forca, esquiva, resistencia, vidaMaxima) {
        this.habilidadeMental = 0;
        // Nome deve ter sufixo "Warrior"
        this.nome = nome.endsWith(" Warrior") ? nome : "".concat(nome, " Warrior");
        // Atributos com limites definidos
        this.forca = Math.min(Math.max(forca, 1), 1000);
        this.esquiva = Math.min(Math.max(esquiva, 0), 50);
        this.resistencia = Math.min(Math.max(resistencia, 0), 90);
        this.vidaMaxima = Math.min(Math.max(vidaMaxima, 1), 40000);
        this.vidaAtual = this.vidaMaxima;
        // Poder de ataque = força * 10
        this.poderDeAtaque = this.forca * 10;
    }
    // Função auxiliar - chance de acerto baseada na esquiva do oponente
    Guerreiro.prototype.acertou = function (esquivaOponente) {
        var chance = Math.random() * 100;
        return chance > esquivaOponente; // quanto maior a esquiva, menor a chance de acerto
    };
    // ATAQUE
    Guerreiro.prototype.atacar = function (oponente) {
        console.log("".concat(this.nome, " est\u00E1 atacando ").concat(oponente.nome, "..."));
        if (!this.acertou(oponente.esquiva)) {
            console.log("".concat(this.nome, " errou o ataque!"));
        }
        else {
            // Cálculo do dano
            var danoBruto = this.poderDeAtaque;
            var danoEfetivo = danoBruto * (1 - oponente.resistencia / 100);
            oponente.vidaAtual = Math.max(oponente.vidaAtual - danoEfetivo, 0);
            console.log("".concat(this.nome, " acertou! ").concat(oponente.nome, " perdeu ").concat(danoEfetivo.toFixed(2), " de vida."));
        }
        // Contra-ataque automático
        if (oponente.vidaAtual > 0) {
            oponente.contraAtacar(this);
        }
    };
    // CONTRA-ATAQUE
    Guerreiro.prototype.contraAtacar = function (oponente) {
        console.log("".concat(this.nome, " contra-ataca ").concat(oponente.nome, "!"));
        if (!this.acertou(oponente.esquiva)) {
            console.log("".concat(this.nome, " errou o contra-ataque!"));
        }
        else {
            var danoBruto = this.poderDeAtaque;
            var danoEfetivo = danoBruto * (1 - oponente.resistencia / 100);
            oponente.vidaAtual = Math.max(oponente.vidaAtual - danoEfetivo, 0);
            console.log("".concat(this.nome, " acertou o contra-ataque! ").concat(oponente.nome, " perdeu ").concat(danoEfetivo.toFixed(2), " de vida."));
        }
    };
    // APRIMORAR HABILIDADE PRINCIPAL
    Guerreiro.prototype.aprimorarHabilidadePrincipal = function () {
        var incremento = this.forca * 0.1;
        this.forca += incremento;
        this.poderDeAtaque = this.forca * 10;
        console.log("".concat(this.nome, " aprimorou sua for\u00E7a! Nova for\u00E7a: ").concat(this.forca.toFixed(2), ", poder de ataque: ").concat(this.poderDeAtaque.toFixed(2)));
    };
    // REGENERAR VIDA
    Guerreiro.prototype.regenerarVida = function () {
        var recuperado = this.vidaMaxima * 0.05;
        this.vidaAtual = Math.min(this.vidaAtual + recuperado, this.vidaMaxima);
        console.log("".concat(this.nome, " regenerou ").concat(recuperado.toFixed(2), " de vida. Vida atual: ").concat(this.vidaAtual.toFixed(2)));
    };
    // Exibir status do guerreiro
    Guerreiro.prototype.status = function () {
        console.log("\n  ====== STATUS DE ".concat(this.nome, " ======\n  For\u00E7a: ").concat(this.forca.toFixed(2), "\n  Poder de Ataque: ").concat(this.poderDeAtaque.toFixed(2), "\n  Esquiva: ").concat(this.esquiva, "%\n  Resist\u00EAncia: ").concat(this.resistencia, "%\n  Vida: ").concat(this.vidaAtual.toFixed(2), " / ").concat(this.vidaMaxima, "\n  ===================================\n      "));
    };
    return Guerreiro;
}());
// ====== EXEMPLO DE USO ======
var guerreiro1 = new Guerreiro("Ragnar", 500, 20, 40, 20000);
var guerreiro2 = new Guerreiro("Loki", 450, 25, 30, 18000);
guerreiro1.status();
guerreiro2.status();
guerreiro1.atacar(guerreiro2);
guerreiro2.aprimorarHabilidadePrincipal();
guerreiro2.regenerarVida();
guerreiro1.status();
guerreiro2.status();
