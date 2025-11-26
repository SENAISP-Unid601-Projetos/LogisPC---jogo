/* ============================
   Configuração básica
   ============================ */
const canvas = document.getElementById("mapa");
const ctx = canvas.getContext("2d");
const info = document.getElementById("info");
const btnReset = document.getElementById("reset");

// Sistema de múltiplos mapas com suas próprias ruas e pontos
const mapas = [
  {
    nome: "Mapa 1 - Conecte os pontos",
    src: "./IMG/mapa.png",
    video: "video.html", // Vídeo para o mapa 1
    ruas: {
      // horizontais: y, xMin, xMax
      h1: { y: 38, xMin: 594, xMax: 875 },
      h2: { y: 70, xMin: 70, xMax: 480 },
      h3: { y: 82, xMin: 735, xMax: 875 },
      h4: { y: 137, xMin: 395, xMax: 590 },
      h5: { y: 191, xMin: 20, xMax: 450 },
      h6: { y: 200, xMin: 450, xMax: 820 },
      h7: { y: 213, xMin: 820, xMax: 900 },
      h8: { y: 290, xMin: 70, xMax: 265 },
      h9: { y: 355, xMin: 0, xMax: 900 },
      h10: { y: 290, xMin: 335, xMax: 510 },
      h11: { y: 290, xMin: 820, xMax: 900 },
      h12: { y: 410, xMin: 335, xMax: 430 },
      h13: { y: 410, xMin: 70, xMax: 265 },
      h14: { y: 454, xMin: 335, xMax: 870 },
      h15: { y: 477, xMin: 20, xMax: 260 },

      // verticais: x, yMin, yMax
      v1: { x: 24, yMin: 190, yMax: 470 },
      v2: { x: 72, yMin: 0, yMax: 500 },
      v3: { x: 165, yMin: 290, yMax: 357 },
      v4: { x: 213, yMin: 20, yMax: 290 },
      v5: { x: 262, yMin: 290, yMax: 480 },
      v6: { x: 337, yMin: 70, yMax: 500 },
      v7: { x: 393, yMin: 70, yMax: 190 },
      v8: { x: 430, yMin: 355, yMax: 455 },
      v9: { x: 451, yMin: 190, yMax: 290 },
      v10: { x: 507, yMin: 290, yMax: 355 },
      v11: { x: 545, yMin: 355, yMax: 500 },
      v12: { x: 592, yMin: 0, yMax: 200 },
      v13: { x: 612, yMin: 200, yMax: 355 },
      v14: { x: 725, yMin: 355, yMax: 500 },
      v15: { x: 735, yMin: 35, yMax: 200 },
      v16: { x: 820, yMin: 0, yMax: 355 },
      v17: { x: 876, yMin: 0, yMax: 214 },
      v18: { x: 480, yMin: 0, yMax: 70 },
    },
    pontos: [
      { x: 150, y: 40, nome: "ponto1", img: "./IMG/lugar.png" },
      { x: 337, y: 40, nome: "ponto2", img: "./IMG/lugar.png" },
      { x: 800, y: 300, nome: "ponto3", img: "./IMG/lugar.png" },
      { x: 400, y: 323, nome: "ponto4", img: "./IMG/lugar.png" },
      { x: 700, y: 450, nome: "ponto5", img: "./IMG/lugar.png" },
      { x: 500, y: 420, nome: "ponto6", img: "./IMG/lugar.png" },
    ],
  },

  {
    nome: "Mapa 2 - Conecte os pontos",
    src: "./IMG/mapa2.png",
    video: "video2.html", // Vídeo para o mapa 2
    ruas: {
      // Exemplo de ruas diferentes para o mapa 2
      h4: { y: 76, xMin: 0, xMax: 135 },
      h5: { y: 76, xMin: 220, xMax: 305 },
      h6: { y: 117, xMin: 412, xMax: 678 },
      h7: { y: 204, xMin: 335, xMax: 580 },
      h8: { y: 204, xMin: 140, xMax: 190 },
      h9: { y: 158, xMin: 190, xMax: 338 },
      h10: { y: 337, xMin: 58, xMax: 855 },
      h12: { y: 435, xMin: 0, xMax: 900 },
      h14: { y: 247, xMin: 191, xMax: 335 },

      v1: { x: 60, yMin: 75, yMax: 340 },
      v2: { x: 137, yMin: 0, yMax: 500 },
      v3: { x: 194, yMin: 155, yMax: 250 },
      v4: { x: 222, yMin: 0, yMax: 160 },
      v5: { x: 306, yMin: 0, yMax: 160 },
      v6: { x: 334, yMin: 155, yMax: 250 },
      v7: { x: 264, yMin: 250, yMax: 500 },
      v8: { x: 411, yMin: 0, yMax: 500 },
      v9: { x: 580, yMin: 115, yMax: 500 },
      v10: { x: 679, yMin: 0, yMax: 120 },
      v11: { x: 770, yMin: 0, yMax: 500 },
      v12: { x: 854, yMin: 25, yMax: 340 },
    },
    pontos: [
      { x: 100, y: 45, nome: "pontoA", img: "./IMG/lugar.png" },
      { x: 875, y: 150, nome: "pontoB", img: "./IMG/lugar.png" },
      { x: 242, y: 350, nome: "pontoC", img: "./IMG/lugar.png" },
      { x: 500, y: 400, nome: "pontoD", img: "./IMG/lugar.png" },
      { x: 100, y: 450, nome: "pontoE", img: "./IMG/lugar.png" },
      { x: 600, y: 250, nome: "pontoF", img: "./IMG/lugar.png" },
      { x: 450, y: 85, nome: "pontoG", img: "./IMG/lugar.png" },
    ],
  },

  {
    nome: "Mapa 3 - Conecte os pontos",
    src: "./IMG/mapa3.png",
    video: "video3.html", // Vídeo para o mapa 3
    ruas: {
      // Exemplo de ruas diferentes para o mapa 3
      h1: { y: 105, xMin: 400, xMax: 740 },
      h2: { y: 236, xMin: 0, xMax: 900 },
      h3: { y: 365, xMin: 739, xMax: 900 },
      h4: { y: 365, xMin: 76, xMax: 403 },

      v1: { x: 77, yMin: 0, yMax: 900 },
      v2: { x: 232, yMin: 235, yMax: 900 },
      v3: { x: 401, yMin: 0, yMax: 900 },
      v4: { x: 570, yMin: 0, yMax: 240 },
      v5: { x: 738, yMin: 0, yMax: 900 },
      v6: { x: 830, yMin: 235, yMax: 900 },
    },
    pontos: [
      { x: 680, y: 100, nome: "pontoX", img: "./IMG/lugar.png" },
      { x: 350, y: 200, nome: "pontoY", img: "./IMG/lugar.png" },
      { x: 540, y: 300, nome: "pontoZ", img: "./IMG/lugar.png" },
      { x: 750, y: 400, nome: "pontoW", img: "./IMG/lugar.png" },
      { x: 50, y: 372, nome: "pontoP", img: "./IMG/lugar.png" },
      { x: 63, y: 100, nome: "pontoR", img: "./IMG/lugar.png" },
      { x: 380, y: 400, nome: "pontoO", img: "./IMG/lugar.png" },
    ],
  },
];

let mapaAtualIndex = 0;
let mapaAtual = mapas[mapaAtualIndex];
const mapa = new Image();

function carregarMapaAtual() {
  mapaAtual = mapas[mapaAtualIndex];
  mapa.src = mapaAtual.src;
  info.textContent = `Mapa: ${mapaAtual.nome} - Clique nos pontos para desenhar a rota.`;

  // Reinicia variáveis relacionadas ao grafo e rota
  rota = [];
  rotaFinalizada = false;
  totalDistancia = 0;
  rotaPathSegments = [];
  menorDistanciaPossivel = null;
  melhorSequencia = null;

  // Reconstrói o grafo para o mapa atual
  construirGrafo();
  prepararPontosNoGrafo();

  // Pré-calcula a menor rota possível
  const res = calcularMenorRotaPorPermutacao();
  menorDistanciaPossivel = res.melhor.dist;
  melhorSequencia = res.melhor.seq;
}

const imagens = {};

// Variáveis globais que serão atualizadas conforme o mapa atual
let pontos = [];
let ruas = {};
let rota = []; // ordem clicada (referências aos objetos pontos)
let totalDistancia = 0;
let rotaFinalizada = false;
let menorDistanciaPossivel = null;
let melhorSequencia = null;

/* ============================
   Grafo: nós e arestas
   - nodesMap: key "x,y" -> node object {id,x,y}
   - adj: adjacency map id -> array of {toId, weight}
   ============================ */
const nodesMap = new Map();
const adj = new Map();
let nodeIdCounter = 0;
function nodeKey(x, y) {
  return `${Math.round(x * 100) / 100},${Math.round(y * 100) / 100}`;
}
function addNode(x, y) {
  const key = nodeKey(x, y);
  if (nodesMap.has(key)) return nodesMap.get(key);
  const node = { id: "n" + nodeIdCounter++, x: x, y: y };
  nodesMap.set(key, node);
  adj.set(node.id, []);
  return node;
}
function addEdge(a, b) {
  // undirected: add both
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const w = Math.hypot(dx, dy); // distância Euclidiana ao longo da rua (é eixo-alinhado)
  adj.get(a.id).push({ to: b.id, weight: w });
  adj.get(b.id).push({ to: a.id, weight: w });
}

/* ============================
   Constrói nós de interseção
   ============================ */
function construirIntersecoes() {
  // Para cada par (horizontal, vertical) que se cruzam dentro dos limites, criar nó
  const horizontais = Object.entries(ruas)
    .filter(([k, v]) => k.startsWith("h"))
    .map(([k, v]) => ({ key: k, ...v }));
  const verticais = Object.entries(ruas)
    .filter(([k, v]) => k.startsWith("v"))
    .map(([k, v]) => ({ key: k, ...v }));

  for (const h of horizontais) {
    for (const v of verticais) {
      if (
        v.x >= h.xMin - 0.0001 &&
        v.x <= h.xMax + 0.0001 &&
        h.y >= v.yMin - 0.0001 &&
        h.y <= v.yMax + 0.0001
      ) {
        addNode(v.x, h.y);
      }
    }
  }
}

/* ============================
   Conectar nós ao longo de ruas
   ============================ */
function conectarNosRuas() {
  // horizontais: selecionar todos os nós com y == rua.y e x entre xMin/xMax, ordenar por x e conectar adjacentes
  const horizontais = Object.entries(ruas)
    .filter(([k, v]) => k.startsWith("h"))
    .map(([k, v]) => ({ key: k, ...v }));
  for (const h of horizontais) {
    const lista = [];
    for (const node of nodesMap.values()) {
      if (
        Math.abs(node.y - h.y) < 0.5 &&
        node.x >= h.xMin - 0.01 &&
        node.x <= h.xMax + 0.01
      ) {
        lista.push(node);
      }
    }
    lista.sort((a, b) => a.x - b.x);
    for (let i = 1; i < lista.length; i++) {
      addEdge(lista[i - 1], lista[i]);
    }
  }

  // verticais: selecionar todos os nós com x == rua.x e y entre yMin/yMax, ordenar por y e conectar adjacentes
  const verticais = Object.entries(ruas)
    .filter(([k, v]) => k.startsWith("v"))
    .map(([k, v]) => ({ key: k, ...v }));
  for (const v of verticais) {
    const lista = [];
    for (const node of nodesMap.values()) {
      if (
        Math.abs(node.x - v.x) < 0.5 &&
        node.y >= v.yMin - 0.01 &&
        node.y <= v.yMax + 0.01
      ) {
        lista.push(node);
      }
    }
    lista.sort((a, b) => a.y - b.y);
    for (let i = 1; i < lista.length; i++) {
      addEdge(lista[i - 1], lista[i]);
    }
  }
}

/* ============================
   Projeta ponto para a rua mais próxima:
   - tenta projeção em cada segmento horizontal e vertical (se estiver dentro do segmento)
   - cria um nó "conector" no ponto projetado e conecta aos nós da rua correspondentes
   - se não houver projeção válida, conecta ao nó mais próximo do grafo (fallback)
   Retorna o node criado (ou existente) para esse ponto.
   ============================ */
function projetarPontoNaRua(p) {
  // verificar projeções horizontais
  let melhor = null; // {type:'h'|'v'|'nearest', x,y,dist,ruaKey}
  // horizontais
  for (const [k, v] of Object.entries(ruas)) {
    if (!k.startsWith("h")) continue;
    const projX = Math.max(v.xMin, Math.min(p.x, v.xMax));
    const projY = v.y;
    const dx = p.x - projX,
      dy = p.y - projY;
    const d = Math.hypot(dx, dy);
    if (better(d, melhor)) {
      melhor = { type: "h", x: projX, y: projY, dist: d, ruaKey: k };
    }
  }
  // verticais
  for (const [k, v] of Object.entries(ruas)) {
    if (!k.startsWith("v")) continue;
    const projX = v.x;
    const projY = Math.max(v.yMin, Math.min(p.y, v.yMax));
    const dx = p.x - projX,
      dy = p.y - projY;
    const d = Math.hypot(dx, dy);
    if (better(d, melhor)) {
      melhor = { type: "v", x: projX, y: projY, dist: d, ruaKey: k };
    }
  }

  function better(d, current) {
    if (current === null) return true;
    return d < current.dist;
  }

  if (!melhor) {
    // fallback: conectar ao nó do grafo mais próximo
    let nearest = null;
    for (const node of nodesMap.values()) {
      const d = Math.hypot(node.x - p.x, node.y - p.y);
      if (nearest === null || d < nearest.dist) {
        nearest = { x: node.x, y: node.y, dist: d, node };
      }
    }
    if (nearest) {
      return nearest.node;
    } else {
      // grafo vazio (não deve ocorrer) -> criar nó no ponto
      return addNode(p.x, p.y);
    }
  }

  // Criar nó projetado (se já existir evita duplicar)
  const projNode = addNode(melhor.x, melhor.y);

  // Conectar projNode a nós da mesma rua (encontrar nós existentes na mesma linha)
  if (melhor.type === "h") {
    // encontra nós com y == projNode.y dentro do intervalo dessa rua
    const r = ruas[melhor.ruaKey];
    const nosNaRua = [];
    for (const node of nodesMap.values()) {
      if (
        Math.abs(node.y - projNode.y) < 0.5 &&
        node.x >= r.xMin - 0.01 &&
        node.x <= r.xMax + 0.01
      ) {
        if (node.id !== projNode.id) nosNaRua.push(node);
      }
    }
    // se houver nós, conectar ao nó mais próximo à esquerda e à direita (se existirem)
    nosNaRua.push(projNode); // para encontrar posição
    nosNaRua.sort((a, b) => a.x - b.x);
    const idx = nosNaRua.findIndex((n) => n.id === projNode.id);
    if (idx > 0) addEdge(projNode, nosNaRua[idx - 1]);
    if (idx < nosNaRua.length - 1) addEdge(projNode, nosNaRua[idx + 1]);
  } else {
    // vertical
    const r = ruas[melhor.ruaKey];
    const nosNaRua = [];
    for (const node of nodesMap.values()) {
      if (
        Math.abs(node.x - projNode.x) < 0.5 &&
        node.y >= r.yMin - 0.01 &&
        node.y <= r.yMax + 0.01
      ) {
        if (node.id !== projNode.id) nosNaRua.push(node);
      }
    }
    nosNaRua.push(projNode);
    nosNaRua.sort((a, b) => a.y - b.y);
    const idx = nosNaRua.findIndex((n) => n.id === projNode.id);
    if (idx > 0) addEdge(projNode, nosNaRua[idx - 1]);
    if (idx < nosNaRua.length - 1) addEdge(projNode, nosNaRua[idx + 1]);
  }

  return projNode;
}

/* ============================
   Dijkstra para caminho mais curto entre dois nós (retorna lista de nodes)
   ============================ */
function dijkstra(startId, goalId) {
  const dist = new Map();
  const prev = new Map();
  const Q = new Map();

  for (const node of nodesMap.values()) {
    dist.set(node.id, Infinity);
    prev.set(node.id, null);
    Q.set(node.id, node);
  }
  if (!Q.has(startId) || !Q.has(goalId)) return null;
  dist.set(startId, 0);

  while (Q.size) {
    // extrair u com menor dist
    let uId = null;
    let best = Infinity;
    for (const [id] of Q) {
      const d = dist.get(id);
      if (d < best) {
        best = d;
        uId = id;
      }
    }
    if (uId === null) break;
    const u = uId;
    Q.delete(u);

    if (u === goalId) break;

    for (const edge of adj.get(u) || []) {
      const alt = dist.get(u) + edge.weight;
      if (alt < dist.get(edge.to)) {
        dist.set(edge.to, alt);
        prev.set(edge.to, u);
      }
    }
  }

  // construir caminho
  const path = [];
  let u = goalId;
  if (prev.get(u) === null && u !== startId && dist.get(u) === Infinity)
    return null;
  while (u !== null) {
    // obter node
    const node = getNodeById(u);
    if (!node) break;
    path.push(node);
    u = prev.get(u);
  }
  path.reverse();
  return { path, distance: dist.get(goalId) };
}
function getNodeById(id) {
  for (const n of nodesMap.values()) if (n.id === id) return n;
  return null;
}

/* ============================
   Inicializar grafo (interseções + conexões)
   ============================ */
function construirGrafo() {
  nodesMap.clear();
  adj.clear();
  nodeIdCounter = 0;

  // Atualiza ruas e pontos para o mapa atual
  ruas = mapaAtual.ruas;
  pontos = mapaAtual.pontos;

  construirIntersecoes();
  // nota: os nós de interseção já foram adicionados; agora conectar adjacentes
  conectarNosRuas();
}

/* ============================
   Pré-calcula nós projetados para cada ponto e distâncias entre todos os pares
   ============================ */
const pontoNodeMap = new Map(); // ponto.nome -> node (conector)
function prepararPontosNoGrafo() {
  pontoNodeMap.clear();
  for (const p of pontos) {
    const node = projetarPontoNaRua(p);
    pontoNodeMap.set(p.nome, node);
  }
}

/* ============================
   Calcula matriz de distâncias entre pontos
   ============================ */
function calcularMatrizDistanciasEntrePontos() {
  // retorna matriz dist[p_i_index][p_j_index] e paths
  const n = pontos.length;
  const distMat = Array.from({ length: n }, () => Array(n).fill(Infinity));
  const pathMat = Array.from({ length: n }, () => Array(n).fill(null));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) {
        distMat[i][j] = 0;
        pathMat[i][j] = [];
        continue;
      }
      const ni = pontoNodeMap.get(pontos[i].nome);
      const nj = pontoNodeMap.get(pontos[j].nome);
      if (!ni || !nj) continue;
      const result = dijkstra(ni.id, nj.id);
      if (result) {
        distMat[i][j] = result.distance;
        pathMat[i][j] = result.path;
      } else {
        distMat[i][j] = Infinity;
        pathMat[i][j] = null;
      }
    }
  }
  return { distMat, pathMat };
}

/* ============================
   Calcula menor rota possível (permutações)
   ============================ */
function gerarPermutacoes(array) {
  if (array.length <= 1) return [array.slice()];
  const resultado = [];
  for (let i = 0; i < array.length; i++) {
    const atual = array[i];
    const resto = array.slice(0, i).concat(array.slice(i + 1));
    for (const perm of gerarPermutacoes(resto)) {
      resultado.push([atual].concat(perm));
    }
  }
  return resultado;
}

function calcularMenorRotaPorPermutacao() {
  const { distMat } = calcularMatrizDistanciasEntrePontos();
  const indices = pontos.map((_, i) => i);
  const perms = gerarPermutacoes(indices);
  let melhor = { dist: Infinity, seq: null };

  for (const perm of perms) {
    let soma = 0;
    let valido = true;
    for (let k = 1; k < perm.length; k++) {
      const a = perm[k - 1],
        b = perm[k];
      const d = distMat[a][b];
      if (!isFinite(d)) {
        valido = false;
        break;
      }
      soma += d;
    }
    if (valido && soma < melhor.dist) {
      melhor.dist = soma;
      melhor.seq = perm.slice();
    }
  }
  return { melhor };
}

/* ============================
   Funções utilitárias de desenho
   ============================ */
function desenharRuas() {
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#bfc1cf";
  // desenha "base" grossa (fundo da rua)
  for (const [k, v] of Object.entries(ruas)) {
    if (k.startsWith("h")) {
      ctx.beginPath();
      ctx.moveTo(v.xMin, v.y);
      ctx.lineTo(v.xMax, v.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(v.x, v.yMin);
      ctx.lineTo(v.x, v.yMax);
      ctx.stroke();
    }
  }
  // desenha o contorno e cor interna da rua
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#CBC1DB";
  for (const [k, v] of Object.entries(ruas)) {
    if (k.startsWith("h")) {
      ctx.beginPath();
      ctx.moveTo(v.xMin, v.y);
      ctx.lineTo(v.xMax, v.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(v.x, v.yMin);
      ctx.lineTo(v.x, v.yMax);
      ctx.stroke();
    }
  }
}

function desenharPontos() {
  for (const p of pontos) {
    const img = imagens[p.nome];
    if (img) {
      ctx.drawImage(img, p.x - 15, p.y - 15, 30, 40);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "red";
      ctx.fill();
      ctx.strokeStyle = "black";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
}

/* ============================
   Desenha a rota atual (seguindo caminhos calculados via grafo)
   - rotaPathSegments é um array de arrays de nodes (cada par clicado produz um segmento)
   ============================ */
let rotaPathSegments = []; // array of {nodes: [...], distance}
function desenharRotaAtual() {
  if (rotaPathSegments.length === 0) return;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#635AD2";
  ctx.beginPath();
  for (let s = 0; s < rotaPathSegments.length; s++) {
    const seg = rotaPathSegments[s].nodes;
    if (!seg || seg.length === 0) continue;
    ctx.moveTo(seg[0].x, seg[0].y);
    for (let i = 1; i < seg.length; i++) {
      ctx.lineTo(seg[i].x, seg[i].y);
    }
  }
  ctx.stroke();
}

/* ============================
   Recalcula tudo: path segments e distância total a partir de rota[]
   ============================ */
function recomputarRotaAtual() {
  rotaPathSegments = [];
  totalDistancia = 0;

  if (rota.length < 2) return;

  prepararPontosNoGrafo(); // garante que cada ponto tem nó projetado
  const { distMat, pathMat } = calcularMatrizDistanciasEntrePontos();

  for (let i = 1; i < rota.length; i++) {
    const idxA = pontos.findIndex((p) => p.nome === rota[i - 1].nome);
    const idxB = pontos.findIndex((p) => p.nome === rota[i].nome);
    const dist = distMat[idxA][idxB];
    const path = pathMat[idxA][idxB];
    if (!isFinite(dist) || !path) {
      // sem caminho: ignore (mas marca INF)
      rotaPathSegments.push({ nodes: [], distance: Infinity });
      totalDistancia = Infinity;
    } else {
      rotaPathSegments.push({ nodes: path, distance: dist });
      totalDistancia += dist;
    }
  }
}

/* ============================
   Verifica se a rota atual é a menor possível
   ============================ */
function verificarSeEMenorRota() {
  if (!isFinite(totalDistancia)) return false;

  // Calcula a menor rota possível se ainda não foi calculada
  if (menorDistanciaPossivel === null) {
    const res = calcularMenorRotaPorPermutacao();
    menorDistanciaPossivel = res.melhor.dist;
    melhorSequencia = res.melhor.seq;
  }

  // Verifica se a rota atual é igual à menor distância (com margem de erro)
  return Math.abs(totalDistancia - menorDistanciaPossivel) < 0.0001;
}

/* ============================
   Atualiza texto de info
   ============================ */
function atualizarInfo() {
  let texto = `${mapaAtual.nome} - Distancia total: ${
    isFinite(totalDistancia) ? Math.round(totalDistancia) : "∞"
  }m`;

  if (rotaFinalizada) {
    if (!isFinite(totalDistancia)) {
      texto += " Rota desconectada (não existe caminho entre alguns pontos)";
    } else {
      const eMenorRota = verificarSeEMenorRota();
      if (eMenorRota) {
        texto += " Parabéns! Rota correta encontrada!";
      } else {
        texto += " Tente novamente!";
      }
    }
  }
  info.textContent = texto;
}

/* ============================
   Desenhar tudo
   ============================ */
function desenharTudo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(mapa, 0, 0, canvas.width, canvas.height);

  // desenhar ruas (estilo parecido com seu original)
  desenharRuas();

  // desenhar rota atual (azul)
  desenharRotaAtual();

  // desenhar pontos
  desenharPontos();
}

/* ============================
   Evento de clique no canvas
   ============================ */
canvas.addEventListener("click", (e) => {
  if (rotaFinalizada) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  for (const p of pontos) {
    const dx = x - p.x;
    const dy = y - p.y;
    if (Math.hypot(dx, dy) < 20) {
      if (!rota.includes(p)) {
        rota.push(p);
        recomputarRotaAtual();
        desenharTudo();
        atualizarInfo();
        if (rota.length === pontos.length) {
          rotaFinalizada = true;

          // 🎯 Verifica se a rota feita é igual à melhor rota
          const nomesRotaJogador = rota.map((p) => p.nome);
          const nomesMelhorRota = melhorSequencia
            ? melhorSequencia.map((i) => pontos[i].nome)
            : [];

          const rotaCerta =
            JSON.stringify(nomesRotaJogador) ===
            JSON.stringify(nomesMelhorRota);

          if (rotaCerta) {
            // ✅ Redireciona para o vídeo correspondente ao mapa atual
            setTimeout(() => {
              window.location.href = mapaAtual.video;
            }, 1500); // Pequeno delay para mostrar a mensagem de parabéns
          } else {
            alert("Rota incorreta! Tente novamente.");
            // Permite tentar novamente
            rotaFinalizada = false;
          }
        }
      }
    }
  }
});

/* ============================
   Botão Reiniciar - agora alterna entre mapas
   ============================ */
btnReset.addEventListener("click", () => {
  // Alterna para o próximo mapa
  mapaAtualIndex = (mapaAtualIndex + 1) % mapas.length;

  // Carrega o novo mapa (isso reinicia automaticamente a rota e reconstrói o grafo)
  carregarMapaAtual();

  // Recarrega as imagens dos pontos para o novo mapa
  carregarImagens(() => {
    atualizarInfo();
    desenharTudo();
  });
});

/* ============================
   Carregamento de imagens e inicialização
   ============================ */
function carregarImagens(callback) {
  let carregadas = 0;
  const total = pontos.length;
  if (total === 0) {
    callback();
    return;
  }
  for (const p of pontos) {
    const img = new Image();
    img.onload = () => {
      imagens[p.nome] = img;
      if (++carregadas === total) callback();
    };
    img.onerror = () => {
      if (++carregadas === total) callback();
    };
    img.src = p.img;
  }
}

// Construir grafo e preparar nós de pontos quando o mapa carregar
mapa.onload = () => {
  carregarImagens(() => {
    atualizarInfo();
    desenharTudo();
  });
};

// Inicializa o primeiro mapa
carregarMapaAtual();