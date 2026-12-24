// server/interview-lessons.js
import { interviewProblems } from './interview-problems.js'
import { interviewStatements } from './interview-statements.js'
import { officialInterviewProblems, officialReviewDate } from './interview-official.js'
import { interviewConcepts, interviewPrerequisites } from './interview-prerequisites.js'

const designClasses = {
  380: `static class RandomizedSet {
        public RandomizedSet() {}
        public boolean insert(int value) { throw new UnsupportedOperationException(); }
        public boolean remove(int value) { throw new UnsupportedOperationException(); }
        public int getRandom() { throw new UnsupportedOperationException(); }
    }`,
  155: `static class MinStack {
        public MinStack() {}
        public void push(int value) { throw new UnsupportedOperationException(); }
        public void pop() { throw new UnsupportedOperationException(); }
        public int top() { throw new UnsupportedOperationException(); }
        public int getMin() { throw new UnsupportedOperationException(); }
    }`,
  146: `static class LRUCache {
        public LRUCache(int capacity) {}
        public int get(int key) { throw new UnsupportedOperationException(); }
        public void put(int key, int value) { throw new UnsupportedOperationException(); }
    }`,
  173: `static class BSTIterator {
        public BSTIterator(TreeNode root) {}
        public int next() { throw new UnsupportedOperationException(); }
        public boolean hasNext() { throw new UnsupportedOperationException(); }
    }`,
  208: `static class Trie {
        public Trie() {}
        public void insert(String word) { throw new UnsupportedOperationException(); }
        public boolean search(String word) { throw new UnsupportedOperationException(); }
        public boolean startsWith(String prefix) { throw new UnsupportedOperationException(); }
    }`,
  211: `static class WordDictionary {
        public WordDictionary() {}
        public void addWord(String word) { throw new UnsupportedOperationException(); }
        public boolean search(String word) { throw new UnsupportedOperationException(); }
    }`,
  295: `static class MedianFinder {
        public MedianFinder() {}
        public void addNum(int number) { throw new UnsupportedOperationException(); }
        public double findMedian() { throw new UnsupportedOperationException(); }
    }`,
}

const listNode = `static class ListNode {
        int val;
        ListNode next;
        ListNode() {}
        ListNode(int value) { val = value; }
        ListNode(int value, ListNode nextNode) { val = value; next = nextNode; }
    }

    static ListNode list(int... values) {
        ListNode sentinel = new ListNode(0);
        ListNode tail = sentinel;
        for (int value : values) {
            tail.next = new ListNode(value);
            tail = tail.next;
        }
        return sentinel.next;
    }

    static String listOutput(ListNode head) {
        List<Integer> values = new ArrayList<>();
        Set<ListNode> visited = Collections.newSetFromMap(new IdentityHashMap<>());
        while (head != null) {
            if (!visited.add(head)) return "Ciclo inesperado";
            values.add(head.val);
            head = head.next;
        }
        return values.toString();
    }`

const treeNode = `static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode() {}
        TreeNode(int value) { val = value; }
        TreeNode(int value, TreeNode leftChild, TreeNode rightChild) {
            val = value;
            left = leftChild;
            right = rightChild;
        }
    }

    static TreeNode tree(Integer... values) {
        if (values.length == 0 || values[0] == null) return null;
        TreeNode root = new TreeNode(values[0]);
        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        int index = 1;
        while (!queue.isEmpty() && index < values.length) {
            TreeNode current = queue.remove();
            if (values[index] != null) {
                current.left = new TreeNode(values[index]);
                queue.add(current.left);
            }
            index++;
            if (index < values.length && values[index] != null) {
                current.right = new TreeNode(values[index]);
                queue.add(current.right);
            }
            index++;
        }
        return root;
    }

    static String treeOutput(TreeNode root) {
        List<Integer> values = new ArrayList<>();
        Queue<TreeNode> queue = new LinkedList<>();
        Set<TreeNode> visited = Collections.newSetFromMap(new IdentityHashMap<>());
        queue.add(root);
        while (!queue.isEmpty()) {
            TreeNode current = queue.remove();
            if (current == null) { values.add(null); continue; }
            if (!visited.add(current)) return "Ciclo inesperado";
            values.add(current.val);
            queue.add(current.left);
            queue.add(current.right);
        }
        while (!values.isEmpty() && values.get(values.size()-1) == null) values.remove(values.size()-1);
        return values.toString();
    }`

const nodeTypes = {
  138: `static class Node {
        int val;
        Node next, random;
        Node(int value) { val = value; }
    }`,
  117: `static class Node {
        int val;
        Node left, right, next;
        Node() {}
        Node(int value) { val = value; }
        Node(int value, Node leftChild, Node rightChild, Node nextNode) {
            val = value;
            left = leftChild;
            right = rightChild;
            next = nextNode;
        }
    }`,
  133: `static class Node {
        int val;
        List<Node> neighbors;
        Node() { this(0); }
        Node(int value) { this(value, new ArrayList<>()); }
        Node(int value, List<Node> adjacentNodes) { val = value; neighbors = adjacentNodes; }
    }`,
  427: `static class Node {
        boolean val, isLeaf;
        Node topLeft, topRight, bottomLeft, bottomRight;
        Node() {}
        Node(boolean value, boolean leaf) { val = value; isLeaf = leaf; }
        Node(boolean value, boolean leaf, Node first, Node second, Node third, Node fourth) {
            this(value, leaf);
            topLeft = first;
            topRight = second;
            bottomLeft = third;
            bottomRight = fourth;
        }
    }`,
}

const testHelpers = {
  sortedPrefix: `static int[] sortedPrefix(int[] values, int count) {
        if (count < 0 || count > values.length) throw new IllegalArgumentException();
        int[] prefix = Arrays.copyOf(values, count);
        Arrays.sort(prefix);
        return prefix;
    }`,
  sortedList: `static List<?> sortedList(List<?> values) {
        List<Object> copy = new ArrayList<>(values);
        copy.sort(Comparator.comparing(String::valueOf));
        return copy;
    }`,
  canonicalGroups: `static <T extends Comparable<? super T>> List<?> canonicalGroups(List<List<T>> groups) {
        List<List<T>> copy = new ArrayList<>();
        for (List<T> group : groups) {
            List<T> sorted = new ArrayList<>(group);
            Collections.sort(sorted);
            copy.add(sorted);
        }
        copy.sort(Comparator.comparing(String::valueOf));
        return copy;
    }`,
  board: `static char[][] board(String... rows) {
        char[][] result = new char[rows.length][];
        for (int row = 0; row < rows.length; row++) result[row] = rows[row].toCharArray();
        return result;
    }`,
  sortIntervals: `static int[][] sortIntervals(int[][] intervals) {
        Arrays.sort(intervals, Comparator.comparingInt(interval -> interval[0]));
        return intervals;
    }`,
  flattened: `static List<Integer> flattened(TreeNode root) {
        List<Integer> values = new ArrayList<>();
        Set<TreeNode> visited = Collections.newSetFromMap(new IdentityHashMap<>());
        while (root != null) {
            if (root.left != null || !visited.add(root)) throw new IllegalStateException();
            values.add(root.val);
            root = root.right;
        }
        return values;
    }`,
  rounded: `static double rounded(double value) {
        return Math.round(value * 100000.0) / 100000.0;
    }

    static double[] rounded(double[] values) {
        return Arrays.stream(values).map(Main::rounded).toArray();
    }`,
  validCourseOrder: `static boolean validCourseOrder(int[] order, int count, int[][] prerequisites) {
        if (order.length != count) return false;
        int[] positions = new int[count];
        Arrays.fill(positions, -1);
        for (int index = 0; index < count; index++) {
            int course = order[index];
            if (course < 0 || course >= count || positions[course] != -1) return false;
            positions[course] = index;
        }
        for (int[] prerequisite : prerequisites) {
            if (positions[prerequisite[1]] >= positions[prerequisite[0]]) return false;
        }
        return true;
    }`,
  isBalancedSearchTree: `static boolean isBalancedSearchTree(TreeNode root, int[] expected) {
        List<Integer> values = new ArrayList<>();
        return checkedHeight(root, values) >= 0 && Arrays.equals(expected, values.stream().mapToInt(Integer::intValue).toArray());
    }

    static int checkedHeight(TreeNode node, List<Integer> values) {
        if (node == null) return 0;
        int leftHeight = checkedHeight(node.left, values);
        values.add(node.val);
        int rightHeight = checkedHeight(node.right, values);
        if (leftHeight < 0 || rightHeight < 0 || Math.abs(leftHeight-rightHeight) > 1) return -1;
        return 1 + Math.max(leftHeight, rightHeight);
    }`,
  quadShape: `static String quadShape(Node node) {
        if (node == null) throw new IllegalStateException();
        if (node.isLeaf) return node.val ? "1" : "0";
        return "(" + quadShape(node.topLeft) + "," + quadShape(node.topRight) + "," + quadShape(node.bottomLeft) + "," + quadShape(node.bottomRight) + ")";
    }`,
  isPeak: `static boolean isPeak(int[] numbers, int index) {
        return index >= 0 && index < numbers.length
            && (index == 0 || numbers[index] > numbers[index-1])
            && (index == numbers.length-1 || numbers[index] > numbers[index+1]);
    }`,
}

function formatHelper(hasList, hasTree) {
  return `static String format(Object value) {
        if (value == null) return "null";
        if (value instanceof String && ((String) value).isEmpty()) return "\\"\\"";
        if (value instanceof int[]) return Arrays.toString((int[]) value);
        if (value instanceof double[]) return Arrays.toString((double[]) value);
        if (value instanceof Object[]) return Arrays.deepToString((Object[]) value);
        ${hasList ? 'if (value instanceof ListNode) return listOutput((ListNode) value);\n        ' : ''}${hasTree ? 'if (value instanceof TreeNode) return treeOutput((TreeNode) value);\n        ' : ''}return String.valueOf(value);
    }`
}

function caseCode(problem, expression) {
  const methodName = problem.signature.slice(0, problem.signature.indexOf('(')).split(' ').at(-1)
  if (!expression.startsWith('!')) return `System.out.println(format(${methodName}(${expression}))); `.trim()
  const custom = expression.slice(1)
  const boundary = custom.lastIndexOf(';')
  if (boundary < 0) return `System.out.println(format(${custom}));`
  const setup = custom.slice(0, boundary + 1).replaceAll('; ', ';\n            ')
  return `{\n            ${setup}\n            System.out.println(format(${custom.slice(boundary + 1).trim()}));\n        }`
}

function formatPrerequisites(problemNumber) {
  const prerequisites = interviewPrerequisites[problemNumber]
  if (!prerequisites) throw new Error(`Missing prerequisites: ${problemNumber}`)
  return [
    '## O que você precisa saber antes',
    ...prerequisites.concepts.map(conceptId => {
      const concept = interviewConcepts[conceptId]
      if (!concept) throw new Error(`Missing concept: ${conceptId}`)
      return `- **${concept.title}:** ${concept.explanation}`
    }),
    `**Neste desafio:** ${prerequisites.context}`,
  ].join('\n\n')
}

function formatOfficialExamples(official) {
  return [
    `## Exemplos oficiais (${official.examples.length})`,
    'Os nomes das entradas seguem a página original; no código Java deste editor, alguns parâmetros têm nomes diferentes. As explicações abaixo estão em português.',
    ...official.examples.map((example, index) => [
      `### Exemplo ${index + 1}`,
      '**Entrada:**',
      `\x60\x60\x60text\n${example.input}\n\x60\x60\x60`,
      '**Saída:**',
      `\x60\x60\x60text\n${example.output}\n\x60\x60\x60`,
      example.explanation && `**Explicação:** ${example.explanation}`,
      example.diagram && 'A ilustração correspondente está disponível na página oficial vinculada acima.',
    ].filter(Boolean).join('\n\n')),
  ].join('\n\n')
}

function problemInstructions(problem, testInstructions) {
  const statement = interviewStatements[problem.number]
  const official = officialInterviewProblems[problem.number]
  if (!statement || !official || official.slug !== problem.slug || !official.examples.length || !official.constraints.length) {
    throw new Error(`Missing official interview content: ${problem.number}`)
  }
  return [
    `# ${problem.title}`,
    `Entrevista · ${problem.category} · ${problem.difficulty} · [LeetCode ${problem.number}](https://leetcode.com/problems/${problem.slug}/)`,
    '## Enunciado',
    statement.statement,
    formatPrerequisites(problem.number),
    '## Restrições oficiais',
    official.constraints.map(constraint => `- ${constraint}`).join('\n'),
    formatOfficialExamples(official),
    official.followUp && '## Desafio adicional (Follow-up)',
    official.followUp,
    `Fonte: [página original do LeetCode](https://leetcode.com/problems/${problem.slug}/). Exemplos e restrições conferidos em ${officialReviewDate.split('-').reverse().join('/')}.`,
    '## Como resolver neste editor',
    'Implemente os métodos ou classes solicitados no código inicial. Preserve o main e os métodos auxiliares. Os casos executados pelo editor abaixo são testes locais adicionais e podem usar formatos diferentes dos exemplos oficiais; não representam o avaliador completo do LeetCode.',
    testInstructions,
  ].filter(Boolean).join('\n\n')
}

function existingTestInstructions(lesson) {
  const testHeading = '## Entradas e resultados esperados'
  const headingIndex = lesson.instructions.indexOf(testHeading)
  if (headingIndex < 0) throw new Error(`Missing examples: ${lesson.id}`)
  return lesson.instructions.slice(headingIndex).trim()
}

const extraProblems = {
  '22-contains-duplicate': { number: 217, title: 'Contains Duplicate', slug: 'contains-duplicate' },
  '25-binary-search': { number: 704, title: 'Binary Search', slug: 'binary-search' },
}

function makeLesson(problem, interviewOrder, order) {
  const id = `lc-${problem.number}-${problem.slug}`
  const examples = problem.examples.map(example => caseCode(problem, example.expression))
  const joinedExamples = examples.join('\n        ')
  const implementation = designClasses[problem.number] ?? `static ${problem.signature} {
        throw new UnsupportedOperationException();
    }`
  const hasList = /\bListNode\b/.test(implementation + joinedExamples)
  const hasTree = /\bTreeNode\b/.test(implementation + joinedExamples) || /\btree\(/.test(joinedExamples)
  const helpers = [
    hasList && listNode,
    hasTree && treeNode,
    nodeTypes[problem.number],
    ...Object.entries(testHelpers).filter(([name]) => joinedExamples.includes(name + '(')).map(([, helper]) => helper),
    formatHelper(hasList, hasTree),
  ].filter(Boolean)
  const starterCode = `// Main.java
import java.util.*;

public class Main {
    ${implementation}

    public static void main(String[] args) {
        ${joinedExamples}
    }

    ${helpers.join('\n\n    ')}
}
`
  const testInstructions = [
    '## Casos de teste do editor',
    ...problem.examples.map((example, index) => [
      `### Caso ${index + 1}`,
      'Entrada e chamada Java:',
      `\x60\x60\x60java\n${examples[index]}\n\x60\x60\x60`,
      'Saída esperada:',
      `\x60\x60\x60text\n${example.expected}\n\x60\x60\x60`,
    ].join('\n\n')),
  ].join('\n\n')
  const instructions = problemInstructions(problem, testInstructions)
  return {
    id, title: problem.title, order, interviewOrder, category: problem.category,
    difficulty: problem.difficulty, section: 'interviews', leetcodeNumber: problem.number,
    instructions, starterCode, expectedOutput: problem.examples.map(example => example.expected).join('\n') + '\n',
    hints: [problem.hint],
  }
}

export function addInterviewLessons(lessons) {
  const existingById = new Map(lessons.map(lesson => [lesson.id, lesson]))
  let nextOrder = Math.max(...lessons.map(lesson => lesson.order), 0) + 1
  const interviewLessons = interviewProblems.map((problem, index) => {
    const interviewOrder = index + 1
    if (!problem.existingId) return makeLesson(problem, interviewOrder, nextOrder++)
    const existing = existingById.get(problem.existingId)
    if (!existing) throw new Error(`Missing interview lesson: ${problem.existingId}`)
    return {
      ...existing, title: problem.title, interviewOrder, category: problem.category,
      instructions: problemInstructions(problem, existingTestInstructions(existing)),
      difficulty: problem.difficulty, section: 'interviews', leetcodeNumber: problem.number,
    }
  })
  const reusedIds = new Set(interviewLessons.map(lesson => lesson.id))
  const originalLessons = lessons.filter(lesson => !reusedIds.has(lesson.id)).map(lesson => {
    if (lesson.order < 21) return { ...lesson, section: 'java' }
    const extra = extraProblems[lesson.id]
    return {
      ...lesson, section: 'interviews', category: 'Extras', difficulty: 'Easy', interviewOrder: 150 + lesson.order,
      instructions: extra ? problemInstructions({ ...extra, category: 'Extras', difficulty: 'Easy' }, existingTestInstructions(lesson)) : lesson.instructions,
    }
  })
  return [...originalLessons, ...interviewLessons].sort((first, second) => first.order - second.order)
}
