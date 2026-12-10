/* ==========================================================================
   CURSO FULL STACK — TEMA, BARRA DE LEITURA, CÓDIGO, CHECKLIST E PROGRESSO
   100% vanilla JS, seguro com try/catch para localStorage.
   ========================================================================== */
(function () {
    'use strict';

    const STORAGE_THEME = 'curso_php_theme';
    const STORAGE_CHECK = 'curso_php_checklist_v1';

    function safeGet(key) {
        try { return window.localStorage.getItem(key); } catch (e) { return null; }
    }
    function safeSet(key, value) {
        try { window.localStorage.setItem(key, value); } catch (e) { /* sem armazenamento */ }
    }
    function safeGetJSON(key, fallback) {
        try {
            const raw = window.localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    /* ---------- 1. MODO CLARO / ESCURO ---------- */
    const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

    function getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function applyTheme(theme, persist) {
        document.documentElement.setAttribute('data-theme', theme);
        if (persist) safeSet(STORAGE_THEME, theme);
        const btn = document.getElementById('theme-toggle-btn');
        if (btn) {
            const isDark = theme === 'dark';
            btn.innerHTML = (isDark ? ICON_SUN : ICON_MOON) + '<span>' + (isDark ? 'Claro' : 'Escuro') + '</span>';
            btn.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
            btn.setAttribute('aria-pressed', String(isDark));
        }
    }

    function initThemeToggle() {
        const nav = document.querySelector('.site-nav');
        if (!nav || document.getElementById('theme-toggle-btn')) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'theme-toggle-btn';
        btn.className = 'theme-toggle';
        btn.addEventListener('click', function () {
            const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
            applyTheme(next, true);
        });
        nav.appendChild(btn);
        applyTheme(getCurrentTheme(), false);
    }

    /* ---------- 2. BARRA DE PROGRESSO DE LEITURA ---------- */
    function initReadingProgress() {
        if (!document.querySelector('.study-article')) return;
        const bar = document.createElement('div');
        bar.className = 'reading-progress';
        bar.setAttribute('aria-hidden', 'true');
        bar.innerHTML = '<div class="reading-progress-fill"></div>';
        document.body.prepend(bar);
        const fill = bar.firstElementChild;

        function update() {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
            fill.style.width = pct.toFixed(1) + '%';
        }
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
    }

    /* ---------- 3. SEÇÃO ATIVA NO MENU "NESTA PÁGINA" ---------- */
    function initScrollSpy() {
        const navLinks = Array.from(document.querySelectorAll('.study-nav a[href^="#"]'));
        if (!navLinks.length || !('IntersectionObserver' in window)) return;

        const map = new Map();
        navLinks.forEach(function (link) {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) map.set(target, link);
        });

        function setActive(link) {
            navLinks.forEach(function (l) { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
            if (link) {
                link.classList.add('is-active');
                link.setAttribute('aria-current', 'location');
            }
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    setActive(map.get(entry.target));
                }
            });
        }, { rootMargin: '-18% 0px -65% 0px', threshold: 0 });

        map.forEach(function (_link, section) { observer.observe(section); });
    }

    /* ---------- 4. BOTÃO COPIAR + REALCE LEVE DE SINTAXE ---------- */
    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function highlightCode(raw) {
        const tokenRe = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|'[^'\n]*'|"[^"\n]*"|\$[a-zA-Z_][a-zA-Z0-9_]*|\b(?:const|let|var|function|return|if|else|for|of|while|new|try|catch|throw|async|await|echo|foreach|as|include|require|require_once|exit|SELECT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|FROM|WHERE|CREATE|TABLE|PRIMARY|KEY|FOREIGN|REFERENCES|ORDER|BY|NOT|NULL|INT|VARCHAR|TEXT|AUTO_INCREMENT|GET|POST|PUT)\b)/g;
        let out = '';
        let last = 0;
        let match;
        while ((match = tokenRe.exec(raw)) !== null) {
            if (match.index > last) {
                out += escapeHtml(raw.slice(last, match.index));
            }
            const tok = match[0];
            const esc = escapeHtml(tok);
            let cls = 'tok-kw';
            if (tok.startsWith('//') || tok.startsWith('/*')) cls = 'tok-com';
            else if (tok.startsWith("'") || tok.startsWith('"')) cls = 'tok-str';
            else if (tok.startsWith('$')) cls = 'tok-var';
            out += '<span class="' + cls + '">' + esc + '</span>';
            last = tokenRe.lastIndex;
        }
        if (last < raw.length) {
            out += escapeHtml(raw.slice(last));
        }
        return out;
    }

    function initCodeBlocks() {
        const pres = Array.from(document.querySelectorAll('.study-article pre'));
        pres.forEach(function (pre) {
            if (pre.closest('.code-wrap') || pre.classList.contains('no-copy')) return;
            const codeEl = pre.querySelector('code');
            const rawText = (codeEl ? codeEl.textContent : pre.textContent) || '';

            if (codeEl && !codeEl.dataset.highlighted) {
                codeEl.innerHTML = highlightCode(rawText);
                codeEl.dataset.highlighted = '1';
            }

            const wrap = document.createElement('div');
            wrap.className = 'code-wrap';
            pre.parentNode.insertBefore(wrap, pre);
            wrap.appendChild(pre);

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'copy-btn';
            btn.textContent = 'Copiar';
            btn.setAttribute('aria-label', 'Copiar trecho de código');
            btn.addEventListener('click', function () {
                function done() {
                    btn.textContent = 'Copiado!';
                    btn.classList.add('is-copied');
                    setTimeout(function () {
                        btn.textContent = 'Copiar';
                        btn.classList.remove('is-copied');
                    }, 1800);
                }
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(rawText).then(done).catch(fallbackCopy);
                } else {
                    fallbackCopy();
                }
                function fallbackCopy() {
                    const ta = document.createElement('textarea');
                    ta.value = rawText;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    try { document.execCommand('copy'); done(); } catch (e) { /* ignora */ }
                    document.body.removeChild(ta);
                }
            });
            wrap.appendChild(btn);
        });
    }

    /* ---------- 5. CHECKLIST DE REVISÃO E PROGRESSO ---------- */
    function initReviewChecklist() {
        const container = document.querySelector('[data-review-week]');
        if (!container) return;

        const week = String(container.dataset.reviewWeek);
        const items = Array.from(container.querySelectorAll('.review-item input[type="checkbox"]'));
        if (!items.length) return;

        const state = safeGetJSON(STORAGE_CHECK, {});
        const saved = Array.isArray(state[week]) ? state[week] : [];
        const counter = container.querySelector('[data-review-counter]');

        function updateUI() {
            let doneCount = 0;
            const checkedIndexes = [];
            items.forEach(function (cb, idx) {
                const label = cb.closest('.review-item');
                if (cb.checked) {
                    doneCount++;
                    checkedIndexes.push(idx);
                    if (label) label.classList.add('is-checked');
                } else if (label) {
                    label.classList.remove('is-checked');
                }
            });
            state[week] = checkedIndexes;
            state['total_' + week] = items.length;
            safeSet(STORAGE_CHECK, JSON.stringify(state));

            if (counter) {
                counter.textContent = doneCount === items.length
                    ? '✓ Semana concluída! (' + doneCount + '/' + items.length + ' itens revisados)'
                    : 'Progresso da revisão: ' + doneCount + ' de ' + items.length + ' itens marcados';
            }
        }

        items.forEach(function (cb, idx) {
            cb.checked = saved.indexOf(idx) !== -1;
            cb.addEventListener('change', updateUI);
        });
        updateUI();
    }

    function initHomeProgress() {
        const banner = document.getElementById('home-progress-banner');
        if (!banner) return;

        const state = safeGetJSON(STORAGE_CHECK, {});
        let completedWeeks = 0;

        for (let w = 1; w <= 8; w++) {
            const arr = state[String(w)];
            const total = state['total_' + w];
            const isDone = Array.isArray(arr) && total > 0 && arr.length >= total;
            if (isDone) {
                completedWeeks++;
                const cardTitle = document.querySelector('[data-home-week="' + w + '"] h3');
                if (cardTitle && !cardTitle.querySelector('.week-badge-done')) {
                    const badge = document.createElement('span');
                    badge.className = 'week-badge-done';
                    badge.textContent = '✓ Concluída';
                    cardTitle.appendChild(badge);
                }
            }
        }

        const textEl = banner.querySelector('[data-home-progress-text]');
        const fillEl = banner.querySelector('.home-progress-fill');
        const pct = Math.round((completedWeeks / 8) * 100);
        if (textEl) {
            textEl.textContent = 'Seu progresso: ' + completedWeeks + ' de 8 semanas concluídas (' + pct + '%)';
        }
        if (fillEl) {
            fillEl.style.width = pct + '%';
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        initThemeToggle();
        initReadingProgress();
        initScrollSpy();
        initCodeBlocks();
        initReviewChecklist();
        initHomeProgress();
    });
}());
