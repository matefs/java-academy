# Composição

Herança é pra relação "**é um**". Composição é pra "**tem um**": a classe guarda outro objeto como campo e passa o trabalho pra ele. Na dúvida, prefere composição. Herança forçada costuma dar dor de cabeça depois.

```java
class Bateria {
    void carregar() {
        System.out.println("Carregando");
    }
}

class Celular {
    private final Bateria bateria;

    Celular(Bateria bateria) {
        this.bateria = bateria;
    }

    void ligarNaTomada() {
        System.out.println("Cabo conectado");
        bateria.carregar();
    }
}

public class Main {
    public static void main(String[] args) {
        Celular celular = new Celular(new Bateria());
        celular.ligarNaTomada();
        // Cabo conectado
        // Carregando
    }
}
```

- Diferente da herança, o `Celular` não ganha os métodos da `Bateria`: `celular.carregar()` não existe. Ele mostra só o que quiser (`ligarNaTomada`) e **delega** o resto pra bateria.
- O `final` garante que o campo recebe valor uma vez só, no construtor, e nunca vira `null` depois.
- Receber a peça pelo construtor deixa você trocar a implementação (outra bateria, um motor elétrico) sem mexer na classe.

## Tarefa
1. Cria a classe `Motor` com o método `ligar()`, que imprime `Motor ligado`.
2. Cria a classe `Carro` (sem `extends`) com o campo `private final Motor motor`, recebido no construtor.
3. Em `Carro`, cria `dirigir()`, que chama `motor.ligar()` e depois imprime `Carro em movimento`.
4. No `main`, cria `new Carro(new Motor())` e chama `dirigir()`.
