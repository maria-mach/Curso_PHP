/* ==========================================================================
   CURSO FULL STACK — MOTOR REUTILIZÁVEL DE QUIZZES (5 FORMATOS)
   Formatos: multipla | vf | completar | erro | ordenar
   Suporta quiz por semana (data-quiz-week="1..8") e Desafio Geral ("geral").
   ========================================================================== */
(function () {
    'use strict';

    const STORAGE_KEY = 'curso_php_quiz_best_v1';

    function safeGetJSON(key, fallback) {
        try {
            const raw = window.localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }
    function safeSetJSON(key, obj) {
        try { window.localStorage.setItem(key, JSON.stringify(obj)); } catch (e) { /* ignora */ }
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

    function escapeHtml(str) {
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    const TYPE_LABELS = {
        multipla: 'Múltipla escolha',
        vf: 'Verdadeiro ou falso',
        completar: 'Complete o código',
        erro: 'Encontre o erro no código',
        ordenar: 'Ordene as linhas'
    };

    function mountQuiz(root) {
        const key = root.dataset.quizWeek;
        const dados = window.CURSO_DADOS && window.CURSO_DADOS.quizzes;
        if (!dados) return;

        function buildPool() {
            if (key === 'geral') {
                const all = [];
                Object.keys(dados).forEach(function (w) {
                    dados[w].forEach(function (q) {
                        all.push(Object.assign({ semanaOrigem: w }, q));
                    });
                });
                return shuffle(all).slice(0, 10);
            }
            return shuffle(dados[key] || []);
        }

        let questions = [];
        let index = 0;
        let score = 0;
        let answered = false;

        function getBest() {
            const map = safeGetJSON(STORAGE_KEY, {});
            return map[key] || null;
        }
        function saveBest(newScore, total) {
            const map = safeGetJSON(STORAGE_KEY, {});
            const prev = map[key];
            if (!prev || newScore > prev.score) {
                map[key] = { score: newScore, total: total };
                safeSetJSON(STORAGE_KEY, map);
            }
        }

        function start() {
            questions = buildPool();
            index = 0;
            score = 0;
            answered = false;
            renderQuestion();
        }

        function renderQuestion() {
            if (!questions.length) return;
            if (index >= questions.length) {
                renderSummary();
                return;
            }
            answered = false;
            const q = questions[index];
            const best = getBest();
            const bestHtml = best
                ? '<span class="quiz-best">Melhor resultado: ' + best.score + '/' + best.total + '</span>'
                : '<span class="quiz-best">Primeira tentativa</span>';

            const originTag = q.semanaOrigem ? ' · Semana ' + q.semanaOrigem : '';
            let html =
                '<div class="quiz-meta">' +
                    '<span>Pergunta ' + (index + 1) + ' de ' + questions.length + ' · Acertos: ' + score + '</span>' +
                    bestHtml +
                '</div>' +
                '<span class="quiz-q-tag">' + (TYPE_LABELS[q.tipo] || 'Questão') + originTag + '</span>' +
                '<p class="quiz-question">' + escapeHtml(q.enunciado) + '</p>';

            if (q.codigo) {
                html += '<pre class="no-copy"><code>' + escapeHtml(q.codigo) + '</code></pre>';
            }

            if (q.tipo === 'multipla' || q.tipo === 'vf' || q.tipo === 'erro') {
                const opts = q.opcoes.map(function (texto, idx) {
                    return { texto: texto, correta: idx === q.correta };
                });
                const finalOpts = q.tipo === 'vf' ? opts : shuffle(opts);
                html += '<div class="quiz-options" role="group" aria-label="Alternativas">';
                finalOpts.forEach(function (op, i) {
                    html +=
                        '<button type="button" class="quiz-opt" data-opt-ok="' + (op.correta ? '1' : '0') + '">' +
                            '<span>' + escapeHtml(op.texto) + '</span>' +
                        '</button>';
                });
                html += '</div>';
            } else if (q.tipo === 'completar') {
                html +=
                    '<div class="quiz-options">' +
                        '<label for="quiz-fill-' + key + '" style="font-size:14px;font-weight:700;color:var(--wine)">Digite o trecho que completa o código:</label>' +
                        '<input type="text" id="quiz-fill-' + key + '" class="quiz-input" autocomplete="off" spellcheck="false" placeholder="Digite sua resposta...">' +
                        '<div><button type="button" class="ui-btn ui-btn--primary" data-quiz-check-fill>Conferir resposta</button></div>' +
                    '</div>';
            } else if (q.tipo === 'ordenar') {
                const lines = shuffle(q.linhas.map(function (txt, idx) { return { txt: txt, idx: idx }; }));
                html += '<div class="order-list" data-order-list>';
                lines.forEach(function (line) {
                    html +=
                        '<div class="order-row" data-line-idx="' + line.idx + '">' +
                            '<span>' + escapeHtml(line.txt) + '</span>' +
                            '<div class="order-btns">' +
                                '<button type="button" data-move="up" aria-label="Mover linha para cima">↑</button>' +
                                '<button type="button" data-move="down" aria-label="Mover linha para baixo">↓</button>' +
                            '</div>' +
                        '</div>';
                });
                html += '</div><div><button type="button" class="ui-btn ui-btn--primary" data-quiz-check-order>Conferir ordem</button></div>';
            }

            html += '<div data-quiz-feedback aria-live="polite"></div>';
            html += '<div class="sim-controls" data-quiz-next-wrap style="display:none"><button type="button" class="ui-btn ui-btn--primary" data-quiz-next>' +
                (index + 1 === questions.length ? 'Ver placar final' : 'Próxima pergunta →') +
                '</button></div>';

            root.innerHTML = html;

            const fbEl = root.querySelector('[data-quiz-feedback]');
            const nextWrap = root.querySelector('[data-quiz-next-wrap]');

            function showFeedback(isCorrect, extra) {
                answered = true;
                if (isCorrect) score++;
                fbEl.className = 'quiz-fb ' + (isCorrect ? 'is-ok' : 'is-err');
                fbEl.innerHTML =
                    '<strong>' + (isCorrect ? '✓ Resposta correta!' : '✕ Não foi dessa vez.') + '</strong> ' +
                    escapeHtml(q.explicacao) + (extra ? ' ' + extra : '');
                nextWrap.style.display = 'flex';
            }

            if (q.tipo === 'multipla' || q.tipo === 'vf' || q.tipo === 'erro') {
                const btns = Array.from(root.querySelectorAll('.quiz-opt'));
                btns.forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        if (answered) return;
                        const ok = btn.dataset.optOk === '1';
                        btns.forEach(function (b) {
                            b.disabled = true;
                            if (b.dataset.optOk === '1') {
                                b.classList.add('is-correct');
                                b.insertAdjacentHTML('afterbegin', '<span aria-hidden="true">✓</span>');
                            }
                        });
                        if (!ok) {
                            btn.classList.add('is-wrong');
                            btn.insertAdjacentHTML('afterbegin', '<span aria-hidden="true">✕</span>');
                        }
                        showFeedback(ok);
                    });
                });
            } else if (q.tipo === 'completar') {
                const input = root.querySelector('.quiz-input');
                const checkBtn = root.querySelector('[data-quiz-check-fill]');
                function checkFill() {
                    if (answered) return;
                    const val = input.value.trim().toLowerCase();
                    const accepted = q.respostas.map(function (r) { return r.trim().toLowerCase(); });
                    const ok = accepted.indexOf(val) !== -1;
                    input.disabled = true;
                    checkBtn.disabled = true;
                    showFeedback(ok, ok ? '' : '(Resposta esperada: ' + escapeHtml(q.respostas[0]) + ')');
                }
                checkBtn.addEventListener('click', checkFill);
                input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); checkFill(); } });
            } else if (q.tipo === 'ordenar') {
                const list = root.querySelector('[data-order-list]');
                const checkBtn = root.querySelector('[data-quiz-check-order]');
                list.addEventListener('click', function (e) {
                    if (answered) return;
                    const btn = e.target.closest('button[data-move]');
                    if (!btn) return;
                    const row = btn.closest('.order-row');
                    if (btn.dataset.move === 'up' && row.previousElementSibling) {
                        list.insertBefore(row, row.previousElementSibling);
                    } else if (btn.dataset.move === 'down' && row.nextElementSibling) {
                        list.insertBefore(row.nextElementSibling, row);
                    }
                    btn.focus();
                });
                checkBtn.addEventListener('click', function () {
                    if (answered) return;
                    const rows = Array.from(list.querySelectorAll('.order-row'));
                    const ok = rows.every(function (row, idx) { return Number(row.dataset.lineIdx) === idx; });
                    checkBtn.disabled = true;
                    list.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
                    showFeedback(ok, ok ? '' : '(Ordem correta: ' + q.linhas.map(escapeHtml).join(' → ') + ')');
                });
            }

            root.querySelector('[data-quiz-next]').addEventListener('click', function () {
                index++;
                renderQuestion();
            });
        }

        function renderSummary() {
            saveBest(score, questions.length);
            const best = getBest();
            const pct = Math.round((score / questions.length) * 100);
            const msg = pct >= 80
                ? 'Excelente domínio dos conceitos!'
                : pct >= 50
                    ? 'Bom avanço! Revise os pontos que errou e tente novamente.'
                    : 'Vale reler os exemplos acima e refazer o quiz para fixar.';

            root.innerHTML =
                '<div class="quiz-summary">' +
                    '<p class="eyebrow">Resultado final</p>' +
                    '<div class="quiz-score-big">' + score + ' / ' + questions.length + ' (' + pct + '%)</div>' +
                    '<p>' + escapeHtml(msg) + '</p>' +
                    '<p><span class="quiz-best">Melhor marca salva: ' + best.score + '/' + best.total + '</span></p>' +
                    '<button type="button" class="ui-btn ui-btn--primary" data-quiz-restart>Refazer com perguntas embaralhadas</button>' +
                '</div>';

            root.querySelector('[data-quiz-restart]').addEventListener('click', start);
        }

        start();
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('[data-quiz-week]').forEach(mountQuiz);
    });
}());
