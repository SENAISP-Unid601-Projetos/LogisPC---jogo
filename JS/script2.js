const canvas = document.getElementById('meuCanvas');
const ctx = canvas.getContext('2d');

const teclado = {
    teclas: {},
    pressionada(codigo) {
        return this.teclas[codigo];
    }
};

document.addEventListener('keydown', (e) => {
    teclado.teclas[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    teclado.teclas[e.key] = false;
});

// Carregar imagens
const imagemCenario = new Image();
imagemCenario.src = './IMG/image.png'; // ajuste o caminho

const imagemNancy = new Image();
imagemNancy.src = './IMG/Nancy.png'; // ajuste o caminho

Promise.all([
    new Promise(resolve => imagemCenario.onload = resolve),
    new Promise(resolve => imagemNancy.onload = resolve)
]).then(() => {
    const cenario = new Cenario(ctx, imagemCenario);
    const nancy = new Nancy(ctx, teclado, imagemNancy);

    function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cenario.desenhar();
        nancy.atualizar();
        nancy.sheet.desenhar(nancy.x, nancy.y);
        requestAnimationFrame(loop);
    }

    loop();
});