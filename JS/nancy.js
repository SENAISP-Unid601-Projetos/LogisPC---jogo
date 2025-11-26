// Constantes de direção
const NANCY_DIREITA = 1;
const NANCY_ESQUERDA = 2;
const NANCY_CIMA = 3;
const NANCY_BAIXO = 4;

function Nancy(context, teclado, imagem) {
    this.context = context;
    this.teclado = teclado;
    this.velocidade = 5;

    // Spritesheet
    this.sheet = new Spritesheet(context, imagem, 4, 9); // 4 linhas, 9 colunas
    this.sheet.intervalo = 60;

    this.andando = false;
    this.direcao = NANCY_DIREITA;

    // Posição inicial
    this.x = 100;
    this.y = 500;

    // Tamanho do quadro
    this.largura = 0;
    this.altura = 0;

    // Só calcular quando a imagem carregar
    imagem.onload = () => {
        this.largura = imagem.width / this.sheet.numColunas;
        this.altura = imagem.height / this.sheet.numLinhas;
    }
}

Nancy.prototype = {
    atualizar: function() {
       this.andando = false;

    // MOVIMENTO DIREITA
    if (this.teclado.pressionada("ArrowRight")) {
        this.direcao = NANCY_DIREITA;
        this.andando = true;
        this.x += this.velocidade;
        this.sheet.linha = 2;
        this.sheet.proximoQuadro();
    }

    // MOVIMENTO ESQUERDA
    if (this.teclado.pressionada("ArrowLeft")) {
        this.direcao = NANCY_ESQUERDA;
        this.andando = true;
        this.x -= this.velocidade;
        this.sheet.linha = 3;
        this.sheet.proximoQuadro();
    }

    // MOVIMENTO CIMA
    if (this.teclado.pressionada("ArrowUp")) {
        this.direcao = NANCY_CIMA;
        this.andando = true;
        this.y -= this.velocidade;
        this.sheet.linha = 1;
        this.sheet.proximoQuadro();
    }

    // MOVIMENTO BAIXO
    if (this.teclado.pressionada("ArrowDown")) {
        this.direcao = NANCY_BAIXO;
        this.andando = true;
        this.y += this.velocidade;
        this.sheet.linha = 0;
        this.sheet.proximoQuadro();
    }

    // 🔹 Limitar dentro do canvas
  // Limitar dentro de uma área fixa

//Define a área de colisão
const larguraMax = 1370;
const alturaMax = 500;

if (this.x < 0) this.x = 0 ;
if (this.x + this.largura > larguraMax) this.x = larguraMax - this.largura;

if (this.y < 0) this.y = 0;
if (this.y + this.altura > alturaMax) this.y = alturaMax - this.altura;

    },

    desenhar: function() {
        if (this.largura && this.altura) {
            this.sheet.desenhar(this.x, this.y);
        }
    }
};