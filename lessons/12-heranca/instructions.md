# Herança

Com `extends`, uma classe herda os campos e métodos de outra. É tipo herdar as manias dos pais, mas em código. Pra chamar o construtor da classe "mãe", a filha usa `super(...)`:

```java
class Pessoa {
    String nome;

    Pessoa(String nome) {
        this.nome = nome;
    }

    void apresentar() {
        System.out.println("Olá, eu sou " + nome);
    }
}

class Aluno extends Pessoa {
    Aluno(String nome) {
        super(nome);
    }

    void estudar() {
        System.out.println(nome + " está estudando");
    }
}

public class Main {
    public static void main(String[] args) {
        Aluno ana = new Aluno("Ana");
        ana.apresentar(); // Olá, eu sou Ana      (herdado de Pessoa)
        ana.estudar();    // Ana está estudando   (próprio de Aluno)
    }
}
```

- O `super(...)` tem que ser a **primeira linha** do construtor. Se a superclasse só tem construtor com parâmetros, a subclasse é obrigada a chamar ele, senão não compila.
- A subclasse herda campos e métodos, mas não enxerga o que é `private` na superclasse.
- Java só deixa herdar de **uma** classe por vez. Nada de herança múltipla.

## Tarefa
1. Cria a classe `Veiculo` com o campo `marca`, um construtor que recebe ele e o método `descrever()`, que imprime `Veículo da marca <marca>`.
2. Cria a classe `Carro`, que herda de `Veiculo`, com um construtor que chama `super(marca)`.
3. Em `Carro`, cria o método `buzinar()`, que imprime `<marca> faz: Bi bi!`.
4. No `main`, cria um `Carro` da marca `Fiat` e chama `descrever()` e depois `buzinar()`.
