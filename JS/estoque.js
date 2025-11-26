const canvas = document.getElementById("estoque");
const ctx = canvas.getContext("2d");

// --- 1. CARREGAR AS IMAGENS ---
const imageSources = {
  "rosa": "../IMG/rosa.png",
  "roxa": "../IMG/roxa.png",
  "azul": "../IMG/azul.png",
  "verde": "../IMG/verde.png",
  "vermelha": "../IMG/vermelha.png",
  "empty": "../IMG/slot_vazio.png"
};

const images = {};
let loadedImagesCount = 0;
const totalImages = Object.keys(imageSources).length;

function loadImages(callback) {
  for (const cor in imageSources) {
    const img = new Image();
    img.onload = () => {
      loadedImagesCount++;
      if (loadedImagesCount === totalImages) callback();
    };
    img.src = imageSources[cor];
    images[cor] = img;
  }
}

// Cores dos grupos
const cores = ["rosa", "roxa", "azul", "verde", "vermelha"];

// --- CONFIGURAÇÃO DOS SLOTS ---
const cols = 15;
const rows = 5;
const slotSize = 75;
const gap = 5;
const extraGap = 50; // espaço extra entre grupos

// Cálculo da largura total para centralizar
const totalWidth = (slotSize + gap) * cols + extraGap * (cols / 3 - 1);
const startX = (canvas.width - totalWidth) / 2;
const startY = 10;

let slots = [];

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const grupo = Math.floor(col / 3);
    const cor = cores[grupo];
    const grupoColIndex = col % 3;
    const vazioIndex = Math.floor(Math.random() * 3);
    const isVazio = grupoColIndex === vazioIndex;

    const extraOffset = Math.floor(col / 3) * extraGap;

    slots.push({
      x: startX + col * (slotSize + gap) + extraOffset,
      y: startY + row * (slotSize + gap),
      w: slotSize,
      h: slotSize,
      cor: cor,
      ocupado: !isVazio
    });
  }
}

let caixas = [];

slots.forEach(slot => {
  if (!slot.ocupado) {
    caixas.push({
      cor: slot.cor,
      x: 30 + Math.random() * 150,
      y: 460 + Math.random() * 40,
      w: slotSize,
      h: slotSize,
      encaixado: false,
      targetSlot: slot
    });
  }
});

// --- DRAG AND DROP ---
let dragging = null;
let offsetX = 0, offsetY = 0;

function desenhar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  slots.forEach(slot => {
    if (slot.ocupado) {
      const produtoImage = images[slot.cor];
      if (produtoImage && produtoImage.complete) {
        ctx.drawImage(produtoImage, slot.x, slot.y, slot.w, slot.h);
      } else {
        ctx.fillStyle = slot.cor;
        ctx.fillRect(slot.x + 2, slot.y + 2, slot.w - 4, slot.h - 4);
      }
    } else {
      const emptyImage = images["empty"];
      if (emptyImage && emptyImage.complete) {
        ctx.drawImage(emptyImage, slot.x, slot.y, slot.w, slot.h);
      } else {
        ctx.fillStyle = "#aaa";
        ctx.fillRect(slot.x + 2, slot.y + 2, slot.w - 4, slot.h - 4);
      }
    }
  });

  caixas.forEach(caixa => {
    if (!caixa.encaixado) {
      const caixaImage = images[caixa.cor];
      if (caixaImage && caixaImage.complete) {
        ctx.drawImage(caixaImage, caixa.x, caixa.y, caixa.w, caixa.h);
      } else {
        ctx.fillStyle = caixa.cor;
        ctx.fillRect(caixa.x, caixa.y, caixa.w, caixa.h);
      }
    }
  });
}

// Eventos de arrastar
canvas.addEventListener("mousedown", e => {
  caixas.forEach(caixa => {
    if (!caixa.encaixado &&
      e.offsetX > caixa.x && e.offsetX < caixa.x + caixa.w &&
      e.offsetY > caixa.y && e.offsetY < caixa.y + caixa.h) {
      dragging = caixa;
      offsetX = e.offsetX - caixa.x;
      offsetY = e.offsetY - caixa.y;
      caixas = caixas.filter(c => c !== dragging).concat(dragging);
    }
  });
});

canvas.addEventListener("mousemove", e => {
  if (dragging) {
    dragging.x = e.offsetX - offsetX;
    dragging.y = e.offsetY - offsetY;
    desenhar();
  }
});

canvas.addEventListener("mouseup", e => {
  if (dragging) {
    let encaixou = false;
    slots.forEach(slot => {
      if (!slot.ocupado &&
        e.offsetX > slot.x && e.offsetX < slot.x + slot.w &&
        e.offsetY > slot.y && e.offsetY < slot.y + slot.h &&
        dragging.cor === slot.cor) {
        slot.ocupado = true;
        dragging.encaixado = true;
        dragging.x = slot.x;
        dragging.y = slot.y;
        encaixou = true;
      }
    });

    if (!encaixou) {
      dragging.x = 400 + cores.indexOf(dragging.cor) * 120;
      dragging.y = 480;
    }

    dragging = null;
    desenhar();
    verificarVitoria();
  }
});

// --- CRONÔMETRO ---
let tempo = 60; // segundos
const cronometroDisplay = document.getElementById("cronometro");
let intervalo;

function iniciarCronometro() {
  intervalo = setInterval(() => {
    tempo--;

    const minutos = Math.floor(tempo / 60);
    const segundos = tempo % 60;
    cronometroDisplay.textContent = `${minutos}:${segundos.toString().padStart(2, '0')}`;

    if (tempo <= 0) {
      clearInterval(intervalo);
      // Modal de tempo esgotado
      mostrarModal("Tempo esgotado! Reiniciando...", () => {
        window.location.reload();
      });
    }
  }, 1000);
}

// --- MODAL PERSONALIZADO ---
function mostrarModal(mensagem, callback) {
  let modal = document.getElementById("modalVitoria");
  let btnFechar = document.getElementById("btnFecharModal");
  let modalTexto = modal.querySelector("p");

  modalTexto.textContent = mensagem;
  modal.style.display = "flex";

  btnFechar.onclick = () => {
    modal.style.display = "none";
    if (callback) callback();
  };
}

// --- VERIFICAR VITÓRIA ---
function verificarVitoria() {
  const todasEncaixadas = caixas.every(c => c.encaixado);
  if (todasEncaixadas) {
    clearInterval(intervalo);
    requestAnimationFrame(() => {
      desenhar();
      setTimeout(() => {
        mostrarModal("Parabéns! Voçê completou o desafio no tempo certo...", () => {
          window.location.href = "final1.html";
        });
      }, 50);
    });
  }
}

// --- INICIAR ---
loadImages(() => {
  desenhar();
  iniciarCronometro();
});
