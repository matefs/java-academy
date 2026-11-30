# Polimorfismo

Nome assustador, ideia simples: uma variável do tipo da superclasse pode apontar pra qualquer subclasse. E na hora de chamar um método sobrescrito, o Java roda a versão do **objeto de verdade**, não a do tipo da variável:

```java
class Animal {
    void falar() {
        System.out.println("...");
    }
}

class Pato extends Animal {
    @Override
    void falar() {
        System.out.println("Quack");
    }
}

class Vaca extends Animal {
    @Override
    void falar() {
        System.out.println("Muuu");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal animal = new Pato();
        animal.falar(); // Quack

        animal = new Vaca();
        animal.falar(); // Muuu

        animal = new Animal();
        animal.falar(); // ...
    }
}
```

- O método tem que existir na superclasse. Se `Animal` não tivesse `falar()`, o `animal.falar()` não compilaria, mesmo o objeto sendo um `Pato`.
- `@Override` é opcional, mas usa sempre: ele faz o compilador te avisar se você errar o nome ou os parâmetros. Sem ele, um `void fala()` vira um método novo e ninguém te avisa nada.

## Tarefa
1. Cria a classe `Instrumento` com o método `tocar()`.
2. Cria `Violao` e `Bateria`, as duas herdando de `Instrumento` e sobrescrevendo `tocar()` com `@Override`:
   - `Violao` imprime `Violão: dedilhando`
   - `Bateria` imprime `Bateria: tum tum tá`
3. No `main`, guarda um `Violao` e uma `Bateria` num array (ou `List`) de `Instrumento`, nessa ordem.
4. Percorre a coleção chamando `tocar()` em cada item.
