// server/interview-problems.js
export const interviewProblems = [
  {
    "number": 88,
    "title": "Merge Sorted Array",
    "slug": "merge-sorted-array",
    "category": "Array / String",
    "difficulty": "Easy",
    "signature": "void merge(int[] first, int firstCount, int[] second, int secondCount)",
    "description": "Mescle os elementos válidos dos dois arrays ordenados em first, que tem espaço suficiente, sem retornar outro array.",
    "hint": "Preencha first do fim para o início.",
    "examples": [
      {
        "expression": "!int[] a = {1,3,0,0}; merge(a,2,new int[]{2,4},2); a",
        "expected": "[1, 2, 3, 4]"
      },
      {
        "expression": "!int[] a = {0}; merge(a,0,new int[]{5},1); a",
        "expected": "[5]"
      }
    ]
  },
  {
    "number": 27,
    "title": "Remove Element",
    "slug": "remove-element",
    "category": "Array / String",
    "difficulty": "Easy",
    "signature": "int removeElement(int[] numbers, int value)",
    "description": "Remova todas as ocorrências de value no próprio array e retorne a quantidade restante; a ordem não importa.",
    "hint": "Use um índice de escrita.",
    "examples": [
      {
        "expression": "!int[] a = {3,2,2,3}; int count = removeElement(a,3); sortedPrefix(a,count)",
        "expected": "[2, 2]"
      },
      {
        "expression": "!int[] a = {1,1}; int count = removeElement(a,1); sortedPrefix(a,count)",
        "expected": "[]"
      }
    ]
  },
  {
    "number": 26,
    "title": "Remove Duplicates from Sorted Array",
    "slug": "remove-duplicates-from-sorted-array",
    "category": "Array / String",
    "difficulty": "Easy",
    "signature": "int removeDuplicates(int[] numbers)",
    "description": "Compacte um array ordenado mantendo uma ocorrência de cada valor; retorne o tamanho do prefixo válido.",
    "hint": "Compare com o último elemento escrito.",
    "examples": [
      {
        "expression": "!int[] a = {1,1,2}; int count = removeDuplicates(a); Arrays.copyOf(a,count)",
        "expected": "[1, 2]"
      },
      {
        "expression": "!int[] a = {5,5,5}; int count = removeDuplicates(a); Arrays.copyOf(a,count)",
        "expected": "[5]"
      }
    ]
  },
  {
    "number": 80,
    "title": "Remove Duplicates from Sorted Array II",
    "slug": "remove-duplicates-from-sorted-array-ii",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "int removeDuplicates(int[] numbers)",
    "description": "Compacte um array ordenado mantendo no máximo duas ocorrências de cada valor. Retorne o tamanho do prefixo.",
    "hint": "Compare o próximo valor com a posição de escrita menos dois.",
    "examples": [
      {
        "expression": "!int[] a = {1,1,1,2,2,3}; int count = removeDuplicates(a); Arrays.copyOf(a,count)",
        "expected": "[1, 1, 2, 2, 3]"
      },
      {
        "expression": "!int[] a = {0,0,0}; int count = removeDuplicates(a); Arrays.copyOf(a,count)",
        "expected": "[0, 0]"
      }
    ]
  },
  {
    "number": 169,
    "title": "Majority Element",
    "slug": "majority-element",
    "category": "Array / String",
    "difficulty": "Easy",
    "signature": "int majorityElement(int[] numbers)",
    "description": "Encontre o valor que ocorre mais de metade das vezes. Ele sempre existe.",
    "hint": "Considere o algoritmo de votação de Boyer-Moore.",
    "examples": [
      {
        "expression": "new int[]{2,2,1,2,3}",
        "expected": "2"
      },
      {
        "expression": "new int[]{-1}",
        "expected": "-1"
      }
    ]
  },
  {
    "number": 189,
    "title": "Rotate Array",
    "slug": "rotate-array",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "void rotate(int[] numbers, int steps)",
    "description": "Rotacione o array à direita steps posições no próprio array.",
    "hint": "Reduza steps pelo comprimento e use inversões.",
    "examples": [
      {
        "expression": "!int[] a = {1,2,3,4,5}; rotate(a,2); a",
        "expected": "[4, 5, 1, 2, 3]"
      },
      {
        "expression": "!int[] a = {1,2}; rotate(a,3); a",
        "expected": "[2, 1]"
      }
    ]
  },
  {
    "number": 121,
    "title": "Best Time to Buy and Sell Stock",
    "slug": "best-time-to-buy-and-sell-stock",
    "category": "Array / String",
    "difficulty": "Easy",
    "existingId": "26-best-time-to-buy-and-sell-stock"
  },
  {
    "number": 122,
    "title": "Best Time to Buy and Sell Stock II",
    "slug": "best-time-to-buy-and-sell-stock-ii",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "int maxProfit(int[] prices)",
    "description": "Maximize o lucro comprando e vendendo uma ação quantas vezes desejar, sem manter mais de uma simultaneamente.",
    "hint": "Some os aumentos entre dias consecutivos.",
    "examples": [
      {
        "expression": "new int[]{7,1,5,3,6,4}",
        "expected": "7"
      },
      {
        "expression": "new int[]{5,4,3}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 55,
    "title": "Jump Game",
    "slug": "jump-game",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "boolean canJump(int[] numbers)",
    "description": "Cada valor indica o salto máximo a partir da posição. Determine se o último índice é alcançável.",
    "hint": "Mantenha o índice mais distante alcançável.",
    "examples": [
      {
        "expression": "new int[]{2,3,1,1,4}",
        "expected": "true"
      },
      {
        "expression": "new int[]{3,2,1,0,4}",
        "expected": "false"
      }
    ]
  },
  {
    "number": 45,
    "title": "Jump Game II",
    "slug": "jump-game-ii",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "int jump(int[] numbers)",
    "description": "Retorne o mínimo de saltos para alcançar o último índice, que é garantidamente alcançável.",
    "hint": "Expanda o alcance por camadas.",
    "examples": [
      {
        "expression": "new int[]{2,3,1,1,4}",
        "expected": "2"
      },
      {
        "expression": "new int[]{0}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 274,
    "title": "H-Index",
    "slug": "h-index",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "int hIndex(int[] citations)",
    "description": "Ache o maior h para o qual pelo menos h artigos têm número de citações maior ou igual a h.",
    "hint": "Ordene ou conte frequências por faixa.",
    "examples": [
      {
        "expression": "new int[]{3,0,6,1,5}",
        "expected": "3"
      },
      {
        "expression": "new int[]{0,0}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 380,
    "title": "Insert Delete GetRandom O(1)",
    "slug": "insert-delete-getrandom-o1",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "DESIGN",
    "description": "Implemente RandomizedSet: insert e remove retornam se alteraram o conjunto; getRandom devolve um elemento uniforme. Busque O(1) médio nas três operações.",
    "hint": "Combine HashMap de índices com uma lista e troque o último elemento.",
    "examples": [
      {
        "expression": "!RandomizedSet set = new RandomizedSet(); set.insert(4) && !set.insert(4) && set.insert(7) && set.remove(4) && !set.remove(4) && set.getRandom() == 7",
        "expected": "true"
      },
      {
        "expression": "!RandomizedSet set = new RandomizedSet(); set.insert(8) && set.insert(9) && (Arrays.asList(8,9).contains(set.getRandom()))",
        "expected": "true"
      }
    ]
  },
  {
    "number": 238,
    "title": "Product of Array Except Self",
    "slug": "product-of-array-except-self",
    "category": "Array / String",
    "difficulty": "Medium",
    "existingId": "28-product-of-array-except-self"
  },
  {
    "number": 134,
    "title": "Gas Station",
    "slug": "gas-station",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "int canCompleteCircuit(int[] gas, int[] cost)",
    "description": "Retorne o índice inicial que permite completar o circuito circular sem ficar sem combustível, ou -1 se impossível. A solução, quando existe, é única.",
    "hint": "Reinicie o candidato quando o saldo do trecho ficar negativo.",
    "examples": [
      {
        "expression": "new int[]{1,2,3,4,5},new int[]{3,4,5,1,2}",
        "expected": "3"
      },
      {
        "expression": "new int[]{2,3,4},new int[]{3,4,3}",
        "expected": "-1"
      }
    ]
  },
  {
    "number": 135,
    "title": "Candy",
    "slug": "candy",
    "category": "Array / String",
    "difficulty": "Hard",
    "signature": "int candy(int[] ratings)",
    "description": "Distribua o mínimo de doces: cada criança recebe pelo menos um e recebe mais que cada vizinho de avaliação menor.",
    "hint": "Faça duas passagens em sentidos opostos.",
    "examples": [
      {
        "expression": "new int[]{1,0,2}",
        "expected": "5"
      },
      {
        "expression": "new int[]{1,2,2}",
        "expected": "4"
      }
    ]
  },
  {
    "number": 42,
    "title": "Trapping Rain Water",
    "slug": "trapping-rain-water",
    "category": "Array / String",
    "difficulty": "Hard",
    "signature": "int trap(int[] heights)",
    "description": "Calcule o volume de água retido entre barras de largura unitária.",
    "hint": "A água em uma posição depende dos máximos dos dois lados.",
    "examples": [
      {
        "expression": "new int[]{0,3,0,2,0,4}",
        "expected": "7"
      },
      {
        "expression": "new int[]{1,2,3}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 13,
    "title": "Roman to Integer",
    "slug": "roman-to-integer",
    "category": "Array / String",
    "difficulty": "Easy",
    "signature": "int romanToInt(String roman)",
    "description": "Converta uma representação romana válida em inteiro.",
    "hint": "Subtraia um símbolo quando anteceder outro maior.",
    "examples": [
      {
        "expression": "\"MCMXCIV\"",
        "expected": "1994"
      },
      {
        "expression": "\"IV\"",
        "expected": "4"
      }
    ]
  },
  {
    "number": 12,
    "title": "Integer to Roman",
    "slug": "integer-to-roman",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "String intToRoman(int number)",
    "description": "Converta um inteiro de 1 a 3999 em representação romana canônica.",
    "hint": "Consuma valores romanos em ordem decrescente, incluindo pares subtrativos.",
    "examples": [
      {
        "expression": "58",
        "expected": "LVIII"
      },
      {
        "expression": "1994",
        "expected": "MCMXCIV"
      }
    ]
  },
  {
    "number": 58,
    "title": "Length of Last Word",
    "slug": "length-of-last-word",
    "category": "Array / String",
    "difficulty": "Easy",
    "signature": "int lengthOfLastWord(String text)",
    "description": "Retorne o comprimento da última palavra, ignorando espaços finais.",
    "hint": "Percorra a string de trás para frente.",
    "examples": [
      {
        "expression": "\"hello world  \"",
        "expected": "5"
      },
      {
        "expression": "\"  a \"",
        "expected": "1"
      }
    ]
  },
  {
    "number": 14,
    "title": "Longest Common Prefix",
    "slug": "longest-common-prefix",
    "category": "Array / String",
    "difficulty": "Easy",
    "signature": "String longestCommonPrefix(String[] words)",
    "description": "Encontre o maior prefixo compartilhado por todas as strings; devolva a string vazia caso não exista.",
    "hint": "Reduza o prefixo candidato a cada palavra.",
    "examples": [
      {
        "expression": "new String[]{\"flower\",\"flow\",\"flight\"}",
        "expected": "fl"
      },
      {
        "expression": "new String[]{\"dog\",\"cat\"}",
        "expected": "\"\""
      }
    ]
  },
  {
    "number": 151,
    "title": "Reverse Words in a String",
    "slug": "reverse-words-in-a-string",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "String reverseWords(String text)",
    "description": "Inverta a ordem das palavras, removendo espaços externos e reduzindo separadores a um espaço.",
    "hint": "Percorra as palavras em ordem inversa.",
    "examples": [
      {
        "expression": "\"  hello   world \"",
        "expected": "world hello"
      },
      {
        "expression": "\"one\"",
        "expected": "one"
      }
    ]
  },
  {
    "number": 6,
    "title": "Zigzag Conversion",
    "slug": "zigzag-conversion",
    "category": "Array / String",
    "difficulty": "Medium",
    "signature": "String convert(String text, int rowCount)",
    "description": "Distribua caracteres em zigue-zague pelas linhas e concatene cada linha na ordem.",
    "hint": "Alterne a direção ao chegar à primeira ou última linha.",
    "examples": [
      {
        "expression": "\"PAYPALISHIRING\",3",
        "expected": "PAHNAPLSIIGYIR"
      },
      {
        "expression": "\"AB\",1",
        "expected": "AB"
      }
    ]
  },
  {
    "number": 28,
    "title": "Find the Index of the First Occurrence in a String",
    "slug": "find-the-index-of-the-first-occurrence-in-a-string",
    "category": "Array / String",
    "difficulty": "Easy",
    "signature": "int strStr(String text, String pattern)",
    "description": "Devolva o índice inicial da primeira ocorrência de pattern em text ou -1.",
    "hint": "Compare cada janela ou aplique KMP.",
    "examples": [
      {
        "expression": "\"sadbutsad\",\"sad\"",
        "expected": "0"
      },
      {
        "expression": "\"leetcode\",\"leeto\"",
        "expected": "-1"
      }
    ]
  },
  {
    "number": 68,
    "title": "Text Justification",
    "slug": "text-justification",
    "category": "Array / String",
    "difficulty": "Hard",
    "signature": "List<String> fullJustify(String[] words, int width)",
    "description": "Monte linhas de largura exata, colocando o máximo de palavras em cada uma; distribua espaços extras à esquerda e justifique a última linha à esquerda.",
    "hint": "Agrupe palavras antes de calcular espaços e sobras.",
    "examples": [
      {
        "expression": "new String[]{\"This\",\"is\",\"a\",\"test\"},10",
        "expected": "[This  is a, test      ]"
      },
      {
        "expression": "new String[]{\"abc\"},5",
        "expected": "[abc  ]"
      }
    ]
  },
  {
    "number": 125,
    "title": "Valid Palindrome",
    "slug": "valid-palindrome",
    "category": "Two Pointers",
    "difficulty": "Easy",
    "signature": "boolean isPalindrome(String text)",
    "description": "Ignore caracteres não alfanuméricos e diferenças de caixa para determinar se a string é palíndroma.",
    "hint": "Use dois índices convergentes.",
    "examples": [
      {
        "expression": "\"A man, a plan, a canal: Panama\"",
        "expected": "true"
      },
      {
        "expression": "\"race a car\"",
        "expected": "false"
      }
    ]
  },
  {
    "number": 392,
    "title": "Is Subsequence",
    "slug": "is-subsequence",
    "category": "Two Pointers",
    "difficulty": "Easy",
    "signature": "boolean isSubsequence(String candidate, String text)",
    "description": "Determine se candidate pode ser obtida de text removendo caracteres sem mudar a ordem.",
    "hint": "Avance o índice da candidata apenas quando houver correspondência.",
    "examples": [
      {
        "expression": "\"abc\",\"ahbgdc\"",
        "expected": "true"
      },
      {
        "expression": "\"axc\",\"ahbgdc\"",
        "expected": "false"
      }
    ]
  },
  {
    "number": 167,
    "title": "Two Sum II - Input Array Is Sorted",
    "slug": "two-sum-ii-input-array-is-sorted",
    "category": "Two Pointers",
    "difficulty": "Medium",
    "signature": "int[] twoSum(int[] numbers, int target)",
    "description": "Em um array ordenado, encontre o único par que soma target. Retorne índices a partir de 1, em ordem crescente, com espaço auxiliar constante.",
    "hint": "Use dois índices nas extremidades.",
    "examples": [
      {
        "expression": "new int[]{2,7,11,15},9",
        "expected": "[1, 2]"
      },
      {
        "expression": "new int[]{-1,0},-1",
        "expected": "[1, 2]"
      }
    ]
  },
  {
    "number": 11,
    "title": "Container With Most Water",
    "slug": "container-with-most-water",
    "category": "Two Pointers",
    "difficulty": "Medium",
    "existingId": "30-container-with-most-water"
  },
  {
    "number": 15,
    "title": "3Sum",
    "slug": "3sum",
    "category": "Two Pointers",
    "difficulty": "Medium",
    "signature": "List<List<Integer>> threeSum(int[] numbers)",
    "description": "Retorne todos os trios distintos de valores com soma zero. A ordem dos trios e dos valores não importa.",
    "hint": "Ordene e fixe um valor, usando dois índices no restante.",
    "examples": [
      {
        "expression": "!canonicalGroups(threeSum(new int[]{-1,0,1,2,-1,-4}))",
        "expected": "[[-1, -1, 2], [-1, 0, 1]]"
      },
      {
        "expression": "!canonicalGroups(threeSum(new int[]{1,2,3}))",
        "expected": "[]"
      }
    ]
  },
  {
    "number": 209,
    "title": "Minimum Size Subarray Sum",
    "slug": "minimum-size-subarray-sum",
    "category": "Sliding Window",
    "difficulty": "Medium",
    "signature": "int minSubArrayLen(int target, int[] numbers)",
    "description": "Para números positivos, retorne o menor comprimento de subarray contíguo cuja soma atinge target, ou 0.",
    "hint": "Expanda a janela e contraia enquanto a soma for suficiente.",
    "examples": [
      {
        "expression": "7,new int[]{2,3,1,2,4,3}",
        "expected": "2"
      },
      {
        "expression": "11,new int[]{1,2,3}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 3,
    "title": "Longest Substring Without Repeating Characters",
    "slug": "longest-substring-without-repeating-characters",
    "category": "Sliding Window",
    "difficulty": "Medium",
    "existingId": "29-longest-substring-without-repeating-characters"
  },
  {
    "number": 30,
    "title": "Substring with Concatenation of All Words",
    "slug": "substring-with-concatenation-of-all-words",
    "category": "Sliding Window",
    "difficulty": "Hard",
    "signature": "List<Integer> findSubstring(String text, String[] words)",
    "description": "Retorne os índices de substrings formadas por todas as palavras, de mesmo comprimento, em qualquer ordem e com suas multiplicidades.",
    "hint": "Use uma janela por deslocamento dentro do comprimento da palavra.",
    "examples": [
      {
        "expression": "!sortedList(findSubstring(\"barfoothefoobarman\",new String[]{\"foo\",\"bar\"}))",
        "expected": "[0, 9]"
      },
      {
        "expression": "!sortedList(findSubstring(\"aaaaaa\",new String[]{\"aa\",\"aa\"}))",
        "expected": "[0, 1, 2]"
      }
    ]
  },
  {
    "number": 76,
    "title": "Minimum Window Substring",
    "slug": "minimum-window-substring",
    "category": "Sliding Window",
    "difficulty": "Hard",
    "signature": "String minWindow(String text, String target)",
    "description": "Encontre a menor janela que contém todos os caracteres de target com as multiplicidades necessárias, ou string vazia.",
    "hint": "Mantenha contagens de caracteres exigidos e satisfeitos.",
    "examples": [
      {
        "expression": "\"ADOBECODEBANC\",\"ABC\"",
        "expected": "BANC"
      },
      {
        "expression": "\"a\",\"aa\"",
        "expected": "\"\""
      }
    ]
  },
  {
    "number": 36,
    "title": "Valid Sudoku",
    "slug": "valid-sudoku",
    "category": "Matrix",
    "difficulty": "Medium",
    "signature": "boolean isValidSudoku(char[][] board)",
    "description": "Verifique se os dígitos preenchidos não se repetem em linhas, colunas ou blocos 3x3. Pontos representam células vazias.",
    "hint": "Mantenha conjuntos separados para linhas, colunas e blocos.",
    "examples": [
      {
        "expression": "board(\"53..7....\",\"6..195...\",\".98....6.\",\"8...6...3\",\"4..8.3..1\",\"7...2...6\",\".6....28.\",\"...419..5\",\"....8..79\")",
        "expected": "true"
      },
      {
        "expression": "board(\"55.......\",\".........\",\".........\",\".........\",\".........\",\".........\",\".........\",\".........\",\".........\")",
        "expected": "false"
      }
    ]
  },
  {
    "number": 54,
    "title": "Spiral Matrix",
    "slug": "spiral-matrix",
    "category": "Matrix",
    "difficulty": "Medium",
    "signature": "List<Integer> spiralOrder(int[][] matrix)",
    "description": "Retorne elementos da matriz em espiral, começando no canto superior esquerdo e avançando à direita.",
    "hint": "Mantenha limites superior, inferior, esquerdo e direito.",
    "examples": [
      {
        "expression": "new int[][]{{1,2,3},{4,5,6},{7,8,9}}",
        "expected": "[1, 2, 3, 6, 9, 8, 7, 4, 5]"
      },
      {
        "expression": "new int[][]{{1,2}}",
        "expected": "[1, 2]"
      }
    ]
  },
  {
    "number": 48,
    "title": "Rotate Image",
    "slug": "rotate-image",
    "category": "Matrix",
    "difficulty": "Medium",
    "signature": "void rotate(int[][] matrix)",
    "description": "Rotacione uma matriz quadrada 90 graus no sentido horário, no próprio array.",
    "hint": "Transponha e inverta linhas.",
    "examples": [
      {
        "expression": "!int[][] a = {{1,2},{3,4}}; rotate(a); a",
        "expected": "[[3, 1], [4, 2]]"
      },
      {
        "expression": "!int[][] a = {{7}}; rotate(a); a",
        "expected": "[[7]]"
      }
    ]
  },
  {
    "number": 73,
    "title": "Set Matrix Zeroes",
    "slug": "set-matrix-zeroes",
    "category": "Matrix",
    "difficulty": "Medium",
    "signature": "void setZeroes(int[][] matrix)",
    "description": "Sempre que a matriz original contém zero, zere toda sua linha e coluna no próprio array.",
    "hint": "Use primeira linha e coluna como marcadores.",
    "examples": [
      {
        "expression": "!int[][] a = {{1,2,3},{4,0,6},{7,8,9}}; setZeroes(a); a",
        "expected": "[[1, 0, 3], [0, 0, 0], [7, 0, 9]]"
      },
      {
        "expression": "!int[][] a = {{1,2}}; setZeroes(a); a",
        "expected": "[[1, 2]]"
      }
    ]
  },
  {
    "number": 289,
    "title": "Game of Life",
    "slug": "game-of-life",
    "category": "Matrix",
    "difficulty": "Medium",
    "signature": "void gameOfLife(int[][] board)",
    "description": "Atualize simultaneamente cada célula: viva sobrevive com 2 ou 3 vizinhas vivas; morta nasce com 3; as demais morrem. Use os oito vizinhos.",
    "hint": "Codifique estado antigo e novo antes de finalizar.",
    "examples": [
      {
        "expression": "!int[][] a = {{0,1,0},{0,1,0},{0,1,0}}; gameOfLife(a); a",
        "expected": "[[0, 0, 0], [1, 1, 1], [0, 0, 0]]"
      },
      {
        "expression": "!int[][] a = {{1}}; gameOfLife(a); a",
        "expected": "[[0]]"
      }
    ]
  },
  {
    "number": 383,
    "title": "Ransom Note",
    "slug": "ransom-note",
    "category": "Hashmap",
    "difficulty": "Easy",
    "signature": "boolean canConstruct(String note, String magazine)",
    "description": "Verifique se a nota pode ser montada usando cada caractere da revista no máximo uma vez.",
    "hint": "Conte frequências.",
    "examples": [
      {
        "expression": "\"aa\",\"aab\"",
        "expected": "true"
      },
      {
        "expression": "\"aa\",\"ab\"",
        "expected": "false"
      }
    ]
  },
  {
    "number": 205,
    "title": "Isomorphic Strings",
    "slug": "isomorphic-strings",
    "category": "Hashmap",
    "difficulty": "Easy",
    "signature": "boolean isIsomorphic(String first, String second)",
    "description": "Determine se uma substituição bijetiva de caracteres transforma first em second.",
    "hint": "Use mapeamentos nos dois sentidos.",
    "examples": [
      {
        "expression": "\"egg\",\"add\"",
        "expected": "true"
      },
      {
        "expression": "\"foo\",\"bar\"",
        "expected": "false"
      }
    ]
  },
  {
    "number": 290,
    "title": "Word Pattern",
    "slug": "word-pattern",
    "category": "Hashmap",
    "difficulty": "Easy",
    "signature": "boolean wordPattern(String pattern, String text)",
    "description": "Verifique se cada símbolo do padrão corresponde bijetivamente a uma palavra do texto.",
    "hint": "Compare contagens e mantenha dois mapas.",
    "examples": [
      {
        "expression": "\"abba\",\"dog cat cat dog\"",
        "expected": "true"
      },
      {
        "expression": "\"abba\",\"dog dog dog dog\"",
        "expected": "false"
      }
    ]
  },
  {
    "number": 242,
    "title": "Valid Anagram",
    "slug": "valid-anagram",
    "category": "Hashmap",
    "difficulty": "Easy",
    "existingId": "23-valid-anagram"
  },
  {
    "number": 49,
    "title": "Group Anagrams",
    "slug": "group-anagrams",
    "category": "Hashmap",
    "difficulty": "Medium",
    "signature": "List<List<String>> groupAnagrams(String[] words)",
    "description": "Agrupe palavras que são anagramas. A ordem dos grupos e das palavras não importa.",
    "hint": "Use a string ordenada ou vetor de frequências como chave.",
    "examples": [
      {
        "expression": "!canonicalGroups(groupAnagrams(new String[]{\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"}))",
        "expected": "[[ate, eat, tea], [bat], [nat, tan]]"
      },
      {
        "expression": "!canonicalGroups(groupAnagrams(new String[]{\"a\"}))",
        "expected": "[[a]]"
      }
    ]
  },
  {
    "number": 1,
    "title": "Two Sum",
    "slug": "two-sum",
    "category": "Hashmap",
    "difficulty": "Easy",
    "existingId": "21-two-sum"
  },
  {
    "number": 202,
    "title": "Happy Number",
    "slug": "happy-number",
    "category": "Hashmap",
    "difficulty": "Easy",
    "signature": "boolean isHappy(int number)",
    "description": "Repita a soma dos quadrados dos dígitos e determine se a sequência alcança 1.",
    "hint": "Detecte ciclos com um conjunto ou dois ponteiros.",
    "examples": [
      {
        "expression": "19",
        "expected": "true"
      },
      {
        "expression": "2",
        "expected": "false"
      }
    ]
  },
  {
    "number": 219,
    "title": "Contains Duplicate II",
    "slug": "contains-duplicate-ii",
    "category": "Hashmap",
    "difficulty": "Easy",
    "signature": "boolean containsNearbyDuplicate(int[] numbers, int distance)",
    "description": "Verifique se existem índices distintos com valores iguais e distância máxima distance.",
    "hint": "Guarde o índice mais recente de cada valor.",
    "examples": [
      {
        "expression": "new int[]{1,2,3,1},3",
        "expected": "true"
      },
      {
        "expression": "new int[]{1,2,3,1},2",
        "expected": "false"
      }
    ]
  },
  {
    "number": 128,
    "title": "Longest Consecutive Sequence",
    "slug": "longest-consecutive-sequence",
    "category": "Hashmap",
    "difficulty": "Medium",
    "signature": "int longestConsecutive(int[] numbers)",
    "description": "Retorne o comprimento da maior sequência de inteiros consecutivos, independentemente da ordem de entrada, em O(n).",
    "hint": "Comece apenas por números sem predecessor no conjunto.",
    "examples": [
      {
        "expression": "new int[]{100,4,200,1,3,2}",
        "expected": "4"
      },
      {
        "expression": "new int[]{}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 228,
    "title": "Summary Ranges",
    "slug": "summary-ranges",
    "category": "Intervals",
    "difficulty": "Easy",
    "signature": "List<String> summaryRanges(int[] numbers)",
    "description": "Represente cada sequência consecutiva do array ordenado sem repetição como a ou a->b.",
    "hint": "Feche uma faixa quando o próximo valor não for consecutivo.",
    "examples": [
      {
        "expression": "new int[]{0,1,2,4,5,7}",
        "expected": "[0->2, 4->5, 7]"
      },
      {
        "expression": "new int[]{}",
        "expected": "[]"
      }
    ]
  },
  {
    "number": 56,
    "title": "Merge Intervals",
    "slug": "merge-intervals",
    "category": "Intervals",
    "difficulty": "Medium",
    "signature": "int[][] merge(int[][] intervals)",
    "description": "Una todos os intervalos fechados que se sobrepõem. Retorne os intervalos resultantes.",
    "hint": "Ordene pelo início e estenda o fim atual.",
    "examples": [
      {
        "expression": "!sortIntervals(merge(new int[][]{{1,3},{2,6},{8,10}}))",
        "expected": "[[1, 6], [8, 10]]"
      },
      {
        "expression": "!sortIntervals(merge(new int[][]{{1,4},{4,5}}))",
        "expected": "[[1, 5]]"
      }
    ]
  },
  {
    "number": 57,
    "title": "Insert Interval",
    "slug": "insert-interval",
    "category": "Intervals",
    "difficulty": "Medium",
    "signature": "int[][] insert(int[][] intervals, int[] newInterval)",
    "description": "Insira um intervalo em uma lista ordenada e disjunta, unindo sobreposições e preservando a ordem.",
    "hint": "Copie os anteriores, funda os sobrepostos, depois copie os restantes.",
    "examples": [
      {
        "expression": "new int[][]{{1,3},{6,9}},new int[]{2,5}",
        "expected": "[[1, 5], [6, 9]]"
      },
      {
        "expression": "new int[][]{},new int[]{2,3}",
        "expected": "[[2, 3]]"
      }
    ]
  },
  {
    "number": 452,
    "title": "Minimum Number of Arrows to Burst Balloons",
    "slug": "minimum-number-of-arrows-to-burst-balloons",
    "category": "Intervals",
    "difficulty": "Medium",
    "signature": "int findMinArrowShots(int[][] points)",
    "description": "Cada intervalo fechado representa um balão. Uma flecha em x estoura todos os intervalos que contêm x. Minimize o número de flechas.",
    "hint": "Ordene pelos extremos direitos e escolha o primeiro fim disponível.",
    "examples": [
      {
        "expression": "new int[][]{{10,16},{2,8},{1,6},{7,12}}",
        "expected": "2"
      },
      {
        "expression": "new int[][]{{1,2},{2,3}}",
        "expected": "1"
      }
    ]
  },
  {
    "number": 20,
    "title": "Valid Parentheses",
    "slug": "valid-parentheses",
    "category": "Stack",
    "difficulty": "Easy",
    "existingId": "24-valid-parentheses"
  },
  {
    "number": 71,
    "title": "Simplify Path",
    "slug": "simplify-path",
    "category": "Stack",
    "difficulty": "Medium",
    "signature": "String simplifyPath(String path)",
    "description": "Normalize um caminho absoluto Unix, tratando barras repetidas, . e ..; preserve nomes comuns.",
    "hint": "Use uma pilha de componentes do caminho.",
    "examples": [
      {
        "expression": "\"/a/./b/../../c/\"",
        "expected": "/c"
      },
      {
        "expression": "\"/../\"",
        "expected": "/"
      }
    ]
  },
  {
    "number": 155,
    "title": "Min Stack",
    "slug": "min-stack",
    "category": "Stack",
    "difficulty": "Medium",
    "signature": "DESIGN",
    "description": "Implemente MinStack com push, pop, top e getMin em tempo constante.",
    "hint": "Use outra pilha com o mínimo acumulado.",
    "examples": [
      {
        "expression": "!MinStack stack = new MinStack(); stack.push(-2); stack.push(0); stack.push(-3); int minimum = stack.getMin(); stack.pop(); new int[]{minimum,stack.top(),stack.getMin()}",
        "expected": "[-3, 0, -2]"
      },
      {
        "expression": "!MinStack stack = new MinStack(); stack.push(4); stack.getMin()",
        "expected": "4"
      }
    ]
  },
  {
    "number": 150,
    "title": "Evaluate Reverse Polish Notation",
    "slug": "evaluate-reverse-polish-notation",
    "category": "Stack",
    "difficulty": "Medium",
    "signature": "int evalRPN(String[] tokens)",
    "description": "Avalie uma expressão pós-fixa com +, -, *, / e inteiros. Divisão trunca em direção a zero.",
    "hint": "Empilhe números e retire dois operandos por operador.",
    "examples": [
      {
        "expression": "new String[]{\"2\",\"1\",\"+\",\"3\",\"*\"}",
        "expected": "9"
      },
      {
        "expression": "new String[]{\"4\",\"13\",\"5\",\"/\",\"+\"}",
        "expected": "6"
      }
    ]
  },
  {
    "number": 224,
    "title": "Basic Calculator",
    "slug": "basic-calculator",
    "category": "Stack",
    "difficulty": "Hard",
    "signature": "int calculate(String expression)",
    "description": "Avalie uma expressão válida com inteiros, espaços, parênteses, adição e subtração, incluindo menos unário.",
    "hint": "Use uma pilha para salvar resultado parcial e sinal.",
    "examples": [
      {
        "expression": "\"(1+(4+5+2)-3)+(6+8)\"",
        "expected": "23"
      },
      {
        "expression": "\"-(2+3)\"",
        "expected": "-5"
      }
    ]
  },
  {
    "number": 141,
    "title": "Linked List Cycle",
    "slug": "linked-list-cycle",
    "category": "Linked List",
    "difficulty": "Easy",
    "signature": "boolean hasCycle(ListNode head)",
    "description": "Determine se a lista encadeada contém um ciclo.",
    "hint": "Use ponteiros lento e rápido.",
    "examples": [
      {
        "expression": "!ListNode head = list(3,2,0,-4); head.next.next.next.next = head.next; hasCycle(head)",
        "expected": "true"
      },
      {
        "expression": "list(1,2)",
        "expected": "false"
      }
    ]
  },
  {
    "number": 2,
    "title": "Add Two Numbers",
    "slug": "add-two-numbers",
    "category": "Linked List",
    "difficulty": "Medium",
    "signature": "ListNode addTwoNumbers(ListNode first, ListNode second)",
    "description": "Some dois inteiros representados por listas de dígitos em ordem inversa, retornando a lista da soma na mesma ordem.",
    "hint": "Propague o transporte mesmo quando uma lista acabar.",
    "examples": [
      {
        "expression": "list(2,4,3),list(5,6,4)",
        "expected": "[7, 0, 8]"
      },
      {
        "expression": "list(9,9),list(1)",
        "expected": "[0, 0, 1]"
      }
    ]
  },
  {
    "number": 21,
    "title": "Merge Two Sorted Lists",
    "slug": "merge-two-sorted-lists",
    "category": "Linked List",
    "difficulty": "Easy",
    "signature": "ListNode mergeTwoLists(ListNode first, ListNode second)",
    "description": "Una duas listas ordenadas em uma lista ordenada reaproveitando os nós.",
    "hint": "Use um nó sentinela e avance a lista de menor valor.",
    "examples": [
      {
        "expression": "list(1,2,4),list(1,3,4)",
        "expected": "[1, 1, 2, 3, 4, 4]"
      },
      {
        "expression": "null,list(0)",
        "expected": "[0]"
      }
    ]
  },
  {
    "number": 138,
    "title": "Copy List with Random Pointer",
    "slug": "copy-list-with-random-pointer",
    "category": "Linked List",
    "difficulty": "Medium",
    "signature": "Node copyRandomList(Node head)",
    "description": "Crie uma cópia profunda de uma lista cujos nós têm next e random, que pode apontar para qualquer nó ou null.",
    "hint": "Mapeie cada nó original a uma cópia antes de conectar referências.",
    "examples": [
      {
        "expression": "!Node a = new Node(7); Node b = new Node(8); a.next = b; b.random = a; Node copy = copyRandomList(a); copy != a && copy.val == 7 && copy.next != b && copy.next.val == 8 && copy.random == null && copy.next.next == null && copy.next.random == copy",
        "expected": "true"
      },
      {
        "expression": "copyRandomList(null)",
        "expected": "null"
      }
    ]
  },
  {
    "number": 92,
    "title": "Reverse Linked List II",
    "slug": "reverse-linked-list-ii",
    "category": "Linked List",
    "difficulty": "Medium",
    "signature": "ListNode reverseBetween(ListNode head, int left, int right)",
    "description": "Inverta apenas os nós entre as posições left e right, inclusivas e começando em 1.",
    "hint": "Use um sentinela e reconecte o trecho invertido.",
    "examples": [
      {
        "expression": "list(1,2,3,4,5),2,4",
        "expected": "[1, 4, 3, 2, 5]"
      },
      {
        "expression": "list(5),1,1",
        "expected": "[5]"
      }
    ]
  },
  {
    "number": 25,
    "title": "Reverse Nodes in k-Group",
    "slug": "reverse-nodes-in-k-group",
    "category": "Linked List",
    "difficulty": "Hard",
    "signature": "ListNode reverseKGroup(ListNode head, int groupSize)",
    "description": "Inverta os nós em grupos de groupSize, deixando intacto o último grupo incompleto.",
    "hint": "Confirme que o grupo está completo antes de inverter os ponteiros.",
    "examples": [
      {
        "expression": "list(1,2,3,4,5),2",
        "expected": "[2, 1, 4, 3, 5]"
      },
      {
        "expression": "list(1,2,3,4,5),3",
        "expected": "[3, 2, 1, 4, 5]"
      }
    ]
  },
  {
    "number": 19,
    "title": "Remove Nth Node From End of List",
    "slug": "remove-nth-node-from-end-of-list",
    "category": "Linked List",
    "difficulty": "Medium",
    "signature": "ListNode removeNthFromEnd(ListNode head, int position)",
    "description": "Remova o nó que ocupa a posição position a partir do fim da lista (1 significa o último).",
    "hint": "Mantenha dois ponteiros separados por position nós.",
    "examples": [
      {
        "expression": "list(1,2,3,4,5),2",
        "expected": "[1, 2, 3, 5]"
      },
      {
        "expression": "!removeNthFromEnd(list(1),1) == null",
        "expected": "true"
      }
    ]
  },
  {
    "number": 82,
    "title": "Remove Duplicates from Sorted List II",
    "slug": "remove-duplicates-from-sorted-list-ii",
    "category": "Linked List",
    "difficulty": "Medium",
    "signature": "ListNode deleteDuplicates(ListNode head)",
    "description": "Em uma lista ordenada, remova totalmente todos os valores repetidos, não deixando nenhuma ocorrência deles.",
    "hint": "Identifique sequências de igualdade antes de conectar o próximo nó único.",
    "examples": [
      {
        "expression": "list(1,2,3,3,4,4,5)",
        "expected": "[1, 2, 5]"
      },
      {
        "expression": "list(1,1,2)",
        "expected": "[2]"
      }
    ]
  },
  {
    "number": 61,
    "title": "Rotate List",
    "slug": "rotate-list",
    "category": "Linked List",
    "difficulty": "Medium",
    "signature": "ListNode rotateRight(ListNode head, int steps)",
    "description": "Rotacione a lista à direita steps posições.",
    "hint": "Calcule o comprimento, faça um ciclo temporário e corte no novo fim.",
    "examples": [
      {
        "expression": "list(1,2,3,4,5),2",
        "expected": "[4, 5, 1, 2, 3]"
      },
      {
        "expression": "list(0,1,2),4",
        "expected": "[2, 0, 1]"
      }
    ]
  },
  {
    "number": 86,
    "title": "Partition List",
    "slug": "partition-list",
    "category": "Linked List",
    "difficulty": "Medium",
    "signature": "ListNode partition(ListNode head, int pivot)",
    "description": "Reorganize os nós de modo que valores menores que pivot venham antes dos demais, preservando a ordem relativa de cada grupo.",
    "hint": "Monte duas listas temporárias e concatene.",
    "examples": [
      {
        "expression": "list(1,4,3,2,5,2),3",
        "expected": "[1, 2, 2, 4, 3, 5]"
      },
      {
        "expression": "list(2,1),2",
        "expected": "[1, 2]"
      }
    ]
  },
  {
    "number": 146,
    "title": "LRU Cache",
    "slug": "lru-cache",
    "category": "Linked List",
    "difficulty": "Medium",
    "signature": "DESIGN",
    "description": "Implemente LRUCache com capacidade fixa, get (ou -1 se ausente) e put. Expulse a chave menos recentemente acessada ao exceder capacidade. Operações O(1) médio.",
    "hint": "Combine HashMap e lista duplamente encadeada ou LinkedHashMap com ordem de acesso.",
    "examples": [
      {
        "expression": "!LRUCache cache = new LRUCache(2); cache.put(1,1); cache.put(2,2); int first = cache.get(1); cache.put(3,3); int discarded = cache.get(2); cache.put(4,4); new int[]{first,discarded,cache.get(1),cache.get(3),cache.get(4)}",
        "expected": "[1, -1, -1, 3, 4]"
      },
      {
        "expression": "!LRUCache cache = new LRUCache(1); cache.put(1,2); cache.put(1,5); cache.get(1)",
        "expected": "5"
      }
    ]
  },
  {
    "number": 104,
    "title": "Maximum Depth of Binary Tree",
    "slug": "maximum-depth-of-binary-tree",
    "category": "Binary Tree General",
    "difficulty": "Easy",
    "signature": "int maxDepth(TreeNode root)",
    "description": "Retorne a quantidade de nós no caminho mais longo da raiz a uma folha, ou zero para árvore vazia.",
    "hint": "A profundidade é um mais o máximo das profundidades dos filhos.",
    "examples": [
      {
        "expression": "tree(3,9,20,null,null,15,7)",
        "expected": "3"
      },
      {
        "expression": "null",
        "expected": "0"
      }
    ]
  },
  {
    "number": 100,
    "title": "Same Tree",
    "slug": "same-tree",
    "category": "Binary Tree General",
    "difficulty": "Easy",
    "signature": "boolean isSameTree(TreeNode first, TreeNode second)",
    "description": "Determine se as duas árvores possuem a mesma estrutura e os mesmos valores.",
    "hint": "Compare os nós e recorra nos pares de filhos.",
    "examples": [
      {
        "expression": "tree(1,2,3),tree(1,2,3)",
        "expected": "true"
      },
      {
        "expression": "tree(1,2),tree(1,null,2)",
        "expected": "false"
      }
    ]
  },
  {
    "number": 226,
    "title": "Invert Binary Tree",
    "slug": "invert-binary-tree",
    "category": "Binary Tree General",
    "difficulty": "Easy",
    "signature": "TreeNode invertTree(TreeNode root)",
    "description": "Troque o filho esquerdo pelo direito em todos os nós.",
    "hint": "Faça a troca recursivamente ou em largura.",
    "examples": [
      {
        "expression": "tree(4,2,7,1,3,6,9)",
        "expected": "[4, 7, 2, 9, 6, 3, 1]"
      },
      {
        "expression": "tree(1)",
        "expected": "[1]"
      }
    ]
  },
  {
    "number": 101,
    "title": "Symmetric Tree",
    "slug": "symmetric-tree",
    "category": "Binary Tree General",
    "difficulty": "Easy",
    "signature": "boolean isSymmetric(TreeNode root)",
    "description": "Determine se uma árvore é espelho de si mesma em torno da raiz.",
    "hint": "Compare o filho esquerdo de um lado com o direito do outro.",
    "examples": [
      {
        "expression": "tree(1,2,2,3,4,4,3)",
        "expected": "true"
      },
      {
        "expression": "tree(1,2,2,null,3,null,3)",
        "expected": "false"
      }
    ]
  },
  {
    "number": 105,
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
    "category": "Binary Tree General",
    "difficulty": "Medium",
    "signature": "TreeNode buildTree(int[] preorder, int[] inorder)",
    "description": "Reconstrua uma árvore de valores únicos a partir dos percursos pré-ordem e em ordem.",
    "hint": "O primeiro elemento da pré-ordem é a raiz; divida o percurso em ordem nela.",
    "examples": [
      {
        "expression": "new int[]{3,9,20,15,7},new int[]{9,3,15,20,7}",
        "expected": "[3, 9, 20, null, null, 15, 7]"
      },
      {
        "expression": "new int[]{1},new int[]{1}",
        "expected": "[1]"
      }
    ]
  },
  {
    "number": 106,
    "title": "Construct Binary Tree from Inorder and Postorder Traversal",
    "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
    "category": "Binary Tree General",
    "difficulty": "Medium",
    "signature": "TreeNode buildTree(int[] inorder, int[] postorder)",
    "description": "Reconstrua a árvore de valores únicos a partir dos percursos em ordem e pós-ordem.",
    "hint": "O último valor da pós-ordem determina a raiz.",
    "examples": [
      {
        "expression": "new int[]{9,3,15,20,7},new int[]{9,15,7,20,3}",
        "expected": "[3, 9, 20, null, null, 15, 7]"
      },
      {
        "expression": "new int[]{1},new int[]{1}",
        "expected": "[1]"
      }
    ]
  },
  {
    "number": 117,
    "title": "Populating Next Right Pointers in Each Node II",
    "slug": "populating-next-right-pointers-in-each-node-ii",
    "category": "Binary Tree General",
    "difficulty": "Medium",
    "signature": "Node connect(Node root)",
    "description": "Preencha next de cada nó apontando para o próximo nó do mesmo nível ou null à direita.",
    "hint": "Percorra níveis usando uma fila ou conecte a próxima camada com sentinela.",
    "examples": [
      {
        "expression": "!Node root = new Node(1); root.left = new Node(2); root.right = new Node(3); root.left.right = new Node(4); root.right.right = new Node(5); Node result = connect(root); result == root && root.next == null && root.left.next == root.right && root.right.next == null && root.left.right.next == root.right.right && root.right.right.next == null",
        "expected": "true"
      },
      {
        "expression": "connect(null)",
        "expected": "null"
      }
    ]
  },
  {
    "number": 114,
    "title": "Flatten Binary Tree to Linked List",
    "slug": "flatten-binary-tree-to-linked-list",
    "category": "Binary Tree General",
    "difficulty": "Medium",
    "signature": "void flatten(TreeNode root)",
    "description": "Transforme a árvore no mesmo lugar em uma cadeia de filhos direitos seguindo a pré-ordem; todos os filhos esquerdos devem ser null.",
    "hint": "Considere percorrer a árvore em pré-ordem inversa.",
    "examples": [
      {
        "expression": "!TreeNode root = tree(1,2,5,3,4,null,6); flatten(root); flattened(root)",
        "expected": "[1, 2, 3, 4, 5, 6]"
      },
      {
        "expression": "!TreeNode root = tree(1); flatten(root); flattened(root)",
        "expected": "[1]"
      }
    ]
  },
  {
    "number": 112,
    "title": "Path Sum",
    "slug": "path-sum",
    "category": "Binary Tree General",
    "difficulty": "Easy",
    "signature": "boolean hasPathSum(TreeNode root, int target)",
    "description": "Verifique se algum caminho completo da raiz até uma folha soma target.",
    "hint": "Subtraia o valor do nó do alvo ao descer.",
    "examples": [
      {
        "expression": "tree(5,4,8,11,null,13,4,7,2,null,null,null,1),22",
        "expected": "true"
      },
      {
        "expression": "tree(1,2,3),5",
        "expected": "false"
      }
    ]
  },
  {
    "number": 129,
    "title": "Sum Root to Leaf Numbers",
    "slug": "sum-root-to-leaf-numbers",
    "category": "Binary Tree General",
    "difficulty": "Medium",
    "signature": "int sumNumbers(TreeNode root)",
    "description": "Cada caminho raiz-folha forma um número decimal com os dígitos dos nós. Retorne a soma desses números.",
    "hint": "Acumule valor anterior vezes dez mais o dígito atual.",
    "examples": [
      {
        "expression": "tree(1,2,3)",
        "expected": "25"
      },
      {
        "expression": "tree(4,9,0,5,1)",
        "expected": "1026"
      }
    ]
  },
  {
    "number": 124,
    "title": "Binary Tree Maximum Path Sum",
    "slug": "binary-tree-maximum-path-sum",
    "category": "Binary Tree General",
    "difficulty": "Hard",
    "signature": "int maxPathSum(TreeNode root)",
    "description": "Encontre a maior soma de um caminho não vazio entre quaisquer nós ligados da árvore, sem repetir nós.",
    "hint": "Retorne a melhor extensão unilateral e atualize o máximo com os dois lados.",
    "examples": [
      {
        "expression": "tree(-10,9,20,null,null,15,7)",
        "expected": "42"
      },
      {
        "expression": "tree(-3)",
        "expected": "-3"
      }
    ]
  },
  {
    "number": 173,
    "title": "Binary Search Tree Iterator",
    "slug": "binary-search-tree-iterator",
    "category": "Binary Tree General",
    "difficulty": "Medium",
    "signature": "DESIGN",
    "description": "Implemente BSTIterator com next e hasNext, produzindo valores em ordem crescente; busque O(h) espaço e O(1) amortizado para next.",
    "hint": "Empilhe o caminho esquerdo e, ao remover um nó, processe seu filho direito.",
    "examples": [
      {
        "expression": "!BSTIterator iterator = new BSTIterator(tree(7,3,15,null,null,9,20)); new int[]{iterator.next(),iterator.next(),iterator.next(),iterator.next(),iterator.next(),iterator.hasNext()?1:0}",
        "expected": "[3, 7, 9, 15, 20, 0]"
      },
      {
        "expression": "!BSTIterator iterator = new BSTIterator(tree(1)); iterator.hasNext() && iterator.next() == 1 && !iterator.hasNext()",
        "expected": "true"
      }
    ]
  },
  {
    "number": 222,
    "title": "Count Complete Tree Nodes",
    "slug": "count-complete-tree-nodes",
    "category": "Binary Tree General",
    "difficulty": "Medium",
    "signature": "int countNodes(TreeNode root)",
    "description": "Conte nós em uma árvore binária completa, buscando complexidade melhor que O(n).",
    "hint": "Compare alturas para reconhecer subárvores perfeitas.",
    "examples": [
      {
        "expression": "tree(1,2,3,4,5,6)",
        "expected": "6"
      },
      {
        "expression": "null",
        "expected": "0"
      }
    ]
  },
  {
    "number": 236,
    "title": "Lowest Common Ancestor of a Binary Tree",
    "slug": "lowest-common-ancestor-of-a-binary-tree",
    "category": "Binary Tree General",
    "difficulty": "Medium",
    "signature": "TreeNode lowestCommonAncestor(TreeNode root, TreeNode first, TreeNode second)",
    "description": "Encontre o ancestral comum mais baixo de dois nós presentes na árvore, permitindo que um deles seja o próprio ancestral.",
    "hint": "Combine os resultados das subárvores esquerda e direita.",
    "examples": [
      {
        "expression": "!TreeNode root = tree(3,5,1,6,2,0,8,null,null,7,4); lowestCommonAncestor(root,root.left,root.right).val",
        "expected": "3"
      },
      {
        "expression": "!TreeNode root = tree(3,5,1,6,2); lowestCommonAncestor(root,root.left,root.left.right).val",
        "expected": "5"
      }
    ]
  },
  {
    "number": 199,
    "title": "Binary Tree Right Side View",
    "slug": "binary-tree-right-side-view",
    "category": "Binary Tree BFS",
    "difficulty": "Medium",
    "signature": "List<Integer> rightSideView(TreeNode root)",
    "description": "Liste o nó visível mais à direita de cada nível, de cima para baixo.",
    "hint": "Em BFS, guarde o último nó de cada nível.",
    "examples": [
      {
        "expression": "tree(1,2,3,null,5,null,4)",
        "expected": "[1, 3, 4]"
      },
      {
        "expression": "null",
        "expected": "[]"
      }
    ]
  },
  {
    "number": 637,
    "title": "Average of Levels in Binary Tree",
    "slug": "average-of-levels-in-binary-tree",
    "category": "Binary Tree BFS",
    "difficulty": "Easy",
    "signature": "List<Double> averageOfLevels(TreeNode root)",
    "description": "Calcule a média aritmética dos valores em cada nível.",
    "hint": "Some com tipo suficientemente grande e divida pelo tamanho do nível.",
    "examples": [
      {
        "expression": "tree(3,9,20,null,null,15,7)",
        "expected": "[3.0, 14.5, 11.0]"
      },
      {
        "expression": "tree(2)",
        "expected": "[2.0]"
      }
    ]
  },
  {
    "number": 102,
    "title": "Binary Tree Level Order Traversal",
    "slug": "binary-tree-level-order-traversal",
    "category": "Binary Tree BFS",
    "difficulty": "Medium",
    "signature": "List<List<Integer>> levelOrder(TreeNode root)",
    "description": "Retorne os valores agrupados por nível, da esquerda para a direita.",
    "hint": "Use uma fila e conte quantos nós pertencem à camada atual.",
    "examples": [
      {
        "expression": "tree(3,9,20,null,null,15,7)",
        "expected": "[[3], [9, 20], [15, 7]]"
      },
      {
        "expression": "null",
        "expected": "[]"
      }
    ]
  },
  {
    "number": 103,
    "title": "Binary Tree Zigzag Level Order Traversal",
    "slug": "binary-tree-zigzag-level-order-traversal",
    "category": "Binary Tree BFS",
    "difficulty": "Medium",
    "signature": "List<List<Integer>> zigzagLevelOrder(TreeNode root)",
    "description": "Retorne os níveis da árvore alternando direção da esquerda para a direita e da direita para a esquerda.",
    "hint": "Inverta a ordem dos valores de níveis alternados.",
    "examples": [
      {
        "expression": "tree(3,9,20,null,null,15,7)",
        "expected": "[[3], [20, 9], [15, 7]]"
      },
      {
        "expression": "tree(1)",
        "expected": "[[1]]"
      }
    ]
  },
  {
    "number": 530,
    "title": "Minimum Absolute Difference in BST",
    "slug": "minimum-absolute-difference-in-bst",
    "category": "Binary Search Tree",
    "difficulty": "Easy",
    "signature": "int getMinimumDifference(TreeNode root)",
    "description": "Encontre a menor diferença absoluta entre valores de dois nós distintos de uma BST com pelo menos dois nós.",
    "hint": "O percurso em ordem gera valores ordenados.",
    "examples": [
      {
        "expression": "tree(4,2,6,1,3)",
        "expected": "1"
      },
      {
        "expression": "tree(1,null,10)",
        "expected": "9"
      }
    ]
  },
  {
    "number": 230,
    "title": "Kth Smallest Element in a BST",
    "slug": "kth-smallest-element-in-a-bst",
    "category": "Binary Search Tree",
    "difficulty": "Medium",
    "signature": "int kthSmallest(TreeNode root, int position)",
    "description": "Retorne o position-ésimo menor valor da BST, contando a partir de um.",
    "hint": "Conte nós durante o percurso em ordem.",
    "examples": [
      {
        "expression": "tree(3,1,4,null,2),1",
        "expected": "1"
      },
      {
        "expression": "tree(5,3,6,2,4,null,null,1),3",
        "expected": "3"
      }
    ]
  },
  {
    "number": 98,
    "title": "Validate Binary Search Tree",
    "slug": "validate-binary-search-tree",
    "category": "Binary Search Tree",
    "difficulty": "Medium",
    "signature": "boolean isValidBST(TreeNode root)",
    "description": "Verifique se cada nó respeita estritamente os limites de todos os ancestrais da árvore de busca.",
    "hint": "Passe limites inferior e superior na recursão.",
    "examples": [
      {
        "expression": "tree(2,1,3)",
        "expected": "true"
      },
      {
        "expression": "tree(5,1,4,null,null,3,6)",
        "expected": "false"
      }
    ]
  },
  {
    "number": 200,
    "title": "Number of Islands",
    "slug": "number-of-islands",
    "category": "Graph General",
    "difficulty": "Medium",
    "signature": "int numIslands(char[][] grid)",
    "description": "Conte componentes de células '1' conectadas horizontal ou verticalmente. '0' representa água.",
    "hint": "Explore e marque cada ilha com DFS ou BFS.",
    "examples": [
      {
        "expression": "board(\"110\",\"010\",\"001\")",
        "expected": "2"
      },
      {
        "expression": "board(\"000\",\"000\")",
        "expected": "0"
      }
    ]
  },
  {
    "number": 130,
    "title": "Surrounded Regions",
    "slug": "surrounded-regions",
    "category": "Graph General",
    "difficulty": "Medium",
    "signature": "void solve(char[][] board)",
    "description": "Troque por X todas as regiões de O que não estão ligadas à borda por vizinhança ortogonal.",
    "hint": "Marque os O alcançáveis desde a borda antes de substituir.",
    "examples": [
      {
        "expression": "!char[][] a = board(\"XXXX\",\"XOOX\",\"XXOX\",\"XOXX\"); solve(a); a",
        "expected": "[[X, X, X, X], [X, X, X, X], [X, X, X, X], [X, O, X, X]]"
      },
      {
        "expression": "!char[][] a = board(\"OO\"); solve(a); a",
        "expected": "[[O, O]]"
      }
    ]
  },
  {
    "number": 133,
    "title": "Clone Graph",
    "slug": "clone-graph",
    "category": "Graph General",
    "difficulty": "Medium",
    "signature": "Node cloneGraph(Node node)",
    "description": "Retorne uma cópia profunda do componente conectado de um grafo não direcionado. Node tem val e neighbors.",
    "hint": "Crie um mapa original-cópia para evitar ciclos.",
    "examples": [
      {
        "expression": "!Node a = new Node(1); Node b = new Node(2); a.neighbors.add(b); b.neighbors.add(a); Node result = cloneGraph(a); result != a && result.val == 1 && result.neighbors.size() == 1 && result.neighbors.get(0) != b && result.neighbors.get(0).val == 2 && result.neighbors.get(0).neighbors.size() == 1 && result.neighbors.get(0).neighbors.get(0) == result",
        "expected": "true"
      },
      {
        "expression": "cloneGraph(null)",
        "expected": "null"
      }
    ]
  },
  {
    "number": 399,
    "title": "Evaluate Division",
    "slug": "evaluate-division",
    "category": "Graph General",
    "difficulty": "Medium",
    "signature": "double[] calcEquation(List<List<String>> equations, double[] values, List<List<String>> queries)",
    "description": "Cada equação a/b tem valor positivo conhecido. Responda às divisões consultadas ou -1.0 quando não forem determináveis.",
    "hint": "Modele variáveis como vértices e razões como arestas ponderadas recíprocas.",
    "examples": [
      {
        "expression": "!rounded(calcEquation(List.of(List.of(\"a\",\"b\"),List.of(\"b\",\"c\")),new double[]{2,3},List.of(List.of(\"a\",\"c\"),List.of(\"b\",\"a\"),List.of(\"a\",\"e\"),List.of(\"a\",\"a\"))))",
        "expected": "[6.0, 0.5, -1.0, 1.0]"
      },
      {
        "expression": "!rounded(calcEquation(List.of(List.of(\"a\",\"b\")),new double[]{4},List.of(List.of(\"b\",\"a\"))))",
        "expected": "[0.25]"
      }
    ]
  },
  {
    "number": 207,
    "title": "Course Schedule",
    "slug": "course-schedule",
    "category": "Graph General",
    "difficulty": "Medium",
    "signature": "boolean canFinish(int courseCount, int[][] prerequisites)",
    "description": "Cada par [a,b] exige cursar b antes de a. Determine se é possível concluir todos os cursos.",
    "hint": "Detecte ciclos no grafo direcionado ou faça ordenação topológica.",
    "examples": [
      {
        "expression": "2,new int[][]{{1,0}}",
        "expected": "true"
      },
      {
        "expression": "2,new int[][]{{1,0},{0,1}}",
        "expected": "false"
      }
    ]
  },
  {
    "number": 210,
    "title": "Course Schedule II",
    "slug": "course-schedule-ii",
    "category": "Graph General",
    "difficulty": "Medium",
    "signature": "int[] findOrder(int courseCount, int[][] prerequisites)",
    "description": "Retorne qualquer ordem válida para cursar todas as disciplinas ou array vazio se impossível.",
    "hint": "Use ordenação topológica e verifique se visitou todos os cursos.",
    "examples": [
      {
        "expression": "!int[][] prerequisites = {{1,0},{2,0},{3,1},{3,2}}; validCourseOrder(findOrder(4,prerequisites),4,prerequisites)",
        "expected": "true"
      },
      {
        "expression": "2,new int[][]{{1,0},{0,1}}",
        "expected": "[]"
      }
    ]
  },
  {
    "number": 909,
    "title": "Snakes and Ladders",
    "slug": "snakes-and-ladders",
    "category": "Graph BFS",
    "difficulty": "Medium",
    "signature": "int snakesAndLadders(int[][] board)",
    "description": "Partindo da casa 1 até n², minimize lançamentos de dado de 1 a 6. Casas são numeradas em zigue-zague da base; -1 não teleporta, outros valores indicam destino obrigatório uma vez por turno. Retorne -1 se impossível.",
    "hint": "Converta número da casa para coordenadas e use BFS.",
    "examples": [
      {
        "expression": "new int[][]{{-1,-1},{-1,-1}}",
        "expected": "1"
      },
      {
        "expression": "new int[][]{{-1,-1,-1},{-1,9,8},{-1,8,9}}",
        "expected": "1"
      }
    ]
  },
  {
    "number": 433,
    "title": "Minimum Genetic Mutation",
    "slug": "minimum-genetic-mutation",
    "category": "Graph BFS",
    "difficulty": "Medium",
    "signature": "int minMutation(String start, String end, String[] bank)",
    "description": "Encontre o menor número de mudanças de um caractere por vez entre genes de oito letras, passando apenas por genes do banco. Retorne -1 se impossível.",
    "hint": "Use BFS sobre mutações válidas de A,C,G,T.",
    "examples": [
      {
        "expression": "\"AACCGGTT\",\"AACCGGTA\",new String[]{\"AACCGGTA\"}",
        "expected": "1"
      },
      {
        "expression": "\"AACCGGTT\",\"AAACGGTA\",new String[]{\"AACCGGTA\",\"AACCGCTA\",\"AAACGGTA\"}",
        "expected": "2"
      }
    ]
  },
  {
    "number": 127,
    "title": "Word Ladder",
    "slug": "word-ladder",
    "category": "Graph BFS",
    "difficulty": "Hard",
    "signature": "int ladderLength(String beginWord, String endWord, List<String> wordList)",
    "description": "Retorne a quantidade de palavras na menor cadeia que troca uma letra de cada vez até endWord, usando o dicionário após o início, ou zero.",
    "hint": "Use BFS e remova palavras já visitadas.",
    "examples": [
      {
        "expression": "\"hit\",\"cog\",List.of(\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\")",
        "expected": "5"
      },
      {
        "expression": "\"hit\",\"cog\",List.of(\"hot\",\"dot\",\"dog\")",
        "expected": "0"
      }
    ]
  },
  {
    "number": 208,
    "title": "Implement Trie (Prefix Tree)",
    "slug": "implement-trie-prefix-tree",
    "category": "Trie",
    "difficulty": "Medium",
    "signature": "DESIGN",
    "description": "Implemente Trie com insert, search (palavra completa) e startsWith (prefixo).",
    "hint": "Cada nó guarda filhos por caractere e um indicador de fim de palavra.",
    "examples": [
      {
        "expression": "!Trie trie = new Trie(); trie.insert(\"apple\"); boolean first = trie.search(\"apple\") && !trie.search(\"app\") && trie.startsWith(\"app\"); trie.insert(\"app\"); first && trie.search(\"app\")",
        "expected": "true"
      },
      {
        "expression": "!Trie trie = new Trie(); !trie.startsWith(\"x\")",
        "expected": "true"
      }
    ]
  },
  {
    "number": 211,
    "title": "Design Add and Search Words Data Structure",
    "slug": "design-add-and-search-words-data-structure",
    "category": "Trie",
    "difficulty": "Medium",
    "signature": "DESIGN",
    "description": "Implemente WordDictionary com addWord e search; o ponto corresponde a qualquer único caractere.",
    "hint": "Use uma trie e percorra todas as ramificações quando encontrar ponto.",
    "examples": [
      {
        "expression": "!WordDictionary dictionary = new WordDictionary(); dictionary.addWord(\"bad\"); dictionary.addWord(\"dad\"); dictionary.addWord(\"mad\"); !dictionary.search(\"pad\") && dictionary.search(\"bad\") && dictionary.search(\".ad\") && dictionary.search(\"b..\")",
        "expected": "true"
      },
      {
        "expression": "!WordDictionary dictionary = new WordDictionary(); dictionary.addWord(\"a\"); !dictionary.search(\"..\")",
        "expected": "true"
      }
    ]
  },
  {
    "number": 212,
    "title": "Word Search II",
    "slug": "word-search-ii",
    "category": "Trie",
    "difficulty": "Hard",
    "signature": "List<String> findWords(char[][] board, String[] words)",
    "description": "Encontre as palavras distintas presentes no tabuleiro por caminhos ortogonais, sem reutilizar célula em uma palavra.",
    "hint": "Combine backtracking com trie para podar prefixos impossíveis.",
    "examples": [
      {
        "expression": "!sortedList(findWords(board(\"oaan\",\"etae\",\"ihkr\",\"iflv\"),new String[]{\"oath\",\"pea\",\"eat\",\"rain\"}))",
        "expected": "[eat, oath]"
      },
      {
        "expression": "!sortedList(findWords(board(\"ab\"),new String[]{\"aa\",\"ab\"}))",
        "expected": "[ab]"
      }
    ]
  },
  {
    "number": 17,
    "title": "Letter Combinations of a Phone Number",
    "slug": "letter-combinations-of-a-phone-number",
    "category": "Backtracking",
    "difficulty": "Medium",
    "signature": "List<String> letterCombinations(String digits)",
    "description": "Gere todas as combinações de letras do teclado telefônico para dígitos 2 a 9. Entrada vazia gera lista vazia.",
    "hint": "Explore cada letra associada ao dígito atual.",
    "examples": [
      {
        "expression": "!sortedList(letterCombinations(\"23\"))",
        "expected": "[ad, ae, af, bd, be, bf, cd, ce, cf]"
      },
      {
        "expression": "\"\"",
        "expected": "[]"
      }
    ]
  },
  {
    "number": 77,
    "title": "Combinations",
    "slug": "combinations",
    "category": "Backtracking",
    "difficulty": "Medium",
    "signature": "List<List<Integer>> combine(int limit, int count)",
    "description": "Gere todos os subconjuntos de count números diferentes entre 1 e limit.",
    "hint": "Escolha números crescentes para evitar duplicatas.",
    "examples": [
      {
        "expression": "!canonicalGroups(combine(4,2))",
        "expected": "[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]"
      },
      {
        "expression": "!canonicalGroups(combine(1,1))",
        "expected": "[[1]]"
      }
    ]
  },
  {
    "number": 46,
    "title": "Permutations",
    "slug": "permutations",
    "category": "Backtracking",
    "difficulty": "Medium",
    "signature": "List<List<Integer>> permute(int[] numbers)",
    "description": "Gere todas as permutações de um array de valores distintos.",
    "hint": "Marque posições usadas na permutação corrente.",
    "examples": [
      {
        "expression": "!sortedList(permute(new int[]{1,2,3}))",
        "expected": "[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]"
      },
      {
        "expression": "!sortedList(permute(new int[]{7}))",
        "expected": "[[7]]"
      }
    ]
  },
  {
    "number": 39,
    "title": "Combination Sum",
    "slug": "combination-sum",
    "category": "Backtracking",
    "difficulty": "Medium",
    "signature": "List<List<Integer>> combinationSum(int[] candidates, int target)",
    "description": "Retorne combinações distintas de candidatos positivos que somam target; cada candidato pode ser reutilizado.",
    "hint": "Escolha um candidato sem voltar a índices anteriores e pare quando o saldo ficar negativo.",
    "examples": [
      {
        "expression": "!canonicalGroups(combinationSum(new int[]{2,3,6,7},7))",
        "expected": "[[2, 2, 3], [7]]"
      },
      {
        "expression": "!canonicalGroups(combinationSum(new int[]{2},1))",
        "expected": "[]"
      }
    ]
  },
  {
    "number": 52,
    "title": "N-Queens II",
    "slug": "n-queens-ii",
    "category": "Backtracking",
    "difficulty": "Hard",
    "signature": "int totalNQueens(int size)",
    "description": "Conte os arranjos de size rainhas em um tabuleiro size por size, sem ataques mútuos.",
    "hint": "Controle colunas e ambas as diagonais durante a busca.",
    "examples": [
      {
        "expression": "4",
        "expected": "2"
      },
      {
        "expression": "1",
        "expected": "1"
      }
    ]
  },
  {
    "number": 22,
    "title": "Generate Parentheses",
    "slug": "generate-parentheses",
    "category": "Backtracking",
    "difficulty": "Medium",
    "signature": "List<String> generateParenthesis(int pairs)",
    "description": "Gere todas as strings de pairs pares de parênteses bem formados.",
    "hint": "Só feche quando existirem mais aberturas que fechamentos.",
    "examples": [
      {
        "expression": "!sortedList(generateParenthesis(3))",
        "expected": "[((())), (()()), (())(), ()(()), ()()()]"
      },
      {
        "expression": "1",
        "expected": "[()]"
      }
    ]
  },
  {
    "number": 79,
    "title": "Word Search",
    "slug": "word-search",
    "category": "Backtracking",
    "difficulty": "Medium",
    "signature": "boolean exist(char[][] board, String word)",
    "description": "Determine se word pode ser formada por células vizinhas na horizontal ou vertical, sem repetir célula.",
    "hint": "Marque temporariamente a célula e restaure-a ao retroceder.",
    "examples": [
      {
        "expression": "board(\"ABCE\",\"SFCS\",\"ADEE\"),\"ABCCED\"",
        "expected": "true"
      },
      {
        "expression": "board(\"ABCE\",\"SFCS\",\"ADEE\"),\"ABCB\"",
        "expected": "false"
      }
    ]
  },
  {
    "number": 108,
    "title": "Convert Sorted Array to Binary Search Tree",
    "slug": "convert-sorted-array-to-binary-search-tree",
    "category": "Divide & Conquer",
    "difficulty": "Easy",
    "signature": "TreeNode sortedArrayToBST(int[] numbers)",
    "description": "Construa qualquer BST de altura balanceada contendo os valores do array crescente.",
    "hint": "Use o elemento central como raiz e repita nas metades.",
    "examples": [
      {
        "expression": "!isBalancedSearchTree(sortedArrayToBST(new int[]{-10,-3,0,5,9}),new int[]{-10,-3,0,5,9})",
        "expected": "true"
      },
      {
        "expression": "!isBalancedSearchTree(sortedArrayToBST(new int[]{1,3}),new int[]{1,3})",
        "expected": "true"
      }
    ]
  },
  {
    "number": 148,
    "title": "Sort List",
    "slug": "sort-list",
    "category": "Divide & Conquer",
    "difficulty": "Medium",
    "signature": "ListNode sortList(ListNode head)",
    "description": "Ordene uma lista encadeada em ordem crescente buscando O(n log n) tempo.",
    "hint": "Divida a lista ao meio e mescle as partes ordenadas.",
    "examples": [
      {
        "expression": "list(4,2,1,3)",
        "expected": "[1, 2, 3, 4]"
      },
      {
        "expression": "list(-1,5,3,4,0)",
        "expected": "[-1, 0, 3, 4, 5]"
      }
    ]
  },
  {
    "number": 427,
    "title": "Construct Quad Tree",
    "slug": "construct-quad-tree",
    "category": "Divide & Conquer",
    "difficulty": "Medium",
    "signature": "Node construct(int[][] grid)",
    "description": "Construa uma quad-tree da matriz binária quadrada de tamanho potência de dois. Folhas representam regiões uniformes; outros nós têm quatro quadrantes.",
    "hint": "Divida a região em quatro se ela não for uniforme.",
    "examples": [
      {
        "expression": "!quadShape(construct(new int[][]{{0,1},{1,0}}))",
        "expected": "(0,1,1,0)"
      },
      {
        "expression": "!quadShape(construct(new int[][]{{1,1},{1,1}}))",
        "expected": "1"
      }
    ]
  },
  {
    "number": 23,
    "title": "Merge k Sorted Lists",
    "slug": "merge-k-sorted-lists",
    "category": "Divide & Conquer",
    "difficulty": "Hard",
    "signature": "ListNode mergeKLists(ListNode[] lists)",
    "description": "Mescle todas as listas ordenadas em uma única lista crescente.",
    "hint": "Use uma fila de prioridade ou mesclagens em pares.",
    "examples": [
      {
        "expression": "new ListNode[]{list(1,4,5),list(1,3,4),list(2,6)}",
        "expected": "[1, 1, 2, 3, 4, 4, 5, 6]"
      },
      {
        "expression": "!mergeKLists(new ListNode[]{}) == null",
        "expected": "true"
      }
    ]
  },
  {
    "number": 53,
    "title": "Maximum Subarray",
    "slug": "maximum-subarray",
    "category": "Kadane's Algorithm",
    "difficulty": "Medium",
    "existingId": "27-maximum-subarray"
  },
  {
    "number": 918,
    "title": "Maximum Sum Circular Subarray",
    "slug": "maximum-sum-circular-subarray",
    "category": "Kadane's Algorithm",
    "difficulty": "Medium",
    "signature": "int maxSubarraySumCircular(int[] numbers)",
    "description": "Encontre a maior soma de um subarray não vazio em um array circular, sem reutilizar posições.",
    "hint": "Compare o máximo linear com a soma total menos o mínimo linear; trate todos negativos.",
    "examples": [
      {
        "expression": "new int[]{5,-3,5}",
        "expected": "10"
      },
      {
        "expression": "new int[]{-3,-2,-3}",
        "expected": "-2"
      }
    ]
  },
  {
    "number": 35,
    "title": "Search Insert Position",
    "slug": "search-insert-position",
    "category": "Binary Search",
    "difficulty": "Easy",
    "signature": "int searchInsert(int[] numbers, int target)",
    "description": "Em um array crescente de valores distintos, retorne o índice de target ou a posição onde deveria ser inserido, em O(log n).",
    "hint": "Encontre o primeiro valor maior ou igual ao alvo.",
    "examples": [
      {
        "expression": "new int[]{1,3,5,6},5",
        "expected": "2"
      },
      {
        "expression": "new int[]{1,3,5,6},2",
        "expected": "1"
      }
    ]
  },
  {
    "number": 74,
    "title": "Search a 2D Matrix",
    "slug": "search-a-2d-matrix",
    "category": "Binary Search",
    "difficulty": "Medium",
    "signature": "boolean searchMatrix(int[][] matrix, int target)",
    "description": "A matriz tem linhas ordenadas e cada linha começa acima do último elemento anterior. Encontre target em tempo logarítmico.",
    "hint": "Interprete a matriz como um array linear.",
    "examples": [
      {
        "expression": "new int[][]{{1,3,5},{7,9,11}},9",
        "expected": "true"
      },
      {
        "expression": "new int[][]{{1,3}},2",
        "expected": "false"
      }
    ]
  },
  {
    "number": 162,
    "title": "Find Peak Element",
    "slug": "find-peak-element",
    "category": "Binary Search",
    "difficulty": "Medium",
    "signature": "int findPeakElement(int[] numbers)",
    "description": "Retorne o índice de qualquer pico estritamente maior que seus vizinhos, considerando limites externos como menos infinito e vizinhos distintos.",
    "hint": "Compare o meio com seu sucessor e avance na direção crescente.",
    "examples": [
      {
        "expression": "!int[] a = {1,2,3,1}; isPeak(a,findPeakElement(a))",
        "expected": "true"
      },
      {
        "expression": "!int[] a = {1,2,1,3,5,6,4}; isPeak(a,findPeakElement(a))",
        "expected": "true"
      }
    ]
  },
  {
    "number": 33,
    "title": "Search in Rotated Sorted Array",
    "slug": "search-in-rotated-sorted-array",
    "category": "Binary Search",
    "difficulty": "Medium",
    "signature": "int search(int[] numbers, int target)",
    "description": "Busque target em array crescente de valores distintos que foi rotacionado; retorne índice ou -1 em O(log n).",
    "hint": "Identifique qual metade ainda está ordenada.",
    "examples": [
      {
        "expression": "new int[]{4,5,6,7,0,1,2},0",
        "expected": "4"
      },
      {
        "expression": "new int[]{4,5,6,7,0,1,2},3",
        "expected": "-1"
      }
    ]
  },
  {
    "number": 34,
    "title": "Find First and Last Position of Element in Sorted Array",
    "slug": "find-first-and-last-position-of-element-in-sorted-array",
    "category": "Binary Search",
    "difficulty": "Medium",
    "signature": "int[] searchRange(int[] numbers, int target)",
    "description": "Encontre os índices da primeira e última ocorrências de target em array ordenado, ou [-1,-1], em O(log n).",
    "hint": "Use duas buscas binárias para os limites.",
    "examples": [
      {
        "expression": "new int[]{5,7,7,8,8,10},8",
        "expected": "[3, 4]"
      },
      {
        "expression": "new int[]{5,7,7,8,8,10},6",
        "expected": "[-1, -1]"
      }
    ]
  },
  {
    "number": 153,
    "title": "Find Minimum in Rotated Sorted Array",
    "slug": "find-minimum-in-rotated-sorted-array",
    "category": "Binary Search",
    "difficulty": "Medium",
    "signature": "int findMin(int[] numbers)",
    "description": "Encontre o menor valor de um array crescente rotacionado sem duplicatas, em O(log n).",
    "hint": "Compare o meio com o extremo direito.",
    "examples": [
      {
        "expression": "new int[]{3,4,5,1,2}",
        "expected": "1"
      },
      {
        "expression": "new int[]{1,2,3}",
        "expected": "1"
      }
    ]
  },
  {
    "number": 4,
    "title": "Median of Two Sorted Arrays",
    "slug": "median-of-two-sorted-arrays",
    "category": "Binary Search",
    "difficulty": "Hard",
    "signature": "double findMedianSortedArrays(int[] first, int[] second)",
    "description": "Calcule a mediana da união de dois arrays ordenados com complexidade logarítmica no tamanho combinado.",
    "hint": "Busque uma partição válida no menor array.",
    "examples": [
      {
        "expression": "new int[]{1,3},new int[]{2}",
        "expected": "2.0"
      },
      {
        "expression": "new int[]{1,2},new int[]{3,4}",
        "expected": "2.5"
      }
    ]
  },
  {
    "number": 215,
    "title": "Kth Largest Element in an Array",
    "slug": "kth-largest-element-in-an-array",
    "category": "Heap",
    "difficulty": "Medium",
    "signature": "int findKthLargest(int[] numbers, int position)",
    "description": "Retorne o position-ésimo maior valor, contando duplicatas.",
    "hint": "Mantenha um min-heap de position elementos ou use quickselect.",
    "examples": [
      {
        "expression": "new int[]{3,2,1,5,6,4},2",
        "expected": "5"
      },
      {
        "expression": "new int[]{3,2,3,1,2,4,5,5,6},4",
        "expected": "4"
      }
    ]
  },
  {
    "number": 502,
    "title": "IPO",
    "slug": "ipo",
    "category": "Heap",
    "difficulty": "Hard",
    "signature": "int findMaximizedCapital(int limit, int initialCapital, int[] profits, int[] capital)",
    "description": "Escolha no máximo limit projetos distintos. Cada projeto exige capital mínimo e adiciona seu lucro ao capital. Maximize o capital final.",
    "hint": "Ordene por capital exigido e priorize os maiores lucros disponíveis.",
    "examples": [
      {
        "expression": "2,0,new int[]{1,2,3},new int[]{0,1,1}",
        "expected": "4"
      },
      {
        "expression": "1,0,new int[]{1},new int[]{2}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 373,
    "title": "Find K Pairs with Smallest Sums",
    "slug": "find-k-pairs-with-smallest-sums",
    "category": "Heap",
    "difficulty": "Medium",
    "signature": "List<List<Integer>> kSmallestPairs(int[] first, int[] second, int count)",
    "description": "Dados dois arrays ordenados, retorne até count pares com as menores somas, um valor de cada array.",
    "hint": "Use um heap para explorar apenas os próximos pares candidatos.",
    "examples": [
      {
        "expression": "!sortedList(kSmallestPairs(new int[]{1,7,11},new int[]{2,4,6},3))",
        "expected": "[[1, 2], [1, 4], [1, 6]]"
      },
      {
        "expression": "!sortedList(kSmallestPairs(new int[]{1,1,2},new int[]{1,2,3},2))",
        "expected": "[[1, 1], [1, 1]]"
      }
    ]
  },
  {
    "number": 295,
    "title": "Find Median from Data Stream",
    "slug": "find-median-from-data-stream",
    "category": "Heap",
    "difficulty": "Hard",
    "signature": "DESIGN",
    "description": "Implemente MedianFinder com addNum e findMedian, calculando a mediana dos números inseridos até o momento.",
    "hint": "Equilibre dois heaps representando as metades inferior e superior.",
    "examples": [
      {
        "expression": "!MedianFinder finder = new MedianFinder(); finder.addNum(1); finder.addNum(2); double first = finder.findMedian(); finder.addNum(3); new double[]{first,finder.findMedian()}",
        "expected": "[1.5, 2.0]"
      },
      {
        "expression": "!MedianFinder finder = new MedianFinder(); finder.addNum(-5); finder.findMedian()",
        "expected": "-5.0"
      }
    ]
  },
  {
    "number": 67,
    "title": "Add Binary",
    "slug": "add-binary",
    "category": "Bit Manipulation",
    "difficulty": "Medium",
    "signature": "String addBinary(String first, String second)",
    "description": "Some duas strings que representam números binários não negativos e devolva a representação binária da soma.",
    "hint": "Percorra da direita para a esquerda propagando o transporte.",
    "examples": [
      {
        "expression": "\"11\",\"1\"",
        "expected": "100"
      },
      {
        "expression": "\"1010\",\"1011\"",
        "expected": "10101"
      }
    ]
  },
  {
    "number": 190,
    "title": "Reverse Bits",
    "slug": "reverse-bits",
    "category": "Bit Manipulation",
    "difficulty": "Easy",
    "signature": "int reverseBits(int number)",
    "description": "Inverta a ordem dos 32 bits da representação de um inteiro Java.",
    "hint": "Desloque sem sinal e acumule os bits no sentido inverso.",
    "examples": [
      {
        "expression": "43261596",
        "expected": "964176192"
      },
      {
        "expression": "1",
        "expected": "-2147483648"
      }
    ]
  },
  {
    "number": 191,
    "title": "Number of 1 Bits",
    "slug": "number-of-1-bits",
    "category": "Bit Manipulation",
    "difficulty": "Easy",
    "signature": "int hammingWeight(int number)",
    "description": "Conte quantos bits estão ligados na representação de 32 bits do inteiro.",
    "hint": "Use n & (n-1) para remover o bit ligado menos significativo.",
    "examples": [
      {
        "expression": "11",
        "expected": "3"
      },
      {
        "expression": "128",
        "expected": "1"
      }
    ]
  },
  {
    "number": 136,
    "title": "Single Number",
    "slug": "single-number",
    "category": "Bit Manipulation",
    "difficulty": "Easy",
    "signature": "int singleNumber(int[] numbers)",
    "description": "Todos os inteiros aparecem duas vezes exceto um. Encontre-o com espaço constante e tempo linear.",
    "hint": "XOR de valores iguais se anula.",
    "examples": [
      {
        "expression": "new int[]{2,2,1}",
        "expected": "1"
      },
      {
        "expression": "new int[]{4,1,2,1,2}",
        "expected": "4"
      }
    ]
  },
  {
    "number": 137,
    "title": "Single Number II",
    "slug": "single-number-ii",
    "category": "Bit Manipulation",
    "difficulty": "Medium",
    "signature": "int singleNumber(int[] numbers)",
    "description": "Todos os inteiros aparecem três vezes exceto um. Encontre-o com espaço constante e tempo linear.",
    "hint": "Conte bits módulo três.",
    "examples": [
      {
        "expression": "new int[]{2,2,3,2}",
        "expected": "3"
      },
      {
        "expression": "new int[]{0,1,0,1,0,1,-99}",
        "expected": "-99"
      }
    ]
  },
  {
    "number": 201,
    "title": "Bitwise AND of Numbers Range",
    "slug": "bitwise-and-of-numbers-range",
    "category": "Bit Manipulation",
    "difficulty": "Medium",
    "signature": "int rangeBitwiseAnd(int left, int right)",
    "description": "Calcule o AND bit a bit de todos os inteiros do intervalo inclusivo não negativo.",
    "hint": "Encontre o prefixo binário compartilhado pelos extremos.",
    "examples": [
      {
        "expression": "5,7",
        "expected": "4"
      },
      {
        "expression": "0,0",
        "expected": "0"
      }
    ]
  },
  {
    "number": 9,
    "title": "Palindrome Number",
    "slug": "palindrome-number",
    "category": "Math",
    "difficulty": "Easy",
    "signature": "boolean isPalindrome(int number)",
    "description": "Determine se um inteiro decimal é palíndromo; negativos não são. Tente sem converter em string.",
    "hint": "Inverta apenas metade dos dígitos.",
    "examples": [
      {
        "expression": "121",
        "expected": "true"
      },
      {
        "expression": "-121",
        "expected": "false"
      }
    ]
  },
  {
    "number": 66,
    "title": "Plus One",
    "slug": "plus-one",
    "category": "Math",
    "difficulty": "Easy",
    "signature": "int[] plusOne(int[] digits)",
    "description": "Incremente o inteiro não negativo representado por seus dígitos em ordem normal.",
    "hint": "Propague o transporte desde o último dígito.",
    "examples": [
      {
        "expression": "new int[]{1,2,3}",
        "expected": "[1, 2, 4]"
      },
      {
        "expression": "new int[]{9,9}",
        "expected": "[1, 0, 0]"
      }
    ]
  },
  {
    "number": 172,
    "title": "Factorial Trailing Zeroes",
    "slug": "factorial-trailing-zeroes",
    "category": "Math",
    "difficulty": "Medium",
    "signature": "int trailingZeroes(int number)",
    "description": "Conte zeros consecutivos no fim de number! sem calcular o fatorial completo.",
    "hint": "Conte fatores de cinco, incluindo múltiplos de 25, 125 e assim por diante.",
    "examples": [
      {
        "expression": "5",
        "expected": "1"
      },
      {
        "expression": "25",
        "expected": "6"
      }
    ]
  },
  {
    "number": 69,
    "title": "Sqrt(x)",
    "slug": "sqrtx",
    "category": "Math",
    "difficulty": "Easy",
    "signature": "int mySqrt(int number)",
    "description": "Retorne a parte inteira da raiz quadrada de um inteiro não negativo, sem usar funções de potência.",
    "hint": "Use busca binária, evitando overflow na multiplicação.",
    "examples": [
      {
        "expression": "8",
        "expected": "2"
      },
      {
        "expression": "2147395600",
        "expected": "46340"
      }
    ]
  },
  {
    "number": 50,
    "title": "Pow(x, n)",
    "slug": "powx-n",
    "category": "Math",
    "difficulty": "Medium",
    "signature": "double myPow(double base, int exponent)",
    "description": "Calcule base elevado ao expoente inteiro, inclusive negativo, eficientemente.",
    "hint": "Use exponenciação por quadrados e trate o menor inteiro Java.",
    "examples": [
      {
        "expression": "!rounded(myPow(2.0,10))",
        "expected": "1024.0"
      },
      {
        "expression": "!rounded(myPow(2.0,-2))",
        "expected": "0.25"
      }
    ]
  },
  {
    "number": 149,
    "title": "Max Points on a Line",
    "slug": "max-points-on-a-line",
    "category": "Math",
    "difficulty": "Hard",
    "signature": "int maxPoints(int[][] points)",
    "description": "Encontre o maior número de pontos distintos que estão sobre uma única reta.",
    "hint": "Para cada ponto, normalize inclinações por máximo divisor comum.",
    "examples": [
      {
        "expression": "new int[][]{{1,1},{2,2},{3,3}}",
        "expected": "3"
      },
      {
        "expression": "new int[][]{{1,1},{3,2},{5,3},{4,1},{2,3},{1,4}}",
        "expected": "4"
      }
    ]
  },
  {
    "number": 70,
    "title": "Climbing Stairs",
    "slug": "climbing-stairs",
    "category": "1D DP",
    "difficulty": "Easy",
    "signature": "int climbStairs(int steps)",
    "description": "Conte maneiras de subir steps degraus avançando um ou dois de cada vez.",
    "hint": "O total atual é a soma dos dois anteriores.",
    "examples": [
      {
        "expression": "2",
        "expected": "2"
      },
      {
        "expression": "5",
        "expected": "8"
      }
    ]
  },
  {
    "number": 198,
    "title": "House Robber",
    "slug": "house-robber",
    "category": "1D DP",
    "difficulty": "Medium",
    "signature": "int rob(int[] numbers)",
    "description": "Maximize a soma escolhendo casas não adjacentes.",
    "hint": "Em cada posição, compare ignorar com escolher mais o melhor de duas posições antes.",
    "examples": [
      {
        "expression": "new int[]{1,2,3,1}",
        "expected": "4"
      },
      {
        "expression": "new int[]{2,7,9,3,1}",
        "expected": "12"
      }
    ]
  },
  {
    "number": 139,
    "title": "Word Break",
    "slug": "word-break",
    "category": "1D DP",
    "difficulty": "Medium",
    "signature": "boolean wordBreak(String text, List<String> dictionary)",
    "description": "Determine se text pode ser segmentada em palavras do dicionário, permitindo reutilização.",
    "hint": "Marque prefixos segmentáveis com programação dinâmica.",
    "examples": [
      {
        "expression": "\"leetcode\",List.of(\"leet\",\"code\")",
        "expected": "true"
      },
      {
        "expression": "\"catsandog\",List.of(\"cats\",\"dog\",\"sand\",\"and\",\"cat\")",
        "expected": "false"
      }
    ]
  },
  {
    "number": 322,
    "title": "Coin Change",
    "slug": "coin-change",
    "category": "1D DP",
    "difficulty": "Medium",
    "signature": "int coinChange(int[] coins, int amount)",
    "description": "Calcule a menor quantidade de moedas necessárias para totalizar amount, com reutilização ilimitada, ou -1.",
    "hint": "Monte soluções mínimas para valores menores.",
    "examples": [
      {
        "expression": "new int[]{1,2,5},11",
        "expected": "3"
      },
      {
        "expression": "new int[]{2},3",
        "expected": "-1"
      }
    ]
  },
  {
    "number": 300,
    "title": "Longest Increasing Subsequence",
    "slug": "longest-increasing-subsequence",
    "category": "1D DP",
    "difficulty": "Medium",
    "signature": "int lengthOfLIS(int[] numbers)",
    "description": "Retorne o comprimento da maior subsequência estritamente crescente, sem exigir posições consecutivas.",
    "hint": "Mantenha finais mínimos por comprimento usando busca binária.",
    "examples": [
      {
        "expression": "new int[]{10,9,2,5,3,7,101,18}",
        "expected": "4"
      },
      {
        "expression": "new int[]{7,7,7}",
        "expected": "1"
      }
    ]
  },
  {
    "number": 120,
    "title": "Triangle",
    "slug": "triangle",
    "category": "Multidimensional DP",
    "difficulty": "Medium",
    "signature": "int minimumTotal(List<List<Integer>> triangle)",
    "description": "Encontre a menor soma do topo à base do triângulo, avançando para a mesma coluna ou a próxima em cada linha.",
    "hint": "Calcule custos da base para o topo.",
    "examples": [
      {
        "expression": "List.of(List.of(2),List.of(3,4),List.of(6,5,7),List.of(4,1,8,3))",
        "expected": "11"
      },
      {
        "expression": "List.of(List.of(-10))",
        "expected": "-10"
      }
    ]
  },
  {
    "number": 64,
    "title": "Minimum Path Sum",
    "slug": "minimum-path-sum",
    "category": "Multidimensional DP",
    "difficulty": "Medium",
    "signature": "int minPathSum(int[][] grid)",
    "description": "Encontre a menor soma num caminho do canto superior esquerdo ao inferior direito, movendo apenas à direita ou abaixo.",
    "hint": "Cada célula depende dos custos de cima e da esquerda.",
    "examples": [
      {
        "expression": "new int[][]{{1,3,1},{1,5,1},{4,2,1}}",
        "expected": "7"
      },
      {
        "expression": "new int[][]{{1,2,3},{4,5,6}}",
        "expected": "12"
      }
    ]
  },
  {
    "number": 63,
    "title": "Unique Paths II",
    "slug": "unique-paths-ii",
    "category": "Multidimensional DP",
    "difficulty": "Medium",
    "signature": "int uniquePathsWithObstacles(int[][] grid)",
    "description": "Conte caminhos do início ao fim de uma grade movendo à direita ou abaixo; células 1 são obstáculos.",
    "hint": "Zere o total nas células bloqueadas e some caminhos de cima e da esquerda.",
    "examples": [
      {
        "expression": "new int[][]{{0,0,0},{0,1,0},{0,0,0}}",
        "expected": "2"
      },
      {
        "expression": "new int[][]{{1}}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 5,
    "title": "Longest Palindromic Substring",
    "slug": "longest-palindromic-substring",
    "category": "Multidimensional DP",
    "difficulty": "Medium",
    "signature": "String longestPalindrome(String text)",
    "description": "Retorne qualquer substring palíndroma de comprimento máximo.",
    "hint": "Expanda em torno de centros pares e ímpares.",
    "examples": [
      {
        "expression": "!Arrays.asList(\"bab\",\"aba\").contains(longestPalindrome(\"babad\"))",
        "expected": "true"
      },
      {
        "expression": "\"cbbd\"",
        "expected": "bb"
      }
    ]
  },
  {
    "number": 97,
    "title": "Interleaving String",
    "slug": "interleaving-string",
    "category": "Multidimensional DP",
    "difficulty": "Medium",
    "signature": "boolean isInterleave(String first, String second, String combined)",
    "description": "Verifique se combined intercala caracteres das duas strings preservando a ordem interna de cada uma.",
    "hint": "Use DP com índices dos prefixos das duas strings.",
    "examples": [
      {
        "expression": "\"aabcc\",\"dbbca\",\"aadbbcbcac\"",
        "expected": "true"
      },
      {
        "expression": "\"aabcc\",\"dbbca\",\"aadbbbaccc\"",
        "expected": "false"
      }
    ]
  },
  {
    "number": 72,
    "title": "Edit Distance",
    "slug": "edit-distance",
    "category": "Multidimensional DP",
    "difficulty": "Medium",
    "signature": "int minDistance(String first, String second)",
    "description": "Calcule o mínimo de inserções, remoções e substituições para transformar first em second.",
    "hint": "Compare três transições na tabela de prefixos.",
    "examples": [
      {
        "expression": "\"horse\",\"ros\"",
        "expected": "3"
      },
      {
        "expression": "\"intention\",\"execution\"",
        "expected": "5"
      }
    ]
  },
  {
    "number": 123,
    "title": "Best Time to Buy and Sell Stock III",
    "slug": "best-time-to-buy-and-sell-stock-iii",
    "category": "Multidimensional DP",
    "difficulty": "Hard",
    "signature": "int maxProfit(int[] prices)",
    "description": "Maximize o lucro de no máximo duas transações de compra e venda, sem sobrepor posições.",
    "hint": "Mantenha estados de primeira e segunda compra e venda.",
    "examples": [
      {
        "expression": "new int[]{3,3,5,0,0,3,1,4}",
        "expected": "6"
      },
      {
        "expression": "new int[]{7,6,4,3,1}",
        "expected": "0"
      }
    ]
  },
  {
    "number": 188,
    "title": "Best Time to Buy and Sell Stock IV",
    "slug": "best-time-to-buy-and-sell-stock-iv",
    "category": "Multidimensional DP",
    "difficulty": "Hard",
    "signature": "int maxProfit(int limit, int[] prices)",
    "description": "Maximize o lucro realizando no máximo limit transações sem sobreposição.",
    "hint": "Use programação dinâmica por quantidade de transações e estado de posição.",
    "examples": [
      {
        "expression": "2,new int[]{3,2,6,5,0,3}",
        "expected": "7"
      },
      {
        "expression": "2,new int[]{2,4,1}",
        "expected": "2"
      }
    ]
  },
  {
    "number": 221,
    "title": "Maximal Square",
    "slug": "maximal-square",
    "category": "Multidimensional DP",
    "difficulty": "Medium",
    "signature": "int maximalSquare(char[][] matrix)",
    "description": "Encontre a área do maior quadrado composto exclusivamente de caracteres '1'.",
    "hint": "Cada célula 1 depende do menor quadrado de cima, esquerda e diagonal.",
    "examples": [
      {
        "expression": "board(\"10100\",\"10111\",\"11111\",\"10010\")",
        "expected": "4"
      },
      {
        "expression": "board(\"0\")",
        "expected": "0"
      }
    ]
  }
]
