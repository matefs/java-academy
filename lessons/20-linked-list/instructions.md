# Linked list (lista encadeada)

Agora que você já sacou como os nós funcionam, bora montar uma lista de verdade. Cada **nó** guarda um valor e aponta pro **próximo**, e o último aponta pra `null`.

```java
class No {
    int valor;
    No proximo;

    No(int valor) {
        this.valor = valor;
    }
}

class Lista {
    No cabeca; // primeiro nó

    void adicionarNoFim(int valor) {
        No novo = new No(valor);
        if (cabeca == null) {
            cabeca = novo;
            return;
        }
        No atual = cabeca;
        while (atual.proximo != null) {
            atual = atual.proximo;
        }
        atual.proximo = novo;
    }
}
```

- **`cabeca`**: é a porta de entrada da lista. Se for `null`, a lista tá vazia.
- **Percorrer**: começa na `cabeca` e vai seguindo o `proximo` até chegar em `null`.
- **Inserir no início**: o nó novo aponta pra `cabeca` antiga e vira a nova `cabeca`. Bem mais rápido que inserir no fim, porque não precisa andar a lista toda.

## Tarefa
1. Cria a classe `No` com `int valor`, `No proximo` e um construtor que recebe o valor.
2. Cria a classe `Lista` com o campo `No cabeca` e estes métodos:
   - `void adicionarNoFim(int valor)`
   - `void adicionarNoInicio(int valor)`
   - `int tamanho()`
   - `boolean contem(int valor)`
   - `String toString()` → valores separados por ` -> `, terminando em `null` (ex.: `10 -> 20 -> null`)
3. No `main`, cria uma `Lista`, adiciona `10`, `20` e `30` no fim e imprime a lista.
4. Adiciona `5` no início e imprime a lista de novo.
5. Imprime `Tamanho: <n>`, `Contém 20: <true/false>` e `Contém 99: <true/false>`.
