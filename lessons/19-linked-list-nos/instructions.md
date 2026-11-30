# Linked list: nós

Lista encadeada é uma corrente de **nós**. Cada nó guarda duas coisas:

- um **valor** (aqui, um `int`);
- uma **referência pro próximo nó** (um campo do próprio tipo do nó).

O último nó não tem ninguém depois dele, então a referência fica `null`.

```java
class No {
    int valor;
    No proximo;

    No(int valor) {
        this.valor = valor;
    }
}
```

```
[10] -> [20] -> [30] -> null
```

Pra visitar todos os nós, você começa no primeiro e vai pulando pro próximo até dar `null`. Tipo seguir uma trilha de migalhas.

## Tarefa
1. Coloca a classe `No` aí de cima no seu código (fora da classe `Main`).
2. No `main`, cria três nós com os valores `10`, `20` e `30`.
3. Liga os nós na ordem `10 -> 20 -> 30`.
4. Com um `while`, percorre os nós a partir do primeiro, imprimindo cada valor numa linha.
5. Conta quantos nós você visitou e, no final, imprime `Total de nós: <n>`.
