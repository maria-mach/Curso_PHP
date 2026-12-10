/* ==========================================================================
   CURSO FULL STACK — PLAYGROUNDS, SIMULAÇÕES VISUAIS E MINIJOGOS
   100% acessível por clique, toque, arrastar e teclado.
   ========================================================================== */
(function () {
    'use strict';

    function escapeHtml(str) {
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function shuffle(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const t = copy[i];
            copy[i] = copy[j];
            copy[j] = t;
        }
        return copy;
    }

    /* ---------- 1. PLAYGROUND DO BOX MODEL (Semana 1) ---------- */
    function initBoxPlayground(root) {
        const pad = root.querySelector('[data-box-padding]');
        const bor = root.querySelector('[data-box-border]');
        const mar = root.querySelector('[data-box-margin]');
        const sizing = root.querySelector('[data-box-sizing]');
        const marginWrap = root.querySelector('.box-margin-wrap');
        const boxEl = root.querySelector('.box-demo-el');
        const readout = root.querySelector('[data-box-readout]');

        function update() {
            const p = Number(pad.value);
            const b = Number(bor.value);
            const m = Number(mar.value);
            const bs = sizing.checked ? 'border-box' : 'content-box';

            root.querySelector('[data-val-padding]').textContent = p + 'px';
            root.querySelector('[data-val-border]').textContent = b + 'px';
            root.querySelector('[data-val-margin]').textContent = m + 'px';

            marginWrap.style.padding = m + 'px';
            boxEl.style.padding = p + 'px';
            boxEl.style.borderWidth = b + 'px';
            boxEl.style.boxSizing = bs;

            const totalW = bs === 'border-box' ? 180 : 180 + p * 2 + b * 2;
            boxEl.textContent = 'Largura visual: ' + totalW + 'px (' + bs + ')';
            readout.textContent =
                '.caixa {\n' +
                '  box-sizing: ' + bs + ';\n' +
                '  width: 180px;\n' +
                '  padding: ' + p + 'px;\n' +
                '  border: ' + b + 'px solid #a63d68;\n' +
                '  margin: ' + m + 'px;\n' +
                '}';
        }

        [pad, bor, mar, sizing].forEach(function (el) { el.addEventListener('input', update); });
        update();
    }

    /* ---------- 2. MINI EDITOR HTML/CSS/JS EM IFRAME SANDBOX ---------- */
    function initLiveEditor(root) {
        const tabs = Array.from(root.querySelectorAll('[data-ed-tab]'));
        const area = root.querySelector('.live-editor-area');
        const frame = root.querySelector('.live-preview-frame');
        const runBtn = root.querySelector('[data-ed-run]');
        const resetBtn = root.querySelector('[data-ed-reset]');

        const initial = {
            html: root.dataset.initHtml || '<h2>Olá, mundo!</h2>\n<p class="destaque">Edite o HTML, CSS ou JS e clique em Executar.</p>\n<button id="btn">Contar cliques: 0</button>',
            css: root.dataset.initCss || 'body { font-family: Arial, sans-serif; padding: 14px; color: #302833; }\nh2 { color: #642640; margin: 0 0 8px; }\n.destaque { padding: 10px; background: #f7e7ee; border-left: 4px solid #a63d68; }\nbutton { margin-top: 8px; padding: 8px 14px; background: #a63d68; color: #fff; border: 0; border-radius: 6px; cursor: pointer; }',
            js: root.dataset.initJs || 'let n = 0;\nconst btn = document.querySelector("#btn");\nif (btn) {\n  btn.addEventListener("click", () => {\n    n++;\n    btn.textContent = "Contar cliques: " + n;\n  });\n}'
        };

        let currentTab = 'html';
        let buffers = Object.assign({}, initial);

        function syncToArea() {
            area.value = buffers[currentTab];
            tabs.forEach(function (t) {
                const active = t.dataset.edTab === currentTab;
                t.classList.toggle('is-active', active);
                t.setAttribute('aria-selected', String(active));
            });
        }

        function renderFrame() {
            buffers[currentTab] = area.value;
            frame.srcdoc =
                '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>' +
                buffers.css +
                '</style></head><body>' +
                buffers.html +
                '<script>' + buffers.js.replace(/<\/script>/gi, '<\\/script>') + '<\/script></body></html>';
        }

        tabs.forEach(function (t) {
            t.addEventListener('click', function () {
                buffers[currentTab] = area.value;
                currentTab = t.dataset.edTab;
                syncToArea();
            });
        });

        runBtn.addEventListener('click', renderFrame);
        resetBtn.addEventListener('click', function () {
            buffers = Object.assign({}, initial);
            syncToArea();
            renderFrame();
        });

        syncToArea();
        renderFrame();
    }

    /* ---------- 3. SIMULAÇÕES VISUAIS PASSO A PASSO (Back-end) ---------- */
    function initFlowSim(root) {
        const simId = root.dataset.flowSim;
        const sims = window.CURSO_DADOS && window.CURSO_DADOS.simulacoes;
        if (!sims || !sims[simId]) return;

        const config = sims[simId];
        let activeMode = config.modos ? 0 : -1;
        let step = 0;

        function getSteps() {
            return config.modos ? config.modos[activeMode].etapas : config.etapas;
        }

        function render() {
            const etapas = getSteps();
            let modeHtml = '';
            if (config.modos) {
                modeHtml = '<div class="live-editor-tabs" role="tablist">';
                config.modos.forEach(function (m, idx) {
                    modeHtml += '<button type="button" class="live-editor-tab' + (idx === activeMode ? ' is-active' : '') + '" data-sim-mode="' + idx + '">' + escapeHtml(m.rotulo) + '</button>';
                });
                modeHtml += '</div>';
            }

            let nodesHtml = '<div class="sim-flow">';
            etapas.forEach(function (et, idx) {
                const cls = idx === step ? ' is-active' : idx < step ? ' is-done' : '';
                nodesHtml +=
                    '<div class="sim-node' + cls + '">' +
                        '<strong>' + (idx + 1) + '. ' + escapeHtml(et.titulo) + '</strong>' +
                        '<span>' + escapeHtml(et.subtitulo) + '</span>' +
                    '</div>';
            });
            nodesHtml += '</div>';

            const current = etapas[step];
            root.innerHTML =
                modeHtml +
                nodesHtml +
                '<div class="sim-detail" aria-live="polite">' + escapeHtml(current.detalhe) + '</div>' +
                '<div class="sim-controls">' +
                    '<button type="button" class="ui-btn" data-sim-prev' + (step === 0 ? ' disabled' : '') + '>← Anterior</button>' +
                    '<button type="button" class="ui-btn ui-btn--primary" data-sim-next' + (step >= etapas.length - 1 ? ' disabled' : '') + '>Próximo passo →</button>' +
                    '<button type="button" class="ui-btn" data-sim-reset>Reiniciar</button>' +
                '</div>';

            root.querySelectorAll('[data-sim-mode]').forEach(function (b) {
                b.addEventListener('click', function () {
                    activeMode = Number(b.dataset.simMode);
                    step = 0;
                    render();
                });
            });
            root.querySelector('[data-sim-prev]').addEventListener('click', function () {
                if (step > 0) { step--; render(); }
            });
            root.querySelector('[data-sim-next]').addEventListener('click', function () {
                if (step < etapas.length - 1) { step++; render(); }
            });
            root.querySelector('[data-sim-reset]').addEventListener('click', function () {
                step = 0;
                render();
            });
        }

        render();
    }

    /* ---------- 4. MINIJOGOS REUTILIZÁVEIS ---------- */
    function mountGame(root) {
        const week = root.dataset.gameWeek;
        const games = window.CURSO_DADOS && window.CURSO_DADOS.jogos;
        if (!games || !games[week]) return;

        const g = games[week];
        if (g.tipo === 'associar') renderAssociar(root, g);
        else if (g.tipo === 'classificar') renderClassificar(root, g);
        else if (g.tipo === 'ordenar') renderOrdenar(root, g);
        else if (g.tipo === 'prever') renderPrever(root, g);
    }

    function renderAssociar(root, g) {
        let selectedKey = null;
        const placed = {};
        const bankItems = shuffle(g.pares.map(function (p) { return { chave: p.chave, rotulo: p.rotulo }; }));

        function draw(checked) {
            let html = '<p>' + escapeHtml(g.instrucao) + '</p><div class="game-columns">';
            html += '<div class="game-bank" aria-label="Itens disponíveis">';
            bankItems.forEach(function (item) {
                const used = Object.values(placed).indexOf(item.chave) !== -1;
                const cls = (selectedKey === item.chave ? ' is-selected' : '') + (used ? ' is-matched' : '');
                html += '<button type="button" class="game-chip' + cls + '" draggable="true" data-bank-key="' + escapeHtml(item.chave) + '">' + escapeHtml(item.rotulo) + '</button>';
            });
            html += '</div><div class="game-targets" aria-label="Destinos">';

            g.pares.forEach(function (par, idx) {
                const assigned = placed[idx] || null;
                let cls = '';
                let statusIcon = '';
                if (checked) {
                    const ok = assigned === par.chave;
                    cls = ok ? ' is-correct' : ' is-wrong';
                    statusIcon = ok ? ' ✓' : ' ✕ (esperado: ' + par.rotulo + ')';
                }
                const assignedObj = assigned ? bankItems.find(function (b) { return b.chave === assigned; }) : null;
                html +=
                    '<button type="button" class="game-slot' + cls + '" data-slot-idx="' + idx + '">' +
                        '<div><strong>' + escapeHtml(par.alvo) + '</strong>' + escapeHtml(statusIcon) + '</div>' +
                        (assignedObj ? '<span class="game-slot-answer">' + escapeHtml(assignedObj.rotulo) + '</span>' : '<span style="font-size:12px;color:var(--muted)">Clique ou solte um item aqui</span>') +
                    '</button>';
            });
            html += '</div></div>';
            html += '<div class="sim-controls"><button type="button" class="ui-btn ui-btn--primary" data-game-check>Conferir</button><button type="button" class="ui-btn" data-game-reset>Recomeçar</button></div>';
            html += '<div data-game-fb aria-live="polite"></div>';

            root.innerHTML = html;

            root.querySelectorAll('[data-bank-key]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    selectedKey = selectedKey === btn.dataset.bankKey ? null : btn.dataset.bankKey;
                    draw(false);
                });
                btn.addEventListener('dragstart', function (e) {
                    e.dataTransfer.setData('text/plain', btn.dataset.bankKey);
                    selectedKey = btn.dataset.bankKey;
                });
            });

            root.querySelectorAll('[data-slot-idx]').forEach(function (slot) {
                slot.addEventListener('click', function () {
                    if (!selectedKey) return;
                    placed[slot.dataset.slotIdx] = selectedKey;
                    selectedKey = null;
                    draw(false);
                });
                slot.addEventListener('dragover', function (e) { e.preventDefault(); });
                slot.addEventListener('drop', function (e) {
                    e.preventDefault();
                    const k = e.dataTransfer.getData('text/plain') || selectedKey;
                    if (k) {
                        placed[slot.dataset.slotIdx] = k;
                        selectedKey = null;
                        draw(false);
                    }
                });
            });

            root.querySelector('[data-game-check]').addEventListener('click', function () {
                draw(true);
                let hits = 0;
                g.pares.forEach(function (p, i) { if (placed[i] === p.chave) hits++; });
                const fb = root.querySelector('[data-game-fb]');
                fb.className = 'game-feedback ' + (hits === g.pares.length ? 'is-ok' : 'is-err');
                fb.textContent = hits === g.pares.length
                    ? '✓ Perfeito! Você acertou todas as ' + hits + ' associações.'
                    : 'Você acertou ' + hits + ' de ' + g.pares.length + '. Veja as correções acima e tente novamente.';
            });

            root.querySelector('[data-game-reset]').addEventListener('click', function () {
                Object.keys(placed).forEach(function (k) { delete placed[k]; });
                selectedKey = null;
                draw(false);
            });
        }

        draw(false);
    }

    function renderClassificar(root, g) {
        const items = shuffle(g.itens);
        let idx = 0;
        let hits = 0;
        let locked = false;

        function draw() {
            if (idx >= items.length) {
                root.innerHTML =
                    '<div class="quiz-summary">' +
                        '<p class="eyebrow">Minijogo concluído</p>' +
                        '<div class="quiz-score-big">' + hits + ' / ' + items.length + '</div>' +
                        '<p>Você classificou todas as situações!</p>' +
                        '<button type="button" class="ui-btn ui-btn--primary" data-cl-restart>Jogar novamente</button>' +
                    '</div>';
                root.querySelector('[data-cl-restart]').addEventListener('click', function () {
                    idx = 0; hits = 0; locked = false; draw();
                });
                return;
            }
            locked = false;
            const item = items[idx];
            let html =
                '<p>' + escapeHtml(g.instrucao) + ' (' + (idx + 1) + '/' + items.length + ')</p>' +
                '<div class="concept" style="margin:12px 0"><strong>' + escapeHtml(item.texto) + '</strong>' +
                (item.codigo ? '<pre class="no-copy" style="margin-top:10px"><code>' + escapeHtml(item.codigo) + '</code></pre>' : '') +
                '</div><div class="sim-controls">';

            g.categorias.forEach(function (cat) {
                html += '<button type="button" class="ui-btn" data-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
            });
            html += '</div><div data-cl-fb aria-live="polite"></div>';
            html += '<div class="sim-controls" data-cl-next-wrap style="display:none"><button type="button" class="ui-btn ui-btn--primary" data-cl-next>Próximo →</button></div>';

            root.innerHTML = html;

            root.querySelectorAll('[data-cat]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    if (locked) return;
                    locked = true;
                    const ok = btn.dataset.cat === item.categoria;
                    if (ok) hits++;
                    const fb = root.querySelector('[data-cl-fb]');
                    fb.className = 'game-feedback ' + (ok ? 'is-ok' : 'is-err');
                    fb.textContent = (ok ? '✓ Correto! ' : '✕ O ideal aqui é ' + item.categoria + '. ') + item.explicacao;
                    root.querySelector('[data-cl-next-wrap]').style.display = 'flex';
                });
            });

            root.querySelector('[data-cl-next]').addEventListener('click', function () {
                idx++;
                draw();
            });
        }

        draw();
    }

    function renderOrdenar(root, g) {
        let current = shuffle(g.passos.map(function (txt, idx) { return { txt: txt, idx: idx }; }));

        function draw(checked) {
            let html = '<p>' + escapeHtml(g.instrucao) + '</p><div class="order-list">';
            current.forEach(function (item, pos) {
                const okCls = checked ? (item.idx === pos ? ' is-correct' : ' is-wrong') : '';
                html +=
                    '<div class="order-row' + okCls + '" style="' + (checked ? (item.idx === pos ? 'border-color:var(--ok-border);background:var(--ok-soft)' : 'border-color:var(--err-border);background:var(--err-soft)') : '') + '">' +
                        '<span>' + (pos + 1) + '. ' + escapeHtml(item.txt) + '</span>' +
                        '<div class="order-btns">' +
                            '<button type="button" data-ord-up="' + pos + '" aria-label="Subir item"' + (pos === 0 ? ' disabled' : '') + '>↑</button>' +
                            '<button type="button" data-ord-down="' + pos + '" aria-label="Descer item"' + (pos === current.length - 1 ? ' disabled' : '') + '>↓</button>' +
                        '</div>' +
                    '</div>';
            });
            html += '</div><div class="sim-controls"><button type="button" class="ui-btn ui-btn--primary" data-ord-check>Conferir ordem</button><button type="button" class="ui-btn" data-ord-reset>Embaralhar</button></div><div data-ord-fb aria-live="polite"></div>';
            root.innerHTML = html;

            root.querySelectorAll('[data-ord-up]').forEach(function (b) {
                b.addEventListener('click', function () {
                    const p = Number(b.dataset.ordUp);
                    const tmp = current[p - 1]; current[p - 1] = current[p]; current[p] = tmp;
                    draw(false);
                });
            });
            root.querySelectorAll('[data-ord-down]').forEach(function (b) {
                b.addEventListener('click', function () {
                    const p = Number(b.dataset.ordDown);
                    const tmp = current[p + 1]; current[p + 1] = current[p]; current[p] = tmp;
                    draw(false);
                });
            });
            root.querySelector('[data-ord-check]').addEventListener('click', function () {
                draw(true);
                const ok = current.every(function (it, pos) { return it.idx === pos; });
                const fb = root.querySelector('[data-ord-fb]');
                fb.className = 'game-feedback ' + (ok ? 'is-ok' : 'is-err');
                fb.textContent = ok
                    ? '✓ Sequência exata! ' + g.sucesso
                    : '✕ Ainda fora de ordem. Ajuste os blocos destacados e tente novamente.';
            });
            root.querySelector('[data-ord-reset]').addEventListener('click', function () {
                current = shuffle(current);
                draw(false);
            });
        }

        draw(false);
    }

    function renderPrever(root, g) {
        const rounds = shuffle(g.rodadas);
        let idx = 0;
        let hits = 0;
        let locked = false;

        function draw() {
            if (idx >= rounds.length) {
                root.innerHTML =
                    '<div class="quiz-summary">' +
                        '<p class="eyebrow">Desafio concluído</p>' +
                        '<div class="quiz-score-big">' + hits + ' / ' + rounds.length + '</div>' +
                        '<p>Ótimo treino de leitura de código!</p>' +
                        '<button type="button" class="ui-btn ui-btn--primary" data-pr-restart>Jogar novamente</button>' +
                    '</div>';
                root.querySelector('[data-pr-restart]').addEventListener('click', function () {
                    idx = 0; hits = 0; locked = false; draw();
                });
                return;
            }
            locked = false;
            const r = rounds[idx];
            const opts = shuffle(r.opcoes.map(function (txt, i) { return { txt: txt, ok: i === r.correta }; }));
            let html =
                '<p>' + escapeHtml(g.instrucao) + ' (' + (idx + 1) + '/' + rounds.length + ')</p>' +
                '<pre class="no-copy"><code>' + escapeHtml(r.codigo) + '</code></pre>' +
                '<div class="quiz-options">';
            opts.forEach(function (op) {
                html += '<button type="button" class="quiz-opt" data-pr-ok="' + (op.ok ? '1' : '0') + '">' + escapeHtml(op.txt) + '</button>';
            });
            html += '</div><div data-pr-fb aria-live="polite"></div>' +
                '<div class="sim-controls" data-pr-next-wrap style="display:none"><button type="button" class="ui-btn ui-btn--primary" data-pr-next>Próximo →</button></div>';

            root.innerHTML = html;

            const btns = Array.from(root.querySelectorAll('.quiz-opt'));
            btns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    if (locked) return;
                    locked = true;
                    const ok = btn.dataset.prOk === '1';
                    if (ok) hits++;
                    btns.forEach(function (b) {
                        b.disabled = true;
                        if (b.dataset.prOk === '1') b.classList.add('is-correct');
                    });
                    if (!ok) btn.classList.add('is-wrong');
                    const fb = root.querySelector('[data-pr-fb]');
                    fb.className = 'game-feedback ' + (ok ? 'is-ok' : 'is-err');
                    fb.textContent = (ok ? '✓ Acertou! ' : '✕ Atenção: ') + r.explicacao;
                    root.querySelector('[data-pr-next-wrap]').style.display = 'flex';
                });
            });

            root.querySelector('[data-pr-next]').addEventListener('click', function () {
                idx++;
                draw();
            });
        }

        draw();
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('[data-box-playground]').forEach(initBoxPlayground);
        document.querySelectorAll('[data-live-editor]').forEach(initLiveEditor);
        document.querySelectorAll('[data-flow-sim]').forEach(initFlowSim);
        document.querySelectorAll('[data-game-week]').forEach(mountGame);
    });
}());
