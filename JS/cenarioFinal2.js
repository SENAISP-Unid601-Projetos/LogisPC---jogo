function Cenario(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
}

Cenario.prototype = {
    desenhar: function () {
        this.context.drawImage(this.imagem, this.x, this.y, this.context.canvas.width, this.context.canvas.height);
    }
};