// server/interview-official.js
export const officialReviewDate = '2026-12-23'

export const officialInterviewProblems = {
  "1": {
    "slug": "two-sum",
    "constraints": [
      "`2 <= nums.length <= 10^{4}`",
      "`-10^{9} <= nums[i] <= 10^{9}`",
      "`-10^{9} <= target <= 10^{9}`",
      "Há uma única resposta válida."
    ],
    "examples": [
      {
        "input": "nums = [2,7,11,15], target = 9",
        "output": "[0,1]",
        "explanation": "Os valores nas posições 0 e 1 somam 9."
      },
      {
        "input": "nums = [3,2,4], target = 6",
        "output": "[1,2]",
        "explanation": "Os índices 1 e 2 correspondem a 2+4=6."
      },
      {
        "input": "nums = [3,3], target = 6",
        "output": "[0,1]",
        "explanation": "As duas ocorrências do 3 estão em índices distintos."
      }
    ],
    "followUp": "Encontre uma abordagem com tempo menor que O(n²)."
  },
  "2": {
    "slug": "add-two-numbers",
    "constraints": [
      "Cada lista tem entre 1 e 100 nós.",
      "`0 <= Node.val <= 9`",
      "O número representado não tem zeros iniciais."
    ],
    "examples": [
      {
        "input": "l1 = [2,4,3], l2 = [5,6,4]",
        "output": "[7,0,8]",
        "explanation": "As listas representam 342 e 465; a soma 807 é devolvida com os dígitos invertidos.",
        "diagram": true
      },
      {
        "input": "l1 = [0], l2 = [0]",
        "output": "[0]"
      },
      {
        "input": "l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]",
        "output": "[8,9,9,9,0,0,0,1]"
      }
    ]
  },
  "3": {
    "slug": "longest-substring-without-repeating-characters",
    "constraints": [
      "`0 <= s.length <= 10^{5}`",
      "`s` pode conter letras inglesas, dígitos, símbolos e espaços."
    ],
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3",
        "explanation": "abc, bca e cab são exemplos de trechos máximos de três caracteres."
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1",
        "explanation": "Qualquer trecho com dois caracteres repetiria b."
      },
      {
        "input": "s = \"pwwkew\"",
        "output": "3",
        "explanation": "wke tem comprimento três; uma subsequência como pwke não é contígua."
      }
    ]
  },
  "4": {
    "slug": "median-of-two-sorted-arrays",
    "constraints": [
      "`nums1.length == m`",
      "`nums2.length == n`",
      "`0 <= m <= 1000`",
      "`0 <= n <= 1000`",
      "`1 <= m + n <= 2000`",
      "`-10^{6} <= nums1[i], nums2[i] <= 10^{6}`"
    ],
    "examples": [
      {
        "input": "nums1 = [1,3], nums2 = [2]",
        "output": "2.00000",
        "explanation": "A sequência combinada [1,2,3] tem elemento central 2."
      },
      {
        "input": "nums1 = [1,2], nums2 = [3,4]",
        "output": "2.50000",
        "explanation": "Na sequência [1,2,3,4], a média dos dois centrais é 2,5."
      }
    ]
  },
  "5": {
    "slug": "longest-palindromic-substring",
    "constraints": [
      "`1 <= s.length <= 1000`",
      "`s` contém apenas dígitos e letras inglesas."
    ],
    "examples": [
      {
        "input": "s = \"babad\"",
        "output": "\"bab\"",
        "explanation": "aba também é uma resposta válida de comprimento três."
      },
      {
        "input": "s = \"cbbd\"",
        "output": "\"bb\""
      }
    ]
  },
  "6": {
    "slug": "zigzag-conversion",
    "constraints": [
      "`1 <= s.length <= 1000`",
      "Em `s` são aceitas letras inglesas maiúsculas e minúsculas, vírgula e ponto.",
      "`1 <= numRows <= 1000`"
    ],
    "examples": [
      {
        "input": "s = \"PAYPALISHIRING\", numRows = 3",
        "output": "\"PAHNAPLSIIGYIR\""
      },
      {
        "input": "s = \"PAYPALISHIRING\", numRows = 4",
        "output": "\"PINALSIGYAHRPI\"",
        "explanation": "As quatro linhas lidas horizontalmente são PIN, ALSIG, YAHR e PI; concatená-las produz o resultado."
      },
      {
        "input": "s = \"A\", numRows = 1",
        "output": "\"A\""
      }
    ]
  },
  "9": {
    "slug": "palindrome-number",
    "constraints": [
      "`-2^{31} <= x <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "x = 121",
        "output": "true",
        "explanation": "Os dígitos 121 coincidem ao inverter sua ordem."
      },
      {
        "input": "x = -121",
        "output": "false",
        "explanation": "Ao inverter -121, o sinal ficaria no final, e a representação não seria igual."
      },
      {
        "input": "x = 10",
        "output": "false",
        "explanation": "10 lido ao contrário dá 01, diferente de 10."
      }
    ],
    "followUp": "Resolva sem converter o inteiro para string."
  },
  "11": {
    "slug": "container-with-most-water",
    "constraints": [
      "`n == height.length`",
      "`2 <= n <= 10^{5}`",
      "`0 <= height[i] <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "height = [1,8,6,2,5,4,8,3,7]",
        "output": "49",
        "explanation": "As linhas de índices 1 e 8 têm menor altura 7 e largura 7: área 49.",
        "diagram": true
      },
      {
        "input": "height = [1,1]",
        "output": "1"
      }
    ]
  },
  "12": {
    "slug": "integer-to-roman",
    "constraints": [
      "`1 <= num <= 3999`"
    ],
    "examples": [
      {
        "input": "num = 3749",
        "output": "\"MMMDCCXLIX\"",
        "explanation": "3000=MMM, 700=DCC, 40=XL, 9=IX. As formas subtrativas são por casa decimal, por isso 49 não é IL."
      },
      {
        "input": "num = 58",
        "output": "\"LVIII\"",
        "explanation": "50=L e 8=VIII."
      },
      {
        "input": "num = 1994",
        "output": "\"MCMXCIV\"",
        "explanation": "1000=M, 900=CM, 90=XC e 4=IV."
      }
    ]
  },
  "13": {
    "slug": "roman-to-integer",
    "constraints": [
      "`1 <= s.length <= 15`",
      "`s` utiliza exclusivamente I, V, X, L, C, D e M.",
      "`s` é um numeral romano válido que representa um valor de 1 a 3999."
    ],
    "examples": [
      {
        "input": "s = \"III\"",
        "output": "3",
        "explanation": "I + I + I = 3."
      },
      {
        "input": "s = \"LVIII\"",
        "output": "58",
        "explanation": "L + V + III = 50 + 5 + 3."
      },
      {
        "input": "s = \"MCMXCIV\"",
        "output": "1994",
        "explanation": "M + CM + XC + IV = 1000 + 900 + 90 + 4."
      }
    ]
  },
  "14": {
    "slug": "longest-common-prefix",
    "constraints": [
      "`1 <= strs.length <= 200`",
      "`0 <= strs[i].length <= 200`",
      "Cada `strs[i]` não vazia contém apenas letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "strs = [\"flower\",\"flow\",\"flight\"]",
        "output": "\"fl\""
      },
      {
        "input": "strs = [\"dog\",\"racecar\",\"car\"]",
        "output": "\"\"",
        "explanation": "Nenhum caractere inicial é comum às três palavras."
      }
    ]
  },
  "15": {
    "slug": "3sum",
    "constraints": [
      "`3 <= nums.length <= 3000`",
      "`-10^{5} <= nums[i] <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "nums = [-1,0,1,2,-1,-4]",
        "output": "[[-1,-1,2],[-1,0,1]]",
        "explanation": "Somente os trios de valores [-1,-1,2] e [-1,0,1] somam zero; repetições de uma mesma combinação não contam."
      },
      {
        "input": "nums = [0,1,1]",
        "output": "[]",
        "explanation": "O único trio possível soma 2."
      },
      {
        "input": "nums = [0,0,0]",
        "output": "[[0,0,0]]",
        "explanation": "Os três zeros formam uma combinação válida."
      }
    ]
  },
  "17": {
    "slug": "letter-combinations-of-a-phone-number",
    "constraints": [
      "`1 <= digits.length <= 4`",
      "Cada `digits[i]` é um dígito de '2' a '9'."
    ],
    "examples": [
      {
        "input": "digits = \"23\"",
        "output": "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]"
      },
      {
        "input": "digits = \"2\"",
        "output": "[\"a\",\"b\",\"c\"]"
      }
    ]
  },
  "19": {
    "slug": "remove-nth-node-from-end-of-list",
    "constraints": [
      "A lista tem `sz` nós.",
      "`1 <= sz <= 30`",
      "`0 <= Node.val <= 100`",
      "`1 <= n <= sz`"
    ],
    "examples": [
      {
        "input": "head = [1,2,3,4,5], n = 2",
        "output": "[1,2,3,5]",
        "diagram": true
      },
      {
        "input": "head = [1], n = 1",
        "output": "[]"
      },
      {
        "input": "head = [1,2], n = 1",
        "output": "[1]"
      }
    ],
    "followUp": "Tente remover o nó com uma passagem pela lista."
  },
  "20": {
    "slug": "valid-parentheses",
    "constraints": [
      "`1 <= s.length <= 10^{4}`",
      "`s` contém somente os seis símbolos `()[]{}`."
    ],
    "examples": [
      {
        "input": "s = \"()\"",
        "output": "true"
      },
      {
        "input": "s = \"()[]{}\"",
        "output": "true"
      },
      {
        "input": "s = \"(]\"",
        "output": "false"
      },
      {
        "input": "s = \"([])\"",
        "output": "true"
      },
      {
        "input": "s = \"([)]\"",
        "output": "false"
      }
    ]
  },
  "21": {
    "slug": "merge-two-sorted-lists",
    "constraints": [
      "A quantidade de nós das duas listas está no intervalo de 0 a 50.",
      "`-100 <= Node.val <= 100`",
      "`list1` e `list2` estão em ordem não decrescente."
    ],
    "examples": [
      {
        "input": "list1 = [1,2,4], list2 = [1,3,4]",
        "output": "[1,1,2,3,4,4]",
        "diagram": true
      },
      {
        "input": "list1 = [], list2 = []",
        "output": "[]"
      },
      {
        "input": "list1 = [], list2 = [0]",
        "output": "[0]"
      }
    ]
  },
  "22": {
    "slug": "generate-parentheses",
    "constraints": [
      "`1 <= n <= 8`"
    ],
    "examples": [
      {
        "input": "n = 3",
        "output": "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]"
      },
      {
        "input": "n = 1",
        "output": "[\"()\"]"
      }
    ]
  },
  "23": {
    "slug": "merge-k-sorted-lists",
    "constraints": [
      "`k == lists.length`",
      "`0 <= k <= 10^{4}`",
      "`0 <= lists[i].length <= 500`",
      "`-10^{4} <= lists[i][j] <= 10^{4}`",
      "Cada `lists[i]` está em ordem crescente.",
      "A soma de todos os comprimentos de `lists[i]` é de no máximo `10^{4}`."
    ],
    "examples": [
      {
        "input": "lists = [[1,4,5],[1,3,4],[2,6]]",
        "output": "[1,1,2,3,4,4,5,6]",
        "explanation": "A lista resultante contém todos os oito elementos das três listas, em ordem crescente."
      },
      {
        "input": "lists = []",
        "output": "[]"
      },
      {
        "input": "lists = [[]]",
        "output": "[]"
      }
    ]
  },
  "25": {
    "slug": "reverse-nodes-in-k-group",
    "constraints": [
      "A lista tem `n` nós.",
      "`1 <= k <= n <= 5000`",
      "`0 <= Node.val <= 1000`"
    ],
    "examples": [
      {
        "input": "head = [1,2,3,4,5], k = 2",
        "output": "[2,1,4,3,5]",
        "diagram": true
      },
      {
        "input": "head = [1,2,3,4,5], k = 3",
        "output": "[3,2,1,4,5]",
        "diagram": true
      }
    ],
    "followUp": "Tente usar espaço auxiliar O(1)."
  },
  "26": {
    "slug": "remove-duplicates-from-sorted-array",
    "constraints": [
      "`1 <= nums.length <= 3 * 10^{4}`",
      "`-100 <= nums[i] <= 100`",
      "`nums` está em ordem não decrescente."
    ],
    "examples": [
      {
        "input": "nums = [1,1,2]",
        "output": "2, nums = [1,2,_]",
        "explanation": "O prefixo [1,2] contém todos os distintos; o sufixo é livre."
      },
      {
        "input": "nums = [0,0,1,1,1,2,2,3,3,4]",
        "output": "5, nums = [0,1,2,3,4,_,_,_,_,_]",
        "explanation": "Os cinco valores diferentes ocupam o prefixo, que permanece ordenado."
      }
    ]
  },
  "27": {
    "slug": "remove-element",
    "constraints": [
      "`0 <= nums.length <= 100`",
      "`0 <= nums[i] <= 50`",
      "`0 <= val <= 100`"
    ],
    "examples": [
      {
        "input": "nums = [3,2,2,3], val = 3",
        "output": "2, nums = [2,2,_,_]",
        "explanation": "Retorne k=2 e deixe dois valores 2 no prefixo; o sufixo é ignorado."
      },
      {
        "input": "nums = [0,1,2,2,3,0,4,2], val = 2",
        "output": "5, nums = [0,1,4,0,3,_,_,_]",
        "explanation": "O prefixo de comprimento 5 deve conter dois zeros, 1, 3 e 4, em qualquer ordem."
      }
    ]
  },
  "28": {
    "slug": "find-the-index-of-the-first-occurrence-in-a-string",
    "constraints": [
      "`1 <= haystack.length, needle.length <= 10^{4}`",
      "`haystack` e `needle` contêm apenas letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "haystack = \"sadbutsad\", needle = \"sad\"",
        "output": "0",
        "explanation": "Há ocorrências nas posições 0 e 6; retorna-se a primeira."
      },
      {
        "input": "haystack = \"leetcode\", needle = \"leeto\"",
        "output": "-1",
        "explanation": "Não há trecho igual ao padrão."
      }
    ]
  },
  "30": {
    "slug": "substring-with-concatenation-of-all-words",
    "constraints": [
      "`1 <= s.length <= 10^{4}`",
      "`1 <= words.length <= 5000`",
      "`1 <= words[i].length <= 30`",
      "`s` e `words[i]` usam apenas letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "s = \"barfoothefoobarman\", words = [\"foo\",\"bar\"]",
        "output": "[0,9]",
        "explanation": "As concatenações barfoo e foobar começam em 0 e 9."
      },
      {
        "input": "s = \"wordgoodgoodgoodbestword\", words = [\"word\",\"good\",\"best\",\"word\"]",
        "output": "[]",
        "explanation": "Nenhum trecho contém as quatro ocorrências exigidas, incluindo duas de word."
      },
      {
        "input": "s = \"barfoofoobarthefoobarman\", words = [\"bar\",\"foo\",\"the\"]",
        "output": "[6,9,12]",
        "explanation": "As janelas de nove caracteres começam em 6, 9 e 12."
      }
    ]
  },
  "33": {
    "slug": "search-in-rotated-sorted-array",
    "constraints": [
      "`1 <= nums.length <= 5000`",
      "`-10^{4} <= nums[i] <= 10^{4}`",
      "Todos os valores de `nums` são distintos.",
      "`nums` é um array originalmente crescente, possivelmente rotacionado.",
      "`-10^{4} <= target <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 0",
        "output": "4"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 3",
        "output": "-1"
      },
      {
        "input": "nums = [1], target = 0",
        "output": "-1"
      }
    ]
  },
  "34": {
    "slug": "find-first-and-last-position-of-element-in-sorted-array",
    "constraints": [
      "`0 <= nums.length <= 10^{5}`",
      "`-10^{9} <= nums[i] <= 10^{9}`",
      "`nums` está em ordem não decrescente.",
      "`-10^{9} <= target <= 10^{9}`"
    ],
    "examples": [
      {
        "input": "nums = [5,7,7,8,8,10], target = 8",
        "output": "[3,4]"
      },
      {
        "input": "nums = [5,7,7,8,8,10], target = 6",
        "output": "[-1,-1]"
      },
      {
        "input": "nums = [], target = 0",
        "output": "[-1,-1]"
      }
    ]
  },
  "35": {
    "slug": "search-insert-position",
    "constraints": [
      "`1 <= nums.length <= 10^{4}`",
      "`-10^{4} <= nums[i] <= 10^{4}`",
      "Os valores de `nums` são distintos e estão em ordem crescente.",
      "`-10^{4} <= target <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "nums = [1,3,5,6], target = 5",
        "output": "2"
      },
      {
        "input": "nums = [1,3,5,6], target = 2",
        "output": "1"
      },
      {
        "input": "nums = [1,3,5,6], target = 7",
        "output": "4"
      }
    ]
  },
  "36": {
    "slug": "valid-sudoku",
    "constraints": [
      "`board.length == 9`",
      "`board[i].length == 9`",
      "Cada `board[i][j]` é um dígito de 1 a 9 ou um ponto `.`."
    ],
    "examples": [
      {
        "input": "board =\n[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"]\n,[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"]\n,[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"]\n,[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"]\n,[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"]\n,[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"]\n,[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"]\n,[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"]\n,[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
        "output": "true",
        "diagram": true
      },
      {
        "input": "board =\n[[\"8\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"]\n,[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"]\n,[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"]\n,[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"]\n,[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"]\n,[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"]\n,[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"]\n,[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"]\n,[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
        "output": "false",
        "explanation": "Trocar o 5 superior esquerdo pelo 8 cria dois 8 no mesmo bloco 3×3."
      }
    ]
  },
  "39": {
    "slug": "combination-sum",
    "constraints": [
      "`1 <= candidates.length <= 30`",
      "`2 <= candidates[i] <= 40`",
      "Os valores de `candidates` são distintos.",
      "`1 <= target <= 40`"
    ],
    "examples": [
      {
        "input": "candidates = [2,3,6,7], target = 7",
        "output": "[[2,2,3],[7]]",
        "explanation": "2+2+3 e 7 formam o alvo; repetir o mesmo candidato é permitido."
      },
      {
        "input": "candidates = [2,3,5], target = 8",
        "output": "[[2,2,2,2],[2,3,3],[3,5]]"
      },
      {
        "input": "candidates = [2], target = 1",
        "output": "[]"
      }
    ]
  },
  "42": {
    "slug": "trapping-rain-water",
    "constraints": [
      "`n == height.length`",
      "`1 <= n <= 2 * 10^{4}`",
      "`0 <= height[i] <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        "output": "6",
        "explanation": "As depressões entre as barras retêm seis unidades de água.",
        "diagram": true
      },
      {
        "input": "height = [4,2,0,3,2,5]",
        "output": "9"
      }
    ]
  },
  "45": {
    "slug": "jump-game-ii",
    "constraints": [
      "`1 <= nums.length <= 10^{4}`",
      "`0 <= nums[i] <= 1000`",
      "É possível alcançar `nums[n - 1]`."
    ],
    "examples": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "2",
        "explanation": "A sequência de índices 0→1→4 usa dois saltos, o mínimo."
      },
      {
        "input": "nums = [2,3,0,1,4]",
        "output": "2"
      }
    ]
  },
  "46": {
    "slug": "permutations",
    "constraints": [
      "`1 <= nums.length <= 6`",
      "`-10 <= nums[i] <= 10`",
      "Todos os inteiros de `nums` são distintos."
    ],
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
      },
      {
        "input": "nums = [0,1]",
        "output": "[[0,1],[1,0]]"
      },
      {
        "input": "nums = [1]",
        "output": "[[1]]"
      }
    ]
  },
  "48": {
    "slug": "rotate-image",
    "constraints": [
      "`n == matrix.length == matrix[i].length`",
      "`1 <= n <= 20`",
      "`-1000 <= matrix[i][j] <= 1000`"
    ],
    "examples": [
      {
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[[7,4,1],[8,5,2],[9,6,3]]",
        "diagram": true
      },
      {
        "input": "matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]",
        "output": "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]",
        "diagram": true
      }
    ]
  },
  "49": {
    "slug": "group-anagrams",
    "constraints": [
      "`1 <= strs.length <= 10^{4}`",
      "`0 <= strs[i].length <= 100`",
      "`strs[i]` contém apenas letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]",
        "explanation": "As palavras se agrupam pelos mesmos multiconjuntos de letras: bat, nat/tan e ate/eat/tea."
      },
      {
        "input": "strs = [\"\"]",
        "output": "[[\"\"]]"
      },
      {
        "input": "strs = [\"a\"]",
        "output": "[[\"a\"]]"
      }
    ]
  },
  "50": {
    "slug": "powx-n",
    "constraints": [
      "`-100.0 < x < 100.0`",
      "`-2^{31} <= n <= 2^{31}-1`",
      "`n` é inteiro.",
      "`x` é diferente de zero ou `n` é positivo.",
      "`-10^{4} <= x^{n} <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "x = 2.00000, n = 10",
        "output": "1024.00000"
      },
      {
        "input": "x = 2.10000, n = 3",
        "output": "9.26100"
      },
      {
        "input": "x = 2.00000, n = -2",
        "output": "0.25000",
        "explanation": "2 elevado a -2 equivale a 1/4, ou 0,25."
      }
    ]
  },
  "52": {
    "slug": "n-queens-ii",
    "constraints": [
      "`1 <= n <= 9`"
    ],
    "examples": [
      {
        "input": "n = 4",
        "output": "2",
        "explanation": "As duas possibilidades em um tabuleiro 4×4 podem ser descritas pelas colunas das rainhas por linha: [2,4,1,3] e [3,1,4,2], contando a partir de 1.",
        "diagram": true
      },
      {
        "input": "n = 1",
        "output": "1"
      }
    ]
  },
  "53": {
    "slug": "maximum-subarray",
    "constraints": [
      "`1 <= nums.length <= 10^{5}`",
      "`-10^{4} <= nums[i] <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        "output": "6",
        "explanation": "O trecho [4,-1,2,1] soma 6."
      },
      {
        "input": "nums = [1]",
        "output": "1",
        "explanation": "O único trecho não vazio é [1]."
      },
      {
        "input": "nums = [5,4,-1,7,8]",
        "output": "23",
        "explanation": "A soma da entrada inteira é 23."
      }
    ],
    "followUp": "Depois de obter O(n), implemente uma alternativa por divisão e conquista."
  },
  "54": {
    "slug": "spiral-matrix",
    "constraints": [
      "`m == matrix.length`",
      "`n == matrix[i].length`",
      "`1 <= m, n <= 10`",
      "`-100 <= matrix[i][j] <= 100`"
    ],
    "examples": [
      {
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[1,2,3,6,9,8,7,4,5]",
        "diagram": true
      },
      {
        "input": "matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]",
        "output": "[1,2,3,4,8,12,11,10,9,5,6,7]",
        "diagram": true
      }
    ]
  },
  "55": {
    "slug": "jump-game",
    "constraints": [
      "`1 <= nums.length <= 10^{4}`",
      "`0 <= nums[i] <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "nums = [2,3,1,1,4]",
        "output": "true",
        "explanation": "Os saltos 0→1→4 chegam ao último índice."
      },
      {
        "input": "nums = [3,2,1,0,4]",
        "output": "false",
        "explanation": "Qualquer tentativa de alcançar o fim fica impedida pelo zero na posição 3."
      }
    ]
  },
  "56": {
    "slug": "merge-intervals",
    "constraints": [
      "`1 <= intervals.length <= 10^{4}`",
      "`intervals[i].length == 2`",
      "`0 <= start_{i} <= end_{i} <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]",
        "explanation": "Os dois primeiros intervalos se sobrepõem e formam [1,6]."
      },
      {
        "input": "intervals = [[1,4],[4,5]]",
        "output": "[[1,5]]",
        "explanation": "O ponto 4 pertence aos dois intervalos, então eles se unem."
      },
      {
        "input": "intervals = [[4,7],[1,4]]",
        "output": "[[1,7]]",
        "explanation": "A mesma sobreposição na extremidade ocorre mesmo com a entrada fora de ordem."
      }
    ]
  },
  "57": {
    "slug": "insert-interval",
    "constraints": [
      "`0 <= intervals.length <= 10^{4}`",
      "`intervals[i].length == 2`",
      "`0 <= start_{i} <= end_{i} <= 10^{5}`",
      "`intervals` está em ordem crescente de `start_i`.",
      "`newInterval.length == 2`",
      "`0 <= start <= end <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "intervals = [[1,3],[6,9]], newInterval = [2,5]",
        "output": "[[1,5],[6,9]]"
      },
      {
        "input": "intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]",
        "output": "[[1,2],[3,10],[12,16]]",
        "explanation": "O novo intervalo [4,8] liga [3,5], [6,7] e [8,10], gerando [3,10]."
      }
    ]
  },
  "58": {
    "slug": "length-of-last-word",
    "constraints": [
      "`1 <= s.length <= 10^{4}`",
      "`s` contém somente letras do alfabeto inglês e espaços.",
      "Há pelo menos uma palavra em `s`."
    ],
    "examples": [
      {
        "input": "s = \"Hello World\"",
        "output": "5",
        "explanation": "A palavra final World tem cinco letras."
      },
      {
        "input": "s = \"   fly me   to   the moon  \"",
        "output": "4",
        "explanation": "moon é a palavra final; os espaços à direita são descartados."
      },
      {
        "input": "s = \"luffy is still joyboy\"",
        "output": "6",
        "explanation": "A última palavra tem seis caracteres."
      }
    ]
  },
  "61": {
    "slug": "rotate-list",
    "constraints": [
      "A lista tem entre 0 e 500 nós.",
      "`-100 <= Node.val <= 100`",
      "`0 <= k <= 2 * 10^{9}`"
    ],
    "examples": [
      {
        "input": "head = [1,2,3,4,5], k = 2",
        "output": "[4,5,1,2,3]",
        "diagram": true
      },
      {
        "input": "head = [0,1,2], k = 4",
        "output": "[2,0,1]",
        "diagram": true
      }
    ]
  },
  "63": {
    "slug": "unique-paths-ii",
    "constraints": [
      "`m == obstacleGrid.length`",
      "`n == obstacleGrid[i].length`",
      "`1 <= m, n <= 100`",
      "Cada `obstacleGrid[i][j]` vale 0 ou 1."
    ],
    "examples": [
      {
        "input": "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]",
        "output": "2",
        "explanation": "Os dois caminhos válidos contornam a célula bloqueada pelas bordas superior e inferior.",
        "diagram": true
      },
      {
        "input": "obstacleGrid = [[0,1],[0,0]]",
        "output": "1",
        "diagram": true
      }
    ]
  },
  "64": {
    "slug": "minimum-path-sum",
    "constraints": [
      "`m == grid.length`",
      "`n == grid[i].length`",
      "`1 <= m, n <= 200`",
      "`0 <= grid[i][j] <= 200`"
    ],
    "examples": [
      {
        "input": "grid = [[1,3,1],[1,5,1],[4,2,1]]",
        "output": "7",
        "explanation": "O caminho 1→3→1→1→1 minimiza o total, com soma 7.",
        "diagram": true
      },
      {
        "input": "grid = [[1,2,3],[4,5,6]]",
        "output": "12"
      }
    ]
  },
  "66": {
    "slug": "plus-one",
    "constraints": [
      "`1 <= digits.length <= 100`",
      "`0 <= digits[i] <= 9`",
      "`digits` não tem zeros à esquerda."
    ],
    "examples": [
      {
        "input": "digits = [1,2,3]",
        "output": "[1,2,4]",
        "explanation": "123+1=124; só o último dígito muda."
      },
      {
        "input": "digits = [4,3,2,1]",
        "output": "[4,3,2,2]",
        "explanation": "4321+1=4322."
      },
      {
        "input": "digits = [9,9,9,9]",
        "output": "[1,0,0,0,0]",
        "explanation": "9999+1=10000; o transporte cria uma nova posição inicial."
      },
      {
        "input": "digits = [9]",
        "output": "[1,0]",
        "explanation": "9+1=10, o menor caso em que o array cresce."
      }
    ]
  },
  "67": {
    "slug": "add-binary",
    "constraints": [
      "`1 <= a.length, b.length <= 10^{4}`",
      "`a` e `b` contêm somente os caracteres '0' e '1'.",
      "Nenhuma string tem zeros à esquerda, exceto a representação do próprio zero."
    ],
    "examples": [
      {
        "input": "a = \"11\", b = \"1\"",
        "output": "\"100\""
      },
      {
        "input": "a = \"1010\", b = \"1011\"",
        "output": "\"10101\""
      }
    ]
  },
  "68": {
    "slug": "text-justification",
    "constraints": [
      "`1 <= words.length <= 300`",
      "`1 <= words[i].length <= 20`",
      "As palavras em `words` são compostas de letras inglesas e símbolos.",
      "`1 <= maxWidth <= 100`",
      "`words[i].length <= maxWidth`"
    ],
    "examples": [
      {
        "input": "words = [\"This\", \"is\", \"an\", \"example\", \"of\", \"text\", \"justification.\"], maxWidth = 16",
        "output": "[\n\"This    is    an\",\n\"example  of text\",\n\"justification.  \"\n]"
      },
      {
        "input": "words = [\"What\",\"must\",\"be\",\"acknowledgment\",\"shall\",\"be\"], maxWidth = 16",
        "output": "[\n\"What   must   be\",\n\"acknowledgment  \",\n\"shall be        \"\n]",
        "explanation": "A linha de uma palavra e a última linha são alinhadas à esquerda e preenchidas com espaços até 16 caracteres."
      },
      {
        "input": "words = [\"Science\",\"is\",\"what\",\"we\",\"understand\",\"well\",\"enough\",\"to\",\"explain\",\"to\",\"a\",\"computer.\",\"Art\",\"is\",\"everything\",\"else\",\"we\",\"do\"], maxWidth = 20",
        "output": "[\n\"Science  is  what we\",\n\"understand      well\",\n\"enough to explain to\",\n\"a  computer.  Art is\",\n\"everything  else  we\",\n\"do                  \"\n]"
      }
    ]
  },
  "69": {
    "slug": "sqrtx",
    "constraints": [
      "`0 <= x <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "x = 4",
        "output": "2",
        "explanation": "2×2=4."
      },
      {
        "input": "x = 8",
        "output": "2",
        "explanation": "A raiz de 8 está entre 2 e 3; o arredondamento para baixo resulta em 2."
      }
    ]
  },
  "70": {
    "slug": "climbing-stairs",
    "constraints": [
      "`1 <= n <= 45`"
    ],
    "examples": [
      {
        "input": "n = 2",
        "output": "2",
        "explanation": "As duas maneiras são 1+1 ou 2."
      },
      {
        "input": "n = 3",
        "output": "3",
        "explanation": "As três maneiras são 1+1+1, 1+2 e 2+1."
      }
    ]
  },
  "71": {
    "slug": "simplify-path",
    "constraints": [
      "`1 <= path.length <= 3000`",
      "`path` pode conter letras inglesas, dígitos, ponto, barra e sublinhado.",
      "`path` é um caminho absoluto Unix válido."
    ],
    "examples": [
      {
        "input": "path = \"/home/\"",
        "output": "\"/home\"",
        "explanation": "Remova a barra final."
      },
      {
        "input": "path = \"/home//foo/\"",
        "output": "\"/home/foo\"",
        "explanation": "Reduza as barras repetidas e remova a última."
      },
      {
        "input": "path = \"/home/user/Documents/../Pictures\"",
        "output": "\"/home/user/Pictures\"",
        "explanation": "O componente .. elimina Documents antes de entrar em Pictures."
      },
      {
        "input": "path = \"/../\"",
        "output": "\"/\"",
        "explanation": "Não se pode subir além da raiz."
      },
      {
        "input": "path = \"/.../a/../b/c/../d/./\"",
        "output": "\"/.../b/d\"",
        "explanation": "... é um nome normal de diretório; .. volta um nível e . mantém o diretório atual."
      }
    ]
  },
  "72": {
    "slug": "edit-distance",
    "constraints": [
      "`0 <= word1.length, word2.length <= 500`",
      "`word1` e `word2` contêm somente letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "word1 = \"horse\", word2 = \"ros\"",
        "output": "3",
        "explanation": "horse→rorse→rose→ros: substituir h, remover um r e remover e."
      },
      {
        "input": "word1 = \"intention\", word2 = \"execution\"",
        "output": "5",
        "explanation": "Uma transformação válida é intention→inention→enention→exention→exection→execution, cinco passos."
      }
    ]
  },
  "73": {
    "slug": "set-matrix-zeroes",
    "constraints": [
      "`m == matrix.length`",
      "`n == matrix[0].length`",
      "`1 <= m, n <= 200`",
      "`-2^{31} <= matrix[i][j] <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
        "output": "[[1,0,1],[0,0,0],[1,0,1]]",
        "diagram": true
      },
      {
        "input": "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
        "output": "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]",
        "diagram": true
      }
    ],
    "followUp": "Compare soluções com O(mn) e O(m+n) de memória; tente chegar a espaço constante."
  },
  "74": {
    "slug": "search-a-2d-matrix",
    "constraints": [
      "`m == matrix.length`",
      "`n == matrix[i].length`",
      "`1 <= m, n <= 100`",
      "`-10^{4} <= matrix[i][j], target <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3",
        "output": "true",
        "diagram": true
      },
      {
        "input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13",
        "output": "false",
        "diagram": true
      }
    ]
  },
  "76": {
    "slug": "minimum-window-substring",
    "constraints": [
      "`m == s.length`",
      "`n == t.length`",
      "`1 <= m, n <= 10^{5}`",
      "`s` e `t` contêm letras inglesas maiúsculas ou minúsculas."
    ],
    "examples": [
      {
        "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
        "output": "\"BANC\"",
        "explanation": "BANC é a menor janela que inclui A, B e C."
      },
      {
        "input": "s = \"a\", t = \"a\"",
        "output": "\"a\"",
        "explanation": "A string inteira já atende à condição."
      },
      {
        "input": "s = \"a\", t = \"aa\"",
        "output": "\"\"",
        "explanation": "São necessários dois caracteres a, mas existe apenas um."
      }
    ],
    "followUp": "Busque tempo O(m+n)."
  },
  "77": {
    "slug": "combinations",
    "constraints": [
      "`1 <= n <= 20`",
      "`1 <= k <= n`"
    ],
    "examples": [
      {
        "input": "n = 4, k = 2",
        "output": "[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]",
        "explanation": "Escolher dois de quatro itens produz seis combinações distintas."
      },
      {
        "input": "n = 1, k = 1",
        "output": "[[1]]",
        "explanation": "Só existe a escolha do número 1."
      }
    ]
  },
  "79": {
    "slug": "word-search",
    "constraints": [
      "`m == board.length`",
      "`n = board[i].length`",
      "`1 <= m, n <= 6`",
      "`1 <= word.length <= 15`",
      "`board` e `word` usam apenas letras inglesas maiúsculas e minúsculas."
    ],
    "examples": [
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"",
        "output": "true",
        "diagram": true
      },
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"SEE\"",
        "output": "true",
        "diagram": true
      },
      {
        "input": "board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCB\"",
        "output": "false",
        "diagram": true
      }
    ],
    "followUp": "Use poda de busca para acelerar a execução em tabuleiros maiores."
  },
  "80": {
    "slug": "remove-duplicates-from-sorted-array-ii",
    "constraints": [
      "`1 <= nums.length <= 3 * 10^{4}`",
      "`-10^{4} <= nums[i] <= 10^{4}`",
      "`nums` está em ordem não decrescente."
    ],
    "examples": [
      {
        "input": "nums = [1,1,1,2,2,3]",
        "output": "5, nums = [1,1,2,2,3,_]",
        "explanation": "O terceiro 1 é removido; os cinco valores iniciais formam a resposta."
      },
      {
        "input": "nums = [0,0,1,1,1,1,2,3,3]",
        "output": "7, nums = [0,0,1,1,2,3,3,_,_]",
        "explanation": "Cada valor pode ocorrer uma ou duas vezes, formando um prefixo de sete posições."
      }
    ]
  },
  "82": {
    "slug": "remove-duplicates-from-sorted-list-ii",
    "constraints": [
      "A lista possui entre 0 e 300 nós.",
      "`-100 <= Node.val <= 100`",
      "A lista está em ordem crescente."
    ],
    "examples": [
      {
        "input": "head = [1,2,3,3,4,4,5]",
        "output": "[1,2,5]",
        "diagram": true
      },
      {
        "input": "head = [1,1,1,2,3]",
        "output": "[2,3]",
        "diagram": true
      }
    ]
  },
  "86": {
    "slug": "partition-list",
    "constraints": [
      "A lista tem entre 0 e 200 nós.",
      "`-100 <= Node.val <= 100`",
      "`-200 <= x <= 200`"
    ],
    "examples": [
      {
        "input": "head = [1,4,3,2,5,2], x = 3",
        "output": "[1,2,2,4,3,5]",
        "diagram": true
      },
      {
        "input": "head = [2,1], x = 2",
        "output": "[1,2]"
      }
    ]
  },
  "88": {
    "slug": "merge-sorted-array",
    "constraints": [
      "`nums1.length == m + n`",
      "`nums2.length == n`",
      "`0 <= m, n <= 200`",
      "`1 <= m + n <= 200`",
      "`-10^{9} <= nums1[i], nums2[j] <= 10^{9}`"
    ],
    "examples": [
      {
        "input": "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
        "output": "[1,2,2,3,5,6]",
        "explanation": "Os primeiros três valores de nums1 e os três de nums2 constituem os seis elementos ordenados."
      },
      {
        "input": "nums1 = [1], m = 1, nums2 = [], n = 0",
        "output": "[1]",
        "explanation": "O segundo array está vazio; o primeiro já é a resposta."
      },
      {
        "input": "nums1 = [0], m = 0, nums2 = [1], n = 1",
        "output": "[1]",
        "explanation": "nums1 começa sem elementos válidos; sua posição reservada recebe o 1."
      }
    ],
    "followUp": "Tente obter tempo O(m+n)."
  },
  "92": {
    "slug": "reverse-linked-list-ii",
    "constraints": [
      "A lista tem `n` nós.",
      "`1 <= n <= 500`",
      "`-500 <= Node.val <= 500`",
      "`1 <= left <= right <= n`"
    ],
    "examples": [
      {
        "input": "head = [1,2,3,4,5], left = 2, right = 4",
        "output": "[1,4,3,2,5]",
        "diagram": true
      },
      {
        "input": "head = [5], left = 1, right = 1",
        "output": "[5]"
      }
    ],
    "followUp": "Tente realizar a inversão em uma única passagem."
  },
  "97": {
    "slug": "interleaving-string",
    "constraints": [
      "`0 <= s1.length, s2.length <= 100`",
      "`0 <= s3.length <= 200`",
      "`s1`, `s2` e `s3` contêm somente letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbcbcac\"",
        "output": "true",
        "explanation": "Uma intercalação é aa + dbbc + bc + a + c, respeitando a sequência interna de cada origem.",
        "diagram": true
      },
      {
        "input": "s1 = \"aabcc\", s2 = \"dbbca\", s3 = \"aadbbbaccc\"",
        "output": "false",
        "explanation": "Nenhuma intercalação das duas strings produz essa saída."
      },
      {
        "input": "s1 = \"\", s2 = \"\", s3 = \"\"",
        "output": "true"
      }
    ],
    "followUp": "Tente usar somente O(s2.length) espaço auxiliar."
  },
  "98": {
    "slug": "validate-binary-search-tree",
    "constraints": [
      "A árvore contém de 1 a `10^{4}` nós.",
      "`-2^{31} <= Node.val <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "root = [2,1,3]",
        "output": "true",
        "diagram": true
      },
      {
        "input": "root = [5,1,4,null,null,3,6]",
        "output": "false",
        "explanation": "A subárvore direita de 5 possui o valor 4, violando a definição de BST.",
        "diagram": true
      }
    ]
  },
  "100": {
    "slug": "same-tree",
    "constraints": [
      "A quantidade de nós das duas árvores está no intervalo de 0 a 100.",
      "`-10^{4} <= Node.val <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "p = [1,2,3], q = [1,2,3]",
        "output": "true",
        "diagram": true
      },
      {
        "input": "p = [1,2], q = [1,null,2]",
        "output": "false",
        "diagram": true
      },
      {
        "input": "p = [1,2,1], q = [1,1,2]",
        "output": "false",
        "diagram": true
      }
    ]
  },
  "101": {
    "slug": "symmetric-tree",
    "constraints": [
      "A árvore contém de 1 a 1000 nós.",
      "`-100 <= Node.val <= 100`"
    ],
    "examples": [
      {
        "input": "root = [1,2,2,3,4,4,3]",
        "output": "true",
        "diagram": true
      },
      {
        "input": "root = [1,2,2,null,3,null,3]",
        "output": "false",
        "diagram": true
      }
    ],
    "followUp": "Implemente uma versão recursiva e outra iterativa."
  },
  "102": {
    "slug": "binary-tree-level-order-traversal",
    "constraints": [
      "A árvore contém de 0 a 2000 nós.",
      "`-1000 <= Node.val <= 1000`"
    ],
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[9,20],[15,7]]",
        "diagram": true
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  "103": {
    "slug": "binary-tree-zigzag-level-order-traversal",
    "constraints": [
      "A árvore contém de 0 a 2000 nós.",
      "`-100 <= Node.val <= 100`"
    ],
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[[3],[20,9],[15,7]]",
        "diagram": true
      },
      {
        "input": "root = [1]",
        "output": "[[1]]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  "104": {
    "slug": "maximum-depth-of-binary-tree",
    "constraints": [
      "A árvore tem entre 0 e `10^{4}` nós.",
      "`-100 <= Node.val <= 100`"
    ],
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "3",
        "diagram": true
      },
      {
        "input": "root = [1,null,2]",
        "output": "2"
      }
    ]
  },
  "105": {
    "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
    "constraints": [
      "`1 <= preorder.length <= 3000`",
      "`inorder.length == preorder.length`",
      "`-3000 <= preorder[i], inorder[i] <= 3000`",
      "Os valores de `preorder` e `inorder` são únicos.",
      "Todo elemento de `inorder` ocorre em `preorder`.",
      "`preorder` representa o percurso em pré-ordem da árvore.",
      "`inorder` representa o percurso em ordem da árvore."
    ],
    "examples": [
      {
        "input": "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
        "output": "[3,9,20,null,null,15,7]",
        "diagram": true
      },
      {
        "input": "preorder = [-1], inorder = [-1]",
        "output": "[-1]"
      }
    ]
  },
  "106": {
    "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
    "constraints": [
      "`1 <= inorder.length <= 3000`",
      "`postorder.length == inorder.length`",
      "`-3000 <= inorder[i], postorder[i] <= 3000`",
      "Os valores de `inorder` e `postorder` são únicos.",
      "Todo elemento de `postorder` ocorre em `inorder`.",
      "`inorder` representa o percurso em ordem da árvore.",
      "`postorder` representa o percurso em pós-ordem da árvore."
    ],
    "examples": [
      {
        "input": "inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]",
        "output": "[3,9,20,null,null,15,7]",
        "diagram": true
      },
      {
        "input": "inorder = [-1], postorder = [-1]",
        "output": "[-1]"
      }
    ]
  },
  "108": {
    "slug": "convert-sorted-array-to-binary-search-tree",
    "constraints": [
      "`1 <= nums.length <= 10^{4}`",
      "`-10^{4} <= nums[i] <= 10^{4}`",
      "`nums` está em ordem estritamente crescente."
    ],
    "examples": [
      {
        "input": "nums = [-10,-3,0,5,9]",
        "output": "[0,-3,9,-10,null,5]",
        "explanation": "A outra árvore [0,-10,5,null,-3,null,9] também é balanceada e válida.",
        "diagram": true
      },
      {
        "input": "nums = [1,3]",
        "output": "[3,1]",
        "explanation": "[1,null,3] e [3,1] representam soluções aceitáveis.",
        "diagram": true
      }
    ]
  },
  "112": {
    "slug": "path-sum",
    "constraints": [
      "A árvore contém de 0 a 5000 nós.",
      "`-1000 <= Node.val <= 1000`",
      "`-1000 <= targetSum <= 1000`"
    ],
    "examples": [
      {
        "input": "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
        "output": "true",
        "explanation": "O caminho 5→4→11→2 soma 22.",
        "diagram": true
      },
      {
        "input": "root = [1,2,3], targetSum = 5",
        "output": "false",
        "explanation": "Os caminhos 1→2 e 1→3 somam 3 e 4; nenhum soma 5.",
        "diagram": true
      },
      {
        "input": "root = [], targetSum = 0",
        "output": "false",
        "explanation": "Sem nós não existe caminho até uma folha."
      }
    ]
  },
  "114": {
    "slug": "flatten-binary-tree-to-linked-list",
    "constraints": [
      "A árvore contém de 0 a 2000 nós.",
      "`-100 <= Node.val <= 100`"
    ],
    "examples": [
      {
        "input": "root = [1,2,5,3,4,null,6]",
        "output": "[1,null,2,null,3,null,4,null,5,null,6]",
        "diagram": true
      },
      {
        "input": "root = []",
        "output": "[]"
      },
      {
        "input": "root = [0]",
        "output": "[0]"
      }
    ],
    "followUp": "Transforme a árvore no mesmo lugar, com O(1) espaço extra."
  },
  "117": {
    "slug": "populating-next-right-pointers-in-each-node-ii",
    "constraints": [
      "A árvore contém de 0 a 6000 nós.",
      "`-100 <= Node.val <= 100`"
    ],
    "examples": [
      {
        "input": "root = [1,2,3,4,5,null,7]",
        "output": "[1,#,2,3,#,4,5,7,#]",
        "explanation": "O marcador # indica que o ponteiro next do último nó de cada nível é nulo. Os níveis ficam [1], [2,3] e [4,5,7].",
        "diagram": true
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ],
    "followUp": "Use espaço extra constante; a pilha implícita de recursão não entra nessa contabilização."
  },
  "120": {
    "slug": "triangle",
    "constraints": [
      "`1 <= triangle.length <= 200`",
      "`triangle[0].length == 1`",
      "`triangle[i].length == triangle[i - 1].length + 1`",
      "`-10^{4} <= triangle[i][j] <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]",
        "output": "11",
        "explanation": "O caminho de menor soma é 2→3→5→1, total 11."
      },
      {
        "input": "triangle = [[-10]]",
        "output": "-10"
      }
    ],
    "followUp": "Use O(n) memória auxiliar, onde n é o número de linhas."
  },
  "121": {
    "slug": "best-time-to-buy-and-sell-stock",
    "constraints": [
      "`1 <= prices.length <= 10^{5}`",
      "`0 <= prices[i] <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "5",
        "explanation": "Comprar no segundo dia por 1 e vender no quinto por 6 rende 5; a venda deve vir depois da compra."
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0",
        "explanation": "As cotações só caem, então não realizar transação rende o máximo de 0."
      }
    ]
  },
  "122": {
    "slug": "best-time-to-buy-and-sell-stock-ii",
    "constraints": [
      "`1 <= prices.length <= 3 * 10^{4}`",
      "`0 <= prices[i] <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "7",
        "explanation": "Uma compra por 1 e venda por 5 rendem 4; outra compra por 3 e venda por 6 rendem 3."
      },
      {
        "input": "prices = [1,2,3,4,5]",
        "output": "4",
        "explanation": "Comprar por 1 e vender por 5 gera lucro 4."
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0",
        "explanation": "Como os preços diminuem diariamente, não há lucro positivo."
      }
    ]
  },
  "123": {
    "slug": "best-time-to-buy-and-sell-stock-iii",
    "constraints": [
      "`1 <= prices.length <= 10^{5}`",
      "`0 <= prices[i] <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "prices = [3,3,5,0,0,3,1,4]",
        "output": "6",
        "explanation": "Comprar por 0 e vender por 3 rende 3; depois comprar por 1 e vender por 4 rende outros 3."
      },
      {
        "input": "prices = [1,2,3,4,5]",
        "output": "4",
        "explanation": "Comprar por 1 e vender por 5 resulta em 4; não é necessário usar duas transações."
      },
      {
        "input": "prices = [7,6,4,3,1]",
        "output": "0",
        "explanation": "Não há venda lucrativa após uma compra."
      }
    ]
  },
  "124": {
    "slug": "binary-tree-maximum-path-sum",
    "constraints": [
      "A árvore contém de 1 a `3 * 10^{4}` nós.",
      "`-1000 <= Node.val <= 1000`"
    ],
    "examples": [
      {
        "input": "root = [1,2,3]",
        "output": "6",
        "explanation": "O caminho 2→1→3 soma 6.",
        "diagram": true
      },
      {
        "input": "root = [-10,9,20,null,null,15,7]",
        "output": "42",
        "explanation": "O caminho 15→20→7 soma 42.",
        "diagram": true
      }
    ]
  },
  "125": {
    "slug": "valid-palindrome",
    "constraints": [
      "`1 <= s.length <= 2 * 10^{5}`",
      "`s` contém somente caracteres ASCII imprimíveis."
    ],
    "examples": [
      {
        "input": "s = \"A man, a plan, a canal: Panama\"",
        "output": "true",
        "explanation": "A normalização gera amanaplanacanalpanama, igual à sua inversão."
      },
      {
        "input": "s = \"race a car\"",
        "output": "false",
        "explanation": "A string normalizada é raceacar; ela não é simétrica."
      },
      {
        "input": "s = \" \"",
        "output": "true",
        "explanation": "Após eliminar o espaço, sobra a string vazia, considerada palíndroma."
      }
    ]
  },
  "127": {
    "slug": "word-ladder",
    "constraints": [
      "`1 <= beginWord.length <= 10`",
      "`endWord.length == beginWord.length`",
      "`1 <= wordList.length <= 5000`",
      "`wordList[i].length == beginWord.length`",
      "`beginWord`, `endWord` e `wordList[i]` contêm apenas letras inglesas minúsculas.",
      "`beginWord != endWord`",
      "As palavras em `wordList` são distintas."
    ],
    "examples": [
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
        "output": "5",
        "explanation": "hit→hot→dot→dog→cog é uma sequência de cinco palavras."
      },
      {
        "input": "beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]",
        "output": "0",
        "explanation": "cog não está no dicionário, logo o destino não pode ser alcançado."
      }
    ]
  },
  "128": {
    "slug": "longest-consecutive-sequence",
    "constraints": [
      "`0 <= nums.length <= 10^{5}`",
      "`-10^{9} <= nums[i] <= 10^{9}`"
    ],
    "examples": [
      {
        "input": "nums = [100,4,200,1,3,2]",
        "output": "4",
        "explanation": "Os valores 1,2,3,4 formam a maior sequência consecutiva, com quatro componentes."
      },
      {
        "input": "nums = [0,3,7,2,5,8,4,6,0,1]",
        "output": "9"
      },
      {
        "input": "nums = [1,0,1,2]",
        "output": "3"
      }
    ]
  },
  "129": {
    "slug": "sum-root-to-leaf-numbers",
    "constraints": [
      "A árvore contém de 1 a 1000 nós.",
      "`0 <= Node.val <= 9`",
      "A profundidade máxima da árvore é 10."
    ],
    "examples": [
      {
        "input": "root = [1,2,3]",
        "output": "25",
        "explanation": "12+13=25.",
        "diagram": true
      },
      {
        "input": "root = [4,9,0,5,1]",
        "output": "1026",
        "explanation": "495+491+40=1026.",
        "diagram": true
      }
    ]
  },
  "130": {
    "slug": "surrounded-regions",
    "constraints": [
      "`m == board.length`",
      "`n == board[i].length`",
      "`1 <= m, n <= 200`",
      "Cada `board[i][j]` é 'X' ou 'O'."
    ],
    "examples": [
      {
        "input": "board = [[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
        "output": "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
        "explanation": "Os três O internos estão cercados por X; o O da última linha está ligado à borda e permanece.",
        "diagram": true
      },
      {
        "input": "board = [[\"X\"]]",
        "output": "[[\"X\"]]"
      }
    ]
  },
  "133": {
    "slug": "clone-graph",
    "constraints": [
      "O grafo contém de 0 a 100 nós.",
      "`1 <= Node.val <= 100`",
      "O valor de cada nó é único.",
      "Não há arestas duplicadas nem ligações de um nó consigo mesmo.",
      "O grafo é conectado: todos os nós são alcançáveis a partir do nó recebido."
    ],
    "examples": [
      {
        "input": "adjList = [[2,4],[1,3],[2,4],[1,3]]",
        "output": "[[2,4],[1,3],[2,4],[1,3]]",
        "explanation": "São quatro nós e a lista de vizinhança de cada um precisa ser preservada por objetos novos.",
        "diagram": true
      },
      {
        "input": "adjList = [[]]",
        "output": "[[]]",
        "explanation": "A lista interna vazia representa um único nó sem vizinhos.",
        "diagram": true
      },
      {
        "input": "adjList = []",
        "output": "[]",
        "explanation": "A lista externa vazia representa um grafo sem nós."
      }
    ]
  },
  "134": {
    "slug": "gas-station",
    "constraints": [
      "`n == gas.length == cost.length`",
      "`1 <= n <= 10^{5}`",
      "`0 <= gas[i], cost[i] <= 10^{4}`",
      "A resposta é única, conforme a geração das entradas."
    ],
    "examples": [
      {
        "input": "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
        "output": "3",
        "explanation": "Começando no índice 3, o combustível acumulado após as viagens é 3, 6, 4, 2 e 0; é possível completar a volta."
      },
      {
        "input": "gas = [2,3,4], cost = [3,4,3]",
        "output": "-1",
        "explanation": "Não há combustível suficiente para pagar todos os custos, independentemente do posto inicial."
      }
    ]
  },
  "135": {
    "slug": "candy",
    "constraints": [
      "`1 <= n == ratings.length <= 5 * 10^{4}`",
      "`0 <= ratings[i] <= 5 * 10^{4}`"
    ],
    "examples": [
      {
        "input": "ratings = [1,0,2]",
        "output": "5",
        "explanation": "Uma distribuição mínima é [2,1,2], com cinco doces."
      },
      {
        "input": "ratings = [1,2,2]",
        "output": "4",
        "explanation": "[1,2,1] satisfaz as comparações; as duas últimas avaliações iguais não exigem doces iguais."
      }
    ]
  },
  "136": {
    "slug": "single-number",
    "constraints": [
      "`1 <= nums.length <= 3 * 10^{4}`",
      "`-3 * 10^{4} <= nums[i] <= 3 * 10^{4}`",
      "Cada elemento ocorre duas vezes, salvo uma exceção que ocorre uma única vez."
    ],
    "examples": [
      {
        "input": "nums = [2,2,1]",
        "output": "1"
      },
      {
        "input": "nums = [4,1,2,1,2]",
        "output": "4"
      },
      {
        "input": "nums = [1]",
        "output": "1"
      }
    ]
  },
  "137": {
    "slug": "single-number-ii",
    "constraints": [
      "`1 <= nums.length <= 3 * 10^{4}`",
      "`-2^{31} <= nums[i] <= 2^{31} - 1`",
      "Cada elemento ocorre três vezes, salvo uma exceção que ocorre uma única vez."
    ],
    "examples": [
      {
        "input": "nums = [2,2,3,2]",
        "output": "3"
      },
      {
        "input": "nums = [0,1,0,1,0,1,99]",
        "output": "99"
      }
    ]
  },
  "138": {
    "slug": "copy-list-with-random-pointer",
    "constraints": [
      "`0 <= n <= 1000`",
      "`-10^{4} <= Node.val <= 10^{4}`",
      "`Node.random` aponta para algum nó da própria lista ou vale `null`."
    ],
    "examples": [
      {
        "input": "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
        "output": "[[7,null],[13,0],[11,4],[10,2],[1,0]]",
        "diagram": true
      },
      {
        "input": "head = [[1,1],[2,1]]",
        "output": "[[1,1],[2,1]]",
        "diagram": true
      },
      {
        "input": "head = [[3,null],[3,0],[3,null]]",
        "output": "[[3,null],[3,0],[3,null]]",
        "diagram": true
      }
    ]
  },
  "139": {
    "slug": "word-break",
    "constraints": [
      "`1 <= s.length <= 300`",
      "`1 <= wordDict.length <= 1000`",
      "`1 <= wordDict[i].length <= 20`",
      "`s` e `wordDict[i]` usam apenas letras inglesas minúsculas.",
      "As strings em `wordDict` são distintas."
    ],
    "examples": [
      {
        "input": "s = \"leetcode\", wordDict = [\"leet\",\"code\"]",
        "output": "true",
        "explanation": "É possível separar leetcode em leet e code."
      },
      {
        "input": "s = \"applepenapple\", wordDict = [\"apple\",\"pen\"]",
        "output": "true",
        "explanation": "A segmentação apple + pen + apple usa cada palavra do dicionário conforme necessário."
      },
      {
        "input": "s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]",
        "output": "false"
      }
    ]
  },
  "141": {
    "slug": "linked-list-cycle",
    "constraints": [
      "Há de 0 a `10^{4}` nós na lista.",
      "`-10^{5} <= Node.val <= 10^{5}`",
      "`pos` vale -1 ou indica um índice válido da lista."
    ],
    "examples": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "true",
        "explanation": "O último nó retorna à posição 1 (índice baseado em zero).",
        "diagram": true
      },
      {
        "input": "head = [1,2], pos = 0",
        "output": "true",
        "explanation": "O último aponta para o primeiro nó, formando um ciclo.",
        "diagram": true
      },
      {
        "input": "head = [1], pos = -1",
        "output": "false",
        "explanation": "pos=-1 indica que o último nó aponta para null.",
        "diagram": true
      }
    ],
    "followUp": "Use O(1) memória auxiliar."
  },
  "146": {
    "slug": "lru-cache",
    "constraints": [
      "`1 <= capacity <= 3000`",
      "`0 <= key <= 10^{4}`",
      "`0 <= value <= 10^{5}`",
      "Até `2 * 10^{5}` chamadas de `get` e `put` somadas."
    ],
    "examples": [
      {
        "input": "[\"LRUCache\", \"put\", \"put\", \"get\", \"put\", \"get\", \"put\", \"get\", \"get\", \"get\"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]",
        "output": "[null, null, null, 1, null, -1, null, -1, 3, 4]",
        "explanation": "A consulta à chave 1 a torna recente; a inclusão de 3 remove 2; depois a inclusão de 4 remove 1. Restam 3 e 4."
      }
    ]
  },
  "148": {
    "slug": "sort-list",
    "constraints": [
      "A lista contém de 0 a `5 * 10^{4}` nós.",
      "`-10^{5} <= Node.val <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "head = [4,2,1,3]",
        "output": "[1,2,3,4]",
        "diagram": true
      },
      {
        "input": "head = [-1,5,3,4,0]",
        "output": "[-1,0,3,4,5]",
        "diagram": true
      },
      {
        "input": "head = []",
        "output": "[]"
      }
    ],
    "followUp": "Busque tempo O(n log n) e espaço auxiliar O(1)."
  },
  "149": {
    "slug": "max-points-on-a-line",
    "constraints": [
      "`1 <= points.length <= 300`",
      "`points[i].length == 2`",
      "`-10^{4} <= x_{i}, y_{i} <= 10^{4}`",
      "Todos os pontos são distintos."
    ],
    "examples": [
      {
        "input": "points = [[1,1],[2,2],[3,3]]",
        "output": "3",
        "diagram": true
      },
      {
        "input": "points = [[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]",
        "output": "4",
        "diagram": true
      }
    ]
  },
  "150": {
    "slug": "evaluate-reverse-polish-notation",
    "constraints": [
      "`1 <= tokens.length <= 10^{4}`",
      "`tokens[i]` é um dos operadores +, -, * e / ou um inteiro entre -200 e 200."
    ],
    "examples": [
      {
        "input": "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]",
        "output": "9",
        "explanation": "A soma 2+1 é multiplicada por 3."
      },
      {
        "input": "tokens = [\"4\",\"13\",\"5\",\"/\",\"+\"]",
        "output": "6",
        "explanation": "13/5 resulta em 2 pela divisão inteira; somando 4 obtém-se 6."
      },
      {
        "input": "tokens = [\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]",
        "output": "22",
        "explanation": "O cálculo intermediário 6/(-132) resulta em 0, e 0+17+5 resulta em 22."
      }
    ]
  },
  "151": {
    "slug": "reverse-words-in-a-string",
    "constraints": [
      "`1 <= s.length <= 10^{4}`",
      "`s` contém letras inglesas maiúsculas e minúsculas, dígitos e espaços.",
      "Há no mínimo uma palavra em `s`."
    ],
    "examples": [
      {
        "input": "s = \"the sky is blue\"",
        "output": "\"blue is sky the\""
      },
      {
        "input": "s = \"  hello world  \"",
        "output": "\"world hello\"",
        "explanation": "Retiram-se os espaços antes e depois das palavras."
      },
      {
        "input": "s = \"a good   example\"",
        "output": "\"example good a\"",
        "explanation": "Os espaços consecutivos entre palavras são substituídos por um único espaço."
      }
    ],
    "followUp": "Se a linguagem permitir alterar strings, tente fazer a transformação no mesmo espaço de memória, usando O(1) espaço extra."
  },
  "153": {
    "slug": "find-minimum-in-rotated-sorted-array",
    "constraints": [
      "`n == nums.length`",
      "`1 <= n <= 5000`",
      "`-5000 <= nums[i] <= 5000`",
      "Todos os inteiros de `nums` são distintos.",
      "O array ordenado foi rotacionado de 1 a `n` vezes."
    ],
    "examples": [
      {
        "input": "nums = [3,4,5,1,2]",
        "output": "1",
        "explanation": "O array crescente [1,2,3,4,5] foi rotacionado três vezes."
      },
      {
        "input": "nums = [4,5,6,7,0,1,2]",
        "output": "0",
        "explanation": "A ordem original era [0,1,2,4,5,6,7], rotacionada quatro vezes."
      },
      {
        "input": "nums = [11,13,15,17]",
        "output": "11",
        "explanation": "Quatro rotações de quatro elementos preservam sua ordem."
      }
    ]
  },
  "155": {
    "slug": "min-stack",
    "constraints": [
      "`-2^{31} <= val <= 2^{31} - 1`",
      "`pop`, `top` e `getMin` só serão chamados com a pilha não vazia.",
      "Até `3 * 10^{4}` chamadas somadas de `push`, `pop`, `top` e `getMin`."
    ],
    "examples": [
      {
        "input": "[\"MinStack\",\"push\",\"push\",\"push\",\"getMin\",\"pop\",\"top\",\"getMin\"]\n[[],[-2],[0],[-3],[],[],[],[]]",
        "output": "[null,null,null,null,-3,null,0,-2]",
        "explanation": "Depois dos três pushes, o menor é -3. Removendo-o, o topo vira 0 e o mínimo passa a -2."
      }
    ]
  },
  "162": {
    "slug": "find-peak-element",
    "constraints": [
      "`1 <= nums.length <= 1000`",
      "`-2^{31} <= nums[i] <= 2^{31} - 1`",
      "`nums[i] != nums[i + 1]` para todo índice `i` válido."
    ],
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "2",
        "explanation": "O índice 2 tem valor 3, maior que os dois vizinhos."
      },
      {
        "input": "nums = [1,2,1,3,5,6,4]",
        "output": "5",
        "explanation": "Os índices 1 e 5 são ambos picos válidos."
      }
    ]
  },
  "167": {
    "slug": "two-sum-ii-input-array-is-sorted",
    "constraints": [
      "`2 <= numbers.length <= 3 * 10^{4}`",
      "`-1000 <= numbers[i] <= 1000`",
      "`numbers` está em ordem não decrescente.",
      "`-1000 <= target <= 1000`",
      "Existe exatamente uma solução."
    ],
    "examples": [
      {
        "input": "numbers = [2,7,11,15], target = 9",
        "output": "[1,2]",
        "explanation": "2+7=9 nas posições 1 e 2."
      },
      {
        "input": "numbers = [2,3,4], target = 6",
        "output": "[1,3]",
        "explanation": "2+4=6 nas posições 1 e 3."
      },
      {
        "input": "numbers = [-1,0], target = -1",
        "output": "[1,2]",
        "explanation": "-1+0=-1 nas posições 1 e 2."
      }
    ]
  },
  "169": {
    "slug": "majority-element",
    "constraints": [
      "`n == nums.length`",
      "`1 <= n <= 5 * 10^{4}`",
      "`-10^{9} <= nums[i] <= 10^{9}`",
      "Existe necessariamente um elemento majoritário."
    ],
    "examples": [
      {
        "input": "nums = [3,2,3]",
        "output": "3"
      },
      {
        "input": "nums = [2,2,1,1,1,2,2]",
        "output": "2"
      }
    ],
    "followUp": "Resolva em tempo linear com espaço auxiliar O(1)."
  },
  "172": {
    "slug": "factorial-trailing-zeroes",
    "constraints": [
      "`0 <= n <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "n = 3",
        "output": "0",
        "explanation": "3!=6, sem zeros finais."
      },
      {
        "input": "n = 5",
        "output": "1",
        "explanation": "5!=120, com um zero final."
      },
      {
        "input": "n = 0",
        "output": "0"
      }
    ],
    "followUp": "Tente obter tempo logarítmico."
  },
  "173": {
    "slug": "binary-search-tree-iterator",
    "constraints": [
      "A árvore contém de 1 a `10^{5}` nós.",
      "`0 <= Node.val <= 10^{6}`",
      "Até `10^{5}` chamadas somadas de `hasNext` e `next`."
    ],
    "examples": [
      {
        "input": "[\"BSTIterator\", \"next\", \"next\", \"hasNext\", \"next\", \"hasNext\", \"next\", \"hasNext\", \"next\", \"hasNext\"]\n[[[7, 3, 15, null, null, 9, 20]], [], [], [], [], [], [], [], [], []]",
        "output": "[null, 3, 7, true, 9, true, 15, true, 20, false]",
        "explanation": "A ordem crescente é 3,7,9,15,20. As consultas hasNext permanecem verdadeiras até que 20 seja consumido.",
        "diagram": true
      }
    ],
    "followUp": "Use em média O(1) tempo para next e hasNext, com O(h) memória, onde h é a altura da árvore."
  },
  "188": {
    "slug": "best-time-to-buy-and-sell-stock-iv",
    "constraints": [
      "`1 <= k <= 100`",
      "`1 <= prices.length <= 1000`",
      "`0 <= prices[i] <= 1000`"
    ],
    "examples": [
      {
        "input": "k = 2, prices = [2,4,1]",
        "output": "2",
        "explanation": "Comprar por 2 e vender por 4 gera 2."
      },
      {
        "input": "k = 2, prices = [3,2,6,5,0,3]",
        "output": "7",
        "explanation": "A compra por 2 e venda por 6 rende 4; compra por 0 e venda por 3 rende 3."
      }
    ]
  },
  "189": {
    "slug": "rotate-array",
    "constraints": [
      "`1 <= nums.length <= 10^{5}`",
      "`-2^{31} <= nums[i] <= 2^{31} - 1`",
      "`0 <= k <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "nums = [1,2,3,4,5,6,7], k = 3",
        "output": "[5,6,7,1,2,3,4]",
        "explanation": "Após um passo: [7,1,2,3,4,5,6]; após dois: [6,7,1,2,3,4,5]; após três: [5,6,7,1,2,3,4]."
      },
      {
        "input": "nums = [-1,-100,3,99], k = 2",
        "output": "[3,99,-1,-100]",
        "explanation": "A primeira rotação gera [99,-1,-100,3]; a segunda, [3,99,-1,-100]."
      }
    ],
    "followUp": "Encontre abordagens diferentes (há pelo menos três) e tente modificar o array com O(1) espaço auxiliar."
  },
  "190": {
    "slug": "reverse-bits",
    "constraints": [
      "`0 <= n <= 2^{31} - 2`",
      "`n` é par."
    ],
    "examples": [
      {
        "input": "n = 43261596",
        "output": "964176192",
        "explanation": "00000010100101000001111010011100 → 00111001011110000010100101000000."
      },
      {
        "input": "n = 2147483644",
        "output": "1073741822",
        "explanation": "01111111111111111111111111111100 → 00111111111111111111111111111110."
      }
    ],
    "followUp": "Considere como otimizar a função quando ela é chamada muitas vezes."
  },
  "191": {
    "slug": "number-of-1-bits",
    "constraints": [
      "`1 <= n <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "n = 11",
        "output": "3",
        "explanation": "1011 tem três bits iguais a 1."
      },
      {
        "input": "n = 128",
        "output": "1",
        "explanation": "10000000 tem um único bit ligado."
      },
      {
        "input": "n = 2147483645",
        "output": "30",
        "explanation": "1111111111111111111111111111101 contém trinta bits ligados."
      }
    ],
    "followUp": "Considere como otimizar a contagem para chamadas repetidas."
  },
  "198": {
    "slug": "house-robber",
    "constraints": [
      "`1 <= nums.length <= 100`",
      "`0 <= nums[i] <= 400`"
    ],
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "4",
        "explanation": "As casas de posições 1 e 3, contadas a partir de um, somam 1+3=4."
      },
      {
        "input": "nums = [2,7,9,3,1]",
        "output": "12",
        "explanation": "As posições 1, 3 e 5 somam 2+9+1=12."
      }
    ]
  },
  "199": {
    "slug": "binary-tree-right-side-view",
    "constraints": [
      "A árvore contém de 0 a 100 nós.",
      "`-100 <= Node.val <= 100`"
    ],
    "examples": [
      {
        "input": "root = [1,2,3,null,5,null,4]",
        "output": "[1,3,4]",
        "explanation": "Em cada nível o nó mais à direita é 1, 3 e 4.",
        "diagram": true
      },
      {
        "input": "root = [1,2,3,4,null,null,null,5]",
        "output": "[1,3,4,5]",
        "explanation": "O nível inferior possui somente 5; por isso ele aparece depois de 1, 3 e 4.",
        "diagram": true
      },
      {
        "input": "root = [1,null,3]",
        "output": "[1,3]"
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  "200": {
    "slug": "number-of-islands",
    "constraints": [
      "`m == grid.length`",
      "`n == grid[i].length`",
      "`1 <= m, n <= 300`",
      "Cada `grid[i][j]` é o caractere '0' ou '1'."
    ],
    "examples": [
      {
        "input": "grid = [\n[\"1\",\"1\",\"1\",\"1\",\"0\"],\n[\"1\",\"1\",\"0\",\"1\",\"0\"],\n[\"1\",\"1\",\"0\",\"0\",\"0\"],\n[\"0\",\"0\",\"0\",\"0\",\"0\"]\n]",
        "output": "1"
      },
      {
        "input": "grid = [\n[\"1\",\"1\",\"0\",\"0\",\"0\"],\n[\"1\",\"1\",\"0\",\"0\",\"0\"],\n[\"0\",\"0\",\"1\",\"0\",\"0\"],\n[\"0\",\"0\",\"0\",\"1\",\"1\"]\n]",
        "output": "3"
      }
    ]
  },
  "201": {
    "slug": "bitwise-and-of-numbers-range",
    "constraints": [
      "`0 <= left <= right <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "left = 5, right = 7",
        "output": "4"
      },
      {
        "input": "left = 0, right = 0",
        "output": "0"
      },
      {
        "input": "left = 1, right = 2147483647",
        "output": "0"
      }
    ]
  },
  "202": {
    "slug": "happy-number",
    "constraints": [
      "`1 <= n <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "n = 19",
        "output": "true",
        "explanation": "19→82→68→100→1, portanto o processo termina em 1."
      },
      {
        "input": "n = 2",
        "output": "false"
      }
    ]
  },
  "205": {
    "slug": "isomorphic-strings",
    "constraints": [
      "`1 <= s.length <= 5 * 10^{4}`",
      "`t.length == s.length`",
      "`s` e `t` podem conter qualquer caractere ASCII válido."
    ],
    "examples": [
      {
        "input": "s = \"egg\", t = \"add\"",
        "output": "true",
        "explanation": "e corresponde a a, e as duas ocorrências de g a d."
      },
      {
        "input": "s = \"f11\", t = \"b23\"",
        "output": "false",
        "explanation": "As duas ocorrências de 1 teriam de corresponder a 2 e 3, o que viola o mapeamento consistente."
      },
      {
        "input": "s = \"paper\", t = \"title\"",
        "output": "true"
      }
    ]
  },
  "207": {
    "slug": "course-schedule",
    "constraints": [
      "`1 <= numCourses <= 2000`",
      "`0 <= prerequisites.length <= 5000`",
      "`prerequisites[i].length == 2`",
      "`0 <= a_{i}, b_{i} < numCourses`",
      "Não há pares repetidos em `prerequisites`."
    ],
    "examples": [
      {
        "input": "numCourses = 2, prerequisites = [[1,0]]",
        "output": "true",
        "explanation": "O curso 0 pode ser concluído antes de 1."
      },
      {
        "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
        "output": "false",
        "explanation": "Cada curso depende do outro e não existe uma ordem válida."
      }
    ]
  },
  "208": {
    "slug": "implement-trie-prefix-tree",
    "constraints": [
      "`1 <= word.length, prefix.length <= 2000`",
      "`word` e `prefix` contêm somente letras inglesas minúsculas.",
      "Até `3 * 10^{4}` chamadas somadas de `insert`, `search` e `startsWith`."
    ],
    "examples": [
      {
        "input": "[\"Trie\", \"insert\", \"search\", \"search\", \"startsWith\", \"insert\", \"search\"]\n[[], [\"apple\"], [\"apple\"], [\"app\"], [\"app\"], [\"app\"], [\"app\"]]",
        "output": "[null, null, true, false, true, null, true]",
        "explanation": "Depois da inclusão de apple, app existe como prefixo, mas não como palavra. Inserir app muda a resposta da busca exata."
      }
    ]
  },
  "209": {
    "slug": "minimum-size-subarray-sum",
    "constraints": [
      "`1 <= target <= 10^{9}`",
      "`1 <= nums.length <= 10^{5}`",
      "`1 <= nums[i] <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "target = 7, nums = [2,3,1,2,4,3]",
        "output": "2",
        "explanation": "O trecho [4,3] soma sete e nenhum elemento sozinho atinge sete."
      },
      {
        "input": "target = 4, nums = [1,4,4]",
        "output": "1"
      },
      {
        "input": "target = 11, nums = [1,1,1,1,1,1,1,1]",
        "output": "0"
      }
    ],
    "followUp": "Depois de alcançar O(n), experimente uma segunda solução O(n log n)."
  },
  "210": {
    "slug": "course-schedule-ii",
    "constraints": [
      "`1 <= numCourses <= 2000`",
      "`0 <= prerequisites.length <= numCourses * (numCourses - 1)`",
      "`prerequisites[i].length == 2`",
      "`0 <= a_{i}, b_{i} < numCourses`",
      "`a_{i} != b_{i}`",
      "Todos os pares `[a_i, b_i]` são distintos."
    ],
    "examples": [
      {
        "input": "numCourses = 2, prerequisites = [[1,0]]",
        "output": "[0,1]",
        "explanation": "0 deve vir antes de 1."
      },
      {
        "input": "numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]",
        "output": "[0,2,1,3]",
        "explanation": "0 precede 1 e 2; ambos precedem 3. As ordens [0,1,2,3] e [0,2,1,3] funcionam."
      },
      {
        "input": "numCourses = 1, prerequisites = []",
        "output": "[0]"
      }
    ]
  },
  "211": {
    "slug": "design-add-and-search-words-data-structure",
    "constraints": [
      "`1 <= word.length <= 25`",
      "Em `addWord`, `word` contém somente letras inglesas minúsculas.",
      "Em `search`, `word` contém letras inglesas minúsculas ou `.`.",
      "Uma busca contém até dois pontos.",
      "Até `10^{4}` chamadas de `addWord` e `search` somadas."
    ],
    "examples": [
      {
        "input": "[\"WordDictionary\",\"addWord\",\"addWord\",\"addWord\",\"search\",\"search\",\"search\",\"search\"]\n[[],[\"bad\"],[\"dad\"],[\"mad\"],[\"pad\"],[\"bad\"],[\".ad\"],[\"b..\"]]",
        "output": "[null,null,null,null,false,true,true,true]",
        "explanation": "pad não foi inserida; bad existe; .ad aceita bad, dad ou mad; b.. aceita bad."
      }
    ]
  },
  "212": {
    "slug": "word-search-ii",
    "constraints": [
      "`m == board.length`",
      "`n == board[i].length`",
      "`1 <= m, n <= 12`",
      "Cada `board[i][j]` é uma letra inglesa minúscula.",
      "`1 <= words.length <= 3 * 10^{4}`",
      "`1 <= words[i].length <= 10`",
      "Cada `words[i]` usa apenas letras inglesas minúsculas.",
      "As strings em `words` são distintas."
    ],
    "examples": [
      {
        "input": "board = [[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]], words = [\"oath\",\"pea\",\"eat\",\"rain\"]",
        "output": "[\"eat\",\"oath\"]",
        "diagram": true
      },
      {
        "input": "board = [[\"a\",\"b\"],[\"c\",\"d\"]], words = [\"abcb\"]",
        "output": "[]",
        "diagram": true
      }
    ]
  },
  "215": {
    "slug": "kth-largest-element-in-an-array",
    "constraints": [
      "`1 <= k <= nums.length <= 10^{5}`",
      "`-10^{4} <= nums[i] <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "nums = [3,2,1,5,6,4], k = 2",
        "output": "5"
      },
      {
        "input": "nums = [3,2,3,1,2,4,5,5,6], k = 4",
        "output": "4"
      }
    ]
  },
  "217": {
    "slug": "contains-duplicate",
    "constraints": [
      "`1 <= nums.length <= 10^{5}`",
      "`-10^{9} <= nums[i] <= 10^{9}`"
    ],
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "true",
        "explanation": "O número 1 ocorre nas posições 0 e 3."
      },
      {
        "input": "nums = [1,2,3,4]",
        "output": "false",
        "explanation": "Todos os valores são distintos."
      },
      {
        "input": "nums = [1,1,1,3,3,4,3,2,4,2]",
        "output": "true"
      }
    ]
  },
  "219": {
    "slug": "contains-duplicate-ii",
    "constraints": [
      "`1 <= nums.length <= 10^{5}`",
      "`-10^{9} <= nums[i] <= 10^{9}`",
      "`0 <= k <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "nums = [1,2,3,1], k = 3",
        "output": "true"
      },
      {
        "input": "nums = [1,0,1,1], k = 1",
        "output": "true"
      },
      {
        "input": "nums = [1,2,3,1,2,3], k = 2",
        "output": "false"
      }
    ]
  },
  "221": {
    "slug": "maximal-square",
    "constraints": [
      "`m == matrix.length`",
      "`n == matrix[i].length`",
      "`1 <= m, n <= 300`",
      "Cada `matrix[i][j]` é o caractere '0' ou '1'."
    ],
    "examples": [
      {
        "input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]",
        "output": "4",
        "diagram": true
      },
      {
        "input": "matrix = [[\"0\",\"1\"],[\"1\",\"0\"]]",
        "output": "1",
        "diagram": true
      },
      {
        "input": "matrix = [[\"0\"]]",
        "output": "0"
      }
    ]
  },
  "222": {
    "slug": "count-complete-tree-nodes",
    "constraints": [
      "A árvore contém de 0 a `5 * 10^{4}` nós.",
      "`0 <= Node.val <= 5 * 10^{4}`",
      "A árvore é completa."
    ],
    "examples": [
      {
        "input": "root = [1,2,3,4,5,6]",
        "output": "6",
        "diagram": true
      },
      {
        "input": "root = []",
        "output": "0"
      },
      {
        "input": "root = [1]",
        "output": "1"
      }
    ]
  },
  "224": {
    "slug": "basic-calculator",
    "constraints": [
      "`1 <= s.length <= 3 * 10^{5}`",
      "`s` contém dígitos, `+`, `-`, `(`, `)` e espaços.",
      "`s` corresponde a uma expressão válida.",
      "O sinal `+` não é unário; `+1` e `+(2 + 3)` são inválidos.",
      "O sinal `-` pode ser unário; `-1` e `-(2 + 3)` são válidos.",
      "Não há dois operadores consecutivos.",
      "Números e resultados intermediários cabem em inteiros com sinal de 32 bits."
    ],
    "examples": [
      {
        "input": "s = \"1 + 1\"",
        "output": "2"
      },
      {
        "input": "s = \" 2-1 + 2 \"",
        "output": "3"
      },
      {
        "input": "s = \"(1+(4+5+2)-3)+(6+8)\"",
        "output": "23"
      }
    ]
  },
  "226": {
    "slug": "invert-binary-tree",
    "constraints": [
      "A árvore contém de 0 a 100 nós.",
      "`-100 <= Node.val <= 100`"
    ],
    "examples": [
      {
        "input": "root = [4,2,7,1,3,6,9]",
        "output": "[4,7,2,9,6,3,1]",
        "diagram": true
      },
      {
        "input": "root = [2,1,3]",
        "output": "[2,3,1]",
        "diagram": true
      },
      {
        "input": "root = []",
        "output": "[]"
      }
    ]
  },
  "228": {
    "slug": "summary-ranges",
    "constraints": [
      "`0 <= nums.length <= 20`",
      "`-2^{31} <= nums[i] <= 2^{31} - 1`",
      "Todos os valores de `nums` são distintos.",
      "`nums` está em ordem crescente."
    ],
    "examples": [
      {
        "input": "nums = [0,1,2,4,5,7]",
        "output": "[\"0->2\",\"4->5\",\"7\"]",
        "explanation": "0,1,2 formam um intervalo; 4,5 outro; 7 fica isolado."
      },
      {
        "input": "nums = [0,2,3,4,6,8,9]",
        "output": "[\"0\",\"2->4\",\"6\",\"8->9\"]",
        "explanation": "0 é isolado, 2 a 4 são consecutivos, 6 está sozinho e 8 a 9 formam outro intervalo."
      }
    ]
  },
  "230": {
    "slug": "kth-smallest-element-in-a-bst",
    "constraints": [
      "A árvore tem `n` nós.",
      "`1 <= k <= n <= 10^{4}`",
      "`0 <= Node.val <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "root = [3,1,4,null,2], k = 1",
        "output": "1",
        "diagram": true
      },
      {
        "input": "root = [5,3,6,2,4,null,null,1], k = 3",
        "output": "3",
        "diagram": true
      }
    ],
    "followUp": "Considere uma BST que sofre inserções e remoções frequentes e precisa responder muitas consultas do k-ésimo menor valor."
  },
  "236": {
    "slug": "lowest-common-ancestor-of-a-binary-tree",
    "constraints": [
      "A árvore contém de 2 a `10^{5}` nós.",
      "`-10^{9} <= Node.val <= 10^{9}`",
      "Os valores `Node.val` são distintos.",
      "`p != q`",
      "`p` e `q` existem na árvore."
    ],
    "examples": [
      {
        "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
        "output": "3",
        "explanation": "Os nós 5 e 1 pertencem a ramos diferentes de 3.",
        "diagram": true
      },
      {
        "input": "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4",
        "output": "5",
        "explanation": "O próprio 5 é ancestral de 4 e dele mesmo.",
        "diagram": true
      },
      {
        "input": "root = [1,2], p = 1, q = 2",
        "output": "1"
      }
    ]
  },
  "238": {
    "slug": "product-of-array-except-self",
    "constraints": [
      "`2 <= nums.length <= 10^{5}`",
      "`-30 <= nums[i] <= 30`",
      "Cada `answer[i]` cabe em um inteiro de 32 bits."
    ],
    "examples": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "[24,12,8,6]"
      },
      {
        "input": "nums = [-1,1,0,-3,3]",
        "output": "[0,0,9,0,0]"
      }
    ],
    "followUp": "Tente usar espaço extra O(1), desconsiderando o array de saída."
  },
  "242": {
    "slug": "valid-anagram",
    "constraints": [
      "`1 <= s.length, t.length <= 5 * 10^{4}`",
      "`s` e `t` contêm apenas letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "s = \"anagram\", t = \"nagaram\"",
        "output": "true"
      },
      {
        "input": "s = \"rat\", t = \"car\"",
        "output": "false"
      }
    ],
    "followUp": "Adapte a solução para caracteres Unicode."
  },
  "274": {
    "slug": "h-index",
    "constraints": [
      "`n == citations.length`",
      "`1 <= n <= 5000`",
      "`0 <= citations[i] <= 1000`"
    ],
    "examples": [
      {
        "input": "citations = [3,0,6,1,5]",
        "output": "3",
        "explanation": "Três de cinco artigos atingem pelo menos três citações; não há quatro artigos que atinjam quatro."
      },
      {
        "input": "citations = [1,3,1]",
        "output": "1"
      }
    ]
  },
  "289": {
    "slug": "game-of-life",
    "constraints": [
      "`m == board.length`",
      "`n == board[i].length`",
      "`1 <= m, n <= 25`",
      "Cada `board[i][j]` vale 0 ou 1."
    ],
    "examples": [
      {
        "input": "board = [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]",
        "output": "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
        "diagram": true
      },
      {
        "input": "board = [[1,1],[1,0]]",
        "output": "[[1,1],[1,1]]",
        "diagram": true
      }
    ],
    "followUp": "Faça a atualização simultânea no próprio tabuleiro; considere também como representar um tabuleiro teoricamente infinito quando as células vivas se aproximam das bordas."
  },
  "290": {
    "slug": "word-pattern",
    "constraints": [
      "`1 <= pattern.length <= 300`",
      "`pattern` contém somente letras inglesas minúsculas.",
      "`1 <= s.length <= 3000`",
      "`s` contém somente letras inglesas minúsculas e espaços.",
      "`s` não possui espaços iniciais ou finais.",
      "As palavras de `s` são separadas por exatamente um espaço."
    ],
    "examples": [
      {
        "input": "pattern = \"abba\", s = \"dog cat cat dog\"",
        "output": "true",
        "explanation": "a corresponde a dog e b a cat em todas as ocorrências."
      },
      {
        "input": "pattern = \"abba\", s = \"dog cat cat fish\"",
        "output": "false"
      },
      {
        "input": "pattern = \"aaaa\", s = \"dog cat cat dog\"",
        "output": "false"
      }
    ]
  },
  "295": {
    "slug": "find-median-from-data-stream",
    "constraints": [
      "`-10^{5} <= num <= 10^{5}`",
      "Há pelo menos um número na estrutura antes de cada `findMedian`.",
      "Até `5 * 10^{4}` chamadas somadas de `addNum` e `findMedian`."
    ],
    "examples": [
      {
        "input": "[\"MedianFinder\", \"addNum\", \"addNum\", \"findMedian\", \"addNum\", \"findMedian\"]\n[[], [1], [2], [], [3], []]",
        "output": "[null, null, null, 1.5, null, 2.0]",
        "explanation": "A mediana de [1,2] é 1,5; depois de inserir 3, a mediana passa a ser 2."
      }
    ],
    "followUp": "Otimize para dois cenários: todos os números estão de 0 a 100, ou 99% deles estão nessa faixa."
  },
  "300": {
    "slug": "longest-increasing-subsequence",
    "constraints": [
      "`1 <= nums.length <= 2500`",
      "`-10^{4} <= nums[i] <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "nums = [10,9,2,5,3,7,101,18]",
        "output": "4",
        "explanation": "Uma subsequência máxima é [2,3,7,101], com quatro elementos."
      },
      {
        "input": "nums = [0,1,0,3,2,3]",
        "output": "4"
      },
      {
        "input": "nums = [7,7,7,7,7,7,7]",
        "output": "1"
      }
    ],
    "followUp": "Busque uma solução com tempo O(n log n)."
  },
  "322": {
    "slug": "coin-change",
    "constraints": [
      "`1 <= coins.length <= 12`",
      "`1 <= coins[i] <= 2^{31} - 1`",
      "`0 <= amount <= 10^{4}`"
    ],
    "examples": [
      {
        "input": "coins = [1,2,5], amount = 11",
        "output": "3",
        "explanation": "11=5+5+1; são três moedas."
      },
      {
        "input": "coins = [2], amount = 3",
        "output": "-1"
      },
      {
        "input": "coins = [1], amount = 0",
        "output": "0"
      }
    ]
  },
  "373": {
    "slug": "find-k-pairs-with-smallest-sums",
    "constraints": [
      "`1 <= nums1.length, nums2.length <= 10^{5}`",
      "`-10^{9} <= nums1[i], nums2[i] <= 10^{9}`",
      "`nums1` e `nums2` estão em ordem não decrescente.",
      "`1 <= k <= 10^{4}`",
      "`k <= nums1.length * nums2.length`"
    ],
    "examples": [
      {
        "input": "nums1 = [1,7,11], nums2 = [2,4,6], k = 3",
        "output": "[[1,2],[1,4],[1,6]]",
        "explanation": "As três menores somas são 1+2, 1+4 e 1+6."
      },
      {
        "input": "nums1 = [1,1,2], nums2 = [1,2,3], k = 2",
        "output": "[[1,1],[1,1]]",
        "explanation": "Os dois valores 1 em nums1 permitem dois pares [1,1] provenientes de índices diferentes."
      }
    ]
  },
  "380": {
    "slug": "insert-delete-getrandom-o1",
    "constraints": [
      "`-2^{31} <= val <= 2^{31} - 1`",
      "Até `2 * 10^{5}` chamadas somadas a `insert`, `remove` e `getRandom`.",
      "`getRandom` só será chamado quando a estrutura contiver pelo menos um elemento."
    ],
    "examples": [
      {
        "input": "[\"RandomizedSet\", \"insert\", \"remove\", \"insert\", \"getRandom\", \"remove\", \"insert\", \"getRandom\"]\n[[], [1], [2], [2], [], [1], [2], []]",
        "output": "[null, true, false, true, 2, true, false, 2]",
        "explanation": "As operações alternam inserções, remoções e consultas. Na primeira consulta aleatória, 1 ou 2 valem; na última, apenas 2 permanece."
      }
    ]
  },
  "383": {
    "slug": "ransom-note",
    "constraints": [
      "`1 <= ransomNote.length, magazine.length <= 10^{5}`",
      "`ransomNote` e `magazine` contêm apenas letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "ransomNote = \"a\", magazine = \"b\"",
        "output": "false"
      },
      {
        "input": "ransomNote = \"aa\", magazine = \"ab\"",
        "output": "false"
      },
      {
        "input": "ransomNote = \"aa\", magazine = \"aab\"",
        "output": "true"
      }
    ]
  },
  "392": {
    "slug": "is-subsequence",
    "constraints": [
      "`0 <= s.length <= 100`",
      "`0 <= t.length <= 10^{4}`",
      "`s` e `t` contêm apenas letras inglesas minúsculas."
    ],
    "examples": [
      {
        "input": "s = \"abc\", t = \"ahbgdc\"",
        "output": "true"
      },
      {
        "input": "s = \"axc\", t = \"ahbgdc\"",
        "output": "false"
      }
    ],
    "followUp": "Imagine um texto t fixo e pelo menos 10⁹ consultas de subsequências s. Como preparar o código para consultas repetidas?"
  },
  "399": {
    "slug": "evaluate-division",
    "constraints": [
      "`1 <= equations.length <= 20`",
      "`equations[i].length == 2`",
      "`1 <= A_{i}.length, B_{i}.length <= 5`",
      "`values.length == equations.length`",
      "`0.0 < values[i] <= 20.0`",
      "`1 <= queries.length <= 20`",
      "`queries[i].length == 2`",
      "`1 <= C_{j}.length, D_{j}.length <= 5`",
      "Os nomes `A_i`, `B_i`, `C_j` e `D_j` usam apenas letras inglesas minúsculas e dígitos."
    ],
    "examples": [
      {
        "input": "equations = [[\"a\",\"b\"],[\"b\",\"c\"]], values = [2.0,3.0], queries = [[\"a\",\"c\"],[\"b\",\"a\"],[\"a\",\"e\"],[\"a\",\"a\"],[\"x\",\"x\"]]",
        "output": "[6.00000,0.50000,-1.00000,1.00000,-1.00000]",
        "explanation": "a/c=2×3=6, b/a=1/2; a/e e x/x usam nomes desconhecidos, enquanto a/a vale 1."
      },
      {
        "input": "equations = [[\"a\",\"b\"],[\"b\",\"c\"],[\"bc\",\"cd\"]], values = [1.5,2.5,5.0], queries = [[\"a\",\"c\"],[\"c\",\"b\"],[\"bc\",\"cd\"],[\"cd\",\"bc\"]]",
        "output": "[3.75000,0.40000,5.00000,0.20000]"
      },
      {
        "input": "equations = [[\"a\",\"b\"]], values = [0.5], queries = [[\"a\",\"b\"],[\"b\",\"a\"],[\"a\",\"c\"],[\"x\",\"y\"]]",
        "output": "[0.50000,2.00000,-1.00000,-1.00000]"
      }
    ]
  },
  "427": {
    "slug": "construct-quad-tree",
    "constraints": [
      "`n == grid.length == grid[i].length`",
      "`n == 2^{x}`, com `0 <= x <= 6`."
    ],
    "examples": [
      {
        "input": "grid = [[0,1],[1,0]]",
        "output": "[[0,1],[1,0],[1,1],[1,1],[1,0]]",
        "explanation": "O nó raiz é interno; os quatro quadrantes correspondem a folhas de valores 0,1,1,0. Os pares representam [isLeaf,val].",
        "diagram": true
      },
      {
        "input": "grid = [[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0],[1,1,1,1,0,0,0,0]]",
        "output": "[[0,1],[1,1],[0,1],[1,1],[1,0],null,null,null,null,[1,0],[1,0],[1,1],[1,1]]",
        "explanation": "Os quadrantes superior esquerdo, inferior esquerdo e inferior direito são uniformes; o superior direito é dividido novamente em quatro subquadrantes.",
        "diagram": true
      }
    ]
  },
  "433": {
    "slug": "minimum-genetic-mutation",
    "constraints": [
      "`0 <= bank.length <= 10`",
      "`startGene.length == endGene.length == bank[i].length == 8`",
      "`startGene`, `endGene` e `bank[i]` contêm somente A, C, G e T."
    ],
    "examples": [
      {
        "input": "startGene = \"AACCGGTT\", endGene = \"AACCGGTA\", bank = [\"AACCGGTA\"]",
        "output": "1"
      },
      {
        "input": "startGene = \"AACCGGTT\", endGene = \"AAACGGTA\", bank = [\"AACCGGTA\",\"AACCGCTA\",\"AAACGGTA\"]",
        "output": "2"
      }
    ]
  },
  "452": {
    "slug": "minimum-number-of-arrows-to-burst-balloons",
    "constraints": [
      "`1 <= points.length <= 10^{5}`",
      "`points[i].length == 2`",
      "`-2^{31} <= x_{start} < x_{end} <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "points = [[10,16],[2,8],[1,6],[7,12]]",
        "output": "2",
        "explanation": "Uma flecha em 6 atinge [1,6] e [2,8]; outra em 11 atinge [7,12] e [10,16]."
      },
      {
        "input": "points = [[1,2],[3,4],[5,6],[7,8]]",
        "output": "4",
        "explanation": "Os quatro intervalos são disjuntos, exigindo uma flecha para cada um."
      },
      {
        "input": "points = [[1,2],[2,3],[3,4],[4,5]]",
        "output": "2",
        "explanation": "Uma flecha em 2 e outra em 4 atingem todos os balões."
      }
    ]
  },
  "502": {
    "slug": "ipo",
    "constraints": [
      "`1 <= k <= 10^{5}`",
      "`0 <= w <= 10^{9}`",
      "`n == profits.length`",
      "`n == capital.length`",
      "`1 <= n <= 10^{5}`",
      "`0 <= profits[i] <= 10^{4}`",
      "`0 <= capital[i] <= 10^{9}`"
    ],
    "examples": [
      {
        "input": "k = 2, w = 0, profits = [1,2,3], capital = [0,1,1]",
        "output": "4",
        "explanation": "Começando com 0, apenas o projeto de lucro 1 é possível; depois o projeto de lucro 3 eleva o capital a 4."
      },
      {
        "input": "k = 3, w = 0, profits = [1,2,3], capital = [0,1,2]",
        "output": "6"
      }
    ]
  },
  "530": {
    "slug": "minimum-absolute-difference-in-bst",
    "constraints": [
      "A árvore contém de 2 a `10^{4}` nós.",
      "`0 <= Node.val <= 10^{5}`"
    ],
    "examples": [
      {
        "input": "root = [4,2,6,1,3]",
        "output": "1",
        "diagram": true
      },
      {
        "input": "root = [1,0,48,null,null,12,49]",
        "output": "1",
        "diagram": true
      }
    ]
  },
  "637": {
    "slug": "average-of-levels-in-binary-tree",
    "constraints": [
      "A árvore contém de 1 a `10^{4}` nós.",
      "`-2^{31} <= Node.val <= 2^{31} - 1`"
    ],
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "[3.00000,14.50000,11.00000]",
        "explanation": "Os níveis têm médias 3, (9+20)/2=14,5 e (15+7)/2=11.",
        "diagram": true
      },
      {
        "input": "root = [3,9,20,15,7]",
        "output": "[3.00000,14.50000,11.00000]",
        "diagram": true
      }
    ]
  },
  "704": {
    "slug": "binary-search",
    "constraints": [
      "`1 <= nums.length <= 10^{4}`",
      "`-10^{4} < nums[i], target < 10^{4}`",
      "Todos os inteiros de `nums` são distintos.",
      "`nums` está em ordem crescente."
    ],
    "examples": [
      {
        "input": "nums = [-1,0,3,5,9,12], target = 9",
        "output": "4",
        "explanation": "9 está na posição 4 contando a partir de zero."
      },
      {
        "input": "nums = [-1,0,3,5,9,12], target = 2",
        "output": "-1",
        "explanation": "2 não está presente no array."
      }
    ]
  },
  "909": {
    "slug": "snakes-and-ladders",
    "constraints": [
      "`n == board.length == board[i].length`",
      "`2 <= n <= 20`",
      "Cada `board[i][j]` vale -1 ou um inteiro de 1 a `n^{2}`.",
      "As casas 1 e `n^{2}` não iniciam escadas nem cobras."
    ],
    "examples": [
      {
        "input": "board = [[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,35,-1,-1,13,-1],[-1,-1,-1,-1,-1,-1],[-1,15,-1,-1,-1,-1]]",
        "output": "4",
        "explanation": "Um caminho possível de quatro lançamentos é 1→2 (escada para 15), 15→17 (cobra para 13), 13→14 (escada para 35), 35→36.",
        "diagram": true
      },
      {
        "input": "board = [[-1,-1],[-1,3]]",
        "output": "1"
      }
    ]
  },
  "918": {
    "slug": "maximum-sum-circular-subarray",
    "constraints": [
      "`n == nums.length`",
      "`1 <= n <= 3 * 10^{4}`",
      "`-3 * 10^{4} <= nums[i] <= 3 * 10^{4}`"
    ],
    "examples": [
      {
        "input": "nums = [1,-2,3,-2]",
        "output": "3",
        "explanation": "A maior soma é obtida com [3]."
      },
      {
        "input": "nums = [5,-3,5]",
        "output": "10",
        "explanation": "Os dois 5 das extremidades são vizinhos no array circular."
      },
      {
        "input": "nums = [-3,-2,-3]",
        "output": "-2",
        "explanation": "O melhor trecho não vazio contém somente -2."
      }
    ]
  }
}
