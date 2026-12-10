# Curso de Desenvolvimento Web Full Stack

Site estático e interativo de apresentação e apoio ao curso de extensão em Desenvolvimento Web Full Stack (40 horas, 8 semanas).

## Recursos

- **Modo claro e escuro** com detecção de `prefers-color-scheme` e persistência em `localStorage`;
- **8 semanas aprofundadas** com exemplos comentados, blocos recolhíveis ("Saiba mais" e "Erro comum") e botão **Copiar** em todos os códigos;
- **Playgrounds de front-end** (Box Model interativo e mini editor HTML/CSS/JS em `iframe sandbox`) e **simulações visuais de back-end** (PHP, formulários, GET/POST, PDO/PRG, autenticação e API REST);
- **Checklist de progresso** salvo localmente por semana e exibido na página inicial;
- **Minijogo e quiz** (múltipla escolha, verdadeiro/falso, complete o código, encontre o erro e ordene as linhas) ao final de cada semana, além do **Desafio Geral** na página inicial.

## Estrutura

```text
index.html              Página principal, progresso e Desafio Geral
assets/
  style.css             Estilos base
  css/tema.css          Variáveis claro/escuro e componentes interativos
  js/tema.js            Tema, barra de leitura, scrollspy, copiar código e checklist
  js/dados-curso.js     Dados dos quizzes, minijogos e simulações
  js/quiz.js            Motor reutilizável de quizzes
  js/jogos.js           Playgrounds, simulações e minijogos
conteudos/              Materiais das semanas 1 a 8
```

## Abrir localmente

Abra `index.html` em qualquer navegador moderno ou sirva com `npx serve` / `python -m http.server`. Não há dependências, build step ou back-end.

## Privacidade

Todo o progresso (tema, checklist e melhores notas dos quizzes) fica armazenado exclusivamente no `localStorage` do navegador do estudante. Nenhum dado pessoal é enviado a servidores externos.
