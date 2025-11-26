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
  this.sheet = new Spritesheet(context, imagem, 4, 9);
  this.sheet.intervalo = 60;

  this.andando = false;
  this.direcao = NANCY_DIREITA;

  // Posição inicial - ajustada para ficar mais visível
  this.x = 800;
  this.y = 450;

  // Tamanho do quadro
  this.largura = 0;
  this.altura = 0;

  // Controle do movimento vertical
  this.podeMoverY = false;
  this.dentroDaCaixa = false;

  // Definir tamanhos imediatamente se a imagem já estiver carregada
  if (imagem.complete) {
    this.largura = imagem.width / this.sheet.numColunas / 2;
    this.altura = imagem.height / this.sheet.numLinhas / 2;
  } else {
    imagem.onload = () => {
      this.largura = imagem.width / this.sheet.numColunas / 2;
      this.altura = imagem.height / this.sheet.numLinhas / 2;
      console.log("Tamanhos da Nancy:", this.largura, this.altura);
    };
  }
}

Nancy.prototype.atualizar = function () {
  this.andando = false;

  const larguraNancy = this.largura || 50;
  const alturaNancy = this.altura || 50;

  // Limites da tela
  const larguraMax = this.context.canvas.width;
  const alturaMax = this.context.canvas.height;

  // Verifica se Nancy está dentro da zona vertical (entre x=520 e x=920)
  const dentroZonaVertical = this.x + larguraNancy > 720 && this.x < 920;

  // Nova verificação: está na área restrita (x entre 650 e 950 E y acima de 210)
  const naAreaRestrita =
    this.x + larguraNancy > 650 && this.x < 950 && this.y < 210;

  // Movimento horizontal (sempre permitido, exceto na área restrita)
  if (this.teclado.pressionada("ArrowRight")) {
    // Bloquear movimento para direita na área restrita
    if (!naAreaRestrita) {
      this.direcao = NANCY_DIREITA;
      this.andando = true;
      this.x += this.velocidade;
      this.sheet.linha = 2;
      this.sheet.proximoQuadro();
    }
  } else if (this.teclado.pressionada("ArrowLeft")) {
    // Bloquear movimento para esquerda na área restrita
    if (!naAreaRestrita) {
      this.direcao = NANCY_ESQUERDA;
      this.andando = true;
      this.x -= this.velocidade;
      this.sheet.linha = 3;
      this.sheet.proximoQuadro();
    }
  }

  // Movimento vertical (somente dentro da faixa)
  else if (dentroZonaVertical && this.teclado.pressionada("ArrowUp")) {
    this.direcao = NANCY_CIMA;
    this.andando = true;
    this.y -= this.velocidade;
    this.sheet.linha = 1;
    this.sheet.proximoQuadro();
  } else if (dentroZonaVertical && this.teclado.pressionada("ArrowDown")) {
    this.direcao = NANCY_BAIXO;
    this.andando = true;
    this.y += this.velocidade;
    this.sheet.linha = 0;
    this.sheet.proximoQuadro();
  } else {
    this.sheet.coluna = 0; // parada
  }

  // Impedir sair da tela horizontalmente
  if (this.x < 0) this.x = 0;
  if (this.x + larguraNancy > larguraMax) this.x = larguraMax - larguraNancy;

  // Impedir ultrapassar o eixo y 135
  if (this.y < 135) this.y = 210;
  if (this.y + alturaNancy > alturaMax) this.y = alturaMax - alturaNancy;
};

Nancy.prototype.desenhar = function () {
  this.sheet.desenhar(this.x, this.y);

}