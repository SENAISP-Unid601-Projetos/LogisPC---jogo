const canvas = document.getElementById('meuCanvas'); 
const ctx = canvas.getContext('2d');

if (!canvas) {
  console.error('Canvas não encontrado!');
}

// ==========================
// SISTEMA DE CONTROLE DE TECLADO
// ==========================
let teclado = {
  teclas: {},
  pressionada(codigo) {
    return this.teclas[codigo];
  }
};

// Event listeners para detectar teclas pressionadas e soltas
document.addEventListener('keydown', e => teclado.teclas[e.key] = true);
document.addEventListener('keyup', e => teclado.teclas[e.key] = false);

// ==========================
// CARREGAMENTO DE IMAGENS
// ==========================
let imagemNancy = new Image();
imagemNancy.src = './IMG/Nancy.png';

let imagemCenario = new Image();
imagemCenario.src = './IMG/caminhao.png';

// Espera todas as imagens carregarem antes de iniciar o jogo
Promise.all([
  new Promise(res => imagemCenario.onload = res),
  new Promise(res => imagemNancy.onload = res)
]).then(() => {
  // Classe para gerenciar o cenário de fundo
  class Cenario {
    constructor(ctx, imagem) {
      this.ctx = ctx;
      this.imagem = imagem;
    }
    desenhar() {
      this.ctx.drawImage(this.imagem, 0, 0, canvas.width, canvas.height);
    }
  }

  // Verifica se a classe Nancy está disponível
  if (typeof Nancy === 'undefined') {
    console.error('Classe Nancy não encontrada!');
    return;
  }

  // Cria instâncias do cenário e da personagem Nancy
  const cenario = new Cenario(ctx, imagemCenario);
  const nancy = new Nancy(ctx, teclado, imagemNancy);

  // Loop principal de animação do jogo
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    cenario.desenhar();
    nancy.atualizar();
    nancy.desenhar();
    requestAnimationFrame(loop);
  }

  loop();
});

// ==========================
// SISTEMA DE CAIXAS E CARRINHO
// ==========================
const cores = ["azul", "rosa", "roxa", "verde", "vermelha"];
const promptDiv = document.getElementById("promptCaixas");
const carrinhoDiv = document.querySelector(".carrinho");

// Gera um pedido aleatório de caixas
function gerarPedido() {
  const qtdTotal = Math.floor(Math.random() * 3) + 4; // Entre 4-6 caixas
  const qtdCores = Math.floor(Math.random() * 3) + 2; // Entre 2-4 cores
  
  const coresEscolhidas = [];

  // Seleciona cores únicas aleatoriamente
  while (coresEscolhidas.length < qtdCores) {
    const cor = cores[Math.floor(Math.random() * cores.length)];
    if (!coresEscolhidas.includes(cor)) coresEscolhidas.push(cor);
  }

  let restante = qtdTotal;
  const pedido = {};

  // Distribui as quantidades entre as cores escolhidas
  coresEscolhidas.forEach((cor, i) => {
    if (i === coresEscolhidas.length - 1) {
      // Última cor fica com o restante (máximo 3)
      pedido[cor] = Math.min(restante, 3);
    } else {
      // Distribui quantidades aleatórias para outras cores
      const max = Math.min(3, restante - (coresEscolhidas.length - i - 1));
      const qtd = Math.floor(Math.random() * max) + 1;
      pedido[cor] = qtd;
      restante -= qtd;
    }
  });

  // Ajusta se ainda sobraram caixas para distribuir
  if (restante > 0) {
    for (const cor in pedido) {
      if (pedido[cor] < 3 && restante > 0) {
        const add = Math.min(3 - pedido[cor], restante);
        pedido[cor] += add;
        restante -= add;
      }
    }
  }

  return pedido;
}

// Variáveis globais para controle do pedido atual
let pedidoAtual = gerarPedido();
let caixasPegas = {};

// Exibe o prompt com o pedido atual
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

// ==========================
// EVENTOS DE CLIQUE NAS CAIXAS
// ==========================
document.querySelectorAll(".rosas img, .roxas img, .azuis img, .verdes img, .vermelhas img").forEach((caixa, idx) => {
  caixa.addEventListener("click", () => {
    const src = caixa.getAttribute("src");
    let cor = "";
    
    // Determina a cor da caixa baseado no nome do arquivo
    if (src.includes("rosa")) cor = "rosa";
    else if (src.includes("roxa")) cor = "roxa";
    else if (src.includes("azul")) cor = "azul";
    else if (src.includes("verde")) cor = "verde";
    else if (src.includes("vermelha")) cor = "vermelha";

    const atual = caixasPegas[cor] || 0;
    const permitido = pedidoAtual[cor] || 0;
    const sera = atual + 1;

    // Cria uma nova imagem para representar a caixa no carrinho
    const imgCarrinho = document.createElement("img");
    imgCarrinho.src = src;
    imgCarrinho.style.width = "90px"; // tamanho maior
    imgCarrinho.style.position = "absolute";
    imgCarrinho.style.left = "29%";
    imgCarrinho.style.transform = "translateX(-50%)";
    imgCarrinho.classList.add("caixa"); // classe para arrastar
    imgCarrinho.id = `caixa-${cor}-${atual + 1}`;

    // Calcula a posição vertical baseada na quantidade de caixas no carrinho
    const qtdAntes = carrinhoDiv.querySelectorAll("img").length;
    const baseY = 550;
    imgCarrinho.style.top = `${baseY - qtdAntes * 45}px`;

    // Verifica se a seleção é válida
    if (permitido === 0 || sera > permitido) {
      promptDiv.textContent = "ERRADO! A página será recarregada.";
      carrinhoDiv.appendChild(imgCarrinho);
      setTimeout(() => location.reload(), 1500);
      return;
    }

    // Adiciona a caixa ao carrinho e atualiza o estado
    caixa.style.visibility = "hidden";
    carrinhoDiv.appendChild(imgCarrinho);
    caixasPegas[cor] = sera;
    verificarCaixas();

    // Tornar a caixa arrastável
    tornarArrastavel(imgCarrinho);
  });
});

// ==========================
// VERIFICAÇÃO DO PEDIDO
// ==========================
function verificarCaixas() {
  // Verifica se pegou caixas demais de alguma cor
  for (const cor in caixasPegas) {
    if (caixasPegas[cor] > (pedidoAtual[cor] || 0)) {
      promptDiv.textContent = "ERRADO! Você pegou caixas demais!";
      return;
    }
  }

  // Verifica se o pedido está completo
  let todas = true;
  for (const cor in pedidoAtual) {
    if ((caixasPegas[cor] || 0) !== pedidoAtual[cor]) {
      todas = false;
      break;
    }
  }

  if (todas) {
    // Pedido completo - salva estado e avança para próxima fase
    promptDiv.textContent = "Correto!";
    const estadoFase = { carrinho: [] };
    document.querySelectorAll(".carrinho img").forEach(img => {
      estadoFase.carrinho.push({ src: img.src });
    });
    localStorage.setItem("estadoFase", JSON.stringify(estadoFase));
    setTimeout(() => window.location.href = "final2.html", 1500);
  } else {
    // Mostra quais caixas ainda faltam
    const faltam = [];
    for (const cor in pedidoAtual) {
      const falt = pedidoAtual[cor] - (caixasPegas[cor] || 0);
      if (falt > 0) faltam.push(`${falt} ${cor}${falt > 1 ? "s" : ""}`);
    }
    promptDiv.textContent = "Faltam: " + faltam.join(", ") + ".";
  }
}

// ==========================
// CARREGAMENTO DE ESTADO SALVO
// ==========================
// Carregar estado salvo e tornar caixas arrastáveis
// Carregar estado salvo e tornar caixas arrastáveis
window.addEventListener("load", () => {
  const estadoSalvo = JSON.parse(localStorage.getItem("estadoFase"));
  if (estadoSalvo && estadoSalvo.carrinho && estadoSalvo.carrinho.length > 0) {
    estadoSalvo.carrinho.forEach((caixa, index) => {
      const imgCarrinho = document.createElement("img");
      imgCarrinho.src = caixa.src;
      imgCarrinho.style.width = "80px";
      imgCarrinho.style.position = "absolute";
      imgCarrinho.style.left = "29%";
      imgCarrinho.style.transform = "translateX(-50%)";
      const baseY = 550;
      imgCarrinho.style.top = `${baseY - index * 45}px`;
      imgCarrinho.classList.add("caixa");
      imgCarrinho.id = `caixa-load-${index}`;
      carrinhoDiv.appendChild(imgCarrinho);

      tornarArrastavel(imgCarrinho);
    });

    // ⭐ ADICIONE ESTA LINHA:
    atualizarEstadoArrastavel();
  }
});

// ==========================
// SISTEMA DE ARRASTE DO QUADRADO (Área de entrega)
// ==========================
(function () {
  const drag = document.getElementById('dragArea');
  if (!drag) return console.warn('dragArea não encontrada.');
  // Não há eventos de arraste, a área fica fixa
})();
// ==========================
// 🟩 FUNÇÃO PARA TORNAR CAIXAS ARRASTÁVEIS PARA A ÁREA DE ENTREGA
// ==========================
function tornarArrastavel(caixa) {
  const dragArea = document.getElementById("dragArea");
  if (!dragArea) return;

  // Calcula o total de caixas necessárias
  const totalNecessario = Object.values(pedidoAtual).reduce((a, b) => a + b, 0);
  const caixasNaArea = dragArea.querySelectorAll(".caixa").length;
  
  // Impede arraste se já atingiu o limite
  if (caixasNaArea >= totalNecessario) {
    caixa.setAttribute("draggable", false);
    caixa.style.cursor = "not-allowed";
    return;
  }

  caixa.setAttribute("draggable", true);
  caixa.style.cursor = "grab";

  caixa.addEventListener("dragstart", (e) => {
    // Verifica novamente no momento do arraste
    const caixasAtuais = dragArea.querySelectorAll(".caixa").length;
    if (caixasAtuais >= totalNecessario) {
      e.preventDefault();
      promptDiv.textContent = "Você já colocou todas as caixas necessárias!";
      return;
    }
    e.dataTransfer.setData("id", caixa.id);
    caixa.style.opacity = "0.5";
  });

  caixa.addEventListener("dragend", () => {
    caixa.style.opacity = "1";
  });

  dragArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dragArea.classList.add("over");
  });

  dragArea.addEventListener("dragleave", () => {
    dragArea.classList.remove("over");
  });

  dragArea.addEventListener("drop", (e) => {
  e.preventDefault();
  dragArea.classList.remove("over");

  // Verifica limite no momento do drop também
  const caixasAtuais = dragArea.querySelectorAll(".caixa").length;
  const totalNecessario = Object.values(pedidoAtual).reduce((a, b) => a + b, 0);
  
  if (caixasAtuais >= totalNecessario) {
    promptDiv.textContent = "Limite atingido! Não é possível adicionar mais caixas.";
    return;
  }

  const id = e.dataTransfer.getData("id");
  const caixa = document.getElementById(id);
  if (!caixa) return;

  dragArea.appendChild(caixa);

  // Ajusta tamanho e organização dentro da área
  caixa.style.width = "80px";
  caixa.style.position = "absolute";
  const caixasNaArea = dragArea.querySelectorAll(".caixa");
  caixasNaArea.forEach((c, index) => {
    c.style.left = "80px";
    c.style.top = `${40 + index * 47}px`;
  });

  // Atualiza o estado de todas as caixas restantes
  atualizarEstadoArrastavel();

  
  verificarConclusaoEntrega();

  // ⭐⭐ NOVO: VERIFICA SE TODAS AS CAIXAS FORAM ARRASTADAS E REDIRECIONA
  const caixasNaAreaAposDrop = dragArea.querySelectorAll(".caixa").length;
  if (caixasNaAreaAposDrop >= totalNecessario) {
    promptDiv.textContent = "Todas as caixas foram entregues! Avançando...";
    
    // Salva o estado atual se necessário
    const estadoFase = { 
      carrinho: [],
      caixasEntregues: true,
      timestamp: new Date().getTime()
    };
    localStorage.setItem("estadoFase", JSON.stringify(estadoFase));
    
    // Redireciona após um breve delay
    setTimeout(() => {
      window.location.href = "final2.html";
    }, 1500);
  }
});
}
// ==========================
// 🟩 FUNÇÃO PARA ATUALIZAR ESTADO ARRASTÁVEL DE TODAS AS CAIXAS
// ==========================
function atualizarEstadoArrastavel() {
  const totalNecessario = Object.values(pedidoAtual).reduce((a, b) => a + b, 0);
  const caixasNaArea = document.getElementById("dragArea").querySelectorAll(".caixa").length;
  
  // Atualiza TODAS as caixas no carrinho
  document.querySelectorAll(".carrinho .caixa").forEach(caixa => {
    if (caixasNaArea >= totalNecessario) {
      caixa.setAttribute("draggable", false);
      caixa.style.cursor = "not-allowed";
      caixa.style.opacity = "0.6";
    } else {
      caixa.setAttribute("draggable", true);
      caixa.style.cursor = "grab";
      caixa.style.opacity = "1";
    }
  });
}
// ==========================
// 🟩 FUNÇÃO PARA VERIFICAR CONCLUSÃO E REDIRECIONAR
// ==========================
function verificarConclusaoEntrega() {
  const totalNecessario = Object.values(pedidoAtual).reduce((a, b) => a + b, 0);
  const caixasEntregues = document.getElementById("dragArea").querySelectorAll(".caixa").length;
  
  // Verifica se atingiu EXATAMENTE o total necessário
  if (caixasEntregues === totalNecessario) {
    promptDiv.textContent = "Todas as caixas foram entregues! Avançando para próxima fase...";
    
    // Salva estado de conclusão
    localStorage.setItem("estadoFase", JSON.stringify({ 
      concluido: true,
      fase: "fase2out",
      dataConclusao: new Date().toISOString()
    }));
    
    setTimeout(() => {
      window.location.href = "final2.html";
    }, 1500);
    
    return true;
  }
  
  // Mostra progresso
  promptDiv.textContent = `Progresso: ${caixasEntregues} de ${totalNecessario} caixas entregues`;
  
  return false;
}