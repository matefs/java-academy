# Arrays

Array é uma fileira de valores do mesmo tipo, um do lado do outro:

```java
int[] numeros = {1, 2, 3};
numeros.length; // 3
numeros[0];     // 1 (a contagem começa no zero!)
```

E o *for-each* passa por cada elemento sem você precisar mexer com índice:

```java
for (int numero : numeros) { ... }
```

## Tarefa
Soma todos os elementos de `valores` usando um laço e imprime `Soma: 108`.
