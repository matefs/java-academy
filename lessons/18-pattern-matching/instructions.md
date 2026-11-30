# Pattern matching

O `switch` do Java 21 subiu de nível: ele testa o **tipo** do valor, já tira os dados de dentro e ainda aceita condição extra:

```java
record Retangulo(int largura, int altura) {}

public class Main {
    static String descrever(Object forma) {
        return switch (forma) {
            case Retangulo(int largura, int altura) when largura == altura -> "Quadrado " + largura;
            case Retangulo(int largura, int altura) -> "Retângulo " + largura + "x" + altura;
            case null -> "Nada";
            default -> "Outra coisa";
        };
    }

    public static void main(String[] args) {
        System.out.println(descrever(new Retangulo(3, 3))); // Quadrado 3
        System.out.println(descrever(new Retangulo(4, 2))); // Retângulo 4x2
        System.out.println(descrever(null));                // Nada
        System.out.println(descrever("texto"));             // Outra coisa
    }
}
```

- **Type pattern**: `case String texto` testa o tipo e já cria a variável `texto` pra você.
- **Record pattern**: `case Retangulo(int largura, int altura)` desmonta o record em variáveis.
- **Guarda**: `when <condição>` só aceita o caso se a condição for verdadeira.
- **`case null`**: sem ele, um `switch` em cima de `null` estoura `NullPointerException`.

A ordem importa: se um caso mais genérico vier antes de um mais específico do mesmo tipo, não compila.

- Como `Object` não é `sealed`, o compilador não tem como saber todos os tipos possíveis, então o `default` é **obrigatório**.
- Número literal vira objeto sozinho (*autoboxing*): `-5` chega como `Integer` e `3.14` como `Double`. Como `Double` não tem `case` próprio, ele cai no `default`.
- Fora do `switch`, o mesmo esquema funciona com `instanceof`: `if (valor instanceof String texto && !texto.isBlank())`.

## Tarefa
1. Cria `record Ponto(int x, int y)`.
2. Na classe `Main`, cria `static String classificar(Object valor)` usando `switch` com estes casos:
   - `Integer` negativo → `Inteiro negativo: <numero>`
   - qualquer outro `Integer` → `Inteiro: <numero>`
   - `String` em branco → `Texto vazio`
   - qualquer outra `String` → `Texto com <tamanho> letras`
   - `Ponto` com `x == y` → `Ponto na diagonal: <x>`
   - qualquer outro `Ponto` → `Ponto (<x>, <y>)`
   - `null` → `Nulo`
   - qualquer outra coisa → `Desconhecido`
3. No `main`, imprime `classificar(...)` pra cada valor, nesta ordem:
   `-5`, `42`, `""`, `"Java"`, `new Ponto(3, 3)`, `new Ponto(1, 2)`, `null`, `3.14`.
