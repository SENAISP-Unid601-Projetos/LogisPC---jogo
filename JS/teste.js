document.addEventListener('DOMContentLoaded', () => {
            const caixas = document.querySelectorAll('.caixa');
            const dropZone = document.getElementById('dropZone');
            const carrinhoDiv = document.querySelector('.carrinho');

            // ---------- Recupera o estado da fase 2 ----------
            const estadoFase = JSON.parse(localStorage.getItem("estadoFase")) || { carrinho: [] };

            // Mostra caixas já salvas no carrinho
            estadoFase.carrinho.forEach(caixa => {
                const img = document.createElement("img");
                img.src = caixa.src;
                img.style.width = "60px";
                img.style.position = "absolute";
                img.style.left = "50%";
                img.style.transform = "translateX(-50%)";
                const quantidadeAntes = carrinhoDiv.querySelectorAll("img").length;
                const baseY = 150;
                img.style.top = `${baseY - quantidadeAntes * 35}px`;
                carrinhoDiv.appendChild(img);
            });

            // Conta caixas por cor
            const caixasNoCarrinho = { azul:0, rosa:0, roxa:0, verde:0, vermelha:0 };
            estadoFase.carrinho.forEach(caixa => {
                if (caixa.src.includes("azul")) caixasNoCarrinho.azul++;
                if (caixa.src.includes("rosa")) caixasNoCarrinho.rosa++;
                if (caixa.src.includes("roxa")) caixasNoCarrinho.roxa++;
                if (caixa.src.includes("verde")) caixasNoCarrinho.verde++;
                if (caixa.src.includes("vermelha")) caixasNoCarrinho.vermelha++;
            });

            // Atualiza badges
            document.getElementById('qAzul').innerText = caixasNoCarrinho.azul;
            document.getElementById('qRosa').innerText = caixasNoCarrinho.rosa;
            document.getElementById('qRoxa').innerText = caixasNoCarrinho.roxa;
            document.getElementById('qVerde').innerText = caixasNoCarrinho.verde;
            document.getElementById('qVermelha').innerText = caixasNoCarrinho.vermelha;

            // ---------- Arrastar e soltar novas caixas ----------
            let caixaSelecionada = null;
            let offsetX = 0;
            let offsetY = 0;

            caixas.forEach(caixa => {
                caixa.addEventListener('mousedown', e => {
                    caixaSelecionada = e.target;
                    const rect = caixaSelecionada.getBoundingClientRect();
                    const containerRect = document.body.getBoundingClientRect();

                    offsetX = e.clientX - rect.left;
                    offsetY = e.clientY - rect.top;

                    caixaSelecionada.style.position = 'absolute';
                    caixaSelecionada.style.zIndex = 20;
                    caixaSelecionada.style.left = rect.left - containerRect.left + 'px';
                    caixaSelecionada.style.top = rect.top - containerRect.top + 'px';
                });
            });

            document.addEventListener('mousemove', e => {
                if (caixaSelecionada) {
                    const containerRect = document.body.getBoundingClientRect();
                    caixaSelecionada.style.left = e.clientX - containerRect.left - offsetX + 'px';
                    caixaSelecionada.style.top = e.clientY - containerRect.top - offsetY + 'px';
                }
            });

            document.addEventListener('mouseup', e => {
                if (caixaSelecionada) {
                    const dz = dropZone.getBoundingClientRect();
                    const cx = caixaSelecionada.getBoundingClientRect();

                    if (
                        cx.left + cx.width / 2 > dz.left &&
                        cx.left + cx.width / 2 < dz.right &&
                        cx.top + cx.height / 2 > dz.top &&
                        cx.top + cx.height / 2 < dz.bottom
                    ) {
                        // Adiciona ao carrinho
                        const img = document.createElement("img");
                        img.src = caixaSelecionada.src;
                        img.style.width = "60px";
                        img.style.position = "absolute";
                        const baseY = 150;
                        const quantidadeAntes = carrinhoDiv.querySelectorAll("img").length;
                        img.style.top = `${baseY - quantidadeAntes * 35}px`;
                        img.style.left = "50%";
                        img.style.transform = "translateX(-50%)";
                        carrinhoDiv.appendChild(img);

                        // Atualiza contagem
                        const cor = caixaSelecionada.dataset.cor;
                        caixasNoCarrinho[cor]++;
                        document.getElementById('q' + cor.charAt(0).toUpperCase() + cor.slice(1)).innerText = caixasNoCarrinho[cor];

                        // Esconde a caixa da área de seleção
                        caixaSelecionada.style.visibility = 'hidden';
                    }

                    // Restaura posição inicial
                    caixaSelecionada.style.position = '';
                    caixaSelecionada.style.left = '';
                    caixaSelecionada.style.top = '';
                    caixaSelecionada = null;
                }
            });
        });