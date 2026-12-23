// server/interview-statements.js
export const interviewStatements = {
  "1": {
    "statement": "Dado numbers e target, encontre dois índices distintos cujo conteúdo soma exatamente target. Retorne os índices em base zero em qualquer ordem. Há exatamente um par válido; não reutilize a mesma posição, mesmo quando os dois números são iguais. No teste desta plataforma, devolva o menor índice primeiro para coincidir com a saída esperada.",
    "constraints": "2 ≤ numbers.length ≤ 10⁴; -10⁹ ≤ numbers[i], target ≤ 10⁹. Desafio adicional: melhor que O(n²).",
    "example": "[2,7,11,15], target = 9 → [0,1]."
  },
  "2": {
    "statement": "As listas first e second representam inteiros não negativos: cada nó guarda um dígito, e o dígito menos significativo vem primeiro. Some os inteiros e retorne uma lista nova no mesmo formato, propagando transportes. As listas não possuem zeros à esquerda na representação numérica, exceto o próprio zero.",
    "constraints": "1 ≤ tamanho de cada lista ≤ 100; 0 ≤ val ≤ 9.",
    "example": "[2,4,3] + [5,6,4] → [7,0,8], pois 342 + 465 = 807."
  },
  "3": {
    "statement": "Encontre o comprimento da maior substring de text em que nenhum caractere se repete. Uma substring é contígua: não se pode ignorar caracteres intermediários. Retorne apenas o comprimento; a string vazia tem resposta zero.",
    "constraints": "0 ≤ text.length ≤ 50.000; letras, dígitos, símbolos e espaços.",
    "example": "\"abcabcbb\" → 3; \"abc\" é um trecho máximo sem repetição."
  },
  "4": {
    "statement": "Receba dois arrays ordenados first e second. Imagine a união de todos os elementos, com repetições. A mediana é o elemento central quando o total é ímpar, ou a média dos dois centrais quando é par. Retorne um double e desenvolva uma solução de tempo logarítmico no comprimento combinado, sem exigir materializar a união inteira.",
    "constraints": "0 ≤ m,n ≤ 1000; 1 ≤ m+n ≤ 2000; -10⁶ ≤ valores ≤ 10⁶; O(log(m+n)).",
    "example": "[1,2] e [3,4] → 2.5, média de 2 e 3."
  },
  "5": {
    "statement": "Encontre uma substring contígua de text que seja palíndroma e tenha o comprimento máximo possível. Retorne a substring, não seu comprimento. Se existirem múltiplas de mesmo comprimento máximo, qualquer uma é válida; diferencie caracteres maiúsculos e minúsculos.",
    "constraints": "1 ≤ text.length ≤ 1000; dígitos e letras inglesas.",
    "example": "\"babad\" → \"bab\" ou \"aba\"; \"cbbd\" → \"bb\"."
  },
  "6": {
    "statement": "Distribua os caracteres de text em rowCount linhas, descendo da primeira à última e depois subindo diagonalmente, repetindo o caminho até acabar a string. Leia as linhas de cima para baixo, da esquerda para a direita, concatenando os caracteres sem espaços adicionados.",
    "constraints": "1 ≤ text.length, rowCount ≤ 1000; letras inglesas, vírgula e ponto.",
    "example": "\"ABCDE\", 3 → \"AEBDC\": linhas AE, BD e C."
  },
  "9": {
    "statement": "Determine se os dígitos decimais de um inteiro lidos de frente para trás formam a mesma sequência lida de trás para frente. Números negativos não são palíndromos, pois o sinal não aparece no final. Zeros iniciais não fazem parte da representação.",
    "constraints": "-2³¹ ≤ number ≤ 2³¹-1. Desafio adicional: resolver sem converter em string.",
    "example": "121 → true; -121 → false; 10 → false."
  },
  "11": {
    "statement": "Cada posição i do array de alturas define uma linha vertical entre (i,0) e (i,height[i]). Escolha duas linhas que formem com o eixo horizontal um recipiente de maior área. A capacidade é a distância entre os índices multiplicada pela menor das duas alturas; não incline o recipiente.",
    "constraints": "2 ≤ n ≤ 10⁵; 0 ≤ height[i] ≤ 10⁴.",
    "example": "[1,8,6,2,5,4,8,3,7] → 49, com os índices 1 e 8: 7 × 7."
  },
  "12": {
    "statement": "Represente um inteiro positivo usando algarismos romanos I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Use a forma canônica com IV, IX, XL, XC, CD e CM quando a posição decimal exigir subtração. Não use quatro símbolos iguais seguidos nem pares subtrativos arbitrários.",
    "constraints": "1 ≤ number ≤ 3999.",
    "example": "58 → LVIII (50 + 5 + 3); 1994 → MCMXCIV."
  },
  "13": {
    "statement": "Converta um numeral romano válido em um inteiro decimal. Os símbolos I,V,X,L,C,D,M representam 1,5,10,50,100,500,1000. A notação subtrativa usa IV, IX, XL, XC, CD e CM; por exemplo, IV vale 4. Some os componentes respeitando essa regra.",
    "constraints": "1 ≤ roman.length ≤ 15; só símbolos romanos válidos; valor entre 1 e 3999.",
    "example": "MCMXCIV → 1994: 1000 + 900 + 90 + 4."
  },
  "14": {
    "statement": "Encontre a maior string que aparece no início de todas as palavras de words. Compare a partir do primeiro caractere, sem permitir saltos e respeitando a ordem e caixa. Se nenhuma letra inicial for comum, devolva string vazia. Uma palavra vazia torna o prefixo comum vazio.",
    "constraints": "1 ≤ words.length ≤ 200; 0 ≤ words[i].length ≤ 200; letras minúsculas inglesas.",
    "example": "[\"flower\",\"flow\",\"flight\"] → \"fl\": a terceira letra já diverge."
  },
  "15": {
    "statement": "Encontre todos os trios de valores de numbers cuja soma seja zero, usando três índices distintos. Cada combinação de valores deve aparecer somente uma vez, mesmo quando há diferentes escolhas de índices equivalentes. A ordem da lista externa e de cada trio é irrelevante.",
    "constraints": "3 ≤ numbers.length ≤ 3000; -10⁵ ≤ numbers[i] ≤ 10⁵.",
    "example": "[-1,0,1,2,-1,-4] → [[-1,-1,2],[-1,0,1]]."
  },
  "17": {
    "statement": "Associe dígitos de telefone às letras: 2=abc, 3=def, 4=ghi, 5=jkl, 6=mno, 7=pqrs, 8=tuv, 9=wxyz. Gere todas as strings que escolhem exatamente uma letra para cada dígito mantendo sua ordem. A ordem dos resultados é livre; entrada vazia gera lista vazia nesta versão.",
    "constraints": "No problema oficial atual, 1 ≤ digits.length ≤ 4; apenas dígitos de 2 a 9. O editor também testa a entrada vazia.",
    "example": "\"23\" → [\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]."
  },
  "19": {
    "statement": "Remova o nó que está a position posições do fim da lista. A contagem começa em 1 no último nó e avança em direção à cabeça. Retorne head atualizado; se o único nó for removido, retorne null.",
    "constraints": "1 ≤ n ≤ 30; 0 ≤ val ≤ 100; 1 ≤ position ≤ n. Desafio adicional: uma passagem.",
    "example": "[1,2,3,4,5], position = 2 → [1,2,3,5]."
  },
  "20": {
    "statement": "Verifique se uma string de parênteses, colchetes e chaves está bem formada. Cada símbolo de abertura precisa de um fechamento do mesmo tipo, na ordem correta de aninhamento. Nenhum símbolo de fechamento pode aparecer sem uma abertura correspondente.",
    "constraints": "1 ≤ comprimento ≤ 10⁴; apenas os seis símbolos de abertura/fechamento.",
    "example": "\"([])\" → true; \"([)]\" → false porque os fechamentos se cruzam."
  },
  "21": {
    "statement": "Receba duas listas simplesmente encadeadas ordenadas de forma não decrescente. Combine-as em uma única lista ordenada que contenha todos os nós, inclusive duplicatas, reconectando os nós existentes. Retorne a cabeça da lista resultante; ambas podem estar vazias.",
    "constraints": "0 ≤ tamanho de cada lista ≤ 50; -100 ≤ val ≤ 100; entradas ordenadas.",
    "example": "[1,2,4] e [1,3,4] → [1,1,2,3,4,4]."
  },
  "22": {
    "statement": "Gere todas as strings de comprimento 2×pairs com pairs símbolos '(' e pairs símbolos ')'. A string precisa estar balanceada: todo prefixo contém pelo menos tantas aberturas quanto fechamentos, e o total de cada símbolo é igual. Não inclua resultados repetidos.",
    "constraints": "1 ≤ pairs ≤ 8.",
    "example": "pairs=3 → [\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]."
  },
  "23": {
    "statement": "Receba um array lists com k listas simplesmente encadeadas, todas ordenadas de forma não decrescente. Una seus elementos em uma única lista na mesma ordem numérica, preservando repetições. Algumas listas podem estar vazias; se todos estiverem vazios, retorne null.",
    "constraints": "0 ≤ k ≤ 10⁴; cada lista tem até 500 nós; no total até 10⁴ nós; -10⁴ ≤ val ≤ 10⁴.",
    "example": "[[1,4,5],[1,3,4],[2,6]] → [1,1,2,3,4,4,5,6]."
  },
  "25": {
    "statement": "Divida a lista em grupos consecutivos de groupSize nós, a partir de head. Inverta a posição dos nós de cada grupo completo, mantendo o último grupo intacto se não tiver elementos suficientes. Não altere o campo val para simular a inversão; modifique apenas as ligações e retorne a nova cabeça.",
    "constraints": "1 ≤ groupSize ≤ n ≤ 5000; 0 ≤ val ≤ 1000. Desafio adicional: O(1) de espaço extra.",
    "example": "[1,2,3,4,5], groupSize = 2 → [2,1,4,3,5]; o nó 5 sobra."
  },
  "26": {
    "statement": "Receba um array em ordem não decrescente. Faça uma compactação no próprio array para que as primeiras k posições contenham cada valor distinto exatamente uma vez, mantendo a ordem original. Retorne k; os elementos restantes não importam.",
    "constraints": "1 ≤ numbers.length ≤ 30.000; -100 ≤ numbers[i] ≤ 100; array ordenado.",
    "example": "[1,1,2] → k = 2, prefixo [1,2]. O segundo 1 desaparece do prefixo."
  },
  "27": {
    "statement": "Receba numbers e um valor value. Remova todas as ocorrências desse valor sem criar um array de resultado. Retorne k, o número de elementos diferentes de value, e coloque esses elementos nas primeiras k posições de numbers; a ordem pode mudar. As posições depois desse prefixo não serão avaliadas.",
    "constraints": "0 ≤ numbers.length ≤ 100; 0 ≤ numbers[i] ≤ 50; 0 ≤ value ≤ 100.",
    "example": "numbers = [3,2,2,3], value = 3 → k = 2, prefixo [2,2]. Se todos os valores forem removidos, k = 0."
  },
  "28": {
    "statement": "Receba text e pattern. Localize a primeira sequência contígua de caracteres de text exatamente igual a pattern. Retorne seu índice inicial, começando em zero; se não houver ocorrência, retorne -1.",
    "constraints": "1 ≤ text.length, pattern.length ≤ 10⁴; letras minúsculas inglesas.",
    "example": "text = \"sadbutsad\", pattern = \"sad\" → 0: a primeira ocorrência começa no início."
  },
  "30": {
    "statement": "Todas as palavras de words têm o mesmo comprimento. Procure em text todas as posições nas quais começa um trecho formado pela concatenação de cada ocorrência de words exatamente uma vez, em qualquer ordem, sem separadores. Palavras repetidas devem ser usadas com a multiplicidade dada. Retorne todos os índices iniciais em base zero, em qualquer ordem.",
    "constraints": "1 ≤ text.length ≤ 10⁴; 1 ≤ words.length ≤ 5000; 1 ≤ words[i].length ≤ 30; letras minúsculas.",
    "example": "text = \"barfoothefoobarman\", words = [\"foo\",\"bar\"] → [0,9], correspondentes a barfoo e foobar."
  },
  "33": {
    "statement": "Um array estritamente crescente foi possivelmente rotacionado em um pivô desconhecido. Por exemplo, parte final pode ter sido movida para o começo mantendo a ordem dentro de cada trecho. Encontre o índice de target na disposição atual, ou -1 se ausente, com tempo O(log n).",
    "constraints": "1 ≤ numbers.length ≤ 5000; -10⁴ ≤ numbers[i], target ≤ 10⁴; valores distintos.",
    "example": "[4,5,6,7,0,1,2], target=0 → 4; target=3 → -1."
  },
  "34": {
    "statement": "O array está ordenado de forma não decrescente e pode conter duplicatas. Localize o menor e o maior índice nos quais target ocorre e retorne [primeiro,último]. Quando não estiver presente, retorne [-1,-1]. Não faça uma busca linear para descobrir todo o intervalo.",
    "constraints": "0 ≤ numbers.length ≤ 10⁵; -10⁹ ≤ numbers[i], target ≤ 10⁹; tempo O(log n).",
    "example": "[5,7,7,8,8,10], target=8 → [3,4]."
  },
  "35": {
    "statement": "Um array está ordenado de forma estritamente crescente. Se target estiver presente, retorne seu índice em base zero. Caso contrário, devolva o índice em que a inserção de target manteria a ordem, incluindo 0 se vier antes de todos e n se vier depois de todos.",
    "constraints": "1 ≤ numbers.length ≤ 10⁴; -10⁴ ≤ numbers[i], target ≤ 10⁴; tempo O(log n).",
    "example": "[1,3,5,6], target=2 → 1; target=5 → 2."
  },
  "36": {
    "statement": "Valide apenas as células preenchidas de um tabuleiro de Sudoku 9×9. Cada dígito de 1 a 9 pode aparecer no máximo uma vez por linha, coluna e região 3×3. O ponto representa uma posição vazia. Não é necessário resolver o Sudoku nem garantir que exista solução.",
    "constraints": "board tem 9 linhas e 9 colunas; células são '1' a '9' ou '.'.",
    "example": "Uma linha começando com \"55.......\" torna o tabuleiro inválido, ainda que todas as outras posições estejam vazias."
  },
  "39": {
    "statement": "Receba candidatos positivos distintos e target. Encontre todas as combinações de candidatos cuja soma seja exatamente target. Cada candidato pode ocorrer quantas vezes forem necessárias na mesma combinação. Duas combinações com as mesmas frequências são equivalentes, independentemente da ordem; retorne cada uma apenas uma vez.",
    "constraints": "1 ≤ candidates.length ≤ 30; 2 ≤ candidates[i] ≤ 40; 1 ≤ target ≤ 40; candidatos distintos; número de soluções limitado pelo exercício.",
    "example": "[2,3,6,7], target=7 → [[2,2,3],[7]]."
  },
  "42": {
    "statement": "Uma sequência de barras verticais de largura 1 tem alturas heights[i]. Após chover, descubra quantas unidades de água ficam acumuladas entre as barras. Só fica água em uma posição se houver barreiras suficientes de ambos os lados; as extremidades não armazenam água.",
    "constraints": "1 ≤ heights.length ≤ 20.000; 0 ≤ heights[i] ≤ 10⁵.",
    "example": "[0,3,0,2,0,4] → 7: as posições internas acumulam 3, 1 e 3 unidades."
  },
  "45": {
    "statement": "Partindo do índice 0, cada movimento pode avançar de uma até numbers[i] posições sem sair do array. Encontre a quantidade mínima de movimentos para chegar ao índice final. A entrada garante que isso é possível; um array unitário requer zero movimentos.",
    "constraints": "1 ≤ numbers.length ≤ 10⁴; 0 ≤ numbers[i] ≤ 1000.",
    "example": "[2,3,1,1,4] → 2: salte do índice 0 ao 1 e depois ao 4."
  },
  "46": {
    "statement": "Receba um array de inteiros todos distintos. Gere todas as ordens possíveis que usam cada elemento exatamente uma vez. Cada permutação contém o mesmo número de elementos da entrada; a ordem das permutações retornadas é livre.",
    "constraints": "1 ≤ numbers.length ≤ 6; -10 ≤ numbers[i] ≤ 10; sem duplicatas.",
    "example": "[1,2,3] possui seis permutações, incluindo [1,2,3] e [3,2,1]."
  },
  "48": {
    "statement": "Gire a imagem representada por uma matriz quadrada 90 graus no sentido horário. O elemento da posição (linha,coluna) vai para (coluna,n-1-linha). Modifique a própria matriz: não aloque uma segunda matriz para guardar a rotação inteira.",
    "constraints": "1 ≤ n ≤ 20; -1000 ≤ matrix[i][j] ≤ 1000.",
    "example": "[[1,2],[3,4]] → [[3,1],[4,2]]."
  },
  "49": {
    "statement": "Separe words em grupos, de modo que duas strings pertençam ao mesmo grupo se e somente se tiverem os mesmos caracteres nas mesmas quantidades. Inclua todas as ocorrências de cada palavra da entrada, inclusive strings vazias. A ordem dos grupos e seus elementos não é exigida.",
    "constraints": "1 ≤ words.length ≤ 10⁴; 0 ≤ words[i].length ≤ 100; letras minúsculas.",
    "example": "[\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"] → [[\"eat\",\"tea\",\"ate\"],[\"tan\",\"nat\"],[\"bat\"]]."
  },
  "50": {
    "statement": "Calcule base elevado ao expoente inteiro exponent. Expoente zero tem resultado 1; expoentes negativos representam o inverso da potência positiva correspondente. Retorne um double com precisão adequada, inclusive para expoente negativo de grande magnitude.",
    "constraints": "-100 < base < 100; exponent inteiro de 32 bits; base não é zero quando exponent ≤ 0; -10⁴ ≤ resultado ≤ 10⁴.",
    "example": "base=2.0, exponent=-2 → 0.25; exponent=10 → 1024.0."
  },
  "52": {
    "statement": "Coloque size rainhas em um tabuleiro de xadrez size×size de modo que nenhuma rainha possa atacar outra. Isso exige no máximo uma por linha, coluna e cada diagonal nos dois sentidos. Conte as configurações diferentes; retorne somente a quantidade, e não os tabuleiros.",
    "constraints": "1 ≤ size ≤ 9.",
    "example": "size=4 → 2 configurações; size=1 → 1."
  },
  "53": {
    "statement": "Escolha um trecho contíguo e não vazio de numbers e calcule a soma de seus elementos. Entre todos os trechos possíveis, retorne a maior soma, não os índices. Valores negativos são permitidos; se todos forem negativos, ainda é obrigatório escolher pelo menos um.",
    "constraints": "1 ≤ numbers.length ≤ 10⁵; -10⁴ ≤ numbers[i] ≤ 10⁴.",
    "example": "[-2,1,-3,4,-1,2,1,-5,4] → 6, pelo trecho [4,-1,2,1]."
  },
  "54": {
    "statement": "Retorne cada elemento de uma matriz retangular exatamente uma vez, percorrendo o contorno no sentido horário: para a direita, para baixo, para a esquerda e para cima. Repita a espiral na região interior até visitar todas as posições, inclusive matrizes com uma única linha ou coluna.",
    "constraints": "1 ≤ linhas, colunas ≤ 10; -100 ≤ matrix[i][j] ≤ 100.",
    "example": "[[1,2,3],[4,5,6],[7,8,9]] → [1,2,3,6,9,8,7,4,5]."
  },
  "55": {
    "statement": "Você começa no índice 0 de numbers. O valor de uma posição é a distância máxima que pode avançar a partir dela; é possível escolher um salto menor. Determine se existe uma sequência que alcance o último índice. Um zero não permite avanço daquela posição.",
    "constraints": "1 ≤ numbers.length ≤ 10⁴; 0 ≤ numbers[i] ≤ 10⁵.",
    "example": "[3,2,1,0,4] → false: nenhum salto permite atravessar a posição de valor 0 e chegar ao fim."
  },
  "56": {
    "statement": "Cada par [start,end] representa um intervalo fechado. Una todos os intervalos sobrepostos, inclusive os que se tocam em uma extremidade, e retorne intervalos disjuntos que cubram exatamente a mesma união. A entrada não precisa estar ordenada.",
    "constraints": "1 ≤ intervals.length ≤ 10⁴; 0 ≤ start ≤ end ≤ 10⁴.",
    "example": "[[1,3],[2,6],[8,10]] → [[1,6],[8,10]]."
  },
  "57": {
    "statement": "Receba intervalos fechados, ordenados pelo início e sem sobreposição, e um intervalo novo. Insira-o na posição apropriada e una todas as interseções resultantes. O resultado permanece ordenado e disjunto. É válido criar um array de saída.",
    "constraints": "0 ≤ intervals.length ≤ 10⁴; extremidades entre 0 e 10⁵; start ≤ end.",
    "example": "intervals = [[1,3],[6,9]], newInterval = [2,5] → [[1,5],[6,9]]."
  },
  "58": {
    "statement": "Uma palavra é um trecho não vazio de caracteres diferentes de espaço. Receba text, que pode conter espaços iniciais, finais ou repetidos entre palavras, e devolva a quantidade de caracteres da última palavra, não a quantidade de palavras.",
    "constraints": "1 ≤ text.length ≤ 10⁴; letras inglesas e espaço; pelo menos uma palavra.",
    "example": "\"hello world  \" → 5: espaços finais não fazem parte de world."
  },
  "61": {
    "statement": "Rotacione a lista steps posições para a direita. A cada rotação, o último nó torna-se o primeiro, mantendo a ordem dos demais. Retorne a nova cabeça, evitando alterar os valores dos nós. Uma lista vazia permanece vazia.",
    "constraints": "0 ≤ n ≤ 500; -100 ≤ val ≤ 100; 0 ≤ steps ≤ 2×10⁹.",
    "example": "[0,1,2], steps = 4 → [2,0,1]: quatro rotações equivalem a uma."
  },
  "63": {
    "statement": "Conte os caminhos distintos entre o canto superior esquerdo e o inferior direito de uma grade com obstáculos. Uma célula 0 é livre; uma célula 1 é bloqueada e não pode ser visitada. Só são permitidos passos para baixo ou para a direita. Se início ou destino estiver bloqueado, retorne zero.",
    "constraints": "1 ≤ linhas, colunas ≤ 100; células 0 ou 1; resultado até 2×10⁹.",
    "example": "[[0,0,0],[0,1,0],[0,0,0]] → 2, contornando o centro por cima ou por baixo."
  },
  "64": {
    "statement": "Cada célula da grade retangular contém um inteiro não negativo. Parta do canto superior esquerdo e chegue ao canto inferior direito movendo apenas uma posição à direita ou para baixo. Minimize a soma dos valores de todas as células visitadas, incluindo início e destino.",
    "constraints": "1 ≤ linhas, colunas ≤ 200; 0 ≤ grid[i][j] ≤ 200.",
    "example": "[[1,3,1],[1,5,1],[4,2,1]] → 7 pela rota 1→3→1→1→1."
  },
  "66": {
    "statement": "digits contém os dígitos, do mais significativo ao menos significativo, de um inteiro não negativo. Incremente esse inteiro em uma unidade e devolva os dígitos resultantes na mesma ordem. Se todos os dígitos forem 9, o comprimento cresce em uma posição.",
    "constraints": "1 ≤ digits.length ≤ 100; 0 ≤ digits[i] ≤ 9; não há zeros iniciais desnecessários.",
    "example": "[9,9] → [1,0,0]; [1,2,3] → [1,2,4]."
  },
  "67": {
    "statement": "As duas strings representam inteiros não negativos em base 2, com os dígitos mais significativos primeiro. Some os valores e devolva a soma também em base 2, como string, sem zeros iniciais desnecessários. Os operandos podem ser maiores que os tipos numéricos primitivos.",
    "constraints": "1 ≤ first.length, second.length ≤ 10⁴; apenas '0' e '1'; sem zeros iniciais exceto \"0\".",
    "example": "\"1010\" + \"1011\" → \"10101\", isto é, 10 + 11 = 21 em decimal."
  },
  "68": {
    "statement": "Organize as palavras na ordem original em linhas de comprimento exatamente width. Coloque tantas palavras quanto couberem em cada linha com ao menos um espaço entre elas. Nas linhas intermediárias, distribua os espaços extras uniformemente entre os intervalos; quando não divisíveis, dê um espaço extra aos intervalos mais à esquerda. Em linhas de uma palavra e na última linha, alinhe à esquerda, usando um espaço entre as palavras e completando com espaços no fim.",
    "constraints": "1 ≤ words.length ≤ 300; 1 ≤ width ≤ 100; cada palavra tem comprimento de 1 a 20 e cabe na linha; sem espaços internos.",
    "example": "[\"This\",\"is\",\"a\",\"test\"], width = 10 → [\"This  is a\",\"test      \"]. Ambas as linhas têm 10 caracteres."
  },
  "69": {
    "statement": "Dado um inteiro não negativo, encontre o maior inteiro r tal que r² ≤ number. É o arredondamento para baixo da raiz quadrada real. Não utilize operações prontas de raiz ou exponenciação; cuidado para não exceder a faixa de int ao testar quadrados.",
    "constraints": "0 ≤ number ≤ 2³¹-1.",
    "example": "8 → 2, pois 2²≤8 e 3²>8."
  },
  "70": {
    "statement": "Uma escada possui steps degraus e você começa no chão. Cada movimento sobe exatamente um ou dois degraus. Conte as maneiras diferentes de chegar exatamente ao topo, considerando ordens diferentes de movimentos como maneiras diferentes.",
    "constraints": "1 ≤ steps ≤ 45.",
    "example": "steps=3 → 3: [1,1,1], [1,2], [2,1]."
  },
  "71": {
    "statement": "Normalize um caminho absoluto do sistema Unix. Separe por barras, ignore componentes vazios e \".\", e faça \"..\" voltar ao diretório anterior, sem ultrapassar a raiz. Nomes como \"...\" são componentes normais. O resultado começa por /, não contém barras consecutivas nem barra final, exceto a própria raiz.",
    "constraints": "1 ≤ path.length ≤ 3000; caminho absoluto válido, caracteres permitidos pelo exercício.",
    "example": "\"/a/./b/../../c/\" → \"/c\"."
  },
  "72": {
    "statement": "Transforme first em second utilizando operações de custo unitário: inserir um caractere, remover um caractere ou substituir um caractere por outro. Retorne o número mínimo de operações; não há operação de troca direta de dois caracteres adjacentes. Strings vazias são permitidas.",
    "constraints": "0 ≤ first.length, second.length ≤ 500; letras minúsculas.",
    "example": "\"horse\" → \"ros\" exige 3 operações: horse→rorse→rose→ros."
  },
  "73": {
    "statement": "Para cada posição que já contém zero na matriz de entrada, torne zero toda a linha e toda a coluna dessa posição. Os zeros introduzidos durante a transformação não devem provocar novas expansões. Altere a matriz recebida sem retornar outra.",
    "constraints": "1 ≤ linhas, colunas ≤ 200; valores inteiros de 32 bits. Desafio adicional: espaço auxiliar O(1).",
    "example": "[[1,2,3],[4,0,6],[7,8,9]] → [[1,0,3],[0,0,0],[7,0,9]]."
  },
  "74": {
    "statement": "A matriz retangular apresenta duas propriedades: cada linha está ordenada de forma não decrescente; o primeiro valor de cada linha é estritamente maior que o último valor da linha anterior. Determine se target está presente, devolvendo um booleano. A complexidade exigida é logarítmica no total de células.",
    "constraints": "1 ≤ linhas, colunas ≤ 100; -10⁴ ≤ valores e target ≤ 10⁴; O(log(m×n)).",
    "example": "[[1,3,5],[7,9,11]], target=9 → true."
  },
  "76": {
    "statement": "Encontre a menor substring contígua de text que contém todos os caracteres de target, inclusive repetições. A ordem dentro da janela não precisa coincidir com target; caracteres extras são permitidos. Se não existir uma janela válida, devolva \"\". A resposta mínima, quando existente, é única.",
    "constraints": "1 ≤ text.length, target.length ≤ 10⁵; letras inglesas maiúsculas e minúsculas. Desafio adicional: O(m+n).",
    "example": "text = \"ADOBECODEBANC\", target = \"ABC\" → \"BANC\"."
  },
  "77": {
    "statement": "Dados limit e count, enumere todos os conjuntos possíveis de count inteiros distintos escolhidos de 1 até limit, inclusive. A ordem interna da escolha não diferencia combinações; inclua cada conjunto uma vez, e a ordem da saída é livre.",
    "constraints": "1 ≤ count ≤ limit ≤ 20.",
    "example": "limit=4, count=2 → [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]."
  },
  "79": {
    "statement": "Receba uma grade de caracteres e uma palavra. Determine se existe um caminho que começa em qualquer célula e segue células vizinhas pelos quatro lados, formando os caracteres da palavra na ordem. A mesma célula não pode ser usada duas vezes nesse caminho. Diferencie letras maiúsculas e minúsculas.",
    "constraints": "1 ≤ linhas, colunas ≤ 6; 1 ≤ word.length ≤ 15; letras inglesas.",
    "example": "Em [\"ABCE\",\"SFCS\",\"ADEE\"], \"ABCCED\" → true e \"ABCB\" → false."
  },
  "80": {
    "statement": "Receba um array ordenado e elimine as ocorrências excedentes de cada valor, mantendo no máximo duas. Trabalhe no mesmo array, preserve a ordem relativa e retorne k, o comprimento da parte válida. O conteúdo após k não importa.",
    "constraints": "1 ≤ numbers.length ≤ 30.000; -10⁴ ≤ numbers[i] ≤ 10⁴; espaço auxiliar O(1).",
    "example": "[1,1,1,2,2,3] → k = 5, prefixo [1,1,2,2,3]."
  },
  "82": {
    "statement": "A lista de entrada está ordenada. Elimine todos os nós cujo valor aparece duas ou mais vezes, inclusive a primeira ocorrência. Apenas valores que apareciam exatamente uma vez devem permanecer na lista; retorne a nova cabeça.",
    "constraints": "0 ≤ n ≤ 300; -100 ≤ val ≤ 100; ordem não decrescente.",
    "example": "[1,2,3,3,4,4,5] → [1,2,5]."
  },
  "86": {
    "statement": "Reorganize a lista de modo que todos os nós com val menor que pivot venham antes dos nós com val maior ou igual. Dentro de cada um desses dois grupos, mantenha exatamente a ordem relativa original. Retorne a cabeça da lista reorganizada.",
    "constraints": "0 ≤ n ≤ 200; -100 ≤ val ≤ 100; -200 ≤ pivot ≤ 200.",
    "example": "[1,4,3,2,5,2], pivot = 3 → [1,2,2,4,3,5]."
  },
  "88": {
    "statement": "Os arrays first e second já estão em ordem não decrescente. first possui firstCount + secondCount posições: apenas as primeiras firstCount contêm dados válidos; as posições finais são reserva, mesmo que contenham zeros. second possui secondCount elementos válidos. Escreva a união ordenada dos dois conjuntos de dados diretamente em first, incluindo todas as repetições. Não retorne um novo array.",
    "constraints": "0 ≤ firstCount, secondCount ≤ 200; 1 ≤ firstCount + secondCount ≤ 200; valores entre -10⁹ e 10⁹. Desafio adicional: tempo O(firstCount + secondCount).",
    "example": "first = [1,3,0,0], firstCount = 2, second = [2,4], secondCount = 2 → first = [1,2,3,4]. Os dois zeros são reserva, não dados."
  },
  "92": {
    "statement": "Receba head e duas posições left e right numeradas a partir de 1. Inverta a ordem dos nós no trecho inclusivo entre as posições, mantendo o restante da lista na mesma ordem. Reconecte os ponteiros e retorne a cabeça, que pode mudar se left for 1.",
    "constraints": "1 ≤ n ≤ 500; -500 ≤ val ≤ 500; 1 ≤ left ≤ right ≤ n. Desafio adicional: uma única passagem.",
    "example": "[1,2,3,4,5], left = 2, right = 4 → [1,4,3,2,5]."
  },
  "97": {
    "statement": "Determine se combined pode ser formada intercalando todos os caracteres de first e second sem perder ou duplicar caracteres. A ordem relativa dentro de cada string original deve permanecer intacta, mas é permitido alternar entre elas em qualquer ponto. O comprimento de combined precisa ser a soma dos comprimentos das outras duas.",
    "constraints": "0 ≤ first.length, second.length ≤ 100; 0 ≤ combined.length ≤ 200; letras minúsculas. Desafio adicional: espaço O(min(m,n)).",
    "example": "first=\"aabcc\", second=\"dbbca\", combined=\"aadbbcbcac\" → true."
  },
  "98": {
    "statement": "Verifique se a árvore é uma BST válida. Para todo nó, todos os valores da sua subárvore esquerda precisam ser estritamente menores que val e todos os valores da direita estritamente maiores. Uma comparação apenas com os filhos imediatos não é suficiente; duplicatas violam a definição.",
    "constraints": "1 ≤ n ≤ 10⁴; valores inteiros de 32 bits.",
    "example": "[5,1,4,null,null,3,6] → false: 4 está à direita de 5, mas é menor."
  },
  "100": {
    "statement": "Compare duas árvores binárias. Elas são iguais apenas se cada posição estrutural tem o mesmo valor e os mesmos filhos presentes ou ausentes. Duas referências null representam árvores iguais; não confunda árvores que têm os mesmos valores em posições diferentes.",
    "constraints": "0 ≤ n ≤ 100 em cada árvore; -10⁴ ≤ val ≤ 10⁴.",
    "example": "[1,2] e [1,null,2] → false, pois o 2 aparece em lados diferentes."
  },
  "101": {
    "statement": "Uma árvore é simétrica se suas subárvores esquerda e direita forem imagens espelhadas uma da outra. Os nós em posições espelhadas devem ter o mesmo valor, e a presença ou ausência dos filhos também deve coincidir. Retorne true se a simetria existir.",
    "constraints": "1 ≤ n ≤ 1000; -100 ≤ val ≤ 100.",
    "example": "[1,2,2,3,4,4,3] → true; [1,2,2,null,3,null,3] → false."
  },
  "102": {
    "statement": "Faça um percurso por níveis da árvore binária. Agrupe os valores dos nós na mesma profundidade em uma lista, lendo da esquerda para a direita. A lista externa começa na raiz e termina no nível mais baixo; root null produz lista vazia.",
    "constraints": "0 ≤ n ≤ 2000; -1000 ≤ val ≤ 1000.",
    "example": "[3,9,20,null,null,15,7] → [[3],[9,20],[15,7]]."
  },
  "103": {
    "statement": "Agrupe os nós por profundidade, alternando a ordem de leitura: primeiro nível da esquerda para a direita, segundo da direita para a esquerda, terceiro da esquerda para a direita, e assim sucessivamente. Retorne uma lista de listas; não altere a árvore.",
    "constraints": "0 ≤ n ≤ 2000; -100 ≤ val ≤ 100.",
    "example": "[3,9,20,null,null,15,7] → [[3],[20,9],[15,7]]."
  },
  "104": {
    "statement": "Uma árvore binária possui no máximo dois filhos por nó. A profundidade máxima é a quantidade de nós no caminho mais longo entre a raiz e qualquer folha (nó sem filhos). Retorne zero se root for null; uma árvore com apenas a raiz tem profundidade 1.",
    "constraints": "0 ≤ n ≤ 10⁴; -100 ≤ val ≤ 100.",
    "example": "[3,9,20,null,null,15,7] → 3, por exemplo no caminho 3→20→15."
  },
  "105": {
    "statement": "Receba os percursos preorder (raiz, esquerda, direita) e inorder (esquerda, raiz, direita) da mesma árvore binária. Os valores são distintos e os percursos são válidos. Reconstrua todas as relações de filhos e retorne sua raiz.",
    "constraints": "1 ≤ n ≤ 3000; ambos os arrays têm n elementos; -3000 ≤ valores ≤ 3000; sem duplicatas.",
    "example": "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7] → árvore [3,9,20,null,null,15,7]."
  },
  "106": {
    "statement": "Reconstrua uma árvore binária a partir de inorder (esquerda, raiz, direita) e postorder (esquerda, direita, raiz). Cada valor aparece uma vez nos dois arrays e eles descrevem a mesma árvore. Devolva a referência à raiz, com todos os filhos conectados corretamente.",
    "constraints": "1 ≤ n ≤ 3000; -3000 ≤ valores ≤ 3000; ambos os percursos de comprimento n e sem duplicatas.",
    "example": "inorder = [9,3,15,20,7], postorder = [9,15,7,20,3] → [3,9,20,null,null,15,7]."
  },
  "108": {
    "statement": "Dado um array crescente de inteiros distintos, construa uma BST que contenha exatamente esses valores e seja balanceada em altura. Para cada nó, as alturas das subárvores esquerda e direita diferem no máximo em 1. Retorne qualquer raiz que satisfaça essas condições.",
    "constraints": "1 ≤ numbers.length ≤ 10⁴; -10⁴ ≤ numbers[i] ≤ 10⁴; ordem estritamente crescente.",
    "example": "[-10,-3,0,5,9] → uma árvore válida é [0,-3,9,-10,null,5]."
  },
  "112": {
    "statement": "Procure um caminho que comece na raiz e termine obrigatoriamente em uma folha, somando o valor de todos os nós visitados. Retorne true se essa soma for target. Um caminho que para em nó interno não conta; árvore vazia não possui caminho.",
    "constraints": "0 ≤ n ≤ 5000; -1000 ≤ val, target ≤ 1000.",
    "example": "[1,2,3], target = 3 → true pelo caminho 1→2; target = 1 → false."
  },
  "114": {
    "statement": "Reorganize a árvore recebida para formar uma lista encadeada usando os ponteiros right. A sequência de nós deve ser a mesma de um percurso em pré-ordem (raiz, esquerda, direita). Todos os ponteiros left ficam null; preserve os nós e valores originais, sem retornar nova árvore.",
    "constraints": "0 ≤ n ≤ 2000; -100 ≤ val ≤ 100. Desafio adicional: O(1) de espaço extra.",
    "example": "[1,2,5,3,4,null,6] vira a cadeia 1→2→3→4→5→6 pelos filhos direitos."
  },
  "117": {
    "statement": "Cada nó contém left, right e next. Preencha next para apontar para o vizinho imediatamente à direita no mesmo nível, mesmo se não for irmão. O último nó de cada nível deve ter next igual a null. Inicialmente os ponteiros next são null; a árvore pode ser incompleta. Retorne root.",
    "constraints": "0 ≤ n ≤ 6000; -100 ≤ val ≤ 100. Desafio adicional: espaço auxiliar constante, sem contar pilha recursiva.",
    "example": "Na árvore [1,2,3,null,4,null,5], conecte 2→3 e 4→5 usando next; 1,3,5 terminam em null."
  },
  "120": {
    "statement": "O triângulo tem uma linha com um elemento, a seguinte com dois, e assim por diante. Comece no topo; da coluna j de uma linha, só é possível ir à coluna j ou j+1 da linha abaixo. Some os valores escolhidos, incluindo topo e base, e devolva a menor soma de um caminho completo.",
    "constraints": "1 ≤ quantidade de linhas ≤ 200; linha i contém i+1 elementos; -10⁴ ≤ valor ≤ 10⁴. Desafio adicional: O(n) espaço, sendo n o número de linhas.",
    "example": "[[2],[3,4],[6,5,7],[4,1,8,3]] → 11 pelo caminho 2+3+5+1."
  },
  "121": {
    "statement": "O valor prices[i] é o preço de uma ação no dia i. Escolha um dia para comprar e outro dia posterior para vender a mesma ação, realizando no máximo uma transação. Retorne a maior diferença positiva entre preço de venda e compra; se nenhum negócio gerar lucro, retorne zero.",
    "constraints": "1 ≤ prices.length ≤ 10⁵; 0 ≤ prices[i] ≤ 10⁴.",
    "example": "[7,1,5,3,6,4] → 5: compre por 1 e venda depois por 6."
  },
  "122": {
    "statement": "Cada posição de prices representa um dia. É permitido comprar e vender repetidamente, inclusive vender e voltar a comprar no mesmo dia, mas nunca possuir mais de uma ação ao mesmo tempo. Maximize a soma dos lucros de transações concluídas; não é obrigatório negociar.",
    "constraints": "1 ≤ prices.length ≤ 30.000; 0 ≤ prices[i] ≤ 10⁴.",
    "example": "[7,1,5,3,6,4] → 7: dois negócios geram 4 e 3 de lucro."
  },
  "123": {
    "statement": "Cada prices[i] é o preço de uma ação naquele dia. Escolha no máximo duas transações completas, cada uma com compra antes de venda. Nunca mantenha mais de uma ação simultaneamente: conclua a primeira venda antes de realizar a próxima compra. Retorne o lucro total máximo, com zero se nenhuma negociação vantajosa existir.",
    "constraints": "1 ≤ prices.length ≤ 10⁵; 0 ≤ prices[i] ≤ 10⁵.",
    "example": "[3,3,5,0,0,3,1,4] → 6, com dois lucros de 3."
  },
  "124": {
    "statement": "Um caminho é uma sequência não vazia de nós conectados por arestas, sem visitar um nó duas vezes. Pode começar e terminar em quaisquer nós, sem passar necessariamente pela raiz, e pode atravessar um ancestral conectando ramos. Retorne a maior soma dos valores ao longo de qualquer caminho. Se tudo for negativo, ainda é obrigatório escolher ao menos um nó.",
    "constraints": "1 ≤ n ≤ 30.000; -1000 ≤ val ≤ 1000.",
    "example": "[-10,9,20,null,null,15,7] → 42 pelo caminho 15→20→7."
  },
  "125": {
    "statement": "Determine se text é igual quando lida nos dois sentidos, depois de descartar caracteres que não são letras ou dígitos e desconsiderar diferenças entre maiúsculas e minúsculas. Se nada restar, a string é considerada palíndroma.",
    "constraints": "1 ≤ text.length ≤ 2 × 10⁵; caracteres ASCII imprimíveis.",
    "example": "\"A man, a plan, a canal: Panama\" → true; a versão normalizada se lê igualmente ao contrário."
  },
  "127": {
    "statement": "Procure uma sequência de transformação entre beginWord e endWord. Cada passo muda exatamente uma letra, sem mudar o comprimento. Todas as palavras depois da inicial precisam pertencer a wordList, inclusive a final. Retorne o comprimento da menor sequência contando as palavras inicial e final; se não existir, retorne 0.",
    "constraints": "1 ≤ comprimento das palavras ≤ 10; 1 ≤ wordList.size ≤ 5000; todas minúsculas e do mesmo comprimento; palavras distintas; beginWord diferente de endWord.",
    "example": "hit→hot→dot→dog→cog possui 5 palavras."
  },
  "128": {
    "statement": "Encontre o comprimento da maior cadeia de inteiros consecutivos que aparecem no array, ainda que estejam espalhados em posições diferentes. Repetições não aumentam o comprimento. Retorne 0 para array vazio; o algoritmo deve ter tempo O(n).",
    "constraints": "0 ≤ numbers.length ≤ 10⁵; -10⁹ ≤ numbers[i] ≤ 10⁹.",
    "example": "[100,4,200,1,3,2] → 4, pela sequência 1,2,3,4."
  },
  "129": {
    "statement": "Cada nó contém um dígito de 0 a 9. Leia os dígitos de cada caminho da raiz até uma folha como um número em base decimal, na ordem visitada. Some os números de todos os caminhos completos e retorne o total.",
    "constraints": "1 ≤ n ≤ 1000; 0 ≤ val ≤ 9; profundidade até 10; resultado cabe em inteiro de 32 bits.",
    "example": "[1,2,3] → 25, pois os caminhos representam 12 e 13."
  },
  "130": {
    "statement": "O tabuleiro contém 'X' e 'O'. Uma região consiste em células 'O' conectadas pelos lados. Capture toda região que não consegue alcançar nenhuma borda por um caminho de células 'O', substituindo seus caracteres por 'X'. Mantenha intactas as regiões ligadas à borda e modifique o próprio tabuleiro.",
    "constraints": "1 ≤ linhas, colunas ≤ 200; células 'X' ou 'O'.",
    "example": "[\"XXXX\",\"XOOX\",\"XXOX\",\"XOXX\"] → [\"XXXX\",\"XXXX\",\"XXXX\",\"XOXX\"]; o O da borda permanece."
  },
  "133": {
    "statement": "Dado um nó de um grafo não direcionado e conectado, crie uma cópia profunda de todo o grafo alcançável. Cada novo Node possui o mesmo val e uma lista neighbors equivalente, mas todas as referências devem apontar para novos objetos, preservando ciclos e ligações. Retorne a cópia do nó recebido; null gera null.",
    "constraints": "0 ≤ n ≤ 100; valores únicos de 1 a n; sem arestas repetidas nem autoarestas.",
    "example": "Dois nós 1↔2 devem gerar outros dois nós 1↔2, sem compartilhar objetos com o grafo original."
  },
  "134": {
    "statement": "Há n postos em uma rota circular. gas[i] é o combustível disponível no posto i; cost[i] é o consumo para ir ao posto seguinte. Você começa com tanque vazio em um posto à escolha, com capacidade ilimitada. Retorne o índice de partida que permite dar a volta no sentido crescente sem ficar com combustível negativo, ou -1. Caso exista, a resposta é única.",
    "constraints": "1 ≤ gas.length = cost.length ≤ 10⁵; combustível e consumo entre 0 e 10⁴.",
    "example": "gas = [1,2,3,4,5], cost = [3,4,5,1,2] → 3: a partir desse posto há combustível suficiente em toda a volta."
  },
  "135": {
    "statement": "Há crianças em fila, cada uma com avaliação ratings[i]. Distribua doces obedecendo a duas regras: toda criança recebe pelo menos um; uma criança cuja avaliação seja maior que a de um vizinho imediato precisa receber mais doces que esse vizinho. Avaliações iguais não impõem relação. Retorne a menor quantidade total possível.",
    "constraints": "1 ≤ ratings.length ≤ 20.000; 0 ≤ ratings[i] ≤ 20.000.",
    "example": "[1,0,2] → 5: a distribuição mínima é [2,1,2]."
  },
  "136": {
    "statement": "Todos os números do array aparecem exatamente duas vezes, com exceção de um único número que aparece uma vez. Identifique o valor excepcional em tempo linear, sem usar uma coleção de tamanho proporcional à entrada.",
    "constraints": "1 ≤ numbers.length ≤ 30.000; -30.000 ≤ numbers[i] ≤ 30.000; O(n) tempo e O(1) espaço auxiliar.",
    "example": "[4,1,2,1,2] → 4."
  },
  "137": {
    "statement": "Todos os números aparecem exatamente três vezes, exceto um que aparece uma única vez. Retorne esse valor, inclusive se for negativo. A frequência prometida permite uma solução em tempo linear e espaço auxiliar constante.",
    "constraints": "1 ≤ numbers.length ≤ 30.000; inteiros de 32 bits; O(n) tempo e O(1) espaço.",
    "example": "[0,1,0,1,0,1,-99] → -99."
  },
  "138": {
    "statement": "Cada nó da lista contém val, next e random. random pode apontar para qualquer nó da mesma lista, inclusive para o próprio nó, ou null. Crie uma lista totalmente independente: os novos nós devem ter os mesmos valores e reproduzir todas as relações next e random, sem apontar para nenhum objeto original. Retorne a cabeça da cópia; head null deve resultar em null.",
    "constraints": "0 ≤ n ≤ 1000; -10⁴ ≤ val ≤ 10⁴; random referencia um nó da lista ou null.",
    "example": "A lista 7→8 com random de 8 apontando para 7 deve gerar dois novos nós e uma referência random para a cópia de 7."
  },
  "139": {
    "statement": "Determine se text pode ser particionada completamente em uma ou mais palavras presentes em dictionary. As palavras precisam cobrir segmentos contíguos sem lacunas, respeitando a ordem dos caracteres. Cada palavra do vocabulário pode ser usada várias vezes ou não ser usada.",
    "constraints": "1 ≤ text.length ≤ 300; 1 ≤ dictionary.size ≤ 1000; comprimento de palavra entre 1 e 20; letras minúsculas; palavras distintas.",
    "example": "\"leetcode\", [\"leet\",\"code\"] → true. \"catsandog\" com [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"] → false."
  },
  "141": {
    "statement": "Receba a referência head de uma lista simplesmente encadeada. Determine se, seguindo next a partir dela, é possível visitar novamente o mesmo objeto ListNode. Valores repetidos não significam ciclo. Uma lista vazia ou com final null não contém ciclo. O avaliador pode criar uma ligação de volta a um nó anterior, mas não fornece sua posição ao método.",
    "constraints": "0 ≤ quantidade de nós ≤ 10⁴; -10⁵ ≤ val ≤ 10⁵. Desafio adicional: O(1) de espaço auxiliar.",
    "example": "Lista 3→2→0→-4, com o último nó apontando para o nó de valor 2 → true."
  },
  "146": {
    "statement": "Implemente um cache de capacidade positiva que associa chaves a valores. get(key) retorna o valor ou -1 se a chave estiver ausente. put(key,value) atualiza uma chave existente ou insere uma nova; se isso superar a capacidade, remova a chave usada há mais tempo. Tanto uma leitura bem-sucedida quanto uma atualização devem tornar a chave a mais recentemente usada. Cada operação deve ter tempo médio O(1).",
    "constraints": "1 ≤ capacity ≤ 3000; 0 ≤ key ≤ 10⁴; 0 ≤ value ≤ 10⁵; até 2×10⁵ operações.",
    "example": "Capacidade 2: put(1,1), put(2,2), get(1) → 1, put(3,3), get(2) → -1."
  },
  "148": {
    "statement": "Ordene uma lista simplesmente encadeada pelos valores dos nós, em ordem não decrescente, preservando todas as ocorrências. Retorne a cabeça após a reorganização. Uma lista vazia já está ordenada.",
    "constraints": "0 ≤ n ≤ 50.000; -10⁵ ≤ val ≤ 10⁵. Desafio adicional: O(n log n) de tempo e O(1) de espaço auxiliar.",
    "example": "[4,2,1,3] → [1,2,3,4]."
  },
  "149": {
    "statement": "Cada par [x,y] representa um ponto distinto no plano cartesiano. Considere retas de qualquer inclinação, inclusive verticais e horizontais. Retorne o maior número de pontos que podem pertencer à mesma reta; a reta não precisa passar pela origem.",
    "constraints": "1 ≤ points.length ≤ 300; -10⁴ ≤ x,y ≤ 10⁴; pontos distintos.",
    "example": "[[1,1],[2,2],[3,3]] → 3, pois estão na reta y=x."
  },
  "150": {
    "statement": "Avalie uma expressão aritmética na notação polonesa reversa: os operandos aparecem antes do operador. Cada operador (+, -, *, /) combina os dois operandos anteriores ainda disponíveis, respeitando a ordem para subtração e divisão. A divisão inteira descarta a parte fracionária em direção a zero. Retorne o único resultado final.",
    "constraints": "1 ≤ tokens.length ≤ 10⁴; operandos entre -200 e 200; expressão válida; divisão por zero não ocorre; intermediários cabem em int.",
    "example": "[\"2\",\"1\",\"+\",\"3\",\"*\"] → 9, equivalente a (2+1)×3."
  },
  "151": {
    "statement": "Inverta a ordem das palavras, não os caracteres de cada palavra. Palavras são separadas por um ou mais espaços. A string retornada precisa ter exatamente um espaço entre palavras e nenhum nas extremidades.",
    "constraints": "1 ≤ text.length ≤ 10⁴; letras, números e espaços; ao menos uma palavra.",
    "example": "\"  hello   world \" → \"world hello\"."
  },
  "153": {
    "statement": "Um array de valores distintos originalmente crescentes sofreu uma rotação circular, possivelmente completa, de modo que ainda pode estar ordenado. Determine seu menor valor sem ordenar novamente e em tempo O(log n).",
    "constraints": "1 ≤ numbers.length ≤ 5000; -5000 ≤ numbers[i] ≤ 5000; sem duplicatas.",
    "example": "[3,4,5,1,2] → 1; [1,2,3] também → 1."
  },
  "155": {
    "statement": "Implemente uma pilha inicialmente vazia. push(value) coloca um valor no topo; pop() remove o topo; top() retorna o topo sem remover; getMin() retorna o menor valor entre todos os elementos atuais. Valores duplicados são permitidos. Cada chamada deve executar em O(1), incluindo a consulta do mínimo.",
    "constraints": "Valores inteiros de 32 bits; até 30.000 operações; pop, top e getMin só são chamados com pilha não vazia.",
    "example": "push(-2), push(0), push(-3), getMin() → -3; pop(); top() → 0; getMin() → -2."
  },
  "162": {
    "statement": "Um pico é uma posição cujo valor é estritamente maior que os vizinhos imediatos. Considere os valores fora do array como menos infinito. Se houver vários picos, qualquer índice em base zero serve. Os elementos adjacentes sempre são diferentes e a solução deve ter tempo logarítmico.",
    "constraints": "1 ≤ numbers.length ≤ 1000; inteiros de 32 bits; numbers[i] ≠ numbers[i+1]; O(log n).",
    "example": "[1,2,3,1] → 2. Em [1,2,1,3,5,6,4], os índices 1 e 5 são válidos."
  },
  "167": {
    "statement": "O array numbers está ordenado de forma não decrescente. Localize dois elementos em posições distintas cuja soma seja target. Retorne exatamente dois índices em ordem crescente e numerados a partir de 1. Há uma única resposta e não é permitido reutilizar o mesmo elemento.",
    "constraints": "2 ≤ numbers.length ≤ 30.000; -1000 ≤ numbers[i], target ≤ 1000; espaço auxiliar O(1).",
    "example": "[2,7,11,15], target = 9 → [1,2], pois 2 + 7 = 9."
  },
  "169": {
    "statement": "O elemento majoritário é aquele cuja frequência supera estritamente metade do comprimento do array, ou seja, floor(n/2). Encontre e devolva esse valor, não sua frequência. A entrada garante sua existência.",
    "constraints": "1 ≤ n ≤ 50.000; -10⁹ ≤ numbers[i] ≤ 10⁹. Desafio adicional: O(n) de tempo e O(1) de espaço.",
    "example": "[2,2,1,2,3] → 2, pois aparece 3 vezes em 5 posições."
  },
  "172": {
    "statement": "Calcule a quantidade de zeros consecutivos no final da representação decimal de number!, em que n! é o produto 1×2×…×n e 0!=1. Retorne apenas a contagem, sem calcular um fatorial gigantesco.",
    "constraints": "0 ≤ number ≤ 10⁴. Desafio adicional: tempo logarítmico.",
    "example": "25! termina com seis zeros, portanto 25 → 6."
  },
  "173": {
    "statement": "Implemente um iterador sobre uma árvore binária de busca. BSTIterator(root) inicializa a estrutura antes do menor elemento. hasNext() informa se resta um elemento; next() avança e retorna o próximo valor na ordem crescente correspondente ao percurso inorder. Não haverá next() quando não existe próximo.",
    "constraints": "1 ≤ n ≤ 10⁵; 0 ≤ val ≤ 10⁶; até 10⁵ chamadas. Desafio adicional: O(h) de espaço e O(1) amortizado por operação.",
    "example": "Árvore [7,3,15,null,null,9,20] produz 3,7,9,15,20; depois hasNext() → false."
  },
  "188": {
    "statement": "Receba limit e uma sequência de preços diários. Realize até limit transações de compra e venda, comprando antes de vender e sem manter duas posições abertas simultaneamente. É permitido escolher menos transações, inclusive zero. Retorne o maior lucro acumulado.",
    "constraints": "1 ≤ limit ≤ 100; 1 ≤ prices.length ≤ 1000; 0 ≤ prices[i] ≤ 1000.",
    "example": "limit=2, prices=[3,2,6,5,0,3] → 7, com lucros de 4 e 3."
  },
  "189": {
    "statement": "Desloque cada elemento steps posições para a direita; quem ultrapassar o último índice volta ao início. Faça a transformação no array recebido. Zero passos mantém a entrada, e steps pode exceder o comprimento.",
    "constraints": "1 ≤ numbers.length ≤ 10⁵; inteiros de 32 bits; 0 ≤ steps ≤ 10⁵. Desafio adicional: O(1) de espaço extra.",
    "example": "[1,2,3,4,5], steps = 2 → [4,5,1,2,3]."
  },
  "190": {
    "statement": "Considere exatamente os 32 bits de number, incluindo zeros à esquerda. Inverta sua ordem: o bit da posição i passa para 31-i. Retorne os bits resultantes como int Java; o valor exibido pode ser negativo quando o bit mais significativo for 1.",
    "constraints": "No problema oficial atual, 0 ≤ number ≤ 2³¹-2 e number é par. O editor desta plataforma também testa entradas ímpares; preserve os 32 bits. Desafio adicional: otimizar chamadas repetidas.",
    "example": "number=1 possui somente o bit inferior ligado; o resultado tem somente o bit de sinal ligado, -2147483648 em Java."
  },
  "191": {
    "statement": "Retorne o número de bits iguais a 1 na representação binária de number. A contagem é a quantidade de posições ligadas, não o valor numérico. Nesta versão Java considere os 32 bits do int, com os zeros iniciais. O problema oficial considera number positivo.",
    "constraints": "1 ≤ number ≤ 2³¹-1 no problema oficial; resultado entre 1 e 31. A implementação Java também pode contar os 32 bits de outros valores int.",
    "example": "11 em decimal é 1011 em binário → 3; 128 é 10000000 → 1."
  },
  "198": {
    "statement": "Há casas em fila, cada uma contendo numbers[i] em dinheiro. Escolha um conjunto de casas para maximizar a soma obtida, sem escolher duas posições consecutivas. É permitido ignorar quaisquer casas; a primeira e a última não são vizinhas entre si nesta versão.",
    "constraints": "1 ≤ numbers.length ≤ 100; 0 ≤ numbers[i] ≤ 400.",
    "example": "[2,7,9,3,1] → 12, escolhendo valores 2,9 e 1."
  },
  "199": {
    "statement": "Imagine observar a árvore binária de seu lado direito. Para cada profundidade, determine o nó visível, isto é, o mais à direita entre os nós existentes naquele nível. Retorne os valores da raiz ao nível mais profundo. Uma árvore vazia produz lista vazia.",
    "constraints": "0 ≤ n ≤ 100; -100 ≤ val ≤ 100.",
    "example": "[1,2,3,null,5,null,4] → [1,3,4]."
  },
  "200": {
    "statement": "Uma grade retangular contém terra '1' e água '0'. Uma ilha é um conjunto de células de terra conectadas por lados (acima, abaixo, esquerda ou direita); ligações diagonais não contam. As bordas externas são cercadas por água. Retorne o total de componentes de terra separados.",
    "constraints": "1 ≤ linhas, colunas ≤ 300; células '0' ou '1'.",
    "example": "[\"110\",\"010\",\"001\"] → 2: a célula inferior direita só toca a primeira ilha diagonalmente."
  },
  "201": {
    "statement": "Receba left e right não negativos. Aplique a operação AND bit a bit a todos os inteiros do intervalo inclusivo de left até right e retorne o resultado. Um bit só permanece ligado se estiver ligado em todos os números do intervalo, que pode ser muito grande.",
    "constraints": "0 ≤ left ≤ right ≤ 2³¹-1.",
    "example": "left=5, right=7 → 4, pois 101 AND 110 AND 111 = 100."
  },
  "202": {
    "statement": "Comece pelo inteiro positivo number. Substitua-o pela soma dos quadrados de seus dígitos decimais e repita. Se a sequência alcançar 1, devolva true; se entrar em um ciclo que nunca contém 1, devolva false.",
    "constraints": "1 ≤ number ≤ 2³¹-1.",
    "example": "19 → 82 → 68 → 100 → 1, portanto true."
  },
  "205": {
    "statement": "Duas strings são isomorfas quando é possível substituir cada caractere da primeira de maneira consistente e obter a segunda. Cada caractere original deve mapear para um único caractere, e dois caracteres diferentes não podem mapear para o mesmo destino. Mapear um caractere para ele mesmo é válido; a ordem não muda.",
    "constraints": "1 ≤ first.length = second.length ≤ 50.000; caracteres ASCII válidos.",
    "example": "\"egg\", \"add\" → true: e→a, g→d. \"foo\", \"bar\" → false."
  },
  "207": {
    "statement": "Há courseCount cursos identificados de 0 a courseCount-1. Cada par [a,b] indica que b deve ser concluído antes de a. Determine se é possível cumprir todos os pré-requisitos e concluir todas as disciplinas. Não é necessário fornecer a ordem; ciclos de dependência tornam isso impossível.",
    "constraints": "1 ≤ courseCount ≤ 2000; 0 ≤ prerequisites.length ≤ 5000; índices válidos; pares distintos.",
    "example": "2 cursos, [[1,0]] → true; [[1,0],[0,1]] → false."
  },
  "208": {
    "statement": "Implemente uma árvore de prefixos inicialmente vazia. insert(word) registra uma palavra; search(word) retorna se a palavra completa foi registrada; startsWith(prefix) retorna se existe alguma palavra registrada que começa com aquele prefixo. Inserir uma palavra não registra automaticamente seus prefixos como palavras completas.",
    "constraints": "1 ≤ word.length, prefix.length ≤ 2000; letras minúsculas; até 30.000 chamadas.",
    "example": "insert(\"apple\"); search(\"app\") → false; startsWith(\"app\") → true; insert(\"app\"); search(\"app\") → true."
  },
  "209": {
    "statement": "Receba um array de inteiros positivos e um target positivo. Considere todos os trechos contíguos não vazios de numbers cuja soma seja maior ou igual a target. Retorne o comprimento do trecho mais curto, ou 0 quando nenhum atender a condição.",
    "constraints": "1 ≤ numbers.length ≤ 10⁵; 1 ≤ numbers[i] ≤ 10⁴; 1 ≤ target ≤ 10⁹.",
    "example": "target = 7, [2,3,1,2,4,3] → 2, pelo trecho [4,3]."
  },
  "210": {
    "statement": "Dados courseCount cursos numerados a partir de zero e pares [a,b] indicando que b precede a, produza uma sequência que contenha todos os cursos exatamente uma vez e satisfaça as dependências. Se existirem várias sequências válidas, qualquer uma serve; na impossibilidade, devolva array vazio.",
    "constraints": "1 ≤ courseCount ≤ 2000; até courseCount×(courseCount-1) pares distintos; índices válidos; sem auto dependência.",
    "example": "4 cursos, [[1,0],[2,0],[3,1],[3,2]] → [0,1,2,3] ou [0,2,1,3]."
  },
  "211": {
    "statement": "Implemente uma coleção de palavras inicialmente vazia. addWord(word) registra uma palavra; search(word) indica se alguma palavra registrada corresponde ao padrão inteiro. Um ponto no padrão substitui qualquer uma única letra; os demais caracteres exigem igualdade. O comprimento deve ser igual, e pontos não podem representar zero ou várias letras.",
    "constraints": "1 ≤ word.length ≤ 25; inserções com letras minúsculas; consultas podem conter '.' (até dois por consulta); até 10⁴ operações.",
    "example": "addWord(\"bad\"), addWord(\"dad\"); search(\".ad\") → true; search(\"..\") → false."
  },
  "212": {
    "statement": "Receba uma grade de letras e uma lista de palavras. Retorne todas as palavras que possam ser formadas por um caminho de células conectadas horizontal ou verticalmente, seguindo a ordem dos caracteres. Uma célula pode ser usada no máximo uma vez por caminho, mas pode ser usada em caminhos de outras palavras. Não repita palavras no resultado.",
    "constraints": "1 ≤ linhas, colunas ≤ 12; 1 ≤ words.length ≤ 30.000; comprimento de palavra entre 1 e 10; letras minúsculas; palavras distintas.",
    "example": "No tabuleiro [\"ab\"], as palavras [\"aa\",\"ab\"] produzem [\"ab\"], pois não é possível reutilizar o a."
  },
  "215": {
    "statement": "Encontre o elemento na posição position quando numbers é organizado em ordem decrescente. Elementos repetidos continuam ocupando posições separadas: não procure o position-ésimo valor distinto. Retorne apenas o valor. Considere como resolver sem ordenar todo o array.",
    "constraints": "1 ≤ position ≤ numbers.length ≤ 10⁵; -10⁴ ≤ numbers[i] ≤ 10⁴.",
    "example": "[3,2,1,5,6,4], position=2 → 5."
  },
  "217": {
    "statement": "Receba um array de inteiros e verifique se existe pelo menos um valor que ocorre em duas ou mais posições. Retorne true assim que for possível afirmar que há duplicata; se todos os elementos forem distintos, retorne false. Não é necessário informar qual número se repete nem quantas vezes.",
    "constraints": "1 ≤ comprimento ≤ 10⁵; -10⁹ ≤ valores ≤ 10⁹.",
    "example": "[1,2,3,1] → true porque o valor 1 aparece duas vezes; [1,2,3] → false."
  },
  "219": {
    "statement": "Procure duas posições distintas i e j em numbers com o mesmo valor e distância absoluta entre índices de no máximo distance. Retorne true se alguma dupla satisfizer simultaneamente as duas condições.",
    "constraints": "1 ≤ numbers.length ≤ 10⁵; -10⁹ ≤ numbers[i] ≤ 10⁹; 0 ≤ distance ≤ 10⁵.",
    "example": "[1,2,3,1], distance = 3 → true; com distance = 2 → false."
  },
  "221": {
    "statement": "Uma matriz retangular de caracteres contém '0' e '1'. Encontre o maior subquadrado contíguo formado exclusivamente por '1', alinhado às linhas e colunas. Retorne sua área, isto é, o lado ao quadrado; se não existir nenhuma célula '1', retorne 0.",
    "constraints": "1 ≤ linhas, colunas ≤ 300; caracteres '0' ou '1'.",
    "example": "[\"10100\",\"10111\",\"11111\",\"10010\"] → 4, correspondente a um quadrado 2×2."
  },
  "222": {
    "statement": "A árvore binária é completa: todos os níveis anteriores ao último estão cheios; o último é preenchido da esquerda para a direita, sem lacunas. Conte todos os nós, inclusive a raiz. Uma árvore vazia tem zero nós. O algoritmo precisa ser mais rápido do que visitar todos os nós individualmente.",
    "constraints": "0 ≤ n ≤ 50.000; 0 ≤ val ≤ 50.000; complexidade melhor que O(n).",
    "example": "[1,2,3,4,5,6] → 6."
  },
  "224": {
    "statement": "Calcule uma expressão textual válida formada por inteiros não negativos, operadores + e -, parênteses e espaços; o sinal menos também pode ser unário, como em \"-(2+3)\". Respeite o agrupamento por parênteses e a precedência do sinal. Não use avaliação pronta de expressões.",
    "constraints": "1 ≤ expression.length ≤ 3 × 10⁵; resultados intermediários e final cabem em inteiro de 32 bits; sintaxe válida; + não é unário.",
    "example": "\"(1+(4+5+2)-3)+(6+8)\" → 23; \"-(2+3)\" → -5."
  },
  "226": {
    "statement": "Inverta uma árvore binária trocando, para cada nó, a subárvore esquerda com a direita. Faça isso em todos os níveis e retorne a raiz da árvore resultante. A árvore vazia permanece vazia.",
    "constraints": "0 ≤ n ≤ 100; -100 ≤ val ≤ 100.",
    "example": "[4,2,7,1,3,6,9] → [4,7,2,9,6,3,1] em representação por níveis."
  },
  "228": {
    "statement": "O array está ordenado de forma estritamente crescente. Divida-o nos menores intervalos possíveis de valores inteiros consecutivos, cobrindo todos os elementos sem incluir nenhum ausente. Para um intervalo unitário escreva \"a\"; para intervalo de a até b escreva \"a->b\". Devolva os intervalos na ordem crescente.",
    "constraints": "0 ≤ numbers.length ≤ 20; inteiros de 32 bits; sem duplicatas.",
    "example": "[0,1,2,4,5,7] → [\"0->2\",\"4->5\",\"7\"]."
  },
  "230": {
    "statement": "Dada uma árvore binária de busca e um inteiro position, encontre o valor que ocupa a posição position quando todos os valores são enumerados em ordem crescente, contando a partir de 1. Retorne o valor, e não o nó.",
    "constraints": "1 ≤ position ≤ n ≤ 10⁴; 0 ≤ val ≤ 10⁴.",
    "example": "[3,1,4,null,2], position = 1 → 1."
  },
  "236": {
    "statement": "Receba root e referências a dois nós, first e second, que estão na árvore. O ancestral comum mais baixo é o nó mais profundo cuja subárvore contém ambos. Um nó também pode ser ancestral de si mesmo. Retorne o objeto TreeNode existente, não um novo nó com o mesmo valor.",
    "constraints": "2 ≤ n ≤ 10⁵; valores únicos entre -10⁹ e 10⁹; first e second são diferentes e pertencem à árvore.",
    "example": "Na árvore [3,5,1,6,2,0,8], o ancestral comum de 5 e 1 é 3; de 5 e 2 é 5."
  },
  "238": {
    "statement": "Para cada índice i, produza o produto de todos os valores de numbers exceto numbers[i]. Retorne um array do mesmo comprimento. Zeros e valores negativos são válidos. A solução deve executar em tempo linear e não pode usar divisão.",
    "constraints": "2 ≤ numbers.length ≤ 10⁵; -30 ≤ numbers[i] ≤ 30; produtos relevantes cabem em inteiro de 32 bits. Desafio adicional: O(1) de espaço auxiliar, sem contar o resultado.",
    "example": "[1,2,3,4] → [24,12,8,6]; o primeiro resultado é 2 × 3 × 4."
  },
  "242": {
    "statement": "Determine se duas strings possuem exatamente os mesmos caracteres com as mesmas frequências, sem exigir a mesma ordem. Se uma letra surgir mais vezes em uma string, elas não são anagramas. Devolva um booleano.",
    "constraints": "1 ≤ comprimentos ≤ 50.000; letras minúsculas inglesas. Desafio adicional: lidar com Unicode.",
    "example": "\"anagram\", \"nagaram\" → true; \"rat\", \"car\" → false."
  },
  "274": {
    "statement": "Cada número em citations informa quantas vezes um artigo foi citado. Determine o maior inteiro h para o qual há pelo menos h artigos com no mínimo h citações cada. Os artigos não precisam vir ordenados; se nenhum foi citado, o resultado é 0.",
    "constraints": "1 ≤ citations.length ≤ 5000; 0 ≤ citations[i] ≤ 1000.",
    "example": "[3,0,6,1,5] → 3: há três artigos com ao menos três citações e não há quatro com quatro."
  },
  "289": {
    "statement": "O tabuleiro contém células mortas (0) e vivas (1). Cada célula tem até oito vizinhas, contando diagonais. A próxima geração é calculada a partir do mesmo estado original: uma viva morre com menos de duas ou mais de três vizinhas vivas, e sobrevive com duas ou três; uma morta nasce com exatamente três. Atualize o próprio tabuleiro.",
    "constraints": "1 ≤ linhas, colunas ≤ 25; células 0 ou 1; vizinhos fora da matriz não contam. Desafio adicional: atualização in-place.",
    "example": "Uma coluna central viva numa matriz 3×3 vira uma linha central viva na próxima geração."
  },
  "290": {
    "statement": "Associe cada caractere de pattern a uma palavra inteira de text, preservando a ordem. A correspondência deve ser bijetiva: o mesmo caractere sempre corresponde à mesma palavra e caracteres distintos correspondem a palavras distintas. A quantidade de palavras deve ser igual à quantidade de caracteres do padrão.",
    "constraints": "1 ≤ pattern.length ≤ 300; 1 ≤ text.length ≤ 3000; letras minúsculas, palavras separadas por um único espaço.",
    "example": "pattern = \"abba\", text = \"dog cat cat dog\" → true."
  },
  "295": {
    "statement": "Implemente uma estrutura inicialmente vazia que recebe valores continuamente. addNum(number) insere mais uma ocorrência do número; findMedian() retorna a mediana dos valores existentes, isto é, o central na ordem crescente ou a média dos dois centrais. A consulta não remove elementos nem altera a coleção.",
    "constraints": "-10⁵ ≤ number ≤ 10⁵; até 50.000 chamadas; consulta somente depois de alguma inserção; tolerância 10⁻⁵.",
    "example": "addNum(1), addNum(2), findMedian() → 1.5; addNum(3), findMedian() → 2.0."
  },
  "300": {
    "statement": "Encontre o comprimento da subsequência estritamente crescente mais longa. É possível pular elementos do array, porém a ordem original deve ser preservada. Valores iguais não podem aparecer consecutivamente em uma cadeia crescente. Retorne somente o comprimento.",
    "constraints": "1 ≤ numbers.length ≤ 2500; -10⁴ ≤ numbers[i] ≤ 10⁴. Desafio adicional: O(n log n).",
    "example": "[10,9,2,5,3,7,101,18] → 4, por exemplo [2,3,7,18]."
  },
  "322": {
    "statement": "Você possui uma quantidade ilimitada de moedas de cada denominação em coins. Encontre a menor quantidade de moedas cuja soma seja exatamente amount. Se for impossível formar o total, retorne -1. Para amount igual a zero, nenhuma moeda é necessária.",
    "constraints": "1 ≤ coins.length ≤ 12; 1 ≤ coins[i] ≤ 2³¹-1; 0 ≤ amount ≤ 10⁴.",
    "example": "coins=[1,2,5], amount=11 → 3, usando 5+5+1."
  },
  "373": {
    "statement": "Receba dois arrays ordenados de forma não decrescente. Um par é formado escolhendo uma posição de first e uma posição de second. Entre todos os pares possíveis, selecione count com as menores somas. Posições diferentes podem gerar pares com valores iguais, e essas ocorrências são distintas. Retorne os pares, não apenas suas somas.",
    "constraints": "1 ≤ m,n ≤ 10⁵; -10⁹ ≤ valores ≤ 10⁹; 1 ≤ count ≤ 10⁴ e count ≤ m×n.",
    "example": "first=[1,7,11], second=[2,4,6], count=3 → [[1,2],[1,4],[1,6]]."
  },
  "380": {
    "statement": "Implemente uma estrutura inicialmente vazia. insert(value) adiciona value se ausente e informa se houve inclusão; remove(value) exclui se presente e informa se houve remoção; getRandom() retorna um elemento atual, dando a todos a mesma probabilidade. Não permita duplicatas. As três operações devem ter custo médio constante.",
    "constraints": "Valores inteiros de 32 bits; até 2 × 10⁵ chamadas; getRandom só será chamado quando houver elementos.",
    "example": "insert(4) → true; insert(4) → false; insert(7) → true; remove(4) → true; getRandom() → 7."
  },
  "383": {
    "statement": "Determine se note pode ser construída com caracteres de magazine. Cada ocorrência de uma letra na revista só pode ser usada uma vez; a ordem pode mudar e é permitido sobrar caracteres. Retorne true apenas se todas as quantidades necessárias estiverem disponíveis.",
    "constraints": "1 ≤ note.length, magazine.length ≤ 10⁵; letras minúsculas inglesas.",
    "example": "note = \"aa\", magazine = \"aab\" → true; magazine = \"ab\" → false."
  },
  "392": {
    "statement": "Determine se candidate é uma subsequência de text: seus caracteres podem ocupar índices não contíguos em text, desde que apareçam na mesma ordem. É permitido remover zero ou mais caracteres de text, mas não rearranjá-los. A string vazia é subsequência de qualquer string.",
    "constraints": "0 ≤ candidate.length ≤ 100; 0 ≤ text.length ≤ 10⁴; letras minúsculas inglesas.",
    "example": "candidate = \"abc\", text = \"ahbgdc\" → true, usando os índices 0, 2 e 5."
  },
  "399": {
    "statement": "Cada par [a,b] em equations indica uma equação a/b com resultado values[i]. As consultas queries pedem outras divisões entre variáveis; combine as relações conhecidas, inclusive inversões, para calcular os valores. Se uma variável nunca apareceu ou a razão não puder ser deduzida, retorne -1.0 nessa consulta; uma variável conhecida dividida por si mesma vale 1.",
    "constraints": "1 ≤ equations.length, queries.length ≤ 20; 0 < values[i] ≤ 20; nomes de 1 a 5 caracteres; equações consistentes, sem divisão por zero.",
    "example": "a/b=2, b/c=3; consultas a/c, b/a, a/e → [6.0,0.5,-1.0]."
  },
  "427": {
    "statement": "A matriz quadrada de 0 e 1 precisa ser representada por uma quad-tree. Se uma região contém somente valores iguais, crie uma folha com isLeaf=true e val correspondente, sem filhos. Caso contrário, crie um nó interno com isLeaf=false e quatro filhos que representam os quadrantes superior esquerdo, superior direito, inferior esquerdo e inferior direito; val de nó interno é livre. Aplique as regras recursivamente até cobrir todo o grid.",
    "constraints": "n é potência de 2, 1 ≤ n ≤ 64; grid n×n; valores 0 ou 1.",
    "example": "[[0,1],[1,0]] → nó interno com quatro folhas 0,1,1,0, nesta ordem."
  },
  "433": {
    "statement": "Cada gene tem oito caracteres entre A, C, G, T. Uma mutação altera exatamente uma posição para outra dessas letras. Comece em start, que é considerado válido mesmo fora do banco, e alcance end usando exclusivamente genes intermediários e finais presentes em bank. Retorne o número mínimo de mutações ou -1.",
    "constraints": "0 ≤ bank.length ≤ 10; genes de comprimento 8, alfabeto A/C/G/T.",
    "example": "start=\"AACCGGTT\", end=\"AACCGGTA\", bank=[\"AACCGGTA\"] → 1."
  },
  "452": {
    "statement": "Cada balão se estende horizontalmente de start a end, inclusive. Uma flecha vertical disparada na coordenada x estoura simultaneamente todos os balões com start ≤ x ≤ end. Determine o menor número de flechas necessário para estourar todos; não precisa devolver suas coordenadas.",
    "constraints": "1 ≤ points.length ≤ 10⁵; extremidades inteiras de 32 bits; start < end.",
    "example": "[[1,2],[2,3]] → 1: uma flecha em x=2 estoura ambos."
  },
  "502": {
    "statement": "Você tem initialCapital de recursos e pode concluir no máximo limit projetos distintos. O projeto i exige possuir pelo menos capital[i] antes de começar e, quando termina, acrescenta profits[i] ao capital disponível; o requisito não é descontado. Escolha os projetos em qualquer ordem, uma vez cada, para maximizar o capital final. Pode parar antes de atingir limit.",
    "constraints": "1 ≤ limit, n ≤ 10⁵; profits.length = capital.length = n; 0 ≤ initialCapital, capital[i] ≤ 10⁹; 0 ≤ profits[i] ≤ 10⁴; resposta cabe em int.",
    "example": "limit=2, capital inicial=0, profits=[1,2,3], capital=[0,1,1] → 4, concluindo projetos de lucro 1 e 3."
  },
  "530": {
    "statement": "Dada uma árvore binária de busca, encontre o menor valor de |a.val − b.val| entre quaisquer dois nós distintos, não só nós diretamente conectados. Retorne a diferença absoluta mínima. Uma BST disponibiliza os valores em ordem crescente no percurso inorder.",
    "constraints": "2 ≤ n ≤ 10⁴; 0 ≤ val ≤ 10⁵.",
    "example": "[4,2,6,1,3] → 1, por exemplo entre os valores 1 e 2."
  },
  "637": {
    "statement": "Calcule, para cada profundidade da árvore, a soma dos valores dos nós daquele nível dividida pela quantidade de nós existentes nele. Retorne as médias como números de ponto flutuante na ordem de cima para baixo.",
    "constraints": "1 ≤ n ≤ 10⁴; val inteiro de 32 bits; tolerância numérica de 10⁻⁵.",
    "example": "[3,9,20,null,null,15,7] → [3.0,14.5,11.0]."
  },
  "704": {
    "statement": "Receba um array ordenado de forma estritamente crescente e um alvo. Retorne o índice em base zero do alvo quando presente, ou -1 caso esteja ausente. O algoritmo deve reduzir o intervalo de busca a cada etapa e executar em tempo logarítmico, sem percorrer todos os elementos.",
    "constraints": "1 ≤ comprimento ≤ 10⁴; -10⁴ < valores e alvo < 10⁴; valores únicos; O(log n).",
    "example": "[-1,0,3,5,9,12], target=9 → 4; target=2 → -1."
  },
  "909": {
    "statement": "Em um tabuleiro n×n, as casas são numeradas de 1 a n² começando no canto inferior esquerdo, invertendo a direção a cada linha. Começando na casa 1, em cada turno avance de 1 a 6 casas sem ultrapassar n². Se a casa de chegada contém um valor diferente de -1, vá imediatamente para essa casa indicada; siga no máximo um teleporte por turno, mesmo que o destino tenha outro. Minimize o número de turnos até n², ou retorne -1 se inalcançável.",
    "constraints": "2 ≤ n ≤ 20; casas contêm -1 ou destino válido; casas 1 e n² não têm teleporte.",
    "example": "Num tabuleiro 2×2 só com -1, é possível ir de 1 a 4 em um único turno → 1."
  },
  "918": {
    "statement": "O array é circular: após a última posição, a próxima é a primeira. Escolha um trecho contíguo não vazio, que pode cruzar essa fronteira, mas não pode visitar nenhuma posição mais de uma vez. Retorne a maior soma possível; todos os números podem ser negativos.",
    "constraints": "1 ≤ numbers.length ≤ 30.000; -30.000 ≤ numbers[i] ≤ 30.000.",
    "example": "[5,-3,5] → 10, selecionando o último 5 seguido do primeiro 5."
  }
}
