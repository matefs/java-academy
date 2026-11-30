# Interfaces

Uma interface diz **o que** uma classe sabe fazer, sem dizer **como**. É tipo um contrato. E classes que não têm nada a ver uma com a outra podem assinar o mesmo contrato:

```java
interface Imprimivel {
    void imprimir();
}

class Relatorio implements Imprimivel {
    public void imprimir() {
        System.out.println("Relatório impresso");
    }
}

class Foto implements Imprimivel {
    public void imprimir() {
        System.out.println("Foto impressa");
    }
}

public class Main {
    public static void main(String[] args) {
        Imprimivel documento = new Relatorio();
        documento.imprimir(); // Relatório impresso

        documento = new Foto();
        documento.imprimir(); // Foto impressa
    }
}
```

- Métodos de interface são `public` automaticamente, então a implementação **tem** que ser `public void imprimir()`. Sem o `public`, não compila.
- Não rola fazer `new Imprimivel()`, só `new` de classes que implementam ela. Mas uma variável ou parâmetro pode ter o tipo da interface, de boa.
- Uma classe herda de uma só classe, mas pode implementar várias interfaces: `class Pato implements Voador, Nadador`.

## Tarefa
1. Cria a interface `Voador` com o método `void voar()`.
2. Cria `Passaro` implementando `Voador`, que imprime `Pássaro batendo as asas`.
3. Cria `Aviao` implementando `Voador`, que imprime `Avião ligando as turbinas`.
4. Na classe `Main`, cria `static void decolar(Voador voador)`, que chama `voador.voar()`.
5. No `main`, chama `decolar` com um `Passaro` e depois com um `Aviao`.
