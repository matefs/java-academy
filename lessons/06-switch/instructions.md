# switch

Quando você tem um monte de `if` comparando a mesma variável, o `switch` deixa tudo bem mais limpo:

```java
switch (opcao) {
    case 1 -> System.out.println("Um");
    case 2 -> System.out.println("Dois");
    default -> System.out.println("Outro");
}
```

O `default` pega qualquer valor que não bateu com nenhum `case`. É o plano B.

## Tarefa
Com `int diaDaSemana = 3;` (1 = Segunda-feira), imprime o nome do dia. Pro 3, a saída tem que ser `Quarta-feira`.
Cobre do 1 ao 7 e usa o `default` pra `Dia inválido`.
