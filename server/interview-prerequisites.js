// server/interview-prerequisites.js
export const interviewConcepts = {
  "array": {
    "title": "Array (int[])",
    "explanation": "Estrutura de tamanho fixo, com elementos do mesmo tipo e acesso por índice a partir de zero. Em Java, int[] values = {4,7,9}; values[1] vale 7 e values.length vale 3. É preciso respeitar os limites de 0 a length-1."
  },
  "matrix": {
    "title": "Matriz (int[][] / char[][])",
    "explanation": "Um array bidimensional agrupa linhas que também são arrays. matrix[row][column] acessa uma célula; matrix.length conta linhas e matrix[0].length conta colunas em uma matriz retangular. Índices válidos começam em zero."
  },
  "string": {
    "title": "String e caracteres",
    "explanation": "String é imutável em Java. text.length() informa o tamanho, text.charAt(index) lê um char, text.substring(start,end) extrai um trecho com fim exclusivo e StringBuilder permite montar texto de forma mutável."
  },
  "sorted": {
    "title": "Ordenação e comparação",
    "explanation": "Uma sequência não decrescente permite iguais; uma sequência estritamente crescente não permite. Arrays.sort(values) altera o array. Compare elementos pelo valor e não confunda ordenar índices com ordenar dados."
  },
  "inPlace": {
    "title": "Alteração in-place",
    "explanation": "Altere os dados do mesmo objeto recebido, em vez de substituir apenas a referência por outro objeto. Arrays têm comprimento fixo em Java; um prefixo válido de tamanho k pode representar uma remoção lógica sem redimensionamento."
  },
  "index": {
    "title": "Índice e posição",
    "explanation": "Arrays usam índices de zero até n-1, enquanto alguns enunciados numeram posições de 1 a n. A expressão values[index] lê uma posição; confira se a resposta pede índice, valor ou quantidade."
  },
  "complexity": {
    "title": "Complexidade de tempo e espaço",
    "explanation": "O(n) representa crescimento linear, O(log n) representa crescimento logarítmico e O(1) representa custo independente do tamanho da entrada. Espaço auxiliar é memória extra, normalmente sem contar a entrada e, quando indicado, a saída."
  },
  "twoPointers": {
    "title": "Dois índices",
    "explanation": "Dois inteiros podem indicar posições diferentes da mesma sequência, como left e right. Eles permitem comparar ou acompanhar regiões sem criar cópias. Cuidado com índices cruzados, igualdade e limites."
  },
  "frequency": {
    "title": "Frequência",
    "explanation": "Frequência é a quantidade de ocorrências de cada valor. Um int[26] serve para contar letras de a a z usando letter - 'a'; para chaves arbitrárias, um HashMap pode associar cada valor à sua contagem."
  },
  "map": {
    "title": "HashMap (Map<K,V>)",
    "explanation": "Estrutura que associa uma chave única a um valor, com consultas e atualizações geralmente O(1) em média. map.put(key,value) insere ou substitui; map.get(key) consulta; containsKey verifica presença e getOrDefault fornece um padrão."
  },
  "set": {
    "title": "HashSet (Set<T>)",
    "explanation": "Coleção sem valores repetidos. add(value) retorna se houve inclusão, contains verifica presença e remove exclui. HashSet normalmente não garante ordem de iteração; operações básicas têm custo médio constante."
  },
  "list": {
    "title": "ArrayList e List",
    "explanation": "List representa uma sequência ordenada de elementos, com tamanho variável quando implementada por ArrayList. add(value) inclui no fim, get(index) acessa uma posição e size() conta itens. List.of cria uma lista que não permite alterações."
  },
  "window": {
    "title": "Janela contígua",
    "explanation": "Uma janela é um intervalo contínuo de índices, representado por limites. A janela pode crescer ou encolher; sua soma, contagem ou frequência descreve apenas os elementos que estão dentro dela."
  },
  "prefix": {
    "title": "Prefixo, sufixo e acumuladores",
    "explanation": "Prefixo é a parte inicial de uma sequência; sufixo é a parte final. Um acumulador mantém uma soma, produto ou outro resumo de elementos já percorridos. Essas ideias permitem representar intervalos sem armazenar todos os detalhes."
  },
  "interval": {
    "title": "Intervalo fechado",
    "explanation": "Um par [start,end] inclui as duas extremidades. Dois intervalos intersectam quando compartilham ao menos um ponto, inclusive uma extremidade comum. Em Java, int[][] pode armazenar vários pares."
  },
  "stack": {
    "title": "Pilha (Deque)",
    "explanation": "Uma pilha segue LIFO: o último item inserido é o primeiro a sair. Em Java, Deque<Integer> stack = new ArrayDeque<>(); push, pop e peek trabalham no topo; isEmpty evita remoções em uma pilha vazia."
  },
  "queue": {
    "title": "Fila (Queue)",
    "explanation": "Uma fila segue FIFO: o primeiro item inserido sai primeiro. Queue<Integer> queue = new ArrayDeque<>(); offer coloca no fim, poll retira do início e peek consulta o próximo sem remover."
  },
  "deque": {
    "title": "Deque",
    "explanation": "Deque é uma fila de duas extremidades; addFirst, addLast, pollFirst e pollLast permitem incluir ou retirar em qualquer lado. ArrayDeque é uma implementação comum, não aceita null."
  },
  "heap": {
    "title": "Heap / PriorityQueue",
    "explanation": "PriorityQueue retira o elemento de maior prioridade segundo sua ordenação; por padrão, o menor número sai primeiro. offer inclui, peek consulta e poll remove. Em Java, Comparator.reverseOrder() permite inverter a prioridade; inclusão e remoção custam O(log n)."
  },
  "linked": {
    "title": "Lista simplesmente encadeada",
    "explanation": "Cada ListNode possui um valor e uma referência next. O último nó aponta para null; head é o primeiro. Diferente de arrays, não há acesso direto por índice: é necessário seguir as referências."
  },
  "refs": {
    "title": "Referências e identidade",
    "explanation": "Variáveis de tipo objeto apontam para objetos. Em Java, a == b verifica se são a mesma referência, não se dois nós têm o mesmo val. Atribuir uma referência a outra variável não duplica o objeto."
  },
  "doubly": {
    "title": "Lista duplamente encadeada",
    "explanation": "Cada nó guarda referências next e previous, permitindo percorrer nos dois sentidos. Ao inserir ou remover, mantenha coerentes as ligações dos vizinhos. LinkedList do Java implementa List e Deque, embora seus nós internos não sejam expostos."
  },
  "tree": {
    "title": "Árvore binária e TreeNode",
    "explanation": "Cada nó tem val, left e right, podendo faltar um ou os dois filhos (null). A raiz inicia a árvore; uma folha não tem filhos. Na notação por níveis [1,2,null], 1 é a raiz e 2 é o filho esquerdo."
  },
  "bst": {
    "title": "Árvore binária de busca (BST)",
    "explanation": "Em uma BST estrita, todos os valores à esquerda de um nó são menores que ele e todos os da direita são maiores. A propriedade vale para subárvores inteiras; o percurso em ordem enumera valores em ordem crescente."
  },
  "traversal": {
    "title": "Percursos em árvores",
    "explanation": "Pré-ordem visita raiz, esquerda e direita; em ordem visita esquerda, raiz e direita; pós-ordem visita esquerda, direita e raiz. Percurso por níveis visita primeiro os nós mais próximos da raiz."
  },
  "recursion": {
    "title": "Recursão e pilha de chamadas",
    "explanation": "Um método recursivo chama a si mesmo com um subproblema menor. O caso base encerra a cadeia; cada chamada tem suas variáveis locais. A profundidade da recursão consome memória da pilha."
  },
  "graph": {
    "title": "Grafo e lista de adjacência",
    "explanation": "Um grafo contém vértices e arestas. Uma lista de adjacência informa os vizinhos de cada vértice, por exemplo List<List<Integer>>. Em um grafo dirigido, a aresta A→B não implica B→A."
  },
  "visited": {
    "title": "Conjunto de visitados",
    "explanation": "Uma marcação impede processar a mesma posição ou nó repetidamente. Pode ser boolean[], boolean[][] ou Set<Node> conforme a estrutura. Diferencie posição, valor e identidade de objeto."
  },
  "bfs": {
    "title": "Busca em largura (BFS)",
    "explanation": "BFS explora vértices em camadas de distância crescente a partir de uma origem em um grafo sem pesos. Geralmente usa fila e marcação de visitados. Cada camada representa uma distância em quantidade de arestas."
  },
  "dfs": {
    "title": "Busca em profundidade (DFS)",
    "explanation": "DFS percorre um ramo até não haver mais vizinhos não explorados e só então retorna. Pode usar recursão ou pilha explícita; em grafos com ciclos é necessário controlar vértices visitados."
  },
  "trie": {
    "title": "Trie / árvore de prefixos",
    "explanation": "Uma Trie guarda strings em caminhos, uma letra por ligação. Um marcador no nó indica que uma palavra termina ali. Encontrar o caminho de um prefixo não significa que aquela palavra inteira foi registrada."
  },
  "backtracking": {
    "title": "Backtracking",
    "explanation": "É uma forma de explorar escolhas parciais: faça uma escolha, explore as possibilidades seguintes e restaure o estado ao voltar. Cada caminho representa um candidato; regras de validade evitam explorar candidatos impossíveis."
  },
  "combination": {
    "title": "Combinações e permutações",
    "explanation": "Combinação é uma escolha em que a ordem não diferencia resultados; permutação é uma ordenação completa. Por exemplo, {1,2} é uma combinação, mas [1,2] e [2,1] são permutações diferentes."
  },
  "binarySearch": {
    "title": "Busca binária",
    "explanation": "Em uma sequência ordenada, comparar o alvo com uma posição central permite descartar parte do intervalo. Em Java, mid = left + (right-left)/2 evita somar diretamente limites grandes. Requer propriedade que permita decidir qual metade excluir."
  },
  "divide": {
    "title": "Divisão e conquista",
    "explanation": "Divide um problema em partes menores, resolve cada parte e combina as respostas. A recursão precisa chegar a uma situação base, e a combinação precisa preservar as propriedades da resposta."
  },
  "dp": {
    "title": "Programação dinâmica (DP)",
    "explanation": "DP organiza resultados de subproblemas para não calcular a mesma situação várias vezes. Um estado descreve as informações relevantes; a transição relaciona estados e o caso base inicia a computação. Pode usar arrays ou matrizes."
  },
  "greedy": {
    "title": "Escolhas locais (greedy)",
    "explanation": "Uma abordagem gulosa escolhe ações com base no estado atual. Nem todo problema permite decisões locais ótimas: é necessário justificar por que uma escolha não elimina uma solução global melhor."
  },
  "subseq": {
    "title": "Subsequência e substring",
    "explanation": "Substring ou subarray usa elementos contíguos. Subsequência preserva a ordem, podendo pular posições. Por exemplo, ace é subsequência de abcde, mas não uma substring dela."
  },
  "bit": {
    "title": "Bits e operadores Java",
    "explanation": "Um int usa 32 bits. Os operadores & (AND), | (OR), ^ (XOR), ~ (NOT), << e >>> atuam na representação binária. a >>> 1 desloca sem estender o sinal."
  },
  "intmath": {
    "title": "Inteiros, overflow e divisão",
    "explanation": "int ocupa 32 bits com sinal; long ocupa 64 bits. Uma operação pode transbordar antes de ser atribuída a long, por isso converta antes de calcular quando necessário. Divisão entre int descarta a parte fracionária em direção a zero."
  },
  "digits": {
    "title": "Dígitos e base numérica",
    "explanation": "Em base decimal, cada posição representa uma potência de 10; em binário, uma potência de 2. Em Java, value % 10 obtém o último dígito não negativo e value / 10 o elimina."
  },
  "state": {
    "title": "Estado e operações",
    "explanation": "Uma classe guarda estado em campos que persistem entre chamadas. O construtor inicializa o objeto; cada método tem um contrato de retorno e pode alterar o estado. Testes de classes executam várias chamadas no mesmo objeto."
  },
  "math": {
    "title": "Relações matemáticas",
    "explanation": "Identifique valores, limites e operações antes de programar. Math.abs calcula valor absoluto (atenção ao menor int), Math.min e Math.max comparam valores e double lida com números fracionários."
  },
  "grid": {
    "title": "Vizinhança em matriz",
    "explanation": "Uma célula (r,c) possui vizinhos ortogonais acima, abaixo, à esquerda e à direita; diagonais só contam quando o enunciado permite. Antes de acessar a próxima célula, confira limites de linha e coluna."
  },
  "path": {
    "title": "Caminhos e distâncias",
    "explanation": "Um caminho é uma sequência de vértices ou estados ligados por movimentos válidos. A distância sem pesos é o número de arestas, enquanto alguns desafios contam também o primeiro estado; leia qual unidade o resultado pede."
  },
  "topology": {
    "title": "Dependências e ciclos",
    "explanation": "Em um grafo dirigido, a ordem topológica organiza vértices com cada pré-requisito antes de seu dependente. Um ciclo dirigido impede tal ordenação. Grau de entrada conta arestas que chegam ao vértice."
  },
  "balanced": {
    "title": "Altura, profundidade e balanceamento",
    "explanation": "Profundidade mede a distância até a raiz, e altura mede o caminho máximo até uma folha. Uma árvore balanceada em altura tem diferença de alturas das duas subárvores de no máximo 1 em cada nó."
  },
  "geometry": {
    "title": "Pontos, retas e inclinações",
    "explanation": "Um ponto tem coordenadas (x,y); uma reta é descrita por uma direção. A inclinação relaciona diferenças de coordenadas; retas verticais exigem cuidado especial porque o denominador é zero."
  },
  "sortComparator": {
    "title": "Comparator e ordenação personalizada",
    "explanation": "Comparator<T> define uma regra que compara dois elementos. Integer.compare(a,b) evita erros de overflow por subtrair valores extremos; Arrays.sort(array, comparator) ordena arrays de objetos usando essa regra."
  },
  "memo": {
    "title": "Memorização",
    "explanation": "Memorização armazena a resposta de um subproblema identificado por seu estado, para reutilizá-la em chamadas posteriores. Um array ou mapa pode guardar resultados; é importante distinguir estados ainda não calculados dos já calculados."
  },
  "random": {
    "title": "Aleatoriedade uniforme",
    "explanation": "Uma escolha uniforme dá a cada opção a mesma probabilidade. Random.nextInt(bound) retorna um índice de 0 até bound-1. O limite precisa ser positivo e a população consultada deve existir."
  },
  "median": {
    "title": "Mediana",
    "explanation": "A mediana é o número central de uma sequência ordenada, ou a média dos dois centrais se o tamanho for par. Duplicatas contam individualmente; para médias em Java, use divisão em ponto flutuante quando necessária."
  },
  "designSerialization": {
    "title": "Leitura de testes de classe",
    "explanation": "Nos exemplos de design, a primeira lista indica métodos na ordem das chamadas, a segunda fornece os argumentos correspondentes e a saída apresenta os retornos; null representa construção ou método sem retorno."
  },
  "char": {
    "title": "Comparação de caracteres e espaços",
    "explanation": "char representa uma unidade UTF-16. Character.isLetterOrDigit(ch) testa letras/dígitos e Character.toLowerCase(ch) normaliza caixa; para entradas ASCII, as comparações de char funcionam diretamente."
  },
  "roman": {
    "title": "Representação romana",
    "explanation": "I=1, V=5, X=10, L=50, C=100, D=500 e M=1000. Pares subtrativos como IV e IX são representações especiais. O valor depende da ordem dos símbolos, não só de sua quantidade."
  },
  "rpn": {
    "title": "Expressões e operadores",
    "explanation": "Operadores binários combinam dois operandos e operadores unários modificam um operando. A notação pós-fixa coloca o operador depois dos operandos; parênteses em expressões infixas agrupam cálculos."
  },
  "class": {
    "title": "Classe, método e construtor",
    "explanation": "Em Java, class define campos e métodos; new cria um objeto e dispara seu construtor. Os métodos static pertencem à classe, enquanto métodos de instância acessam o estado daquele objeto."
  },
  "bitcount": {
    "title": "Contagem de bits",
    "explanation": "Bit ligado significa um dígito 1 na representação binária. A contagem não é o valor numérico. Integer.toBinaryString(value) ajuda a visualizar a representação e Integer.bitCount é útil para conferir exemplos, sem substituir a implementação pedida."
  },
  "quad": {
    "title": "Quad-tree",
    "explanation": "Uma quad-tree divide uma região quadrada em quatro regiões menores. Cada nó armazena se é folha e um valor; nós internos apontam para os quatro quadrantes. Uma região uniforme pode ser representada por uma única folha."
  },
  "balance": {
    "title": "Balanceamento de símbolos",
    "explanation": "Uma sequência de delimitadores válida exige fechar exatamente o tipo de abertura compatível. Em parênteses simples, cada prefixo deve ter pelo menos tantas aberturas quanto fechamentos e o total final deve coincidir."
  },
  "priority": {
    "title": "Prioridade e empates",
    "explanation": "Quando elementos têm prioridade, o item escolhido primeiro é o de maior interesse conforme um Comparator. Se duas prioridades forem iguais, diferentes ordens de saída podem ser válidas, dependendo do problema."
  }
}

export const interviewPrerequisites = {
  "1": {
    "concepts": [
      "array",
      "map",
      "index"
    ],
    "context": "O retorno contém posições distintas da entrada, não os valores somados."
  },
  "2": {
    "concepts": [
      "linked",
      "digits",
      "intmath"
    ],
    "context": "A ordem dos dígitos armazenados é inversa à representação decimal usual e existe transporte entre casas."
  },
  "3": {
    "concepts": [
      "string",
      "window",
      "set",
      "frequency"
    ],
    "context": "Um trecho válido não contém dois caracteres iguais e não pode pular posições."
  },
  "4": {
    "concepts": [
      "array",
      "sorted",
      "median",
      "binarySearch"
    ],
    "context": "Os elementos repetidos dos dois arrays contam separadamente ao determinar a mediana."
  },
  "5": {
    "concepts": [
      "string",
      "subseq",
      "twoPointers"
    ],
    "context": "A substring palíndroma é um trecho contínuo e se lê igualmente nos dois sentidos."
  },
  "6": {
    "concepts": [
      "string",
      "matrix",
      "index"
    ],
    "context": "O zigue-zague atribui cada caractere a uma linha e o resultado lê essas linhas em sequência."
  },
  "9": {
    "concepts": [
      "digits",
      "intmath",
      "string"
    ],
    "context": "Uma representação decimal pode ser examinada pela ordem dos dígitos; o sinal negativo também importa."
  },
  "11": {
    "concepts": [
      "array",
      "twoPointers",
      "geometry"
    ],
    "context": "A largura do recipiente vem da distância entre índices, enquanto sua altura é limitada pela menor barra."
  },
  "12": {
    "concepts": [
      "string",
      "roman",
      "digits"
    ],
    "context": "As casas decimais determinam a construção da representação romana."
  },
  "13": {
    "concepts": [
      "string",
      "roman",
      "intmath"
    ],
    "context": "O numeral deve ser interpretado respeitando a posição e o significado dos símbolos."
  },
  "14": {
    "concepts": [
      "string",
      "prefix",
      "list"
    ],
    "context": "O prefixo comum precisa começar no primeiro caractere de cada palavra."
  },
  "15": {
    "concepts": [
      "array",
      "sorted",
      "list",
      "set"
    ],
    "context": "Uma combinação é identificada pelos valores do trio, e não pelo conjunto de índices escolhido."
  },
  "17": {
    "concepts": [
      "string",
      "map",
      "combination",
      "backtracking"
    ],
    "context": "Cada dígito possui seu próprio grupo de letras e a saída combina uma escolha de cada grupo."
  },
  "19": {
    "concepts": [
      "linked",
      "twoPointers",
      "index"
    ],
    "context": "A posição especificada começa no fim da lista, não na cabeça."
  },
  "20": {
    "concepts": [
      "string",
      "stack",
      "balance"
    ],
    "context": "O problema distingue a correspondência dos tipos de delimitador da igualdade das contagens."
  },
  "21": {
    "concepts": [
      "linked",
      "sorted",
      "refs"
    ],
    "context": "As duas listas já estão ordenadas e devem ser combinadas preservando todos os nós."
  },
  "22": {
    "concepts": [
      "string",
      "balance",
      "backtracking"
    ],
    "context": "Cada candidato deve respeitar a validade dos prefixos de aberturas e fechamentos."
  },
  "23": {
    "concepts": [
      "linked",
      "sorted",
      "heap"
    ],
    "context": "Várias listas já ordenadas precisam produzir uma única sequência crescente."
  },
  "25": {
    "concepts": [
      "linked",
      "refs",
      "index"
    ],
    "context": "Os grupos são segmentos contíguos da lista e o último pode ter tamanho inferior a k."
  },
  "26": {
    "concepts": [
      "array",
      "sorted",
      "inPlace"
    ],
    "context": "O prefixo que permanece deve conter uma única ocorrência de cada valor, na ordem original."
  },
  "27": {
    "concepts": [
      "array",
      "inPlace",
      "index"
    ],
    "context": "Separe o comprimento físico do array da quantidade de posições que terão resultado válido."
  },
  "28": {
    "concepts": [
      "string",
      "index",
      "subseq"
    ],
    "context": "Aqui a ocorrência deve ser contígua e o retorno é um índice inicial baseado em zero."
  },
  "30": {
    "concepts": [
      "string",
      "window",
      "map",
      "frequency"
    ],
    "context": "Uma concatenação precisa respeitar a multiplicidade das palavras, inclusive quando repetidas."
  },
  "33": {
    "concepts": [
      "array",
      "sorted",
      "binarySearch"
    ],
    "context": "Uma rotação preserva trechos ordenados, mas altera a posição global dos valores."
  },
  "34": {
    "concepts": [
      "array",
      "sorted",
      "binarySearch"
    ],
    "context": "Um intervalo de ocorrências pode ter vários índices consecutivos iguais."
  },
  "35": {
    "concepts": [
      "array",
      "sorted",
      "binarySearch"
    ],
    "context": "A resposta pode ser um índice existente ou o limite onde o alvo seria inserido."
  },
  "36": {
    "concepts": [
      "matrix",
      "set",
      "grid"
    ],
    "context": "As três regiões de validação são linha, coluna e bloco de 3×3."
  },
  "39": {
    "concepts": [
      "combination",
      "list",
      "backtracking"
    ],
    "context": "Candidatos podem ser usados diversas vezes na mesma combinação, desde que a soma atinja o alvo."
  },
  "42": {
    "concepts": [
      "array",
      "math",
      "index"
    ],
    "context": "As alturas representam barras; os limites de retenção da água são determinados pela geometria das barreiras."
  },
  "45": {
    "concepts": [
      "array",
      "path",
      "complexity"
    ],
    "context": "O objetivo depende do número de movimentos, não da soma das distâncias saltadas."
  },
  "46": {
    "concepts": [
      "combination",
      "array",
      "backtracking"
    ],
    "context": "Cada ordem completa é um resultado diferente; nenhum elemento pode se repetir."
  },
  "48": {
    "concepts": [
      "matrix",
      "inPlace",
      "index"
    ],
    "context": "Uma rotação troca as coordenadas das células sem criar outra imagem completa."
  },
  "49": {
    "concepts": [
      "string",
      "frequency",
      "map",
      "list"
    ],
    "context": "As palavras com a mesma composição de letras pertencem ao mesmo grupo."
  },
  "50": {
    "concepts": [
      "math",
      "intmath",
      "recursion"
    ],
    "context": "Expoentes negativos representam inversos e o menor expoente int requer atenção aos limites numéricos."
  },
  "52": {
    "concepts": [
      "matrix",
      "backtracking",
      "set"
    ],
    "context": "As condições de ataque relacionam linha, coluna e duas diagonais."
  },
  "53": {
    "concepts": [
      "array",
      "subseq",
      "prefix",
      "dp"
    ],
    "context": "O resultado analisa somas de segmentos contíguos e não vazios."
  },
  "54": {
    "concepts": [
      "matrix",
      "index",
      "grid"
    ],
    "context": "É necessário acompanhar quais posições pertencem aos limites de uma camada da matriz."
  },
  "55": {
    "concepts": [
      "array",
      "index",
      "path"
    ],
    "context": "Cada índice representa uma posição de onde podem partir movimentos de comprimentos variados."
  },
  "56": {
    "concepts": [
      "interval",
      "array",
      "sortComparator"
    ],
    "context": "Intervalos que se tocam em uma extremidade compartilham um ponto e podem ser unidos."
  },
  "57": {
    "concepts": [
      "interval",
      "array",
      "sorted"
    ],
    "context": "O intervalo novo é comparado com uma coleção ordenada de intervalos previamente disjuntos."
  },
  "58": {
    "concepts": [
      "string",
      "char",
      "index"
    ],
    "context": "Espaços delimitam palavras; o tamanho do último trecho de letras é a informação procurada."
  },
  "61": {
    "concepts": [
      "linked",
      "refs",
      "index"
    ],
    "context": "Uma rotação reorganiza a cabeça e a cauda de uma sequência ligada."
  },
  "63": {
    "concepts": [
      "matrix",
      "grid",
      "dp",
      "path"
    ],
    "context": "Células bloqueadas não podem pertencer a um caminho, inclusive início e destino."
  },
  "64": {
    "concepts": [
      "matrix",
      "grid",
      "dp",
      "path"
    ],
    "context": "Os movimentos permitidos criam caminhos sem retorno entre começo e fim; cada célula tem um custo."
  },
  "66": {
    "concepts": [
      "array",
      "digits",
      "intmath"
    ],
    "context": "O número está distribuído entre dígitos separados, e um transporte pode aumentar a quantidade de posições."
  },
  "67": {
    "concepts": [
      "string",
      "digits",
      "intmath"
    ],
    "context": "A soma trabalha em base dois, com transporte de um bit para o próximo."
  },
  "68": {
    "concepts": [
      "string",
      "list",
      "intmath"
    ],
    "context": "Cada linha precisa ocupar uma largura específica; os espaços fazem parte da saída."
  },
  "69": {
    "concepts": [
      "math",
      "intmath",
      "binarySearch"
    ],
    "context": "A raiz inteira é arredondada para baixo e testar um quadrado grande pode causar overflow."
  },
  "70": {
    "concepts": [
      "dp",
      "recursion",
      "combination"
    ],
    "context": "Distintas ordens de passos de 1 e 2 contam como maneiras diferentes."
  },
  "71": {
    "concepts": [
      "string",
      "stack",
      "list"
    ],
    "context": "Um caminho absoluto é composto por nomes de diretórios, separadores e componentes especiais."
  },
  "72": {
    "concepts": [
      "string",
      "dp",
      "index"
    ],
    "context": "A distância mede o menor número de alterações unitárias entre duas sequências de caracteres."
  },
  "73": {
    "concepts": [
      "matrix",
      "inPlace",
      "grid"
    ],
    "context": "Os zeros já existentes na matriz e os zeros criados posteriormente têm papéis diferentes."
  },
  "74": {
    "concepts": [
      "matrix",
      "sorted",
      "binarySearch"
    ],
    "context": "A ordenação existe tanto dentro das linhas quanto na relação entre linhas consecutivas."
  },
  "76": {
    "concepts": [
      "string",
      "window",
      "frequency",
      "map"
    ],
    "context": "A janela pode conter caracteres extras, mas deve cobrir todas as ocorrências exigidas pelo alvo."
  },
  "77": {
    "concepts": [
      "combination",
      "list",
      "backtracking"
    ],
    "context": "A ordem dos elementos escolhidos não diferencia dois conjuntos de mesmo tamanho."
  },
  "79": {
    "concepts": [
      "matrix",
      "grid",
      "backtracking",
      "visited"
    ],
    "context": "Cada palavra é um caminho de posições distintas sobre a matriz, na ordem correta."
  },
  "80": {
    "concepts": [
      "array",
      "sorted",
      "inPlace"
    ],
    "context": "O tamanho lógico do prefixo válido depende da quantidade de repetições autorizadas."
  },
  "82": {
    "concepts": [
      "linked",
      "sorted",
      "frequency"
    ],
    "context": "Em vez de manter uma ocorrência, elimine qualquer valor que tenha aparecido mais de uma vez."
  },
  "86": {
    "concepts": [
      "linked",
      "refs",
      "sorted"
    ],
    "context": "Os nós são separados pela comparação com x sem perder a ordem relativa dentro dos grupos."
  },
  "88": {
    "concepts": [
      "array",
      "sorted",
      "inPlace",
      "complexity"
    ],
    "context": "O primeiro array contém uma área reservada além dos valores válidos; o segundo fornece os valores restantes."
  },
  "92": {
    "concepts": [
      "linked",
      "refs",
      "index"
    ],
    "context": "A numeração do trecho começa em um; a cabeça pode mudar quando o trecho começa nela."
  },
  "97": {
    "concepts": [
      "string",
      "dp",
      "index"
    ],
    "context": "Cada origem conserva sua ordem interna; a saída intercala caracteres de ambas."
  },
  "98": {
    "concepts": [
      "bst",
      "tree",
      "recursion"
    ],
    "context": "Uma condição local entre pai e filho pode não ser suficiente para toda a subárvore."
  },
  "100": {
    "concepts": [
      "tree",
      "refs",
      "traversal"
    ],
    "context": "A igualdade depende tanto dos valores quanto das posições de filhos nulos."
  },
  "101": {
    "concepts": [
      "tree",
      "recursion",
      "traversal"
    ],
    "context": "Uma comparação espelhada relaciona lados opostos de duas subárvores."
  },
  "102": {
    "concepts": [
      "tree",
      "queue",
      "traversal"
    ],
    "context": "Cada lista interna representa uma profundidade, com os nós na ordem horizontal."
  },
  "103": {
    "concepts": [
      "tree",
      "deque",
      "traversal"
    ],
    "context": "A ordem horizontal alterna de um nível para o seguinte; o agrupamento por profundidade permanece."
  },
  "104": {
    "concepts": [
      "tree",
      "recursion",
      "balanced"
    ],
    "context": "A profundidade pedida considera os caminhos completos da raiz a uma folha."
  },
  "105": {
    "concepts": [
      "tree",
      "traversal",
      "recursion"
    ],
    "context": "Os dois percursos contêm os mesmos valores em ordens distintas; a saída é uma estrutura de nós."
  },
  "106": {
    "concepts": [
      "tree",
      "traversal",
      "recursion"
    ],
    "context": "A pós-ordem coloca a raiz depois das subárvores, enquanto a ordem a posiciona entre elas."
  },
  "108": {
    "concepts": [
      "array",
      "bst",
      "balanced",
      "divide"
    ],
    "context": "Uma árvore válida precisa conservar os valores ordenados e limitar a diferença de alturas."
  },
  "112": {
    "concepts": [
      "tree",
      "path",
      "recursion"
    ],
    "context": "Um caminho válido deve acabar em folha; a soma não pode parar num nó intermediário."
  },
  "114": {
    "concepts": [
      "tree",
      "traversal",
      "linked",
      "refs"
    ],
    "context": "A árvore será representada por uma cadeia de referências right na ordem de visita especificada."
  },
  "117": {
    "concepts": [
      "tree",
      "queue",
      "refs"
    ],
    "context": "Além dos filhos, cada nó possui a referência next para outro nó do mesmo nível."
  },
  "120": {
    "concepts": [
      "list",
      "matrix",
      "dp",
      "path"
    ],
    "context": "Cada linha tem uma posição a mais e os movimentos descem para duas colunas possíveis."
  },
  "121": {
    "concepts": [
      "array",
      "index",
      "math"
    ],
    "context": "A posição representa o dia e a diferença de preços só conta quando a venda ocorre após a compra."
  },
  "122": {
    "concepts": [
      "array",
      "state",
      "math"
    ],
    "context": "Diferencie o estado de possuir ou não uma ação e o lucro de cada transação completa."
  },
  "123": {
    "concepts": [
      "array",
      "dp",
      "state"
    ],
    "context": "É preciso distinguir transações concluídas, preços cronológicos e uma eventual ação em posse."
  },
  "124": {
    "concepts": [
      "tree",
      "path",
      "math"
    ],
    "context": "Um caminho pode unir ramos sem iniciar na raiz, mas não pode repetir nós."
  },
  "125": {
    "concepts": [
      "string",
      "char",
      "twoPointers"
    ],
    "context": "A comparação ocorre depois de excluir caracteres que não são alfanuméricos e normalizar maiúsculas."
  },
  "127": {
    "concepts": [
      "string",
      "graph",
      "bfs",
      "set"
    ],
    "context": "As palavras podem ser conectadas quando diferem em uma letra e o dicionário restringe os estados válidos."
  },
  "128": {
    "concepts": [
      "array",
      "set",
      "sorted"
    ],
    "context": "Consecutividade numérica não significa que os elementos estejam em posições consecutivas."
  },
  "129": {
    "concepts": [
      "tree",
      "digits",
      "path"
    ],
    "context": "Cada caminho completo forma um inteiro decimal a partir dos valores dos nós."
  },
  "130": {
    "concepts": [
      "matrix",
      "grid",
      "graph",
      "visited"
    ],
    "context": "As regiões conectadas à borda têm uma condição de preservação diferente das internas."
  },
  "133": {
    "concepts": [
      "graph",
      "refs",
      "map",
      "visited"
    ],
    "context": "A cópia precisa manter a adjacência e não compartilhar nenhum objeto com o grafo original."
  },
  "134": {
    "concepts": [
      "array",
      "index",
      "prefix"
    ],
    "context": "As estações formam um ciclo e cada trecho altera o saldo de combustível."
  },
  "135": {
    "concepts": [
      "array",
      "index",
      "math"
    ],
    "context": "Avaliações de vizinhos impõem comparações entre quantidades de doces, não quantidades fixas."
  },
  "136": {
    "concepts": [
      "array",
      "frequency",
      "bit"
    ],
    "context": "A frequência prometida distingue um único número de todos os demais, que estão duplicados."
  },
  "137": {
    "concepts": [
      "array",
      "frequency",
      "bit"
    ],
    "context": "A repetição tripla e a única exceção valem inclusive para números negativos."
  },
  "138": {
    "concepts": [
      "linked",
      "refs",
      "map"
    ],
    "context": "Uma cópia profunda preserva as relações entre objetos novos, inclusive ligações random."
  },
  "139": {
    "concepts": [
      "string",
      "set",
      "dp",
      "subseq"
    ],
    "context": "As palavras precisam cobrir a string inteira por segmentos contíguos do dicionário."
  },
  "141": {
    "concepts": [
      "linked",
      "refs",
      "visited"
    ],
    "context": "Um ciclo significa retornar ao mesmo objeto por next; valores iguais em objetos diferentes não bastam."
  },
  "146": {
    "concepts": [
      "map",
      "doubly",
      "state",
      "designSerialization"
    ],
    "context": "A chave acessa um valor, mas o cache também mantém informação sobre qual chave foi usada mais recentemente."
  },
  "148": {
    "concepts": [
      "linked",
      "sorted",
      "divide",
      "complexity"
    ],
    "context": "Ordenar nós envolve reorganizar referências e levar em conta o tempo e a memória."
  },
  "149": {
    "concepts": [
      "array",
      "geometry",
      "map",
      "intmath"
    ],
    "context": "A direção da reta é determinada por diferenças entre coordenadas, inclusive retas verticais."
  },
  "150": {
    "concepts": [
      "stack",
      "rpn",
      "intmath"
    ],
    "context": "Os tokens são operandos ou operadores, e a ordem dos dois operandos importa em subtração e divisão."
  },
  "151": {
    "concepts": [
      "string",
      "list",
      "char"
    ],
    "context": "A ordem entre palavras é diferente da ordem dos caracteres de uma palavra; espaços extras não fazem parte do resultado."
  },
  "153": {
    "concepts": [
      "array",
      "sorted",
      "binarySearch"
    ],
    "context": "O menor valor está na sequência rotacionada atual, não em uma nova cópia ordenada."
  },
  "155": {
    "concepts": [
      "stack",
      "state",
      "designSerialization"
    ],
    "context": "O estado não envolve apenas o elemento do topo, mas também informações sobre o conjunto atual de elementos."
  },
  "162": {
    "concepts": [
      "array",
      "index",
      "binarySearch"
    ],
    "context": "Picos são definidos por comparações locais, inclusive os limites imaginários nas extremidades."
  },
  "167": {
    "concepts": [
      "array",
      "sorted",
      "twoPointers",
      "index"
    ],
    "context": "O problema usa posições numeradas a partir de 1 e valores previamente ordenados."
  },
  "169": {
    "concepts": [
      "array",
      "frequency",
      "map"
    ],
    "context": "A frequência majoritária é maior que metade da entrada; não é simplesmente a maior frequência entre valores."
  },
  "172": {
    "concepts": [
      "intmath",
      "digits",
      "math"
    ],
    "context": "O fatorial multiplica os inteiros de 1 até n; zeros finais vêm de fatores de 10."
  },
  "173": {
    "concepts": [
      "bst",
      "traversal",
      "stack",
      "state",
      "designSerialization"
    ],
    "context": "O iterador representa uma posição lógica entre os valores da BST e mantém estado entre chamadas."
  },
  "188": {
    "concepts": [
      "array",
      "dp",
      "state"
    ],
    "context": "O limite de transações é parte do estado; comprar e vender compõem uma única transação."
  },
  "189": {
    "concepts": [
      "array",
      "index",
      "inPlace"
    ],
    "context": "A rotação é circular: índices podem ultrapassar o fim e voltar ao início."
  },
  "190": {
    "concepts": [
      "bit",
      "intmath",
      "index"
    ],
    "context": "São 32 posições binárias; a inversão é da posição de cada bit, não dos dígitos decimais."
  },
  "191": {
    "concepts": [
      "bit",
      "bitcount",
      "intmath"
    ],
    "context": "A quantidade de bits ligados depende da representação binária do inteiro."
  },
  "198": {
    "concepts": [
      "array",
      "dp",
      "state"
    ],
    "context": "A escolha de uma posição impede a escolha de sua vizinha imediata."
  },
  "199": {
    "concepts": [
      "tree",
      "traversal",
      "queue"
    ],
    "context": "O lado direito é uma perspectiva por nível, e não necessariamente uma cadeia de filhos direitos."
  },
  "200": {
    "concepts": [
      "matrix",
      "grid",
      "graph",
      "visited"
    ],
    "context": "Cada ilha é um componente conectado apenas por movimentos ortogonais."
  },
  "201": {
    "concepts": [
      "bit",
      "intmath",
      "interval"
    ],
    "context": "O intervalo pode conter bilhões de números; cada bit depende de todos os inteiros inclusos."
  },
  "202": {
    "concepts": [
      "digits",
      "set",
      "intmath"
    ],
    "context": "A transformação repetida pode revisitar números; isso caracteriza um ciclo."
  },
  "205": {
    "concepts": [
      "string",
      "map",
      "set"
    ],
    "context": "O mapeamento consistente de letras deve funcionar nos dois sentidos, sem colisões."
  },
  "207": {
    "concepts": [
      "graph",
      "topology",
      "visited"
    ],
    "context": "Os cursos são vértices e os pré-requisitos são ligações direcionadas."
  },
  "208": {
    "concepts": [
      "trie",
      "string",
      "state",
      "designSerialization"
    ],
    "context": "Uma palavra completa e um prefixo encontrado na árvore não são a mesma consulta."
  },
  "209": {
    "concepts": [
      "array",
      "window",
      "prefix"
    ],
    "context": "O subarray precisa ser contíguo; o comprimento é distinto da soma dos elementos."
  },
  "210": {
    "concepts": [
      "graph",
      "topology",
      "queue"
    ],
    "context": "A saída precisa apresentar uma ordem completa que respeite todas as dependências."
  },
  "211": {
    "concepts": [
      "trie",
      "string",
      "recursion",
      "state",
      "designSerialization"
    ],
    "context": "O ponto representa uma letra qualquer e pode corresponder a vários ramos em uma busca."
  },
  "212": {
    "concepts": [
      "matrix",
      "grid",
      "trie",
      "backtracking"
    ],
    "context": "As palavras são procuradas sobre uma grade; usar uma célula não a torna disponível de novo no mesmo caminho."
  },
  "215": {
    "concepts": [
      "array",
      "heap",
      "priority"
    ],
    "context": "O k-ésimo maior é uma posição da ordenação completa, contando também valores repetidos."
  },
  "217": {
    "concepts": [
      "array",
      "set",
      "frequency"
    ],
    "context": "Uma duplicata significa duas posições com o mesmo valor, não dois objetos de referência iguais."
  },
  "219": {
    "concepts": [
      "array",
      "map",
      "index"
    ],
    "context": "A condição exige igualdade de valores e distância limitada entre posições distintas."
  },
  "221": {
    "concepts": [
      "matrix",
      "grid",
      "dp"
    ],
    "context": "O resultado mede a área de um quadrado contíguo, não apenas a contagem global de células 1."
  },
  "222": {
    "concepts": [
      "tree",
      "balanced",
      "complexity"
    ],
    "context": "Uma árvore completa tem os níveis superiores cheios e preenche o último da esquerda para a direita."
  },
  "224": {
    "concepts": [
      "string",
      "rpn",
      "stack",
      "intmath"
    ],
    "context": "Parênteses, sinais unários e números com vários dígitos precisam ser reconhecidos corretamente."
  },
  "226": {
    "concepts": [
      "tree",
      "refs",
      "recursion"
    ],
    "context": "Trocar os filhos de um nó também afeta toda a estrutura abaixo dele."
  },
  "228": {
    "concepts": [
      "array",
      "sorted",
      "interval"
    ],
    "context": "O array organizado permite distinguir blocos de valores consecutivos de lacunas."
  },
  "230": {
    "concepts": [
      "bst",
      "traversal",
      "index"
    ],
    "context": "O retorno é o valor na posição k quando os valores são ordenados."
  },
  "236": {
    "concepts": [
      "tree",
      "refs",
      "path"
    ],
    "context": "Ancestral é um nó que pertence ao caminho da raiz ao nó procurado, inclusive o próprio nó."
  },
  "238": {
    "concepts": [
      "array",
      "prefix",
      "intmath"
    ],
    "context": "O produto associado a um índice exclui o valor dessa posição; zeros e sinais obedecem às regras da multiplicação."
  },
  "242": {
    "concepts": [
      "string",
      "frequency",
      "map"
    ],
    "context": "As letras precisam ter contagens iguais, mesmo quando aparecem em ordens diferentes."
  },
  "274": {
    "concepts": [
      "array",
      "frequency",
      "sorted"
    ],
    "context": "O número de citações e a quantidade de artigos são grandezas diferentes."
  },
  "289": {
    "concepts": [
      "matrix",
      "grid",
      "inPlace"
    ],
    "context": "O estado de todos os vizinhos deve ser considerado simultaneamente, inclusive diagonais."
  },
  "290": {
    "concepts": [
      "string",
      "map",
      "set"
    ],
    "context": "Cada símbolo representa uma palavra inteira e não apenas seu primeiro caractere."
  },
  "295": {
    "concepts": [
      "heap",
      "median",
      "state",
      "designSerialization"
    ],
    "context": "O conjunto de valores cresce por inserções; cada consulta considera todos os valores já recebidos."
  },
  "300": {
    "concepts": [
      "array",
      "subseq",
      "dp"
    ],
    "context": "A subsequência preserva a ordem dos índices e cresce estritamente em valor."
  },
  "322": {
    "concepts": [
      "array",
      "dp",
      "intmath"
    ],
    "context": "As moedas de cada denominação estão disponíveis sem limite, e o objetivo é uma contagem mínima."
  },
  "373": {
    "concepts": [
      "array",
      "sorted",
      "heap",
      "priority"
    ],
    "context": "Pares são formados por uma posição de cada array e classificados pela soma, inclusive empates."
  },
  "380": {
    "concepts": [
      "set",
      "map",
      "list",
      "random",
      "state",
      "designSerialization"
    ],
    "context": "A coleção não aceita repetição, mas precisa permitir consultas aleatórias uniformes e mudanças persistentes."
  },
  "383": {
    "concepts": [
      "string",
      "frequency",
      "map"
    ],
    "context": "Cada caractere disponível pode ser consumido somente uma vez."
  },
  "392": {
    "concepts": [
      "string",
      "subseq",
      "index"
    ],
    "context": "A ordem dos caracteres precisa permanecer, mas as posições selecionadas não precisam ser consecutivas."
  },
  "399": {
    "concepts": [
      "graph",
      "map",
      "math",
      "path"
    ],
    "context": "Relações de divisão podem ser vistas como arestas ponderadas entre variáveis, com inversos e produtos."
  },
  "427": {
    "concepts": [
      "matrix",
      "quad",
      "divide"
    ],
    "context": "Cada nó representa uma região quadrada e os quadrantes têm uma ordem definida."
  },
  "433": {
    "concepts": [
      "string",
      "graph",
      "bfs",
      "set"
    ],
    "context": "Cada gene válido é um estado, e uma mutação conecta estados que diferem em uma posição."
  },
  "452": {
    "concepts": [
      "interval",
      "sortComparator",
      "geometry"
    ],
    "context": "Uma coordenada pode pertencer a vários intervalos ao mesmo tempo."
  },
  "502": {
    "concepts": [
      "array",
      "heap",
      "priority",
      "state"
    ],
    "context": "Cada projeto tem requisito de capital e lucro, e o capital disponível muda após a conclusão."
  },
  "530": {
    "concepts": [
      "bst",
      "traversal",
      "math"
    ],
    "context": "O objetivo compara valores de nós distintos, mesmo que não sejam vizinhos na estrutura."
  },
  "637": {
    "concepts": [
      "tree",
      "queue",
      "math"
    ],
    "context": "A média de cada nível utiliza todos os seus nós e pode resultar em uma fração."
  },
  "704": {
    "concepts": [
      "array",
      "sorted",
      "binarySearch"
    ],
    "context": "O array ordenado permite reduzir o intervalo de busca e devolver o índice real do alvo."
  },
  "909": {
    "concepts": [
      "matrix",
      "graph",
      "bfs",
      "path"
    ],
    "context": "As casas do tabuleiro representam estados numerados; um movimento pode incluir um teleporte."
  },
  "918": {
    "concepts": [
      "array",
      "subseq",
      "dp",
      "index"
    ],
    "context": "O array circular liga última e primeira posições, sem permitir reutilização de índices."
  }
}
