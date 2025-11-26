function Spritesheet(context, imagem, linhas, colunas){
    this.context = context;
    this.imagem = imagem;
    this.numLinhas = linhas;
    this.numColunas = colunas;
    this.intervalo = 60;
    this.ultimoTempo = 0;
    
    this.linha = 0; // Começa na linha 0 por padrão
    this.coluna = 0;
    
    console.log('Spritesheet criada:', this);
}

Spritesheet.prototype = {
    proximoQuadro: function(){
        if (!this.imagem.complete) return;
        
        let agora = new Date().getTime();
        if (!this.ultimoTempo) this.ultimoTempo = agora;
        if (agora - this.ultimoTempo < this.intervalo) return;
        
        if (this.coluna < this.numColunas - 1) {
            this.coluna++;
        } else {
            this.coluna = 0;
        }
        
        this.ultimoTempo = agora;
    },
    
    desenhar: function(x, y){
        // Verificar se a imagem está carregada
        if (!this.imagem.complete) {
            console.log('Imagem não carregada ainda');
            return;
        }
        
        let larguraQuadro = this.imagem.width / this.numColunas;
        let alturaQuadro = this.imagem.height / this.numLinhas;

        console.log('Desenhando spritesheet:', x, y, this.linha, this.coluna);

        this.context.drawImage(
            this.imagem,
            larguraQuadro * this.coluna,
            alturaQuadro * this.linha,
            larguraQuadro,
            alturaQuadro,
            x,
            y,
            larguraQuadro / 2,
            alturaQuadro / 2
        );
    }
};