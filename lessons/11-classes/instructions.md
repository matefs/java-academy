# Classes e objetos

Pensa na classe como a receita do bolo e no objeto como o bolo pronto. Com uma receita você faz quantos bolos quiser:

```java
class Gato {
    String nome;

    Gato(String nome) {
        this.nome = nome;
    }

    void miar() {
        System.out.println(nome + " diz: Miau!");
    }
}

public class Main {
    public static void main(String[] args) {
        Gato mimi = new Gato("Mimi");
        Gato tom = new Gato("Tom");
        mimi.miar(); // Mimi diz: Miau!
        tom.miar();  // Tom diz: Miau!
    }
}
```

- O **construtor** tem o mesmo nome da classe e não tem tipo de retorno. Ele roda na hora do `new Gato("Mimi")`.
- `this.nome` é o campo do objeto; `nome` sozinho é o parâmetro. Sem o `this`, o `nome = nome` atribui o parâmetro a ele mesmo e o campo fica `null`. Bug clássico.
- Só pode ter uma classe `public` por arquivo (aqui é a `Main`). As outras ficam no mesmo arquivo, sem `public`.

## Tarefa
1. Cria a classe `Cachorro` com o campo `nome` e um construtor que recebe ele.
2. Cria o método `latir()`, que imprime `<nome> diz: Au au!`.
3. No `main`, cria um `Cachorro` chamado `Rex` e chama `latir()`.
