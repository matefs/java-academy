// server/interview-statements.js
export const interviewStatements = {
  "1": {
    "statement": "Dado numbers e target, encontre dois índices distintos cujo conteúdo soma exatamente target. Retorne os índices em base zero em qualquer ordem. Há exatamente um par válido; não reutilize a mesma posição, mesmo quando os dois números são iguais. No teste desta plataforma, devolva o menor índice primeiro para coincidir com a saída esperada."
  },
  "2": {
    "statement": "As listas first e second representam inteiros não negativos: cada nó guarda um dígito, e o dígito menos significativo vem primeiro. Some os inteiros e retorne uma lista nova no mesmo formato, propagando transportes. As listas não possuem zeros à esquerda na representação numérica, exceto o próprio zero."
  },
  "3": {
    "statement": "Encontre o comprimento da maior substring de text em que nenhum caractere se repete. Uma substring é contígua: não se pode ignorar caracteres intermediários. Retorne apenas o comprimento; a string vazia tem resposta zero."
  },
  "4": {
    "statement": "Receba dois arrays ordenados first e second. Imagine a união de todos os elementos, com repetições. A mediana é o elemento central quando o total é ímpar, ou a média dos dois centrais quando é par. Retorne um double e desenvolva uma solução de tempo logarítmico no comprimento combinado, sem exigir materializar a união inteira."
  },
  "5": {
    "statement": "Encontre uma substring contígua de text que seja palíndroma e tenha o comprimento máximo possível. Retorne a substring, não seu comprimento. Se existirem múltiplas de mesmo comprimento máximo, qualquer uma é válida; diferencie caracteres maiúsculos e minúsculos."
  },
  "6": {
    "statement": "Distribua os caracteres de text em rowCount linhas, descendo da primeira à última e depois subindo diagonalmente, repetindo o caminho até acabar a string. Leia as linhas de cima para baixo, da esquerda para a direita, concatenando os caracteres sem espaços adicionados.\n\nNo caso de três linhas, PAYPALISHIRING é distribuída nas linhas P A H N, A P L S I I G e Y I R; lendo horizontalmente, o resultado é PAHNAPLSIIGYIR."
  },
  "9": {
    "statement": "Determine se os dígitos decimais de um inteiro lidos de frente para trás formam a mesma sequência lida de trás para frente. Números negativos não são palíndromos, pois o sinal não aparece no final. Zeros iniciais não fazem parte da representação."
  },
  "11": {
    "statement": "Cada posição i do array de alturas define uma linha vertical entre (i,0) e (i,height[i]). Escolha duas linhas que formem com o eixo horizontal um recipiente de maior área. A capacidade é a distância entre os índices multiplicada pela menor das duas alturas; não incline o recipiente."
  },
  "12": {
    "statement": "Represente um inteiro positivo usando algarismos romanos I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Use a forma canônica com IV, IX, XL, XC, CD e CM quando a posição decimal exigir subtração. Não use quatro símbolos iguais seguidos nem pares subtrativos arbitrários.\n\nI, X, C e M podem aparecer até três vezes seguidas; V, L e D não se repetem consecutivamente. Por exemplo, 4 é IV e 9 é IX, não IIII nem VIIII."
  },
  "13": {
    "statement": "Converta um numeral romano válido em um inteiro decimal. Os símbolos I,V,X,L,C,D,M representam 1,5,10,50,100,500,1000. A notação subtrativa usa IV, IX, XL, XC, CD e CM; por exemplo, IV vale 4. Some os componentes respeitando essa regra.\n\nExemplos de leitura adicionais: II=2, XII=12 e XXVII=27."
  },
  "14": {
    "statement": "Encontre a maior string que aparece no início de todas as palavras de words. Compare a partir do primeiro caractere, sem permitir saltos e respeitando a ordem e caixa. Se nenhuma letra inicial for comum, devolva string vazia. Uma palavra vazia torna o prefixo comum vazio."
  },
  "15": {
    "statement": "Encontre todos os trios de valores de numbers cuja soma seja zero, usando três índices distintos. Cada combinação de valores deve aparecer somente uma vez, mesmo quando há diferentes escolhas de índices equivalentes. A ordem da lista externa e de cada trio é irrelevante."
  },
  "17": {
    "statement": "Associe dígitos de telefone às letras: 2=abc, 3=def, 4=ghi, 5=jkl, 6=mno, 7=pqrs, 8=tuv, 9=wxyz. Gere todas as strings que escolhem exatamente uma letra para cada dígito mantendo sua ordem. A ordem dos resultados é livre.\n\nA plataforma local testa também a string vazia e espera lista vazia; o domínio da página oficial atual começa em comprimento 1."
  },
  "19": {
    "statement": "Remova o nó que está a position posições do fim da lista. A contagem começa em 1 no último nó e avança em direção à cabeça. Retorne head atualizado; se o único nó for removido, retorne null."
  },
  "20": {
    "statement": "Verifique se uma string de parênteses, colchetes e chaves está bem formada. Cada símbolo de abertura precisa de um fechamento do mesmo tipo, na ordem correta de aninhamento. Nenhum símbolo de fechamento pode aparecer sem uma abertura correspondente."
  },
  "21": {
    "statement": "Receba duas listas simplesmente encadeadas ordenadas de forma não decrescente. Combine-as em uma única lista ordenada que contenha todos os nós, inclusive duplicatas, reconectando os nós existentes. Retorne a cabeça da lista resultante; ambas podem estar vazias."
  },
  "22": {
    "statement": "Gere todas as strings de comprimento 2×pairs com pairs símbolos '(' e pairs símbolos ')'. A string precisa estar balanceada: todo prefixo contém pelo menos tantas aberturas quanto fechamentos, e o total de cada símbolo é igual. Não inclua resultados repetidos."
  },
  "23": {
    "statement": "Receba um array lists com k listas simplesmente encadeadas, todas ordenadas de forma não decrescente. Una seus elementos em uma única lista na mesma ordem numérica, preservando repetições. Algumas listas podem estar vazias; se todos estiverem vazios, retorne null."
  },
  "25": {
    "statement": "Divida a lista em grupos consecutivos de groupSize nós, a partir de head. Inverta a posição dos nós de cada grupo completo, mantendo o último grupo intacto se não tiver elementos suficientes. Não altere o campo val para simular a inversão; modifique apenas as ligações e retorne a nova cabeça."
  },
  "26": {
    "statement": "Receba um array em ordem não decrescente. Faça uma compactação no próprio array para que as primeiras k posições contenham cada valor distinto exatamente uma vez, mantendo a ordem original. Retorne k; os elementos restantes não importam."
  },
  "27": {
    "statement": "Receba numbers e um valor value. Remova todas as ocorrências desse valor sem criar um array de resultado. Retorne k, o número de elementos diferentes de value, e coloque esses elementos nas primeiras k posições de numbers; a ordem pode mudar. As posições depois desse prefixo não serão avaliadas."
  },
  "28": {
    "statement": "Receba text e pattern. Localize a primeira sequência contígua de caracteres de text exatamente igual a pattern. Retorne seu índice inicial, começando em zero; se não houver ocorrência, retorne -1."
  },
  "30": {
    "statement": "Todas as palavras de words têm o mesmo comprimento. Procure em text todas as posições nas quais começa um trecho formado pela concatenação de cada ocorrência de words exatamente uma vez, em qualquer ordem, sem separadores. Palavras repetidas devem ser usadas com a multiplicidade dada. Retorne todos os índices iniciais em base zero, em qualquer ordem.\n\nSe words = [\"ab\",\"cd\",\"ef\"], os trechos válidos incluem abcdef, abefcd, cdabef, cdefab, efabcd e efcdab; acdbef não é uma concatenação das palavras inteiras."
  },
  "33": {
    "statement": "Um array estritamente crescente foi possivelmente rotacionado em um pivô desconhecido. Por exemplo, parte final pode ter sido movida para o começo mantendo a ordem dentro de cada trecho. Encontre o índice de target na disposição atual, ou -1 se ausente, com tempo O(log n).\n\nUma rotação à esquerda de três posições em [0,1,2,4,5,6,7] produz [4,5,6,7,0,1,2]; o pivô k, quando existe, satisfaz 1 ≤ k < n."
  },
  "34": {
    "statement": "O array está ordenado de forma não decrescente e pode conter duplicatas. Localize o menor e o maior índice nos quais target ocorre e retorne [primeiro,último]. Quando não estiver presente, retorne [-1,-1]. Não faça uma busca linear para descobrir todo o intervalo."
  },
  "35": {
    "statement": "Um array está ordenado de forma estritamente crescente. Se target estiver presente, retorne seu índice em base zero. Caso contrário, devolva o índice em que a inserção de target manteria a ordem, incluindo 0 se vier antes de todos e n se vier depois de todos."
  },
  "36": {
    "statement": "Valide apenas as células preenchidas de um tabuleiro de Sudoku 9×9. Cada dígito de 1 a 9 pode aparecer no máximo uma vez por linha, coluna e região 3×3. O ponto representa uma posição vazia. Não é necessário resolver o Sudoku nem garantir que exista solução."
  },
  "39": {
    "statement": "Receba candidatos positivos distintos e target. Encontre todas as combinações de candidatos cuja soma seja exatamente target. Cada candidato pode ocorrer quantas vezes forem necessárias na mesma combinação. Duas combinações com as mesmas frequências são equivalentes, independentemente da ordem; retorne cada uma apenas uma vez.\n\nHá menos de 150 combinações válidas em cada entrada oficial."
  },
  "42": {
    "statement": "Uma sequência de barras verticais de largura 1 tem alturas heights[i]. Após chover, descubra quantas unidades de água ficam acumuladas entre as barras. Só fica água em uma posição se houver barreiras suficientes de ambos os lados; as extremidades não armazenam água."
  },
  "45": {
    "statement": "Partindo do índice 0, cada movimento pode avançar de uma até numbers[i] posições sem sair do array. Encontre a quantidade mínima de movimentos para chegar ao índice final. A entrada garante que isso é possível; um array unitário requer zero movimentos."
  },
  "46": {
    "statement": "Receba um array de inteiros todos distintos. Gere todas as ordens possíveis que usam cada elemento exatamente uma vez. Cada permutação contém o mesmo número de elementos da entrada; a ordem das permutações retornadas é livre."
  },
  "48": {
    "statement": "Gire a imagem representada por uma matriz quadrada 90 graus no sentido horário. O elemento da posição (linha,coluna) vai para (coluna,n-1-linha). Modifique a própria matriz: não aloque uma segunda matriz para guardar a rotação inteira."
  },
  "49": {
    "statement": "Separe words em grupos, de modo que duas strings pertençam ao mesmo grupo se e somente se tiverem os mesmos caracteres nas mesmas quantidades. Inclua todas as ocorrências de cada palavra da entrada, inclusive strings vazias. A ordem dos grupos e seus elementos não é exigida."
  },
  "50": {
    "statement": "Calcule base elevado ao expoente inteiro exponent. Expoente zero tem resultado 1; expoentes negativos representam o inverso da potência positiva correspondente. Retorne um double com precisão adequada, inclusive para expoente negativo de grande magnitude."
  },
  "52": {
    "statement": "Coloque size rainhas em um tabuleiro de xadrez size×size de modo que nenhuma rainha possa atacar outra. Isso exige no máximo uma por linha, coluna e cada diagonal nos dois sentidos. Conte as configurações diferentes; retorne somente a quantidade, e não os tabuleiros."
  },
  "53": {
    "statement": "Escolha um trecho contíguo e não vazio de numbers e calcule a soma de seus elementos. Entre todos os trechos possíveis, retorne a maior soma, não os índices. Valores negativos são permitidos; se todos forem negativos, ainda é obrigatório escolher pelo menos um."
  },
  "54": {
    "statement": "Retorne cada elemento de uma matriz retangular exatamente uma vez, percorrendo o contorno no sentido horário: para a direita, para baixo, para a esquerda e para cima. Repita a espiral na região interior até visitar todas as posições, inclusive matrizes com uma única linha ou coluna."
  },
  "55": {
    "statement": "Você começa no índice 0 de numbers. O valor de uma posição é a distância máxima que pode avançar a partir dela; é possível escolher um salto menor. Determine se existe uma sequência que alcance o último índice. Um zero não permite avanço daquela posição."
  },
  "56": {
    "statement": "Cada par [start,end] representa um intervalo fechado. Una todos os intervalos sobrepostos, inclusive os que se tocam em uma extremidade, e retorne intervalos disjuntos que cubram exatamente a mesma união. A entrada não precisa estar ordenada."
  },
  "57": {
    "statement": "Receba intervalos fechados, ordenados pelo início e sem sobreposição, e um intervalo novo. Insira-o na posição apropriada e una todas as interseções resultantes. O resultado permanece ordenado e disjunto. É válido criar um array de saída."
  },
  "58": {
    "statement": "Uma palavra é um trecho não vazio de caracteres diferentes de espaço. Receba text, que pode conter espaços iniciais, finais ou repetidos entre palavras, e devolva a quantidade de caracteres da última palavra, não a quantidade de palavras."
  },
  "61": {
    "statement": "Rotacione a lista steps posições para a direita. A cada rotação, o último nó torna-se o primeiro, mantendo a ordem dos demais. Retorne a nova cabeça, evitando alterar os valores dos nós. Uma lista vazia permanece vazia."
  },
  "63": {
    "statement": "Conte os caminhos distintos entre o canto superior esquerdo e o inferior direito de uma grade com obstáculos. Uma célula 0 é livre; uma célula 1 é bloqueada e não pode ser visitada. Só são permitidos passos para baixo ou para a direita. Se início ou destino estiver bloqueado, retorne zero.\n\nO número de caminhos possíveis é garantidamente de no máximo 2 × 10⁹."
  },
  "64": {
    "statement": "Cada célula da grade retangular contém um inteiro não negativo. Parta do canto superior esquerdo e chegue ao canto inferior direito movendo apenas uma posição à direita ou para baixo. Minimize a soma dos valores de todas as células visitadas, incluindo início e destino."
  },
  "66": {
    "statement": "digits contém os dígitos, do mais significativo ao menos significativo, de um inteiro não negativo. Incremente esse inteiro em uma unidade e devolva os dígitos resultantes na mesma ordem. Se todos os dígitos forem 9, o comprimento cresce em uma posição."
  },
  "67": {
    "statement": "As duas strings representam inteiros não negativos em base 2, com os dígitos mais significativos primeiro. Some os valores e devolva a soma também em base 2, como string, sem zeros iniciais desnecessários. Os operandos podem ser maiores que os tipos numéricos primitivos."
  },
  "68": {
    "statement": "Organize as palavras na ordem original em linhas de comprimento exatamente width. Coloque tantas palavras quanto couberem em cada linha com ao menos um espaço entre elas. Nas linhas intermediárias, distribua os espaços extras uniformemente entre os intervalos; quando não divisíveis, dê um espaço extra aos intervalos mais à esquerda. Em linhas de uma palavra e na última linha, alinhe à esquerda, usando um espaço entre as palavras e completando com espaços no fim."
  },
  "69": {
    "statement": "Dado um inteiro não negativo, encontre o maior inteiro r tal que r² ≤ number. É o arredondamento para baixo da raiz quadrada real. Não utilize operações prontas de raiz ou exponenciação; cuidado para não exceder a faixa de int ao testar quadrados.\n\nNão use funções prontas de potência, como Math.pow(x, 0.5), nem funções de raiz quadrada."
  },
  "70": {
    "statement": "Uma escada possui steps degraus e você começa no chão. Cada movimento sobe exatamente um ou dois degraus. Conte as maneiras diferentes de chegar exatamente ao topo, considerando ordens diferentes de movimentos como maneiras diferentes."
  },
  "71": {
    "statement": "Normalize um caminho absoluto do sistema Unix. Separe por barras, ignore componentes vazios e \".\", e faça \"..\" voltar ao diretório anterior, sem ultrapassar a raiz. Nomes como \"...\" são componentes normais. O resultado começa por /, não contém barras consecutivas nem barra final, exceto a própria raiz.\n\nDuas ou mais barras consecutivas equivalem a uma barra. ... e .... são nomes válidos de arquivos ou diretórios."
  },
  "72": {
    "statement": "Transforme first em second utilizando operações de custo unitário: inserir um caractere, remover um caractere ou substituir um caractere por outro. Retorne o número mínimo de operações; não há operação de troca direta de dois caracteres adjacentes. Strings vazias são permitidas."
  },
  "73": {
    "statement": "Para cada posição que já contém zero na matriz de entrada, torne zero toda a linha e toda a coluna dessa posição. Os zeros introduzidos durante a transformação não devem provocar novas expansões. Altere a matriz recebida sem retornar outra."
  },
  "74": {
    "statement": "A matriz retangular apresenta duas propriedades: cada linha está ordenada de forma não decrescente; o primeiro valor de cada linha é estritamente maior que o último valor da linha anterior. Determine se target está presente, devolvendo um booleano. A complexidade exigida é logarítmica no total de células."
  },
  "76": {
    "statement": "Encontre a menor substring contígua de text que contém todos os caracteres de target, inclusive repetições. A ordem dentro da janela não precisa coincidir com target; caracteres extras são permitidos. Se não existir uma janela válida, devolva \"\". A resposta mínima, quando existente, é única."
  },
  "77": {
    "statement": "Dados limit e count, enumere todos os conjuntos possíveis de count inteiros distintos escolhidos de 1 até limit, inclusive. A ordem interna da escolha não diferencia combinações; inclua cada conjunto uma vez, e a ordem da saída é livre."
  },
  "79": {
    "statement": "Receba uma grade de caracteres e uma palavra. Determine se existe um caminho que começa em qualquer célula e segue células vizinhas pelos quatro lados, formando os caracteres da palavra na ordem. A mesma célula não pode ser usada duas vezes nesse caminho. Diferencie letras maiúsculas e minúsculas."
  },
  "80": {
    "statement": "Receba um array ordenado e elimine as ocorrências excedentes de cada valor, mantendo no máximo duas. Trabalhe no mesmo array, preserve a ordem relativa e retorne k, o comprimento da parte válida. O conteúdo após k não importa.\n\nÉ obrigatório modificar o mesmo array usando espaço auxiliar O(1), sem alocar outro array."
  },
  "82": {
    "statement": "A lista de entrada está ordenada. Elimine todos os nós cujo valor aparece duas ou mais vezes, inclusive a primeira ocorrência. Apenas valores que apareciam exatamente uma vez devem permanecer na lista; retorne a nova cabeça."
  },
  "86": {
    "statement": "Reorganize a lista de modo que todos os nós com val menor que pivot venham antes dos nós com val maior ou igual. Dentro de cada um desses dois grupos, mantenha exatamente a ordem relativa original. Retorne a cabeça da lista reorganizada."
  },
  "88": {
    "statement": "Os arrays first e second já estão em ordem não decrescente. first possui firstCount + secondCount posições: apenas as primeiras firstCount contêm dados válidos; as posições finais são reserva, mesmo que contenham zeros. second possui secondCount elementos válidos. Escreva a união ordenada dos dois conjuntos de dados diretamente em first, incluindo todas as repetições. Não retorne um novo array."
  },
  "92": {
    "statement": "Receba head e duas posições left e right numeradas a partir de 1. Inverta a ordem dos nós no trecho inclusivo entre as posições, mantendo o restante da lista na mesma ordem. Reconecte os ponteiros e retorne a cabeça, que pode mudar se left for 1."
  },
  "97": {
    "statement": "Determine se combined pode ser formada intercalando todos os caracteres de first e second sem perder ou duplicar caracteres. A ordem relativa dentro de cada string original deve permanecer intacta, mas é permitido alternar entre elas em qualquer ponto. O comprimento de combined precisa ser a soma dos comprimentos das outras duas.\n\nFormalmente, first e second podem ser divididas em blocos contíguos alternados; a diferença entre as quantidades de blocos é de no máximo um. A concatenação começa por um bloco de uma das duas strings e alterna entre elas."
  },
  "98": {
    "statement": "Verifique se a árvore é uma BST válida. Para todo nó, todos os valores da sua subárvore esquerda precisam ser estritamente menores que val e todos os valores da direita estritamente maiores. Uma comparação apenas com os filhos imediatos não é suficiente; duplicatas violam a definição."
  },
  "100": {
    "statement": "Compare duas árvores binárias. Elas são iguais apenas se cada posição estrutural tem o mesmo valor e os mesmos filhos presentes ou ausentes. Duas referências null representam árvores iguais; não confunda árvores que têm os mesmos valores em posições diferentes."
  },
  "101": {
    "statement": "Uma árvore é simétrica se suas subárvores esquerda e direita forem imagens espelhadas uma da outra. Os nós em posições espelhadas devem ter o mesmo valor, e a presença ou ausência dos filhos também deve coincidir. Retorne true se a simetria existir."
  },
  "102": {
    "statement": "Faça um percurso por níveis da árvore binária. Agrupe os valores dos nós na mesma profundidade em uma lista, lendo da esquerda para a direita. A lista externa começa na raiz e termina no nível mais baixo; root null produz lista vazia."
  },
  "103": {
    "statement": "Agrupe os nós por profundidade, alternando a ordem de leitura: primeiro nível da esquerda para a direita, segundo da direita para a esquerda, terceiro da esquerda para a direita, e assim sucessivamente. Retorne uma lista de listas; não altere a árvore."
  },
  "104": {
    "statement": "Uma árvore binária possui no máximo dois filhos por nó. A profundidade máxima é a quantidade de nós no caminho mais longo entre a raiz e qualquer folha (nó sem filhos). Retorne zero se root for null; uma árvore com apenas a raiz tem profundidade 1."
  },
  "105": {
    "statement": "Receba os percursos preorder (raiz, esquerda, direita) e inorder (esquerda, raiz, direita) da mesma árvore binária. Os valores são distintos e os percursos são válidos. Reconstrua todas as relações de filhos e retorne sua raiz."
  },
  "106": {
    "statement": "Reconstrua uma árvore binária a partir de inorder (esquerda, raiz, direita) e postorder (esquerda, direita, raiz). Cada valor aparece uma vez nos dois arrays e eles descrevem a mesma árvore. Devolva a referência à raiz, com todos os filhos conectados corretamente."
  },
  "108": {
    "statement": "Dado um array crescente de inteiros distintos, construa uma BST que contenha exatamente esses valores e seja balanceada em altura. Para cada nó, as alturas das subárvores esquerda e direita diferem no máximo em 1. Retorne qualquer raiz que satisfaça essas condições."
  },
  "112": {
    "statement": "Procure um caminho que comece na raiz e termine obrigatoriamente em uma folha, somando o valor de todos os nós visitados. Retorne true se essa soma for target. Um caminho que para em nó interno não conta; árvore vazia não possui caminho."
  },
  "114": {
    "statement": "Reorganize a árvore recebida para formar uma lista encadeada usando os ponteiros right. A sequência de nós deve ser a mesma de um percurso em pré-ordem (raiz, esquerda, direita). Todos os ponteiros left ficam null; preserve os nós e valores originais, sem retornar nova árvore."
  },
  "117": {
    "statement": "Cada nó contém left, right e next. Preencha next para apontar para o vizinho imediatamente à direita no mesmo nível, mesmo se não for irmão. O último nó de cada nível deve ter next igual a null. Inicialmente os ponteiros next são null; a árvore pode ser incompleta. Retorne root."
  },
  "120": {
    "statement": "O triângulo tem uma linha com um elemento, a seguinte com dois, e assim por diante. Comece no topo; da coluna j de uma linha, só é possível ir à coluna j ou j+1 da linha abaixo. Some os valores escolhidos, incluindo topo e base, e devolva a menor soma de um caminho completo."
  },
  "121": {
    "statement": "O valor prices[i] é o preço de uma ação no dia i. Escolha um dia para comprar e outro dia posterior para vender a mesma ação, realizando no máximo uma transação. Retorne a maior diferença positiva entre preço de venda e compra; se nenhum negócio gerar lucro, retorne zero."
  },
  "122": {
    "statement": "Cada posição de prices representa um dia. É permitido comprar e vender repetidamente, inclusive vender e voltar a comprar no mesmo dia, mas nunca possuir mais de uma ação ao mesmo tempo. Maximize a soma dos lucros de transações concluídas; não é obrigatório negociar."
  },
  "123": {
    "statement": "Cada prices[i] é o preço de uma ação naquele dia. Escolha no máximo duas transações completas, cada uma com compra antes de venda. Nunca mantenha mais de uma ação simultaneamente: conclua a primeira venda antes de realizar a próxima compra. Retorne o lucro total máximo, com zero se nenhuma negociação vantajosa existir."
  },
  "124": {
    "statement": "Um caminho é uma sequência não vazia de nós conectados por arestas, sem visitar um nó duas vezes. Pode começar e terminar em quaisquer nós, sem passar necessariamente pela raiz, e pode atravessar um ancestral conectando ramos. Retorne a maior soma dos valores ao longo de qualquer caminho. Se tudo for negativo, ainda é obrigatório escolher ao menos um nó."
  },
  "125": {
    "statement": "Determine se text é igual quando lida nos dois sentidos, depois de descartar caracteres que não são letras ou dígitos e desconsiderar diferenças entre maiúsculas e minúsculas. Se nada restar, a string é considerada palíndroma."
  },
  "127": {
    "statement": "Procure uma sequência de transformação entre beginWord e endWord. Cada passo muda exatamente uma letra, sem mudar o comprimento. Todas as palavras depois da inicial precisam pertencer a wordList, inclusive a final. Retorne o comprimento da menor sequência contando as palavras inicial e final; se não existir, retorne 0."
  },
  "128": {
    "statement": "Encontre o comprimento da maior cadeia de inteiros consecutivos que aparecem no array, ainda que estejam espalhados em posições diferentes. Repetições não aumentam o comprimento. Retorne 0 para array vazio; o algoritmo deve ter tempo O(n)."
  },
  "129": {
    "statement": "Cada nó contém um dígito de 0 a 9. Leia os dígitos de cada caminho da raiz até uma folha como um número em base decimal, na ordem visitada. Some os números de todos os caminhos completos e retorne o total.\n\nO caminho 1→2→3 representa 123. É garantido que a soma final cabe em um inteiro de 32 bits."
  },
  "130": {
    "statement": "O tabuleiro contém 'X' e 'O'. Uma região consiste em células 'O' conectadas pelos lados. Capture toda região que não consegue alcançar nenhuma borda por um caminho de células 'O', substituindo seus caracteres por 'X'. Mantenha intactas as regiões ligadas à borda e modifique o próprio tabuleiro."
  },
  "133": {
    "statement": "Dado um nó de um grafo não direcionado e conectado, crie uma cópia profunda de todo o grafo alcançável. Cada novo Node possui o mesmo val e uma lista neighbors equivalente, mas todas as referências devem apontar para novos objetos, preservando ciclos e ligações. Retorne a cópia do nó recebido; null gera null.\n\nQuando o grafo não é vazio, o nó recebido é o de valor 1. Na representação de listas de adjacência, os elementos da lista i descrevem os vizinhos do nó de valor i+1."
  },
  "134": {
    "statement": "Há n postos em uma rota circular. gas[i] é o combustível disponível no posto i; cost[i] é o consumo para ir ao posto seguinte. Você começa com tanque vazio em um posto à escolha, com capacidade ilimitada. Retorne o índice de partida que permite dar a volta no sentido crescente sem ficar com combustível negativo, ou -1. Caso exista, a resposta é única."
  },
  "135": {
    "statement": "Há crianças em fila, cada uma com avaliação ratings[i]. Distribua doces obedecendo a duas regras: toda criança recebe pelo menos um; uma criança cuja avaliação seja maior que a de um vizinho imediato precisa receber mais doces que esse vizinho. Avaliações iguais não impõem relação. Retorne a menor quantidade total possível."
  },
  "136": {
    "statement": "Todos os números do array aparecem exatamente duas vezes, com exceção de um único número que aparece uma vez. Identifique o valor excepcional em tempo linear, sem usar uma coleção de tamanho proporcional à entrada.\n\nA exigência é tempo O(n) e espaço auxiliar O(1)."
  },
  "137": {
    "statement": "Todos os números aparecem exatamente três vezes, exceto um que aparece uma única vez. Retorne esse valor, inclusive se for negativo. A frequência prometida permite uma solução em tempo linear e espaço auxiliar constante.\n\nA exigência é tempo O(n) e espaço auxiliar O(1)."
  },
  "138": {
    "statement": "Cada nó da lista contém val, next e random. random pode apontar para qualquer nó da mesma lista, inclusive para o próprio nó, ou null. Crie uma lista totalmente independente: os novos nós devem ter os mesmos valores e reproduzir todas as relações next e random, sem apontar para nenhum objeto original. Retorne a cabeça da cópia; head null deve resultar em null.\n\nA entrada serializada usa pares [val, random_index], onde random_index é o índice baseado em zero de um nó ou null. O método recebe apenas head. Se X.random apontava para Y, a cópia de X deve apontar para a cópia de Y."
  },
  "139": {
    "statement": "Determine se text pode ser particionada completamente em uma ou mais palavras presentes em dictionary. As palavras precisam cobrir segmentos contíguos sem lacunas, respeitando a ordem dos caracteres. Cada palavra do vocabulário pode ser usada várias vezes ou não ser usada."
  },
  "141": {
    "statement": "Receba a referência head de uma lista simplesmente encadeada. Determine se, seguindo next a partir dela, é possível visitar novamente o mesmo objeto ListNode. Valores repetidos não significam ciclo. Uma lista vazia ou com final null não contém ciclo. O avaliador pode criar uma ligação de volta a um nó anterior, mas não fornece sua posição ao método.\n\nO parâmetro pos pertence à representação de teste: não é passado ao método. Se pos for -1, o último next é null."
  },
  "146": {
    "statement": "Implemente um cache de capacidade positiva que associa chaves a valores. get(key) retorna o valor ou -1 se a chave estiver ausente. put(key,value) atualiza uma chave existente ou insere uma nova; se isso superar a capacidade, remova a chave usada há mais tempo. Tanto uma leitura bem-sucedida quanto uma atualização devem tornar a chave a mais recentemente usada. Cada operação deve ter tempo médio O(1)."
  },
  "148": {
    "statement": "Ordene uma lista simplesmente encadeada pelos valores dos nós, em ordem não decrescente, preservando todas as ocorrências. Retorne a cabeça após a reorganização. Uma lista vazia já está ordenada."
  },
  "149": {
    "statement": "Cada par [x,y] representa um ponto distinto no plano cartesiano. Considere retas de qualquer inclinação, inclusive verticais e horizontais. Retorne o maior número de pontos que podem pertencer à mesma reta; a reta não precisa passar pela origem."
  },
  "150": {
    "statement": "Avalie uma expressão aritmética na notação polonesa reversa: os operandos aparecem antes do operador. Cada operador (+, -, *, /) combina os dois operandos anteriores ainda disponíveis, respeitando a ordem para subtração e divisão. A divisão inteira descarta a parte fracionária em direção a zero. Retorne o único resultado final.\n\nA expressão é válida, não há divisão por zero e resultados intermediários e final cabem em um inteiro de 32 bits."
  },
  "151": {
    "statement": "Inverta a ordem das palavras, não os caracteres de cada palavra. Palavras são separadas por um ou mais espaços. A string retornada precisa ter exatamente um espaço entre palavras e nenhum nas extremidades."
  },
  "153": {
    "statement": "Um array de valores distintos originalmente crescentes sofreu uma rotação circular, possivelmente completa, de modo que ainda pode estar ordenado. Determine seu menor valor sem ordenar novamente e em tempo O(log n).\n\nO array [0,1,2,4,5,6,7] rotacionado quatro vezes à direita torna-se [4,5,6,7,0,1,2]; sete rotações retornam ao array inicial."
  },
  "155": {
    "statement": "Implemente uma pilha inicialmente vazia. push(value) coloca um valor no topo; pop() remove o topo; top() retorna o topo sem remover; getMin() retorna o menor valor entre todos os elementos atuais. Valores duplicados são permitidos. Cada chamada deve executar em O(1), incluindo a consulta do mínimo."
  },
  "162": {
    "statement": "Um pico é uma posição cujo valor é estritamente maior que os vizinhos imediatos. Considere os valores fora do array como menos infinito. Se houver vários picos, qualquer índice em base zero serve. Os elementos adjacentes sempre são diferentes e a solução deve ter tempo logarítmico."
  },
  "167": {
    "statement": "O array numbers está ordenado de forma não decrescente. Localize dois elementos em posições distintas cuja soma seja target. Retorne exatamente dois índices em ordem crescente e numerados a partir de 1. Há uma única resposta e não é permitido reutilizar o mesmo elemento.\n\nA solução deve usar espaço extra constante, O(1)."
  },
  "169": {
    "statement": "O elemento majoritário é aquele cuja frequência supera estritamente metade do comprimento do array, ou seja, floor(n/2). Encontre e devolva esse valor, não sua frequência. A entrada garante sua existência."
  },
  "172": {
    "statement": "Calcule a quantidade de zeros consecutivos no final da representação decimal de number!, em que n! é o produto 1×2×…×n e 0!=1. Retorne apenas a contagem, sem calcular um fatorial gigantesco."
  },
  "173": {
    "statement": "Implemente um iterador sobre uma árvore binária de busca. BSTIterator(root) inicializa a estrutura antes do menor elemento. hasNext() informa se resta um elemento; next() avança e retorna o próximo valor na ordem crescente correspondente ao percurso inorder. Não haverá next() quando não existe próximo.\n\nA construção do iterador começa antes do menor valor; cada chamada a next tem um próximo elemento válido."
  },
  "188": {
    "statement": "Receba limit e uma sequência de preços diários. Realize até limit transações de compra e venda, comprando antes de vender e sem manter duas posições abertas simultaneamente. É permitido escolher menos transações, inclusive zero. Retorne o maior lucro acumulado."
  },
  "189": {
    "statement": "Desloque cada elemento steps posições para a direita; quem ultrapassar o último índice volta ao início. Faça a transformação no array recebido. Zero passos mantém a entrada, e steps pode exceder o comprimento."
  },
  "190": {
    "statement": "Considere exatamente os 32 bits de number, incluindo zeros à esquerda. Inverta sua ordem: o bit da posição i passa para 31-i. Retorne os bits resultantes como int Java; o valor exibido pode ser negativo quando o bit mais significativo for 1.\n\nA página oficial atual restringe n a números pares não negativos. O editor local ainda testa um número ímpar, cuja inversão pode produzir um int negativo."
  },
  "191": {
    "statement": "Retorne o número de bits iguais a 1 na representação binária de number. A contagem é a quantidade de posições ligadas, não o valor numérico. Nesta versão Java considere os 32 bits do int, com os zeros iniciais. O problema oficial considera number positivo."
  },
  "198": {
    "statement": "Há casas em fila, cada uma contendo numbers[i] em dinheiro. Escolha um conjunto de casas para maximizar a soma obtida, sem escolher duas posições consecutivas. É permitido ignorar quaisquer casas; a primeira e a última não são vizinhas entre si nesta versão."
  },
  "199": {
    "statement": "Imagine observar a árvore binária de seu lado direito. Para cada profundidade, determine o nó visível, isto é, o mais à direita entre os nós existentes naquele nível. Retorne os valores da raiz ao nível mais profundo. Uma árvore vazia produz lista vazia."
  },
  "200": {
    "statement": "Uma grade retangular contém terra '1' e água '0'. Uma ilha é um conjunto de células de terra conectadas por lados (acima, abaixo, esquerda ou direita); ligações diagonais não contam. As bordas externas são cercadas por água. Retorne o total de componentes de terra separados."
  },
  "201": {
    "statement": "Receba left e right não negativos. Aplique a operação AND bit a bit a todos os inteiros do intervalo inclusivo de left até right e retorne o resultado. Um bit só permanece ligado se estiver ligado em todos os números do intervalo, que pode ser muito grande."
  },
  "202": {
    "statement": "Comece pelo inteiro positivo number. Substitua-o pela soma dos quadrados de seus dígitos decimais e repita. Se a sequência alcançar 1, devolva true; se entrar em um ciclo que nunca contém 1, devolva false."
  },
  "205": {
    "statement": "Duas strings são isomorfas quando é possível substituir cada caractere da primeira de maneira consistente e obter a segunda. Cada caractere original deve mapear para um único caractere, e dois caracteres diferentes não podem mapear para o mesmo destino. Mapear um caractere para ele mesmo é válido; a ordem não muda."
  },
  "207": {
    "statement": "Há courseCount cursos identificados de 0 a courseCount-1. Cada par [a,b] indica que b deve ser concluído antes de a. Determine se é possível cumprir todos os pré-requisitos e concluir todas as disciplinas. Não é necessário fornecer a ordem; ciclos de dependência tornam isso impossível.\n\nComo exemplo, [0,1] significa que o curso 1 precisa ser concluído antes do curso 0."
  },
  "208": {
    "statement": "Implemente uma árvore de prefixos inicialmente vazia. insert(word) registra uma palavra; search(word) retorna se a palavra completa foi registrada; startsWith(prefix) retorna se existe alguma palavra registrada que começa com aquele prefixo. Inserir uma palavra não registra automaticamente seus prefixos como palavras completas."
  },
  "209": {
    "statement": "Receba um array de inteiros positivos e um target positivo. Considere todos os trechos contíguos não vazios de numbers cuja soma seja maior ou igual a target. Retorne o comprimento do trecho mais curto, ou 0 quando nenhum atender a condição."
  },
  "210": {
    "statement": "Dados courseCount cursos numerados a partir de zero e pares [a,b] indicando que b precede a, produza uma sequência que contenha todos os cursos exatamente uma vez e satisfaça as dependências. Se existirem várias sequências válidas, qualquer uma serve; na impossibilidade, devolva array vazio.\n\nComo exemplo, [0,1] significa que o curso 1 precisa ser concluído antes do curso 0."
  },
  "211": {
    "statement": "Implemente uma coleção de palavras inicialmente vazia. addWord(word) registra uma palavra; search(word) indica se alguma palavra registrada corresponde ao padrão inteiro. Um ponto no padrão substitui qualquer uma única letra; os demais caracteres exigem igualdade. O comprimento deve ser igual, e pontos não podem representar zero ou várias letras."
  },
  "212": {
    "statement": "Receba uma grade de letras e uma lista de palavras. Retorne todas as palavras que possam ser formadas por um caminho de células conectadas horizontal ou verticalmente, seguindo a ordem dos caracteres. Uma célula pode ser usada no máximo uma vez por caminho, mas pode ser usada em caminhos de outras palavras. Não repita palavras no resultado."
  },
  "215": {
    "statement": "Encontre o elemento na posição position quando numbers é organizado em ordem decrescente. Elementos repetidos continuam ocupando posições separadas: não procure o position-ésimo valor distinto. Retorne apenas o valor. Considere como resolver sem ordenar todo o array."
  },
  "217": {
    "statement": "Receba um array de inteiros e verifique se existe pelo menos um valor que ocorre em duas ou mais posições. Retorne true assim que for possível afirmar que há duplicata; se todos os elementos forem distintos, retorne false. Não é necessário informar qual número se repete nem quantas vezes."
  },
  "219": {
    "statement": "Procure duas posições distintas i e j em numbers com o mesmo valor e distância absoluta entre índices de no máximo distance. Retorne true se alguma dupla satisfizer simultaneamente as duas condições."
  },
  "221": {
    "statement": "Uma matriz retangular de caracteres contém '0' e '1'. Encontre o maior subquadrado contíguo formado exclusivamente por '1', alinhado às linhas e colunas. Retorne sua área, isto é, o lado ao quadrado; se não existir nenhuma célula '1', retorne 0."
  },
  "222": {
    "statement": "A árvore binária é completa: todos os níveis anteriores ao último estão cheios; o último é preenchido da esquerda para a direita, sem lacunas. Conte todos os nós, inclusive a raiz. Uma árvore vazia tem zero nós. O algoritmo precisa ser mais rápido do que visitar todos os nós individualmente."
  },
  "224": {
    "statement": "Calcule uma expressão textual válida formada por inteiros não negativos, operadores + e -, parênteses e espaços; o sinal menos também pode ser unário, como em \"-(2+3)\". Respeite o agrupamento por parênteses e a precedência do sinal. Não use avaliação pronta de expressões."
  },
  "226": {
    "statement": "Inverta uma árvore binária trocando, para cada nó, a subárvore esquerda com a direita. Faça isso em todos os níveis e retorne a raiz da árvore resultante. A árvore vazia permanece vazia."
  },
  "228": {
    "statement": "O array está ordenado de forma estritamente crescente. Divida-o nos menores intervalos possíveis de valores inteiros consecutivos, cobrindo todos os elementos sem incluir nenhum ausente. Para um intervalo unitário escreva \"a\"; para intervalo de a até b escreva \"a->b\". Devolva os intervalos na ordem crescente."
  },
  "230": {
    "statement": "Dada uma árvore binária de busca e um inteiro position, encontre o valor que ocupa a posição position quando todos os valores são enumerados em ordem crescente, contando a partir de 1. Retorne o valor, e não o nó."
  },
  "236": {
    "statement": "Receba root e referências a dois nós, first e second, que estão na árvore. O ancestral comum mais baixo é o nó mais profundo cuja subárvore contém ambos. Um nó também pode ser ancestral de si mesmo. Retorne o objeto TreeNode existente, não um novo nó com o mesmo valor."
  },
  "238": {
    "statement": "Para cada índice i, produza o produto de todos os valores de numbers exceto numbers[i]. Retorne um array do mesmo comprimento. Zeros e valores negativos são válidos. A solução deve executar em tempo linear e não pode usar divisão.\n\nQualquer produto de prefixo ou sufixo cabe em inteiro de 32 bits."
  },
  "242": {
    "statement": "Determine se duas strings possuem exatamente os mesmos caracteres com as mesmas frequências, sem exigir a mesma ordem. Se uma letra surgir mais vezes em uma string, elas não são anagramas. Devolva um booleano."
  },
  "274": {
    "statement": "Cada número em citations informa quantas vezes um artigo foi citado. Determine o maior inteiro h para o qual há pelo menos h artigos com no mínimo h citações cada. Os artigos não precisam vir ordenados; se nenhum foi citado, o resultado é 0."
  },
  "289": {
    "statement": "O tabuleiro contém células mortas (0) e vivas (1). Cada célula tem até oito vizinhas, contando diagonais. A próxima geração é calculada a partir do mesmo estado original: uma viva morre com menos de duas ou mais de três vizinhas vivas, e sobrevive com duas ou três; uma morta nasce com exatamente três. Atualize o próprio tabuleiro."
  },
  "290": {
    "statement": "Associe cada caractere de pattern a uma palavra inteira de text, preservando a ordem. A correspondência deve ser bijetiva: o mesmo caractere sempre corresponde à mesma palavra e caracteres distintos correspondem a palavras distintas. A quantidade de palavras deve ser igual à quantidade de caracteres do padrão."
  },
  "295": {
    "statement": "Implemente uma estrutura inicialmente vazia que recebe valores continuamente. addNum(number) insere mais uma ocorrência do número; findMedian() retorna a mediana dos valores existentes, isto é, o central na ordem crescente ou a média dos dois centrais. A consulta não remove elementos nem altera a coleção.\n\nPor exemplo, [2,3,4] tem mediana 3 e [2,3] tem mediana 2,5. Aceitam-se respostas com erro de até 10⁻⁵."
  },
  "300": {
    "statement": "Encontre o comprimento da subsequência estritamente crescente mais longa. É possível pular elementos do array, porém a ordem original deve ser preservada. Valores iguais não podem aparecer consecutivamente em uma cadeia crescente. Retorne somente o comprimento."
  },
  "322": {
    "statement": "Você possui uma quantidade ilimitada de moedas de cada denominação em coins. Encontre a menor quantidade de moedas cuja soma seja exatamente amount. Se for impossível formar o total, retorne -1. Para amount igual a zero, nenhuma moeda é necessária."
  },
  "373": {
    "statement": "Receba dois arrays ordenados de forma não decrescente. Um par é formado escolhendo uma posição de first e uma posição de second. Entre todos os pares possíveis, selecione count com as menores somas. Posições diferentes podem gerar pares com valores iguais, e essas ocorrências são distintas. Retorne os pares, não apenas suas somas."
  },
  "380": {
    "statement": "Implemente uma estrutura inicialmente vazia. insert(value) adiciona value se ausente e informa se houve inclusão; remove(value) exclui se presente e informa se houve remoção; getRandom() retorna um elemento atual, dando a todos a mesma probabilidade. Não permita duplicatas. As três operações devem ter custo médio constante."
  },
  "383": {
    "statement": "Determine se note pode ser construída com caracteres de magazine. Cada ocorrência de uma letra na revista só pode ser usada uma vez; a ordem pode mudar e é permitido sobrar caracteres. Retorne true apenas se todas as quantidades necessárias estiverem disponíveis."
  },
  "392": {
    "statement": "Determine se candidate é uma subsequência de text: seus caracteres podem ocupar índices não contíguos em text, desde que apareçam na mesma ordem. É permitido remover zero ou mais caracteres de text, mas não rearranjá-los. A string vazia é subsequência de qualquer string.\n\nace é subsequência de abcde; aec não é, por inverter a ordem de dois caracteres."
  },
  "399": {
    "statement": "Cada par [a,b] em equations indica uma equação a/b com resultado values[i]. As consultas queries pedem outras divisões entre variáveis; combine as relações conhecidas, inclusive inversões, para calcular os valores. Se uma variável nunca apareceu ou a razão não puder ser deduzida, retorne -1.0 nessa consulta; uma variável conhecida dividida por si mesma vale 1.\n\nAs equações são válidas e sem contradições; nenhuma consulta exige uma divisão por zero."
  },
  "427": {
    "statement": "A matriz quadrada de 0 e 1 precisa ser representada por uma quad-tree. Se uma região contém somente valores iguais, crie uma folha com isLeaf=true e val correspondente, sem filhos. Caso contrário, crie um nó interno com isLeaf=false e quatro filhos que representam os quadrantes superior esquerdo, superior direito, inferior esquerdo e inferior direito; val de nó interno é livre. Aplique as regras recursivamente até cobrir todo o grid.\n\nA saída oficial é uma serialização em ordem de níveis, com pares [isLeaf,val], booleanos escritos como 0 ou 1 e null indicando uma região sem nó. O método retorna a raiz dessa estrutura, não a lista serializada."
  },
  "433": {
    "statement": "Cada gene tem oito caracteres entre A, C, G, T. Uma mutação altera exatamente uma posição para outra dessas letras. Comece em start, que é considerado válido mesmo fora do banco, e alcance end usando exclusivamente genes intermediários e finais presentes em bank. Retorne o número mínimo de mutações ou -1.\n\nAACCGGTT → AACCGGTA é uma mutação porque muda exatamente uma posição."
  },
  "452": {
    "statement": "Cada balão se estende horizontalmente de start a end, inclusive. Uma flecha vertical disparada na coordenada x estoura simultaneamente todos os balões com start ≤ x ≤ end. Determine o menor número de flechas necessário para estourar todos; não precisa devolver suas coordenadas."
  },
  "502": {
    "statement": "Você tem initialCapital de recursos e pode concluir no máximo limit projetos distintos. O projeto i exige possuir pelo menos capital[i] antes de começar e, quando termina, acrescenta profits[i] ao capital disponível; o requisito não é descontado. Escolha os projetos em qualquer ordem, uma vez cada, para maximizar o capital final. Pode parar antes de atingir limit.\n\nO capital máximo final cabe em um inteiro com sinal de 32 bits."
  },
  "530": {
    "statement": "Dada uma árvore binária de busca, encontre o menor valor de |a.val − b.val| entre quaisquer dois nós distintos, não só nós diretamente conectados. Retorne a diferença absoluta mínima. Uma BST disponibiliza os valores em ordem crescente no percurso inorder."
  },
  "637": {
    "statement": "Calcule, para cada profundidade da árvore, a soma dos valores dos nós daquele nível dividida pela quantidade de nós existentes nele. Retorne as médias como números de ponto flutuante na ordem de cima para baixo.\n\nO avaliador oficial aceita uma diferença numérica de até 10⁻⁵."
  },
  "704": {
    "statement": "Receba um array ordenado de forma estritamente crescente e um alvo. Retorne o índice em base zero do alvo quando presente, ou -1 caso esteja ausente. O algoritmo deve reduzir o intervalo de busca a cada etapa e executar em tempo logarítmico, sem percorrer todos os elementos."
  },
  "909": {
    "statement": "Em um tabuleiro n×n, as casas são numeradas de 1 a n² começando no canto inferior esquerdo, invertendo a direção a cada linha. Começando na casa 1, em cada turno avance de 1 a 6 casas sem ultrapassar n². Se a casa de chegada contém um valor diferente de -1, vá imediatamente para essa casa indicada; siga no máximo um teleporte por turno, mesmo que o destino tenha outro. Minimize o número de turnos até n², ou retorne -1 se inalcançável.\n\nExemplo adicional de regra: no tabuleiro [[-1,4],[-1,3]], ao cair na casa 2 siga para 3, mas não siga a próxima escada para 4 no mesmo turno."
  },
  "918": {
    "statement": "O array é circular: após a última posição, a próxima é a primeira. Escolha um trecho contíguo não vazio, que pode cruzar essa fronteira, mas não pode visitar nenhuma posição mais de uma vez. Retorne a maior soma possível; todos os números podem ser negativos."
  }
}
