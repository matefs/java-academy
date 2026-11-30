# Sealed classes

Um tipo `sealed` fecha a lista de quem pode herdar dele: você declara os subtipos permitidos com `permits` e ninguém mais entra. Como o compilador conhece todas as possibilidades, o `switch` com pattern matching nem precisa de `default`:

```java
sealed interface Forma permits Quadrado, Circulo {}

record Quadrado(int lado) implements Forma {}

record Circulo(int raio) implements Forma {}

public class Main {
    static String nome(Forma forma) {
        return switch (forma) {
            case Quadrado quadrado -> "Quadrado de lado " + quadrado.lado();
            case Circulo circulo -> "Círculo de raio " + circulo.raio();
        };
    }

    public static void main(String[] args) {
        System.out.println(nome(new Quadrado(4))); // Quadrado de lado 4
        System.out.println(nome(new Circulo(2)));  // Círculo de raio 2
    }
}
```

O melhor de tudo: se alguém adicionar um subtipo novo no `permits`, todo `switch` que não tratar esse caso para de compilar. O compilador te dedura antes do bug chegar em produção.

- Todo subtipo permitido tem que ser `final`, `sealed` ou `non-sealed`. Records já são `final` por padrão, então encaixam direto.
- Um tipo fora do `permits` que tente implementar `Forma` não compila.
- `return switch (...) { ... };` é uma **expressão**: cada `case` produz um valor, e o `;` depois do `}` é obrigatório.

## Tarefa
1. Cria `sealed interface Pagamento permits Pix, Cartao`.
2. Cria `record Pix(int valor)` e `record Cartao(int valor, int parcelas)`, os dois implementando `Pagamento`.
3. Na classe `Main`, cria `static String descrever(Pagamento pagamento)` usando `switch` com pattern matching, **sem `default`**:
   - `Pix` → `Pix de <valor>`
   - `Cartao` → `Cartão de <valor> em <parcelas>x`
4. No `main`, imprime `descrever(new Pix(50))` e depois `descrever(new Cartao(300, 3))`.
