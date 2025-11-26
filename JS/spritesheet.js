function Spritesheet(context, imagem, linhas, colunas){
    this.context = context;
    this.imagem = imagem;
    this.nunLinhas = linhas;
    this.nunColunas = colunas;
    this.intervalo = 0;

    //Define qual será a imagem quando recarregar a página
    this.linha = 2;//INDEFINIDA!
    this.coluna = 0;//PODE VARIAR!
}

Spritesheet.prototype = {
    proximoQuadro: function(){
        let agora = new Date().getTime();

        if(! this.ultimoTempo)this.ultimoTempo  = agora;
        if(agora - this.ultimoTempo < this.intervalo) return;
        if(this,this.coluna < this.nunColunas - 1)this.coluna ++;
        else this.coluna = 0;
        this.ultimoTempo = agora;
    },
    desenhar: function(x, y){
        let largura = this.imagem.width / this.nunColunas;
        let altura = this.imagem.height / this.nunLinhas;

        this.context.drawImage(
            this.imagem,
            largura*this.coluna,
            altura*this.linha,
            largura,
            altura,
            x,
            y,

            //Define o tamanho da personagem
            largura / 2,
            altura / 2
        );
    },
};