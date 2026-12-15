# Parênteses válidos

Entrevista · [LeetCode 20](https://leetcode.com/problems/valid-parentheses/)

A entrada contém apenas (), [] e {}. Verifique se cada fechamento corresponde à abertura mais recente ainda pendente e se todas foram fechadas.

Implemente `isValid` e mantenha o `main` fornecido. Ele imprime um resultado por linha.

## Entradas e resultados esperados

- `"()"` → `true`
- `"([]{})"` → `true`
- `"([)]"` → `false`
- `"]"` → `false`
- `"(("` → `false`
