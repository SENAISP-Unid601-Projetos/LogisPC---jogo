const canvas = document.getElementById('meuCanvas'); 
const ctx = canvas.getContext('2d');

// Verificar se o canvas existe
if (!canvas) {
    console.error('Canvas não encontrado! Verifique se o elemento com id "meuCanvas" existe no HTML.');
}

// Controle de teclado
let teclado = {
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
let imagemNancy = new Image();
imagemNancy.src = './IMG/Nancy.png';
imagemNancy.onerror = () => console.error('Erro ao carregar imagem Nancy.png');

let imagemCenario = new Image();
imagemCenario.src = './IMG/image.png';
imagemCenario.onerror = () => console.error('Erro ao carregar imagem image.png');

console.log('Iniciando carregamento...');

Promise.all([
    new Promise(resolve => {
        imagemCenario.onload = () => {
            console.log('Cenário carregado');
            resolve();
        };
    }),
    new Promise(resolve => {
        imagemNancy.onload = () => {
            console.log('Nancy carregada');
            resolve();
        };
    })
]).then(() => {
    console.log('Todas as imagens carregadas, iniciando jogo...');

    class Cenario {
        constructor(ctx, imagem) {
            this.ctx = ctx;
            this.imagem = imagem;
        }

        desenhar() {
            this.ctx.drawImage(this.imagem, 0, 0, canvas.width, canvas.height);
        }
    }

    if (typeof Nancy === 'undefined') {
        console.error('Classe Nancy não encontrada! Verifique a ordem dos scripts.');
        return;
    }

    const cenario = new Cenario(ctx, imagemCenario);
    const nancy = new Nancy(ctx, teclado, imagemNancy);

    function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cenario.desenhar();
        nancy.atualizar();
        nancy.desenhar();
        requestAnimationFrame(loop);
    }

    loop();
}).catch(error => {
    console.error('Erro no carregamento:', error);
});


// ==========================
// SISTEMA DE CAIXAS E CARRINHO (CORRIGIDO E AJUSTADO)
// ==========================

const cores = ["azul", "rosa", "roxa", "verde", "vermelha"];
const promptDiv = document.getElementById("promptCaixas");
const carrinhoDiv = document.querySelector(".carrinho");

document.querySelectorAll(".rosas img, .roxas img, .azuis img, .verdes img, .vermelhas img").forEach(caixa => {
  caixa.style.pointerEvents = "auto";
  caixa.style.cursor = "pointer";
});

// ========== FUNÇÃO GERAR PEDIDO CORRIGIDA ==========
function gerarPedido() {
  const qtdTotal = Math.floor(Math.random() * 3) + 4; // total entre 4 e 6
  const qtdCores = Math.floor(Math.random() * 3) + 2; // entre 2 e 4 cores diferentes
  const coresEscolhidas = [];

  while (coresEscolhidas.length < qtdCores) {
    const cor = cores[Math.floor(Math.random() * cores.length)];
    if (!coresEscolhidas.includes(cor)) coresEscolhidas.push(cor);
  }

  let restante = qtdTotal;
  const pedido = {};

  // distribui quantidades entre as cores (máx 3 por cor)
  coresEscolhidas.forEach((cor, i) => {
    if (i === coresEscolhidas.length - 1) {
      pedido[cor] = Math.min(restante, 3);
    } else {
      const max = Math.min(3, restante - (coresEscolhidas.length - i - 1));
      const qtd = Math.floor(Math.random() * max) + 1;
      pedido[cor] = qtd;
      restante -= qtd;
    }
  });

  // se ainda restar, distribui até o máximo permitido (3)
  if (restante > 0) {
    for (const cor in pedido) {
      if (pedido[cor] < 3 && restante > 0) {
        const podeAdicionar = Math.min(3 - pedido[cor], restante);
        pedido[cor] += podeAdicionar;
        restante -= podeAdicionar;
      }
    }
  }

  return pedido;
}

// ========== CONTROLE DO JOGO ==========
let pedidoAtual = gerarPedido();
let caixasPegas = {};

function mostrarPromptPadrao() {
  let texto = "Pegue ";
  const partes = [];
  for (const cor in pedidoAtual) {
    partes.push(`${pedidoAtual[cor]} ${cor}${pedidoAtual[cor] > 1 ? "s" : ""}`);
  }
  texto += partes.join(", ") + ".";
  promptDiv.textContent = texto;
}
mostrarPromptPadrao();

document.querySelectorAll(".rosas img, .roxas img, .azuis img, .verdes img, .vermelhas img").forEach(caixa => {
  caixa.addEventListener("click", () => {
    const src = caixa.getAttribute("src");
    let cor = "";
    if (src.includes("rosa")) cor = "rosa";
    else if (src.includes("roxa")) cor = "roxa";
    else if (src.includes("azul")) cor = "azul";
    else if (src.includes("verde")) cor = "verde";
    else if (src.includes("vermelha")) cor = "vermelha";

    const atual = caixasPegas[cor] || 0;
    const permitido = pedidoAtual[cor] || 0;
    const sera = atual + 1;

    // Cria imagem para o carrinho
    const imgCarrinho = document.createElement("img");
    imgCarrinho.src = src;
    imgCarrinho.style.width = "60px";
    imgCarrinho.style.position = "absolute";
    imgCarrinho.style.left = "68%";
    imgCarrinho.style.transform = "translateX(-50%)";

    const quantidadeAntes = carrinhoDiv.querySelectorAll("img").length;
    const baseY = 600; // ajuste vertical conforme seu carrinho
    imgCarrinho.style.top = `${baseY - quantidadeAntes * 35}px`;

    // Se pegou caixa errada ou em excesso
if (permitido === 0 || sera > permitido) {
    promptDiv.textContent = "ERRADO! A página será recarregada.";
    
    // Adiciona a caixa no carrinho temporariamente (opcional)
    carrinhoDiv.appendChild(imgCarrinho);

    setTimeout(() => {
        // Recarrega a página após 1,5s
        location.reload();
    }, 1500);

    return;
}


    // Caixa válida
    caixa.style.visibility = "hidden";
    carrinhoDiv.appendChild(imgCarrinho);
    caixasPegas[cor] = sera;
    verificarCaixas();
  });
});

function verificarCaixas() {
  for (const cor in caixasPegas) {
    if (caixasPegas[cor] > (pedidoAtual[cor] || 0)) {
      promptDiv.textContent = "❌ Você pegou caixas demais!";
      return;
    }
  }

  let todas = true;
  for (const cor in pedidoAtual) {
    if ((caixasPegas[cor] || 0) !== pedidoAtual[cor]) {
      todas = false;
      break;
    }
  }

  if (todas) {
    promptDiv.textContent = "Correto!";

    // Salva o estado da fase antes de ir para a próxima página
    const estadoFase = {
      
        carrinho: []
    };

    // Salva as caixas do carrinho
    document.querySelectorAll(".carrinho img").forEach(img => {
        estadoFase.carrinho.push({ src: img.src });
    });

    // Salva no localStorage
    localStorage.setItem("estadoFase", JSON.stringify(estadoFase));

   // Redireciona para o final após 1,5 s
        setTimeout(() => {
            window.location.href = "final2.html";
            console.log( window.location.href = "fase2out.html")
        }, 1500);
}
 else {
    const faltam = [];
    for (const cor in pedidoAtual) {
      const falt = pedidoAtual[cor] - (caixasPegas[cor] || 0);
      if (falt > 0) faltam.push(`${falt} ${cor}${falt > 1 ? "s" : ""}`);
    }
    promptDiv.textContent = "Faltam: " + faltam.join(", ") + ".";
  }
}