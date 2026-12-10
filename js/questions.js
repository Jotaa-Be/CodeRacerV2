// BANCO DE QUESTÕES COMPLETO - CODE RACER (Fácil, Médio e Difícil)

const QUESTION_BANK = {
    // ==========================================
    // MODO FÁCIL (5 Categorias x 8 Questões)
    // ==========================================
    facil: {
        1: [ // Variáveis
            {
                prompt: "O que será impresso?",
                code: "let velocidade = 120;\nvelocidade = 150;\nconsole.log(velocidade);",
                options: ["120", "150", "undefined", "Erro"],
                answer: 1,
                hint: "Variáveis criadas com 'let' podem ter seu valor alterado."
            },
            {
                prompt: "Qual será a saída no console?",
                code: "const piloto = 'Lucas';\nconsole.log('Olá, ' + piloto);",
                options: ["Olá, piloto", "Lucas", "Olá, Lucas", "undefined"],
                answer: 2,
                hint: "O sinal de + junta (concatena) o texto com o valor da variável."
            },
            {
                prompt: "O que acontece ao executar este código?",
                code: "const marchas = 6;\nmarchas = 5;\nconsole.log(marchas);",
                options: ["6", "5", "null", "Erro de execução"],
                answer: 3,
                hint: "Constantes (const) não permitem reatribuição de valor."
            },
            {
                prompt: "Qual valor será exibido?",
                code: "let pontos;\nconsole.log(pontos);",
                options: ["0", "null", "undefined", "false"],
                answer: 2,
                hint: "Uma variável declarada sem valor recebe automaticamente 'undefined'."
            },
            {
                prompt: "Qual é o tipo de dado armazenado em 'turbo'?",
                code: "let turbo = true;\nconsole.log(typeof turbo);",
                options: ["string", "number", "boolean", "object"],
                answer: 2,
                hint: "Valores true ou false pertencem ao tipo lógico (boolean)."
            },
            {
                prompt: "O que será impresso?",
                code: "let a = 10;\nlet b = a;\na = 20;\nconsole.log(b);",
                options: ["10", "20", "30", "undefined"],
                answer: 0,
                hint: "'b' copiou o valor que 'a' tinha no momento da atribuição."
            },
            {
                prompt: "Qual será o resultado?",
                code: "let nome = 'Code';\nlet sobrenome = 'Racer';\nconsole.log(`${nome} ${sobrenome}`);",
                options: ["CodeRacer", "Code Racer", "nome sobrenome", "Erro"],
                answer: 1,
                hint: "Template strings (` `) respeitam o espaço colocado entre as variáveis."
            },
            {
                prompt: "O que aparece no console?",
                code: "let voltas = '3';\nconsole.log(typeof voltas);",
                options: ["number", "integer", "string", "char"],
                answer: 2,
                hint: "Tudo que está entre aspas é tratado como texto (string)."
            }
        ],
        2: [ // Operadores
            {
                prompt: "O que será impresso?",
                code: "let a = 10;\nlet b = 3;\nconsole.log(a % b);",
                options: ["3", "1", "3.33", "0"],
                answer: 1,
                hint: "O operador % retorna o resto da divisão inteira (10 dividido por 3 sobra 1)."
            },
            {
                prompt: "Qual será a saída?",
                code: "let x = 5;\nx += 4;\nconsole.log(x);",
                options: ["5", "4", "9", "54"],
                answer: 2,
                hint: "x += 4 é a forma curta de escrever x = x + 4."
            },
            {
                prompt: "Qual valor booleano será exibido?",
                code: "console.log(10 === '10');",
                options: ["true", "false", "10", "Erro"],
                answer: 1,
                hint: "=== compara valor E tipo (número 10 é diferente do texto '10')."
            },
            {
                prompt: "O que será impresso?",
                code: "let nitro = true;\nlet combustivel = false;\nconsole.log(nitro && combustivel);",
                options: ["true", "false", "null", "undefined"],
                answer: 1,
                hint: "O operador && (E) só retorna true se ambos os lados forem verdadeiros."
            },
            {
                prompt: "Qual é o resultado da expressão?",
                code: "console.log(2 + 3 * 4);",
                options: ["20", "14", "24", "9"],
                answer: 1,
                hint: "A multiplicação tem prioridade sobre a soma: 3 * 4 = 12, depois + 2."
            },
            {
                prompt: "O que será exibido?",
                code: "let posicao = 2;\nconsole.log(posicao !== 1);",
                options: ["true", "false", "2", "1"],
                answer: 0,
                hint: "!== verifica se os valores são diferentes. Como 2 é diferente de 1, é true."
            },
            {
                prompt: "Qual será a saída no console?",
                code: "let bateria = false;\nconsole.log(!bateria);",
                options: ["false", "true", "0", "null"],
                answer: 1,
                hint: "O operador ! inverte o valor lógico (negação)."
            },
            {
                prompt: "O que será impresso?",
                code: "let pontos = 10;\npontos++;\nconsole.log(pontos);",
                options: ["10", "12", "11", "9"],
                answer: 2,
                hint: "++ incrementa exatamente 1 unidade ao valor atual da variável."
            }
        ],
        3: [ // Condicionais
            {
                prompt: "O que será impresso?",
                code: "let x = 7;\nif (x > 5) {\n  console.log('Rápido');\n} else {\n  console.log('Lento');\n}",
                options: ["Rápido", "Lento", "7", "Nada"],
                answer: 0,
                hint: "7 é maior que 5, então o bloco do 'if' é executado."
            },
            {
                prompt: "Qual mensagem aparecerá?",
                code: "let combustivel = 15;\nif (combustivel >= 20) {\n  console.log('OK');\n} else {\n  console.log('Abastecer');\n}",
                options: ["OK", "Abastecer", "15", "Erro"],
                answer: 1,
                hint: "15 não é maior nem igual a 20, portanto cai no 'else'."
            },
            {
                prompt: "O que será exibido no console?",
                code: "let pos = 2;\nif (pos === 1) {\n  console.log('Ouro');\n} else if (pos === 2) {\n  console.log('Prata');\n} else {\n  console.log('Bronze');\n}",
                options: ["Ouro", "Prata", "Bronze", "2"],
                answer: 1,
                hint: "A segunda condição (pos === 2) é verdadeira."
            },
            {
                prompt: "Qual será a saída?",
                code: "let chuva = true;\nlet pneu = chuva ? 'Chuva' : 'Slick';\nconsole.log(pneu);",
                options: ["Chuva", "Slick", "true", "false"],
                answer: 0,
                hint: "No operador ternário, como 'chuva' é true, escolhe o primeiro valor."
            },
            {
                prompt: "O que será impresso?",
                code: "let idade = 18;\nif (idade >= 18 && idade < 60) {\n  console.log('Liberado');\n}",
                options: ["Liberado", "Bloqueado", "18", "Nada"],
                answer: 0,
                hint: "18 satisfaz ambas as condições (>= 18 e < 60)."
            },
            {
                prompt: "Qual valor será mostrado?",
                code: "let marcha = 3;\nswitch (marcha) {\n  case 1: console.log('1ª'); break;\n  case 3: console.log('3ª'); break;\n  default: console.log('N');\n}",
                options: ["1ª", "3ª", "N", "3"],
                answer: 1,
                hint: "O switch encontra o 'case 3' correspondente ao valor da variável."
            },
            {
                prompt: "O que acontece neste código?",
                code: "let pts = 50;\nif (pts > 100) {\n  console.log('Recorde');\n}\nconsole.log('Fim');",
                options: ["Recorde", "Fim", "Recorde e Fim", "Nada"],
                answer: 1,
                hint: "O 'if' é falso, mas console.log('Fim') está fora das chaves e roda normalmente."
            },
            {
                prompt: "Qual será o resultado?",
                code: "let turbo = 0;\nif (turbo) {\n  console.log('Ativo');\n} else {\n  console.log('Vazio');\n}",
                options: ["Ativo", "Vazio", "0", "Erro"],
                answer: 1,
                hint: "Em JavaScript, o número 0 é avaliado como falso (falsy) dentro de um if."
            }
        ],
        4: [ // Laços de repetição
            {
                prompt: "Quantas vezes 'Volta' será impresso?",
                code: "for (let i = 0; i < 3; i++) {\n  console.log('Volta');\n}",
                options: ["2 vezes", "3 vezes", "4 vezes", "Nenhuma"],
                answer: 1,
                hint: "O laço roda para i = 0, i = 1 e i = 2 (total de 3 repetições)."
            },
            {
                prompt: "Qual será o último número impresso?",
                code: "for (let i = 1; i <= 4; i++) {\n  console.log(i);\n}",
                options: ["3", "4", "5", "0"],
                answer: 1,
                hint: "Como a condição é i <= 4, o número 4 também é incluído."
            },
            {
                prompt: "O que será exibido no final?",
                code: "let soma = 0;\nfor (let i = 1; i <= 3; i++) {\n  soma += i;\n}\nconsole.log(soma);",
                options: ["3", "5", "6", "123"],
                answer: 2,
                hint: "Soma acumula 1 + 2 + 3 = 6."
            },
            {
                prompt: "Qual será a saída?",
                code: "let n = 3;\nwhile (n > 0) {\n  n--;\n}\nconsole.log(n);",
                options: ["3", "1", "0", "-1"],
                answer: 2,
                hint: "O laço subtrai 1 até que n deixe de ser maior que 0, parando em 0."
            },
            {
                prompt: "O que será impresso?",
                code: "for (let i = 0; i < 5; i += 2) {\n  console.log(i);\n}",
                options: ["0, 1, 2, 3, 4", "0, 2, 4", "2, 4", "0, 2, 4, 6"],
                answer: 1,
                hint: "i += 2 faz o contador pular de 2 em 2 (0, depois 2, depois 4)."
            },
            {
                prompt: "Em qual número o laço é interrompido?",
                code: "for (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  console.log(i);\n}",
                options: ["Imprime 1 e 2", "Imprime 1, 2 e 3", "Imprime até 5", "Nada"],
                answer: 0,
                hint: "O 'break' encerra o loop imediatamente antes de imprimir o 3."
            },
            {
                prompt: "Quantas vezes o console.log executa?",
                code: "let i = 5;\nwhile (i < 5) {\n  console.log(i);\n  i++;\n}",
                options: ["5 vezes", "1 vez", "0 vezes", "Infinitas"],
                answer: 2,
                hint: "A condição (5 < 5) já começa falsa, então o while não executa nenhuma vez."
            },
            {
                prompt: "O que será impresso?",
                code: "let carros = ['A', 'B'];\nfor (let c of carros) {\n  console.log(c);\n}",
                options: ["0 e 1", "A e B", "carros", "2"],
                answer: 1,
                hint: "O laço 'for...of' percorre diretamente cada valor da lista."
            }
        ],
        5: [ // Funções
            {
                prompt: "O que será impresso?",
                code: "function dobrar(n) {\n  return n * 2;\n}\nconsole.log(dobrar(4));",
                options: ["4", "6", "8", "undefined"],
                answer: 2,
                hint: "A função recebe 4 como parâmetro e retorna 4 * 2."
            },
            {
                prompt: "Qual será a saída no console?",
                code: "function somar(a, b) {\n  return a + b;\n}\nconsole.log(somar(3, 7));",
                options: ["37", "10", "3", "7"],
                answer: 1,
                hint: "Os argumentos 3 e 7 são somados dentro da função."
            },
            {
                prompt: "O que aparece no console?",
                code: "function saudar(nome = 'Piloto') {\n  return 'Oi, ' + nome;\n}\nconsole.log(saudar());",
                options: ["Oi, undefined", "Oi, Piloto", "Oi, ", "Erro"],
                answer: 1,
                hint: "Como nenhum argumento foi passado, usa-se o valor padrão 'Piloto'."
            },
            {
                prompt: "Qual será o resultado?",
                code: "function teste() {\n  let x = 10;\n}\nconsole.log(teste());",
                options: ["10", "0", "undefined", "null"],
                answer: 2,
                hint: "Funções sem a palavra 'return' sempre retornam undefined."
            },
            {
                prompt: "O que será impresso?",
                code: "const triplo = (x) => x * 3;\nconsole.log(triplo(5));",
                options: ["8", "15", "53", "3"],
                answer: 1,
                hint: "Arrow functions de uma linha retornam automaticamente o resultado da expressão."
            },
            {
                prompt: "Qual será a saída?",
                code: "function calcular(a, b) {\n  return a - b;\n}\nconsole.log(calcular(10, 4));",
                options: ["6", "-6", "14", "40"],
                answer: 0,
                hint: "A ordem dos parâmetros importa: a = 10 e b = 4 (10 - 4 = 6)."
            },
            {
                prompt: "O que será exibido?",
                code: "function bonus(pts) {\n  return pts + 50;\n}\nlet total = bonus(100);\nconsole.log(total);",
                options: ["100", "50", "150", "undefined"],
                answer: 2,
                hint: "bonus(100) retorna 150, que é guardado na variável 'total'."
            },
            {
                prompt: "O que acontece após o primeiro return?",
                code: "function check() {\n  return 'Primeiro';\n  return 'Segundo';\n}\nconsole.log(check());",
                options: ["Primeiro", "Segundo", "Primeiro Segundo", "Erro"],
                answer: 0,
                hint: "O 'return' encerra a execução da função imediatamente."
            }
        ]
    },

    // ==========================================
    // MODO MÉDIO (5 Categorias x 8 Questões)
    // ==========================================
    medio: {
        1: [ // Arrays e Listas
            {
                prompt: "Qual será o valor impresso?",
                code: "const pneus = ['Macio', 'Médio', 'Duro'];\nconsole.log(pneus[1]);",
                options: ["Macio", "Médio", "Duro", "undefined"],
                answer: 1,
                hint: "Arrays em JavaScript começam no índice 0, então [1] é o segundo item."
            },
            {
                prompt: "O que aparece no console?",
                code: "const grid = [1, 2, 3];\ngrid.push(4);\nconsole.log(grid.length);",
                options: ["3", "4", "10", "undefined"],
                answer: 1,
                hint: "push() adiciona um elemento ao final e .length retorna o novo tamanho."
            },
            {
                prompt: "Qual item é removido e retornado?",
                code: "const fila = ['A', 'B', 'C'];\nconsole.log(fila.pop());",
                options: ["A", "B", "C", "3"],
                answer: 2,
                hint: "pop() remove e devolve o último elemento do array."
            },
            {
                prompt: "O que será exibido?",
                code: "const nums = [10, 20, 30];\nconsole.log(nums.includes(20));",
                options: ["1", "20", "true", "false"],
                answer: 2,
                hint: "includes() verifica se o valor existe no array e retorna um booleano."
            },
            {
                prompt: "Qual é a saída do código?",
                code: "const letras = ['x', 'y', 'z'];\nconsole.log(letras.indexOf('z'));",
                options: ["3", "2", "1", "-1"],
                answer: 1,
                hint: "'z' está na terceira posição, que corresponde ao índice 2."
            },
            {
                prompt: "O que será impresso?",
                code: "const a = [1, 2];\nconst b = [...a, 3];\nconsole.log(b);",
                options: ["[1, 2, 3]", "[[1, 2], 3]", "[3]", "Erro"],
                answer: 0,
                hint: "O operador spread (...) espalha os itens de 'a' dentro do novo array 'b'."
            },
            {
                prompt: "Qual será o resultado?",
                code: "const palavras = ['Code', 'Racer'];\nconsole.log(palavras.join('-'));",
                options: ["CodeRacer", "Code-Racer", "Code Racer", "Erro"],
                answer: 1,
                hint: "join('-') une todos os itens do array usando '-' como separador."
            },
            {
                prompt: "O que aparece no console?",
                code: "const arr = [5, 10, 15, 20];\nconsole.log(arr.slice(1, 3));",
                options: ["[5, 10, 15]", "[10, 15]", "[10, 15, 20]", "[15, 20]"],
                answer: 1,
                hint: "slice(1, 3) pega do índice 1 até antes do índice 3 (índices 1 e 2)."
            }
        ],
        2: [ // Objetos
            {
                prompt: "O que será impresso?",
                code: "const carro = { marca: 'Ferrari', ano: 2024 };\nconsole.log(carro.marca);",
                options: ["carro", "Ferrari", "2024", "undefined"],
                answer: 1,
                hint: "Usamos ponto (.) para acessar o valor da propriedade 'marca'."
            },
            {
                prompt: "Qual será a saída?",
                code: "const piloto = { nome: 'Ana', pts: 50 };\npiloto.pts += 30;\nconsole.log(piloto.pts);",
                options: ["50", "30", "80", "undefined"],
                answer: 2,
                hint: "Propriedades de objetos declarados com 'const' podem ser modificadas."
            },
            {
                prompt: "O que aparece no console?",
                code: "const cfg = { turbo: true };\nconst { turbo } = cfg;\nconsole.log(turbo);",
                options: ["{ turbo: true }", "true", "undefined", "Erro"],
                answer: 1,
                hint: "Desestruturação extrai a propriedade 'turbo' diretamente para uma variável."
            },
            {
                prompt: "Qual é o resultado?",
                code: "const item = { a: 1, b: 2 };\nconsole.log(Object.keys(item).length);",
                options: ["1", "2", "3", "undefined"],
                answer: 1,
                hint: "Object.keys() retorna um array com os nomes das chaves ['a', 'b']."
            },
            {
                prompt: "O que será exibido?",
                code: "const user = { nome: 'Leo' };\nconsole.log(user.idade);",
                options: ["null", "0", "undefined", "Erro"],
                answer: 2,
                hint: "Acessar uma propriedade inexistente em um objeto retorna undefined."
            },
            {
                prompt: "Qual valor será impresso?",
                code: "const prop = 'cor';\nconst auto = { cor: 'Azul' };\nconsole.log(auto[prop]);",
                options: ["cor", "Azul", "undefined", "Erro"],
                answer: 1,
                hint: "Colchetes permitem acessar propriedades usando o valor de uma variável."
            },
            {
                prompt: "O que será impresso?",
                code: "const obj = {\n  vel: 100,\n  dobrar() { return this.vel * 2; }\n};\nconsole.log(obj.dobrar());",
                options: ["100", "200", "NaN", "undefined"],
                answer: 1,
                hint: "Dentro de um método, 'this' aponta para o próprio objeto 'obj'."
            },
            {
                prompt: "Qual será a saída?",
                code: "const a = { x: 1 };\nconst b = { x: 1 };\nconsole.log(a === b);",
                options: ["true", "false", "1", "Erro"],
                answer: 1,
                hint: "Objetos são comparados por referência na memória, não pelo conteúdo."
            }
        ],
        3: [ // Escopo e Closures
            {
                prompt: "O que acontece ao rodar este código?",
                code: "if (true) {\n  let segredo = 42;\n}\nconsole.log(segredo);",
                options: ["42", "undefined", "null", "ReferenceError"],
                answer: 3,
                hint: "Variáveis com 'let' só existem dentro do bloco { } onde foram criadas."
            },
            {
                prompt: "Qual será a saída?",
                code: "let x = 10;\nfunction teste() {\n  let x = 20;\n  return x;\n}\nconsole.log(teste(), x);",
                options: ["20 20", "10 10", "20 10", "10 20"],
                answer: 2,
                hint: "O 'x' interno não sobrescreve o 'x' global fora da função."
            },
            {
                prompt: "O que será impresso?",
                code: "function contador() {\n  let n = 0;\n  return () => ++n;\n}\nconst inc = contador();\nconsole.log(inc(), inc());",
                options: ["1 1", "0 1", "1 2", "2 2"],
                answer: 2,
                hint: "A closure mantém a variável 'n' viva na memória entre as chamadas."
            },
            {
                prompt: "Qual valor aparece no console?",
                code: "const bonus = 50;\nfunction somar(v) {\n  return v + bonus;\n}\nconsole.log(somar(100));",
                options: ["100", "50", "150", "ReferenceError"],
                answer: 2,
                hint: "Funções conseguem ler variáveis declaradas no escopo externo acima delas."
            },
            {
                prompt: "O que será exibido?",
                code: "for (let i = 0; i < 3; i++) {}\nconsole.log(typeof i);",
                options: ["number", "undefined", "object", "Erro"],
                answer: 1,
                hint: "Como 'i' foi declarado com 'let' no for, ele não existe fora do laço."
            },
            {
                prompt: "Qual será o resultado?",
                code: "function criarMultiplicador(fator) {\n  return (n) => n * fator;\n}\nconst triplicar = criarMultiplicador(3);\nconsole.log(triplicar(4));",
                options: ["7", "12", "3", "4"],
                answer: 1,
                hint: "A função retornada lembra que 'fator' vale 3 e multiplica por 4."
            },
            {
                prompt: "O que será impresso?",
                code: "let status = 'Off';\nfunction ligar() {\n  status = 'On';\n}\nligar();\nconsole.log(status);",
                options: ["Off", "On", "undefined", "Erro"],
                answer: 1,
                hint: "Sem 'let' ou 'const' dentro da função, ela altera a variável global 'status'."
            },
            {
                prompt: "Qual será a saída?",
                code: "console.log(saudar());\nfunction saudar() {\n  return 'Pronto!';\n}",
                options: ["Pronto!", "undefined", "ReferenceError", "null"],
                answer: 0,
                hint: "Declarações de função sofrem hoisting e podem ser chamadas antes da linha em que aparecem."
            }
        ],
        4: [ // Métodos de Array
            {
                prompt: "O que será impresso?",
                code: "const nums = [1, 2, 3];\nconst res = nums.map(n => n * 2);\nconsole.log(res);",
                options: ["[1, 2, 3]", "[2, 4, 6]", "6", "[1, 4, 9]"],
                answer: 1,
                hint: "map() cria um novo array transformando cada elemento."
            },
            {
                prompt: "Qual será o resultado?",
                code: "const tempos = [12, 8, 15, 6];\nconst rapidos = tempos.filter(t => t < 10);\nconsole.log(rapidos);",
                options: ["[12, 15]", "[8, 6]", "[8]", "2"],
                answer: 1,
                hint: "filter() retorna apenas os itens que passam no teste (menores que 10)."
            },
            {
                prompt: "O que aparece no console?",
                code: "const pts = [10, 20, 30];\nconst total = pts.reduce((acc, v) => acc + v, 0);\nconsole.log(total);",
                options: ["30", "60", "[10, 20, 30]", "0"],
                answer: 1,
                hint: "reduce() acumula todos os valores em um único resultado: 10 + 20 + 30."
            },
            {
                prompt: "Qual valor será retornado?",
                code: "const carros = [{id: 1}, {id: 2}, {id: 3}];\nconst achado = carros.find(c => c.id === 2);\nconsole.log(achado.id);",
                options: ["1", "2", "true", "undefined"],
                answer: 1,
                hint: "find() devolve o primeiro objeto que satisfaz a condição."
            },
            {
                prompt: "O que será impresso?",
                code: "const notas = [7, 8, 9];\nconsole.log(notas.every(n => n >= 7));",
                options: ["true", "false", "[7, 8, 9]", "9"],
                answer: 0,
                hint: "every() retorna true somente se TODOS os itens passarem no teste."
            },
            {
                prompt: "Qual será a saída?",
                code: "const erros = [false, true, false];\nconsole.log(erros.some(e => e === true));",
                options: ["false", "true", "1", "undefined"],
                answer: 1,
                hint: "some() retorna true se pelo menos UM item atender à condição."
            },
            {
                prompt: "O que será exibido?",
                code: "const n = [3, 1, 2];\nn.sort();\nconsole.log(n[0]);",
                options: ["3", "1", "2", "undefined"],
                answer: 1,
                hint: "sort() ordena os elementos em ordem crescente, deixando o 1 no índice 0."
            },
            {
                prompt: "Qual é o resultado?",
                code: "const vals = [2, 4, 6];\nconst r = vals.filter(x => x > 2).map(x => x / 2);\nconsole.log(r);",
                options: ["[1, 2, 3]", "[2, 3]", "[4, 6]", "[2]"],
                answer: 1,
                hint: "Primeiro filtra [4, 6], depois divide cada um por 2, resultando em [2, 3]."
            }
        ],
        5: [ // Manipulação DOM
            {
                prompt: "Qual método seleciona um elemento pelo atributo id='placar'?",
                code: "const el = document.______('placar');",
                options: ["querySelector", "getElementById", "getElementsByClass", "selectId"],
                answer: 1,
                hint: "getElementById recebe o nome do ID sem o símbolo #."
            },
            {
                prompt: "Como adicionar a classe 'ativo' a um botão via JS?",
                code: "btn.classList.______('ativo');",
                options: ["push", "insert", "add", "append"],
                answer: 2,
                hint: "classList.add() adiciona uma nova classe CSS ao elemento."
            },
            {
                prompt: "Qual propriedade altera apenas o texto seguro de um <span>?",
                code: "titulo.______ = 'VOLTA FINAL';",
                options: ["innerHTML", "textContent", "value", "src"],
                answer: 1,
                hint: "textContent altera o texto puro sem interpretar tags HTML."
            },
            {
                prompt: "Qual método registra uma ação ao clicar no botão?",
                code: "btn.______('click', iniciarCorrida);",
                options: ["onClick", "addEventListener", "attachEvent", "listen"],
                answer: 1,
                hint: "addEventListener('click', ...) é o padrão moderno para eventos no DOM."
            },
            {
                prompt: "O que querySelectorAll('.carro') retorna?",
                code: "const lista = document.querySelectorAll('.carro');",
                options: ["Apenas o primeiro elemento", "Uma NodeList com todos", "Um único texto", "null"],
                answer: 1,
                hint: "querySelectorAll busca todos os elementos que combinam com o seletor."
            },
            {
                prompt: "Como ler o texto digitado dentro de um <input id='nome'>?",
                code: "const texto = document.getElementById('nome').______;",
                options: ["textContent", "innerText", "value", "content"],
                answer: 2,
                hint: "Campos de formulário (<input>) guardam o que foi digitado na propriedade .value."
            },
            {
                prompt: "O que event.preventDefault() faz em um formulário?",
                code: "form.addEventListener('submit', (e) => {\n  e.preventDefault();\n});",
                options: ["Limpa os inputs", "Evita recarregar a página", "Apaga o formulário", "Envia duas vezes"],
                answer: 1,
                hint: "Impede o comportamento padrão do navegador de recarregar a página no submit."
            },
            {
                prompt: "Como criar uma nova tag <div> pelo JavaScript?",
                code: "const box = document.______('div');",
                options: ["newElement", "makeTag", "createElement", "addNode"],
                answer: 2,
                hint: "document.createElement('div') instancia um novo nó HTML na memória."
            }
        ]
    },

    // ==========================================
    // MODO DIFÍCIL (5 Categorias x 8 Questões)
    // ==========================================
    dificil: {
        1: [ // Recursividade
            {
                prompt: "O que será impresso?",
                code: "function contar(n) {\n  if (n <= 0) return 0;\n  return 1 + contar(n - 1);\n}\nconsole.log(contar(3));",
                options: ["0", "2", "3", "4"],
                answer: 2,
                hint: "A função soma 1 três vezes antes de atingir o caso base n <= 0."
            },
            {
                prompt: "Qual é o resultado de fatorial(4)?",
                code: "function fat(n) {\n  if (n <= 1) return 1;\n  return n * fat(n - 1);\n}\nconsole.log(fat(4));",
                options: ["12", "24", "16", "4"],
                answer: 1,
                hint: "4 * 3 * 2 * 1 = 24."
            },
            {
                prompt: "O que acontece se uma função recursiva não tiver caso base?",
                code: "function loop(n) {\n  return loop(n + 1);\n}",
                options: ["Retorna undefined", "Para em 1000", "Stack Overflow (estouro de pilha)", "Retorna Infinity"],
                answer: 2,
                hint: "Sem condição de parada, a pilha de chamadas enche até gerar RangeError."
            },
            {
                prompt: "Qual valor será exibido?",
                code: "function somaAte(n) {\n  return n === 1 ? 1 : n + somaAte(n - 1);\n}\nconsole.log(somaAte(5));",
                options: ["10", "15", "25", "5"],
                answer: 1,
                hint: "5 + 4 + 3 + 2 + 1 = 15."
            },
            {
                prompt: "O que será impresso na tela?",
                code: "function f(n) {\n  if (n === 0) return;\n  f(n - 1);\n  console.log(n);\n}\nf(2);",
                options: ["2, 1", "1, 2", "2, 1, 0", "0, 1, 2"],
                answer: 1,
                hint: "Como console.log vem DEPOIS da chamada recursiva, imprime na volta: 1 depois 2."
            },
            {
                prompt: "Qual é o 5º termo da sequência de Fibonacci abaixo?",
                code: "function fib(n) {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}\nconsole.log(fib(5));",
                options: ["3", "5", "8", "13"],
                answer: 1,
                hint: "Sequência: 0, 1, 1, 2, 3, 5 (índice 5 = 5)."
            },
            {
                prompt: "O que a função calcula?",
                code: "function calc(b, e) {\n  if (e === 0) return 1;\n  return b * calc(b, e - 1);\n}\nconsole.log(calc(2, 3));",
                options: ["6", "8", "9", "5"],
                answer: 1,
                hint: "Calcula potência: 2 * 2 * 2 = 8."
            },
            {
                prompt: "Quantas vezes a função 'p' é chamada no total?",
                code: "function p(n) {\n  if (n <= 1) return 1;\n  return p(n - 1) + p(n - 1);\n}\np(3);",
                options: ["3 vezes", "5 vezes", "7 vezes", "6 vezes"],
                answer: 2,
                hint: "p(3) chama 2x p(2), e cada p(2) chama 2x p(1): 1 + 2 + 4 = 7 chamadas."
            }
        ],
        2: [ // Promises e Async
            {
                prompt: "Qual será a ordem de saída no console?",
                code: "console.log('1');\nsetTimeout(() => console.log('2'), 0);\nconsole.log('3');",
                options: ["1, 2, 3", "1, 3, 2", "2, 1, 3", "3, 2, 1"],
                answer: 1,
                hint: "Callbacks de setTimeout vão para a fila de tarefas e rodam após o código síncrono."
            },
            {
                prompt: "O que uma função marcada com 'async' sempre retorna?",
                code: "async function getDados() {\n  return 10;\n}\nconsole.log(getDados() instanceof Promise);",
                options: ["10", "true", "false", "undefined"],
                answer: 1,
                hint: "Toda função async embrulha automaticamente seu retorno em uma Promise."
            },
            {
                prompt: "Qual palavra-chave pausa uma função async até a Promise resolver?",
                code: "async function carregar() {\n  const res = ______ fetch('/api');\n}",
                options: ["wait", "defer", "await", "yield"],
                answer: 2,
                hint: "'await' suspende a execução da função async até a Promise ser concluída."
            },
            {
                prompt: "O que será impresso?",
                code: "Promise.resolve('Nitro')\n  .then(v => v + '!')\n  .then(console.log);",
                options: ["Promise", "Nitro", "Nitro!", "undefined"],
                answer: 2,
                hint: "O primeiro .then passa 'Nitro!' para o segundo .then."
            },
            {
                prompt: "Qual bloco captura erros de um 'await' que falhou?",
                code: "async function run() {\n  try {\n    await falhar();\n  } ______ (err) {}\n}",
                options: ["error", "except", "catch", "rescue"],
                answer: 2,
                hint: "Blocos try / catch capturam rejeições de Promises usadas com await."
            },
            {
                prompt: "O que Promise.all([p1, p2]) faz se p2 for rejeitada?",
                code: "Promise.all([Promise.resolve(1), Promise.reject('Erro')])",
                options: ["Retorna [1, 'Erro']", "Rejeita imediatamente com 'Erro'", "Ignora p2", "Retorna [1]"],
                answer: 1,
                hint: "Promise.all falha por completo assim que qualquer uma das Promises rejeitar."
            },
            {
                prompt: "Qual método garante execução após a Promise terminar (com sucesso ou erro)?",
                code: "carregarDados()\n  .then(ok)\n  .catch(erro)\n  .______(fim);",
                options: ["always", "done", "finally", "end"],
                answer: 2,
                hint: ".finally() é executado independentemente de a Promise ter sido resolvida ou rejeitada."
            },
            {
                prompt: "O que será exibido?",
                code: "const p = new Promise(res => res(5));\np.then(x => console.log(x * 2));",
                options: ["5", "10", "Promise", "undefined"],
                answer: 1,
                hint: "A Promise resolve com 5, e o .then multiplica por 2."
            }
        ],
        3: [ // Algoritmos de Busca
            {
                prompt: "Qual requisito obrigatório um array precisa ter para Busca Binária?",
                code: "buscaBinaria(lista, alvo);",
                options: ["Ter tamanho par", "Estar ordenado", "Conter apenas strings", "Não ter números negativos"],
                answer: 1,
                hint: "A busca binária descarta metade da lista a cada passo, exigindo ordenação."
            },
            {
                prompt: "Qual é a complexidade de tempo da Busca Binária?",
                code: "// Dividindo o espaço de busca pela metade a cada passo",
                options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
                answer: 2,
                hint: "Dividir o problema ao meio sucessivamente resulta em tempo logarítmico O(log n)."
            },
            {
                prompt: "No pior caso, quantas comparações uma Busca Linear faz em 100 itens?",
                code: "for (let i = 0; i < arr.length; i++) {\n  if (arr[i] === alvo) return i;\n}",
                options: ["1", "10", "50", "100"],
                answer: 3,
                hint: "Se o item estiver na última posição (ou não existir), verifica todos os 100 elementos."
            },
            {
                prompt: "Na busca binária, como calcular o índice do meio sem risco de overflow?",
                code: "let meio = Math.floor((inicio + fim) / 2);",
                options: ["Apenas (inicio + fim) / 2", "Math.floor((inicio + fim) / 2)", "inicio * fim / 2", "fim - inicio"],
                answer: 1,
                hint: "Math.floor garante que o índice seja um número inteiro válido."
            },
            {
                prompt: "Em um array ordenado de 16 elementos, quantos passos no máximo a Busca Binária leva?",
                code: "// log2(16) + 1",
                options: ["2 passos", "5 passos", "8 passos", "16 passos"],
                answer: 1,
                hint: "2⁴ = 16, então em até 4 ou 5 comparações o alvo é encontrado."
            },
            {
                prompt: "Qual estrutura permite busca média em tempo constante O(1)?",
                code: "const tabela = new Map();",
                options: ["Lista Encadeada", "Tabela Hash (Map/Object)", "Árvore Binária", "Pilha"],
                answer: 1,
                hint: "Tabelas Hash mapeiam chaves diretamente para posições de memória em O(1)."
            },
            {
                prompt: "Se o alvo for MENOR que arr[meio] na busca binária, o que fazemos?",
                code: "if (alvo < arr[meio]) {\n  // ajustar ponteiros\n}",
                options: ["inicio = meio + 1", "fim = meio - 1", "inicio = 0", "Retorna -1"],
                answer: 1,
                hint: "Descartamos a metade direita trazendo o ponteiro 'fim' para antes do meio."
            },
            {
                prompt: "Qual busca explora todos os vizinhos de um nível antes de descer no grafo?",
                code: "// Usa uma Fila (Queue) para visitar nós",
                options: ["DFS (Profundidade)", "BFS (Largura)", "Busca Binária", "QuickSort"],
                answer: 1,
                hint: "BFS (Breadth-First Search) percorre o grafo em camadas usando uma fila."
            }
        ],
        4: [ // Estruturas de Dados
            {
                prompt: "Qual regra define o funcionamento de uma Pilha (Stack)?",
                code: "pilha.push(1); pilha.push(2); pilha.pop();",
                options: ["FIFO (Primeiro a entrar, primeiro a sair)", "LIFO (Último a entrar, primeiro a sair)", "Acesso aleatório", "Ordenação automática"],
                answer: 1,
                hint: "LIFO (Last In, First Out): o último elemento inserido é o primeiro removido."
            },
            {
                prompt: "Qual estrutura segue o princípio FIFO (primeiro a entrar, primeiro a sair)?",
                code: "// Atendimento por ordem de chegada",
                options: ["Pilha (Stack)", "Fila (Queue)", "Árvore", "Grafo"],
                answer: 1,
                hint: "Em uma Fila (Queue), quem chega primeiro é atendido primeiro."
            },
            {
                prompt: "O que será impresso ao usar um Set?",
                code: "const s = new Set([1, 2, 2, 3, 3]);\nconsole.log(s.size);",
                options: ["5", "3", "2", "undefined"],
                answer: 1,
                hint: "A estrutura Set armazena apenas valores únicos, descartando duplicatas."
            },
            {
                prompt: "Qual é a principal vantagem de uma Lista Encadeada sobre um Array estático?",
                code: "// Nós ligados por ponteiros (next)",
                options: ["Acesso O(1) por índice", "Inserção/remoção rápida nas pontas sem realocar memória", "Ocupa menos bytes", "Ordena sozinha"],
                answer: 1,
                hint: "Basta redirecionar os ponteiros sem precisar deslocar todos os elementos."
            },
            {
                prompt: "Em uma Árvore Binária de Busca, onde ficam os valores menores que o nó raiz?",
                code: "// Regra da Binary Search Tree (BST)",
                options: ["Na subárvore direita", "Na subárvore esquerda", "Sempre nas folhas", "No topo"],
                answer: 1,
                hint: "Valores menores vão para a esquerda; maiores vão para a direita."
            },
            {
                prompt: "O que o código abaixo imprime?",
                code: "const mapa = new Map();\nmapa.set('vel', 250);\nconsole.log(mapa.get('vel'));",
                options: ["'vel'", "250", "true", "undefined"],
                answer: 1,
                hint: "Map armazena pares chave-valor e .get() recupera o valor pela chave."
            },
            {
                prompt: "Qual estrutura representa conexões entre pontos (como ruas e cruzamentos)?",
                code: "// Vértices e Arestas",
                options: ["Pilha", "Grafo", "Vetor", "Tupla"],
                answer: 1,
                hint: "Grafos modelam redes de vértices (nós) conectados por arestas."
            },
            {
                prompt: "Qual operação em um Array tem complexidade O(n) no pior caso?",
                code: "arr.unshift(99);",
                options: ["Acessar arr[0]", "Adicionar no final (push)", "Adicionar no início (unshift)", "Ler arr.length"],
                answer: 2,
                hint: "unshift precisa deslocar todos os elementos existentes uma posição para a direita."
            }
        ],
        5: [ // Desafio Final
            {
                prompt: "O que será impresso no console?",
                code: "const a = [1, 2, 3];\nconst [x, , y] = a;\nconsole.log(x + y);",
                options: ["3", "4", "5", "NaN"],
                answer: 2,
                hint: "A vírgula vazia pula o índice 1 (valor 2), somando 1 + 3 = 4."
            },
            {
                prompt: "Qual será a saída?",
                code: "console.log(Boolean([]) && Boolean({}));",
                options: ["true", "false", "[]", "{}"],
                answer: 0,
                hint: "Em JavaScript, arrays e objetos vazios são valores verdadeiros (truthy)."
            },
            {
                prompt: "O que acontece neste código?",
                code: "const obj = { a: 1 };\nObject.freeze(obj);\nobj.a = 99;\nconsole.log(obj.a);",
                options: ["99", "1", "undefined", "null"],
                answer: 1,
                hint: "Object.freeze() impede alterações nas propriedades do objeto."
            },
            {
                prompt: "Qual será o resultado?",
                code: "const fn = a => b => a + b;\nconsole.log(fn(4)(6));",
                options: ["10", "24", "46", "Erro"],
                answer: 0,
                hint: "Currying: fn(4) retorna uma função que soma 4 ao argumento 6."
            },
            {
                prompt: "O que será exibido?",
                code: "const dados = null;\nconst valor = dados ?? 'Padrão';\nconsole.log(valor);",
                options: ["null", "undefined", "Padrão", "false"],
                answer: 2,
                hint: "O operador Nullish Coalescing (??) usa o valor da direita apenas se o da esquerda for null ou undefined."
            },
            {
                prompt: "Qual será a saída no console?",
                code: "const piloto = { carro: null };\nconsole.log(piloto.carro?.motor);",
                options: ["null", "undefined", "TypeError", "false"],
                answer: 1,
                hint: "Optional chaining (?.) interrompe a leitura e retorna undefined sem lançar erro."
            },
            {
                prompt: "O que será impresso?",
                code: "const nums = [10, 20, 30];\nconst copia = nums;\ncopia.pop();\nconsole.log(nums.length);",
                options: ["3", "2", "1", "0"],
                answer: 1,
                hint: "'copia' aponta para o mesmo array na memória; remover de um afeta o outro."
            },
            {
                prompt: "Qual é o resultado final?",
                code: "const res = [1, 2, 3, 4]\n  .reduce((acc, n) => n % 2 === 0 ? acc + n : acc, 0);\nconsole.log(res);",
                options: ["10", "4", "6", "3"],
                answer: 2,
                hint: "Soma apenas os números pares do array: 2 + 4 = 6."
            }
        ]
    }
};