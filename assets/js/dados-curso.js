/* ==========================================================================
   CURSO FULL STACK — DADOS SEPARADOS DE QUIZZES, MINIJOGOS E SIMULAÇÕES
   Edite perguntas, alternativas e jogos aqui sem alterar a lógica.
   ========================================================================== */
window.CURSO_DADOS = {
    simulacoes: {
        semana3: {
            etapas: [
                { titulo: 'Navegador', subtitulo: 'Faz a requisição HTTP', detalhe: 'GET http://localhost/projeto/index.php\nO navegador NÃO lê nem executa código PHP — ele pede a página ao servidor.' },
                { titulo: 'Apache / php -S', subtitulo: 'Recebe e chama o PHP', detalhe: 'O servidor web encontra index.php na pasta do projeto e entrega o arquivo ao interpretador PHP.' },
                { titulo: 'Motor PHP', subtitulo: 'Executa <?php ... ?>', detalhe: '<?php $nome = "Ana"; echo "<h1>Olá, $nome</h1>"; ?>\nO PHP processa variáveis, cálculos e gera HTML puro.' },
                { titulo: 'Resposta HTML', subtitulo: 'Volta ao navegador', detalhe: 'HTTP/1.1 200 OK\nContent-Type: text/html\n\n<h1>Olá, Ana</h1>\n(O navegador nunca vê as tags <?php ou a variável $nome.)' }
            ]
        },
        semana4: {
            etapas: [
                { titulo: 'Formulário HTML', subtitulo: 'Usuário preenche e envia', detalhe: '<form method="post" action="processar.php">\n  <input name="nome" value="  <b>Ana</b>  ">\n</form>' },
                { titulo: 'Recebimento ($_POST)', subtitulo: 'PHP lê pelo atributo name', detalhe: '$nome = trim($_POST["nome"] ?? "");\nResultado após trim(): "<b>Ana</b>"' },
                { titulo: 'Validação', subtitulo: 'Confere regras', detalhe: 'if ($nome === "") { exit("Informe o nome."); }\nValor presente e válido — pode seguir!' },
                { titulo: 'Saída segura', subtitulo: 'Proteção contra XSS', detalhe: 'echo htmlspecialchars($nome, ENT_QUOTES, "UTF-8");\nSaída segura no HTML: &lt;b&gt;Ana&lt;/b&gt; (texto literal, sem executar tags!).' }
            ]
        },
        semana5: {
            modos: [
                {
                    rotulo: 'Requisição GET (busca)',
                    etapas: [
                        { titulo: 'Formulário GET', subtitulo: 'Parâmetros na URL', detalhe: 'GET /buscar.php?termo=php&nivel=iniciante\nOs dados aparecem visíveis na barra de endereço e podem ser compartilhados.' },
                        { titulo: 'Servidor PHP', subtitulo: 'Lê com filter_input', detalhe: '$termo = filter_input(INPUT_GET, "termo", FILTER_SANITIZE_SPECIAL_CHARS);\nO servidor valida mesmo sendo GET.' },
                        { titulo: 'Resposta', subtitulo: 'Lista filtrada', detalhe: 'Retorna os resultados da busca. Recarregar a página repete a consulta sem efeitos colaterais.' }
                    ]
                },
                {
                    rotulo: 'Requisição POST (cadastro)',
                    etapas: [
                        { titulo: 'Formulário POST', subtitulo: 'Dados no corpo HTTP', detalhe: 'POST /cadastrar.php\nBody: nome=Maria&email=maria@exemplo.com\nOs dados NÃO ficam expostos na URL.' },
                        { titulo: 'Servidor PHP', subtitulo: 'Valida e grava', detalhe: '$email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);\nValida e prepara o INSERT no MySQL.' },
                        { titulo: 'Resposta', subtitulo: 'Confirmação / Redirect', detalhe: 'Cadastro salvo! O servidor responde com redirecionamento (PRG) para evitar reenvio duplicado.' }
                    ]
                }
            ]
        },
        semana6: {
            etapas: [
                { titulo: 'Formulário POST', subtitulo: 'Usuário envia cadastro', detalhe: 'POST /salvar.php\nnome=MySQL&categoria=Banco' },
                { titulo: 'PHP + Validação', subtitulo: 'Confere entrada', detalhe: '$nome = trim($_POST["nome"] ?? "");\nif ($nome === "") { /* retorna erro */ }' },
                { titulo: 'PDO Prepared', subtitulo: 'Separa SQL dos dados', detalhe: '$stmt = $pdo->prepare("INSERT INTO tecnologias (nome, categoria) VALUES (?, ?)");\n$stmt->execute([$nome, $categoria]);\nMesmo que alguém digite "\' OR 1=1 --", é tratado como texto comum!' },
                { titulo: 'MySQL executa', subtitulo: 'Grava na tabela', detalhe: '1 linha inserida com sucesso (id = 15).' },
                { titulo: 'Redirect (PRG)', subtitulo: 'Post / Redirect / Get', detalhe: 'header("Location: listar.php?ok=1"); exit;\nSe o usuário apertar F5, o navegador recarrega GET listar.php e não duplica o cadastro!' }
            ]
        },
        semana7: {
            etapas: [
                { titulo: 'Login enviado', subtitulo: 'POST + token CSRF', detalhe: 'POST /login.php\nusuario=ana | senha=•••••• | csrf_token=9f8a7c...' },
                { titulo: 'Busca no banco', subtitulo: 'SELECT por usuário', detalhe: 'SELECT id, nome, senha_hash, perfil FROM usuarios WHERE usuario = ?' },
                { titulo: 'password_verify()', subtitulo: 'Compara com o hash', detalhe: 'password_verify($senhaDigitada, $registro["senha_hash"]) === true\nA senha real nunca existiu em texto puro no banco!' },
                { titulo: 'Nova sessão', subtitulo: 'session_regenerate_id', detalhe: 'session_regenerate_id(true);\n$_SESSION["usuario"] = ["id" => 7, "nome" => "Ana", "perfil" => "professor"];' },
                { titulo: 'Acesso protegido', subtitulo: 'Autenticação + Perfil', detalhe: 'Cada página privada checa $_SESSION["usuario"] e o perfil antes de permitir editar ou excluir.' }
            ]
        },
        semana8: {
            modos: [
                {
                    rotulo: 'GET /api/tecnologias',
                    etapas: [
                        { titulo: 'Cliente (fetch)', subtitulo: 'Pede a lista', detalhe: 'fetch("/api/tecnologias")\nMétodo GET: consulta sem alterar o servidor.' },
                        { titulo: 'API PHP', subtitulo: 'Consulta MySQL', detalhe: 'header("Content-Type: application/json; charset=utf-8");\nhttp_response_code(200);' },
                        { titulo: 'Resposta 200 OK', subtitulo: 'JSON retornado', detalhe: 'HTTP 200 OK\n[\n  {"id": 1, "nome": "HTML5"},\n  {"id": 2, "nome": "PHP"}\n]' }
                    ]
                },
                {
                    rotulo: 'POST /api/tecnologias',
                    etapas: [
                        { titulo: 'Cliente (fetch)', subtitulo: 'Envia JSON novo', detalhe: 'fetch("/api/tecnologias", {\n  method: "POST",\n  headers: {"Content-Type": "application/json"},\n  body: JSON.stringify({nome: "MySQL"})\n})' },
                        { titulo: 'API PHP', subtitulo: 'json_decode + INSERT', detalhe: '$dados = json_decode(file_get_contents("php://input"), true);\nValida entrada e insere com PDO.' },
                        { titulo: 'Resposta 201 Created', subtitulo: 'Recurso criado', detalhe: 'HTTP 201 Created\n{"sucesso": true, "id": 3, "nome": "MySQL"}' }
                    ]
                },
                {
                    rotulo: 'GET /api/tecnologias/999',
                    etapas: [
                        { titulo: 'Cliente (fetch)', subtitulo: 'Busca ID inexistente', detalhe: 'fetch("/api/tecnologias/999")' },
                        { titulo: 'API PHP', subtitulo: 'Registro não encontrado', detalhe: 'if (!$item) { http_response_code(404); }' },
                        { titulo: 'Resposta 404 Not Found', subtitulo: 'Erro previsível', detalhe: 'HTTP 404 Not Found\n{"sucesso": false, "erro": "Tecnologia não encontrada."}' }
                    ]
                }
            ]
        }
    },

    jogos: {
        '1': {
            tipo: 'associar',
            instrucao: 'Selecione uma tag HTML ou seletor CSS na esquerda (ou arraste) e encaixe na função correta à direita.',
            pares: [
                { chave: 'header', rotulo: '<header>', alvo: 'Cabeçalho da página ou de uma seção' },
                { chave: 'main', rotulo: '<main>', alvo: 'Conteúdo principal único do documento' },
                { chave: 'nav', rotulo: '<nav>', alvo: 'Bloco com os links de navegação' },
                { chave: 'classe', rotulo: '.cartao', alvo: 'Seletor CSS para vários elementos com a mesma classe' },
                { chave: 'id', rotulo: '#topo', alvo: 'Seletor CSS para um elemento único por ID' }
            ]
        },
        '2': {
            tipo: 'prever',
            instrucao: 'Qual será o resultado exibido no console? Escolha a saída exata:',
            rodadas: [
                {
                    codigo: 'console.log(5 == "5", 5 === "5");',
                    opcoes: ['true false', 'true true', 'false false', 'false true'],
                    correta: 0,
                    explicacao: '== faz conversão implícita de tipo ("5" vira 5), enquanto === exige mesmo valor e mesmo tipo.'
                },
                {
                    codigo: 'const lista = ["HTML", "CSS", "JS"];\nconsole.log(lista.length, lista[1]);',
                    opcoes: ['3 "CSS"', '3 "HTML"', '2 "CSS"', '3 "JS"'],
                    correta: 0,
                    explicacao: 'O array tem 3 itens e os índices começam em 0, então lista[1] é "CSS".'
                },
                {
                    codigo: 'const dobro = (n) => n * 2;\nconsole.log(dobro(4) + 1);',
                    opcoes: ['9', '8', '42', 'undefined'],
                    correta: 0,
                    explicacao: 'A arrow function retorna 4 * 2 = 8; somando 1, o resultado é 9.'
                },
                {
                    codigo: 'const aluno = { nome: "Ana", nota: 9 };\nconsole.log(`${aluno.nome}: ${aluno.nota >= 7}`);',
                    opcoes: ['Ana: true', 'Ana: 9', 'aluno.nome: true', 'Ana: false'],
                    correta: 0,
                    explicacao: 'Template strings interpolam expressões: 9 >= 7 resulta em true.'
                }
            ]
        },
        '3': {
            tipo: 'ordenar',
            instrucao: 'Use as setas ↑ e ↓ para colocar o fluxo básico de versionamento Git na ordem correta:',
            passos: [
                'git init — inicia o repositório Git na pasta',
                'git status — verifica arquivos novos ou modificados',
                'git add . — envia as alterações para a área de preparação',
                'git commit -m "Mensagem clara" — grava a versão no histórico local',
                'git push -u origin main — envia os commits para o GitHub'
            ],
            sucesso: 'Esse é o ciclo essencial do Git no dia a dia!'
        },
        '4': {
            tipo: 'prever',
            instrucao: 'Leia o trecho em PHP e preveja exatamente o que será impresso:',
            rodadas: [
                {
                    codigo: '<?php\n$a = "10";\n$b = 5;\necho $a + $b;',
                    opcoes: ['15', '105', '"105"', 'Erro fatal'],
                    correta: 0,
                    explicacao: 'Em PHP, + soma números (convertendo "10" para 10). Para concatenar textos usa-se o ponto (.).'
                },
                {
                    codigo: '<?php\n$aluno = ["nome" => "Lia", "curso" => "Full Stack"];\necho $aluno["nome"] . " - " . $aluno["curso"];',
                    opcoes: ['Lia - Full Stack', 'nome - curso', 'Array - Array', 'LiaFull Stack'],
                    correta: 0,
                    explicacao: 'Arrays associativos acessam valores pela chave entre colchetes, e o ponto (.) concatena strings.'
                },
                {
                    codigo: '<?php\n$itens = ["HTML", "PHP"];\nforeach ($itens as $i) {\n    echo "[$i]";\n}',
                    opcoes: ['[HTML][PHP]', 'HTML PHP', '[$i][$i]', '0 1'],
                    correta: 0,
                    explicacao: 'Aspas duplas interpolam $i a cada volta do foreach, imprimindo [HTML][PHP].'
                }
            ]
        },
        '5': {
            tipo: 'classificar',
            instrucao: 'Classifique cada situação como mais adequada para GET ou POST:',
            categorias: ['GET', 'POST'],
            itens: [
                { texto: 'Campo de busca de cursos cuja URL pode ser compartilhada com um colega.', categoria: 'GET', explicacao: 'Buscas e filtros combinam com GET porque os parâmetros vão na URL e não alteram dados.' },
                { texto: 'Formulário de cadastro de novo usuário com nome, e-mail e senha.', categoria: 'POST', explicacao: 'Cadastros alteram o banco e levam dados sensíveis; devem ir no corpo da requisição via POST.' },
                { texto: 'Filtro de paginação (?pagina=2&categoria=php) em uma listagem.', categoria: 'GET', explicacao: 'Paginação e filtros são consultas idempotentes — perfeitos para GET.' },
                { texto: 'Envio de formulário para atualizar os dados de um projeto salvo no MySQL.', categoria: 'POST', explicacao: 'Alterações de dados devem usar POST (ou PUT em APIs), nunca GET.' }
            ]
        },
        '6': {
            tipo: 'associar',
            instrucao: 'Associe cada operação do CRUD ao comando SQL e à tela correspondente:',
            pares: [
                { chave: 'create', rotulo: 'Create (Cadastro)', alvo: 'INSERT INTO ... — Formulário de novo registro' },
                { chave: 'read', rotulo: 'Read (Listagem)', alvo: 'SELECT ... — Tabela ou cards exibindo dados salvos' },
                { chave: 'update', rotulo: 'Update (Edição)', alvo: 'UPDATE ... WHERE id = ? — Formulário preenchido para alterar' },
                { chave: 'delete', rotulo: 'Delete (Exclusão)', alvo: 'DELETE FROM ... WHERE id = ? — Botão com confirmação prévia' }
            ]
        },
        '7': {
            tipo: 'classificar',
            instrucao: 'Analise cada trecho de autenticação e diga se é Seguro ou Vulnerável:',
            categorias: ['Seguro', 'Vulnerável'],
            itens: [
                {
                    texto: 'Salvar senha no cadastro:',
                    codigo: '$hash = password_hash($senha, PASSWORD_DEFAULT);\n$stmt->execute([$email, $hash]);',
                    categoria: 'Seguro',
                    explicacao: 'password_hash() cria um hash forte com salt automático antes de gravar no banco.'
                },
                {
                    texto: 'Salvar senha no cadastro:',
                    codigo: '$pdo->query("INSERT INTO usuarios (email, senha) VALUES (\'$email\', \'$senha\')");',
                    categoria: 'Vulnerável',
                    explicacao: 'Duplo risco grave: senha em texto puro e concatenação direta no SQL (SQL Injection).'
                },
                {
                    texto: 'Verificar login:',
                    codigo: 'if ($user && password_verify($senha, $user["senha_hash"])) {\n    session_regenerate_id(true);\n}',
                    categoria: 'Seguro',
                    explicacao: 'Usa password_verify() e regenera o ID da sessão após autenticar.'
                },
                {
                    texto: 'Mensagem de erro no login:',
                    codigo: 'if (!$user) exit("E-mail não cadastrado.");\nif (!$ok) exit("Senha incorreta para este e-mail.");',
                    categoria: 'Vulnerável',
                    explicacao: 'Revelar qual parte falhou permite descobrir quais e-mails existem no sistema. Use mensagem genérica.'
                }
            ]
        },
        '8': {
            tipo: 'associar',
            instrucao: 'Associe cada par (Método HTTP + Endpoint) ou Status Code ao seu significado em uma API REST:',
            pares: [
                { chave: 'get_list', rotulo: 'GET /api/projetos', alvo: 'Listar todos os projetos cadastrados' },
                { chave: 'post_new', rotulo: 'POST /api/projetos', alvo: 'Criar um novo projeto (retorna 201 Created)' },
                { chave: 'del_one', rotulo: 'DELETE /api/projetos/8', alvo: 'Remover o projeto de ID 8' },
                { chave: 's401', rotulo: 'Status 401', alvo: 'Não autenticado (falta login/token válido)' },
                { chave: 's404', rotulo: 'Status 404', alvo: 'Recurso não encontrado no servidor' }
            ]
        }
    },

    quizzes: {
        '1': [
            {
                tipo: 'multipla',
                enunciado: 'Qual propriedade CSS faz com que padding e border sejam incluídos dentro da largura (width) definida para o elemento?',
                opcoes: ['box-sizing: border-box', 'display: flex', 'position: relative', 'overflow: hidden'],
                correta: 0,
                explicacao: 'Com box-sizing: border-box, width: 200px já inclui padding e border, evitando que a caixa estoure o layout.'
            },
            {
                tipo: 'vf',
                enunciado: 'Usar <script src="script.js" defer></script> no <head> faz o navegador baixar o script em paralelo e executá-lo após analisar o HTML.',
                opcoes: ['Verdadeiro', 'Falso'],
                correta: 0,
                explicacao: 'Verdadeiro! O atributo defer não bloqueia a renderização do HTML e garante que o DOM já existe na execução.'
            },
            {
                tipo: 'completar',
                enunciado: 'Complete o atributo HTML obrigatório em imagens informativas para acessibilidade (leitores de tela):',
                codigo: '<img src="grafico.png" ___="Gráfico do modelo de caixa CSS">',
                respostas: ['alt'],
                explicacao: 'O atributo alt descreve a imagem para leitores de tela e aparece caso o arquivo não carregue.'
            },
            {
                tipo: 'erro',
                enunciado: 'Encontre o erro de especificidade/boas práticas neste CSS + HTML:',
                codigo: '<p id="aviso" class="texto">Olá</p>\n\n#aviso { color: blue; }\n.texto { color: red; }',
                opcoes: [
                    'O texto ficará azul, pois o seletor de ID (#aviso) tem maior especificidade que a classe (.texto), mesmo vindo antes',
                    'O texto ficará vermelho porque .texto aparece por último no arquivo',
                    'O CSS dará erro de sintaxe por misturar ID e classe',
                    'Nenhuma regra será aplicada ao parágrafo'
                ],
                correta: 0,
                explicacao: 'Na cascata CSS, especificidade vence ordem: ID (#) tem peso maior que classe (.), que tem peso maior que tag.'
            },
            {
                tipo: 'multipla',
                enunciado: 'Qual unidade CSS é relativa ao tamanho da fonte do elemento raiz (<html>), sendo muito recomendada para tipografia acessível?',
                opcoes: ['rem', 'px', 'cm', 'pt'],
                correta: 0,
                explicacao: 'rem (root em) respeita as preferências de zoom/fonte configuradas pelo usuário no navegador.'
            },
            {
                tipo: 'ordenar',
                enunciado: 'Ordene as camadas do Box Model da parte mais EXTERNA para a mais INTERNA:',
                linhas: ['margin', 'border', 'padding', 'content'],
                explicacao: 'De fora para dentro: margin (espaço externo) → border (borda) → padding (espaço interno) → content (conteúdo).'
            }
        ],

        '2': [
            {
                tipo: 'multipla',
                enunciado: 'Por que devemos preferir let e const em vez de var no JavaScript moderno?',
                opcoes: [
                    'Porque let e const têm escopo de bloco e evitam bugs de vazamento e redeclaração silenciosa',
                    'Porque var não funciona em navegadores modernos',
                    'Porque const torna arrays e objetos completamente impossíveis de alterar por dentro',
                    'Porque let só aceita números inteiros'
                ],
                correta: 0,
                explicacao: 'var tem escopo de função e sofre hoisting confuso; let e const respeitam blocos { } e deixam o código previsível.'
            },
            {
                tipo: 'vf',
                enunciado: 'Em JavaScript, a comparação "10" === 10 retorna true.',
                opcoes: ['Verdadeiro', 'Falso'],
                correta: 1,
                explicacao: 'Falso! === compara valor E tipo. Como "10" é string e 10 é number, "10" === 10 retorna false.'
            },
            {
                tipo: 'completar',
                enunciado: 'Complete o método usado para escutar o clique de um botão sem sobrescrever outros ouvintes:',
                codigo: 'botao.___("click", () => {\n  console.log("Clicou!");\n});',
                respostas: ['addEventListener'],
                explicacao: 'addEventListener() associa uma função ouvinte a um evento mantendo o HTML limpo.'
            },
            {
                tipo: 'erro',
                enunciado: 'Qual erro acontece ao executar este código?',
                codigo: 'const contador = 0;\ncontador = contador + 1;\nconsole.log(contador);',
                opcoes: [
                    'TypeError: não é possível reatribuir uma variável declarada com const (deveria ser let)',
                    'SyntaxError: o sinal de + não funciona com números',
                    'Nenhum erro: imprime 1 normalmente',
                    'ReferenceError: console não existe'
                ],
                correta: 0,
                explicacao: 'Como contador muda de valor, ele precisa ser declarado com let.'
            },
            {
                tipo: 'multipla',
                enunciado: 'Qual método cria um novo elemento HTML em memória para depois inseri-lo na página com appendChild()?',
                opcoes: ['document.createElement("li")', 'document.querySelector("li")', 'element.classList.add("li")', 'console.table("li")'],
                correta: 0,
                explicacao: 'document.createElement() cria o nó DOM em memória; appendChild() ou append() insere na página.'
            },
            {
                tipo: 'ordenar',
                enunciado: 'Ordene os passos para validar um formulário no evento submit sem recarregar a página:',
                linhas: [
                    'formulario.addEventListener("submit", (e) => {',
                    '  e.preventDefault();',
                    '  if (campo.value.trim() === "") return;',
                    '  mensagem.textContent = "Enviado!";'
                ],
                explicacao: 'Primeiro registramos o ouvinte submit, depois chamamos preventDefault(), validamos e só então atualizamos a interface.'
            }
        ],

        '3': [
            {
                tipo: 'multipla',
                enunciado: 'Para que serve o arquivo .gitignore em um repositório Git?',
                opcoes: [
                    'Listar arquivos e pastas que o Git não deve rastrear (como senhas, .env e arquivos temporários)',
                    'Apagar o histórico de commits antigos',
                    'Executar código PHP automaticamente',
                    'Substituir o comando git push'
                ],
                correta: 0,
                explicacao: 'O .gitignore evita versionar arquivos sensíveis (como credenciais) ou gerados automaticamente.'
            },
            {
                tipo: 'vf',
                enunciado: 'Uma branch permite desenvolver uma nova funcionalidade isolada antes de uni-la à branch principal com git merge.',
                opcoes: ['Verdadeiro', 'Falso'],
                correta: 0,
                explicacao: 'Verdadeiro! Branches isolam alterações paralelas e o merge integra essas mudanças quando estiverem prontas.'
            },
            {
                tipo: 'completar',
                enunciado: 'Complete o comando nativo do PHP para iniciar um servidor local rápido na porta 8000:',
                codigo: 'php ___ localhost:8000',
                respostas: ['-S'],
                explicacao: 'php -S localhost:8000 inicia o servidor embutido do PHP na pasta atual, uma alternativa leve ao XAMPP.'
            },
            {
                tipo: 'erro',
                enunciado: 'Por que o código PHP abaixo não funcionou quando a aluna clicou duas vezes no arquivo pelo Explorador de Arquivos?',
                codigo: 'file:///C:/projetos/index.php',
                opcoes: [
                    'Porque PHP precisa ser acessado via servidor (ex.: http://localhost/...), não por file://',
                    'Porque o nome index.php é proibido no Windows',
                    'Porque o navegador exige Internet para rodar PHP',
                    'Porque faltou a tag <style> no arquivo'
                ],
                correta: 0,
                explicacao: 'O navegador não interpreta PHP. É necessário servir o arquivo pelo Apache (XAMPP) ou php -S via http://localhost.'
            },
            {
                tipo: 'multipla',
                enunciado: 'Quando acontece um conflito de merge no Git?',
                opcoes: [
                    'Quando duas branches modificaram a mesma linha de um mesmo arquivo de formas diferentes',
                    'Sempre que fazemos git status',
                    'Quando o arquivo .gitignore existe na pasta',
                    'Quando escrevemos uma mensagem de commit em português'
                ],
                correta: 0,
                explicacao: 'O Git pausa o merge e marca os trechos com <<<<<<<, ======= e >>>>>>> para você decidir o resultado final e fazer commit.'
            },
            {
                tipo: 'ordenar',
                enunciado: 'Ordene os passos para criar uma branch, fazer uma alteração e voltar para main fazendo merge:',
                linhas: [
                    'git switch -c nova-funcao',
                    'git add . && git commit -m "Adiciona nova funcao"',
                    'git switch main',
                    'git merge nova-funcao'
                ],
                explicacao: 'Criamos a branch, registramos o commit nela, voltamos para main e aplicamos o merge.'
            }
        ],

        '4': [
            {
                tipo: 'multipla',
                enunciado: 'Qual é a principal diferença entre include e require em PHP quando o arquivo indicado não existe?',
                opcoes: [
                    'include gera um aviso (warning) e continua; require gera um erro fatal e interrompe o script',
                    'include só funciona para CSS e require só para SQL',
                    'require apaga o arquivo após incluir',
                    'Não existe diferença prática entre eles'
                ],
                correta: 0,
                explicacao: 'Use require (ou require_once) para arquivos essenciais como conexão e funções; include apenas emite warning.'
            },
            {
                tipo: 'completar',
                enunciado: 'Complete a função PHP que converte caracteres especiais (<, >, ", &) em entidades HTML para prevenir XSS:',
                codigo: 'echo ___($nome, ENT_QUOTES, "UTF-8");',
                respostas: ['htmlspecialchars'],
                explicacao: 'htmlspecialchars() neutraliza tags HTML/scripts injetados por usuários antes de imprimir na página.'
            },
            {
                tipo: 'vf',
                enunciado: 'Um campo <input> sem atributo name ainda é enviado normalmente dentro de $_POST.',
                opcoes: ['Verdadeiro', 'Falso'],
                correta: 1,
                explicacao: 'Falso! O atributo name define a chave em $_POST ou $_GET. Sem name, o valor não é enviado.'
            },
            {
                tipo: 'erro',
                enunciado: 'Qual problema de segurança existe neste código PHP?',
                codigo: '<?php\n$comentario = $_POST["comentario"] ?? "";\necho "<p>$comentario</p>";',
                opcoes: [
                    'Vulnerabilidade XSS: imprime dados do usuário direto no HTML sem htmlspecialchars()',
                    'Erro de sintaxe por usar ?? ""',
                    'Erro porque $_POST não aceita strings',
                    'Nenhum problema: o PHP bloqueia scripts automaticamente'
                ],
                correta: 0,
                explicacao: 'Se alguém enviar <script>...</script>, o navegador executará o código. Sempre escape a saída com htmlspecialchars().'
            },
            {
                tipo: 'multipla',
                enunciado: 'Como acessamos o valor "PHP" no array associativo $curso = ["nome" => "Full Stack", "linguagem" => "PHP"];?',
                opcoes: ['$curso["linguagem"]', '$curso[1]', '$curso->linguagem', 'curso.linguagem'],
                correta: 0,
                explicacao: 'Em arrays associativos do PHP, acessamos o valor informando a chave entre colchetes: $curso["linguagem"].'
            },
            {
                tipo: 'ordenar',
                enunciado: 'Ordene o fluxo seguro para processar um formulário em PHP:',
                linhas: [
                    'Receber o valor de $_POST com operador ?? ""',
                    'Normalizar removendo espaços extras com trim()',
                    'Validar se está preenchido e dentro das regras',
                    'Exibir na resposta usando htmlspecialchars()'
                ],
                explicacao: 'Receber → normalizar → validar → escapar na saída é a sequência segura para formulários.'
            }
        ],

        '5': [
            {
                tipo: 'multipla',
                enunciado: 'Qual é a diferença principal entre sessões e cookies no PHP?',
                opcoes: [
                    'Sessões guardam os dados no servidor (enviando só um ID em cookie); cookies guardam os dados diretamente no navegador',
                    'Cookies ficam no MySQL e sessões no CSS',
                    'Sessões duram para sempre mesmo fechando tudo; cookies somem em 1 segundo',
                    'Não há diferença: ambos são salvos na URL'
                ],
                correta: 0,
                explicacao: 'Na sessão, os dados sensíveis ficam no servidor e o navegador guarda apenas o identificador PHPSESSID.'
            },
            {
                tipo: 'completar',
                enunciado: 'Complete a função PHP recomendada para ler e validar um e-mail vindo de $_POST:',
                codigo: '$email = ___(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);',
                respostas: ['filter_input'],
                explicacao: 'filter_input() lê, sanitiza ou valida dados de INPUT_GET/INPUT_POST sem gerar avisos se a chave não existir.'
            },
            {
                tipo: 'vf',
                enunciado: 'session_start() deve ser chamado antes de enviar qualquer saída HTML para o navegador.',
                opcoes: ['Verdadeiro', 'Falso'],
                correta: 0,
                explicacao: 'Verdadeiro! Sessões enviam cabeçalhos HTTP (Set-Cookie), que precisam vir antes do corpo HTML.'
            },
            {
                tipo: 'erro',
                enunciado: 'Qual problema existe nesta modelagem de tabela MySQL?',
                codigo: 'CREATE TABLE alunos (\n  nome VARCHAR(100),\n  email VARCHAR(100)\n);',
                opcoes: [
                    'Falta uma chave primária (PRIMARY KEY, como id INT AUTO_INCREMENT) e restrições NOT NULL',
                    'VARCHAR não existe no MySQL',
                    'CREATE TABLE precisa terminar com ponto final',
                    'Tabelas não podem ter duas colunas de texto'
                ],
                correta: 0,
                explicacao: 'Toda tabela relacional deve ter uma chave primária para identificar cada registro de forma única.'
            },
            {
                tipo: 'multipla',
                enunciado: 'Para que serve uma chave estrangeira (FOREIGN KEY) no MySQL?',
                opcoes: [
                    'Relacionar um registro de uma tabela à chave primária de outra, garantindo integridade referencial',
                    'Aumentar a velocidade do CSS',
                    'Criptografar a senha do usuário',
                    'Permitir nomes duplicados na mesma coluna'
                ],
                correta: 0,
                explicacao: 'A FOREIGN KEY conecta tabelas (ex.: projetos.categoria_id → categorias.id) sem duplicar dados.'
            },
            {
                tipo: 'ordenar',
                enunciado: 'Ordene os blocos de uma consulta SQL válida para listar tecnologias de Back-end em ordem alfabética:',
                linhas: [
                    'SELECT id, nome',
                    'FROM tecnologias',
                    'WHERE categoria = "Back-end"',
                    'ORDER BY nome ASC;'
                ],
                explicacao: 'A ordem das cláusulas SQL é SELECT → FROM → WHERE → ORDER BY.'
            }
        ],

        '6': [
            {
                tipo: 'multipla',
                enunciado: 'Por que o padrão PRG (Post / Redirect / Get) é usado logo após um INSERT ou UPDATE bem-sucedido?',
                opcoes: [
                    'Para evitar que o navegador reenvie o formulário e duplique o registro se o usuário recarregar a página (F5)',
                    'Para apagar o banco de dados automaticamente',
                    'Para transformar o PHP em JavaScript',
                    'Para dispensar o uso de prepared statements'
                ],
                correta: 0,
                explicacao: 'Após processar o POST, redirecionamos com header("Location: ...") para uma página GET segura de recarregar.'
            },
            {
                tipo: 'erro',
                enunciado: 'Qual vulnerabilidade crítica existe neste trecho de consulta ao banco?',
                codigo: '$id = $_GET["id"];\n$pdo->query("DELETE FROM projetos WHERE id = $id");',
                opcoes: [
                    'SQL Injection (concatenação direta de entrada no SQL) e exclusão via GET sem confirmação',
                    'PDO não aceita o comando DELETE',
                    'Faltou usar echo antes de $pdo->query()',
                    'Nenhum problema: o PDO bloqueia automaticamente'
                ],
                correta: 0,
                explicacao: 'Nunca concatene variáveis na query e nunca exclua via GET. Use POST + prepared statements ($pdo->prepare).'
            },
            {
                tipo: 'completar',
                enunciado: 'Complete o método do PDO usado para preparar uma consulta SQL com marcadores (?) separando comando e dados:',
                codigo: '$stmt = $pdo->___("SELECT * FROM projetos WHERE id = ?");\n$stmt->execute([$id]);',
                respostas: ['prepare'],
                explicacao: '$pdo->prepare() compila a estrutura SQL separada dos parâmetros enviados em execute([...]).'
            },
            {
                tipo: 'vf',
                enunciado: 'Executar UPDATE ou DELETE sem cláusula WHERE afeta todas as linhas da tabela.',
                opcoes: ['Verdadeiro', 'Falso'],
                correta: 0,
                explicacao: 'Verdadeiro! Sempre revise a cláusula WHERE (ex.: WHERE id = ?) antes de alterar ou excluir.'
            },
            {
                tipo: 'multipla',
                enunciado: 'Qual estrutura em PHP permite capturar uma PDOException e mostrar uma mensagem amigável sem expor detalhes internos do banco?',
                opcoes: ['try { ... } catch (PDOException $e) { ... }', 'foreach (...) { ... }', 'switch (...) { ... }', 'header("Location: ...")'],
                correta: 0,
                explicacao: 'Com try/catch você registra o erro internamente (error_log) e exibe uma mensagem segura para o usuário.'
            },
            {
                tipo: 'ordenar',
                enunciado: 'Ordene o ciclo completo de uma exclusão segura no CRUD:',
                linhas: [
                    'Usuário confirma a exclusão e envia formulário via POST',
                    'PHP valida o ID e verifica autorização',
                    'PDO executa DELETE com prepared statement e WHERE id = ?',
                    'PHP redireciona (PRG) com mensagem de confirmação'
                ],
                explicacao: 'Confirmação + POST → validação/autorização → prepared statement → redirecionamento PRG.'
            }
        ],

        '7': [
            {
                tipo: 'multipla',
                enunciado: 'O que um token CSRF protege em formulários de uma aplicação autenticada?',
                opcoes: [
                    'Impede que outro site malicioso envie requisições autenticadas em nome do usuário sem ele perceber',
                    'Substitui a necessidade de usar password_hash()',
                    'Aumenta a velocidade do MySQL',
                    'Impede o uso de CSS externo'
                ],
                correta: 0,
                explicacao: 'O token CSRF gerado na sessão e conferido com hash_equals() garante que o formulário veio do seu próprio site.'
            },
            {
                tipo: 'completar',
                enunciado: 'Complete a função PHP que compara a senha digitada no login com o hash salvo no banco:',
                codigo: 'if ($usuario && ___($senha, $usuario["senha_hash"])) {\n  session_regenerate_id(true);\n}',
                respostas: ['password_verify'],
                explicacao: 'password_verify() faz a verificação segura contra o hash gerado por password_hash().'
            },
            {
                tipo: 'vf',
                enunciado: 'Após header("Location: login.php"); em uma página protegida, é importante colocar exit; para impedir que o restante do script execute.',
                opcoes: ['Verdadeiro', 'Falso'],
                correta: 0,
                explicacao: 'Verdadeiro! Sem exit, o PHP continua processando e pode enviar o conteúdo restrito no corpo da resposta.'
            },
            {
                tipo: 'erro',
                enunciado: 'O que está faltando neste código de logout para encerrar a sessão corretamente?',
                codigo: '<?php\n$_SESSION = [];\nheader("Location: login.php");\nexit;',
                opcoes: [
                    'Faltou chamar session_start() antes e session_destroy() para destruir a sessão no servidor',
                    'Faltou executar DROP TABLE usuarios',
                    'Faltou usar password_hash() no $_SESSION',
                    'Nada: o código já encerra tudo corretamente'
                ],
                correta: 0,
                explicacao: 'Para limpar e destruir a sessão, é obrigatório iniciar com session_start(), zerar $_SESSION, invalidar o cookie se possível e chamar session_destroy().'
            },
            {
                tipo: 'multipla',
                enunciado: 'Qual função PHP deve ser chamada logo após um login bem-sucedido para evitar ataque de fixação de sessão?',
                opcoes: ['session_regenerate_id(true)', 'session_destroy()', 'htmlspecialchars()', 'json_encode()'],
                correta: 0,
                explicacao: 'session_regenerate_id(true) gera um novo ID de sessão e descarta o antigo.'
            },
            {
                tipo: 'ordenar',
                enunciado: 'Ordene as etapas de proteção no topo de uma página exclusiva para professores:',
                linhas: [
                    'session_start();',
                    'Verificar se $_SESSION["usuario"] existe (senão redirecionar para login.php)',
                    'Verificar se $_SESSION["usuario"]["perfil"] === "professor" (senão retornar 403)',
                    'Renderizar ou executar a ação restrita'
                ],
                explicacao: 'Primeiro iniciamos a sessão, depois validamos autenticação, em seguida autorização (perfil) e só então executamos a página.'
            }
        ],

        '8': [
            {
                tipo: 'multipla',
                enunciado: 'Qual função PHP transforma uma string JSON recebida no corpo da requisição em um array associativo?',
                opcoes: ['json_decode($texto, true)', 'json_encode($texto)', 'htmlspecialchars($texto)', 'fetch($texto)'],
                correta: 0,
                explicacao: 'json_decode($json, true) converte texto JSON em array associativo PHP; json_encode() faz o caminho inverso.'
            },
            {
                tipo: 'vf',
                enunciado: 'CORS (Cross-Origin Resource Sharing) é o mecanismo do navegador que controla quando um site em uma origem pode acessar uma API em outra origem.',
                opcoes: ['Verdadeiro', 'Falso'],
                correta: 0,
                explicacao: 'Verdadeiro! O servidor precisa enviar cabeçalhos como Access-Control-Allow-Origin quando quiser liberar chamadas de outros domínios.'
            },
            {
                tipo: 'completar',
                enunciado: 'Complete o código HTTP padrão para indicar que o usuário precisa se autenticar (não autenticado):',
                codigo: 'http_response_code(___); // Não autenticado',
                respostas: ['401'],
                explicacao: '401 Unauthorized indica falta de autenticação válida; 403 Forbidden indica autenticado, mas sem permissão.'
            },
            {
                tipo: 'erro',
                enunciado: 'Qual boa prática de API REST está sendo violada ao consumir esta resposta com fetch()?',
                codigo: 'fetch("/api/projetos")\n  .then(r => r.json())\n  .then(dados => mostrar(dados));',
                opcoes: [
                    'Não verifica r.ok (erros 404/500 não disparam catch automaticamente) e não trata falhas com .catch()',
                    'fetch() não aceita URLs relativas',
                    'r.json() só funciona com método POST',
                    'Não é possível encadear dois .then()'
                ],
                correta: 0,
                explicacao: 'No fetch(), respostas 404 ou 500 resolvem a Promise normalmente. Sempre cheque if (!r.ok) e trate erros com .catch().'
            },
            {
                tipo: 'multipla',
                enunciado: 'Qual ferramenta de linha de comando permite testar rapidamente uma API REST enviando GET, POST e cabeçalhos?',
                opcoes: ['curl', 'git init', 'mkdir', 'htmlspecialchars'],
                correta: 0,
                explicacao: 'curl (no terminal) e ferramentas visuais como Postman ou Insomnia permitem testar endpoints antes mesmo do front-end ficar pronto.'
            },
            {
                tipo: 'ordenar',
                enunciado: 'Ordene a montagem de uma resposta JSON de criação bem-sucedida em PHP:',
                linhas: [
                    'header("Content-Type: application/json; charset=utf-8");',
                    'http_response_code(201);',
                    '$resposta = ["sucesso" => true, "id" => 12];',
                    'echo json_encode($resposta, JSON_UNESCAPED_UNICODE);'
                ],
                explicacao: 'Definimos cabeçalho Content-Type e status 201 antes de imprimir o JSON com echo json_encode().'
            }
        ]
    }
};
