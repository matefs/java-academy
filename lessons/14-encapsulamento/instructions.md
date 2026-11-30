# Encapsulamento

A ideia é esconder o estado interno com `private` e só deixar mexer por métodos que garantem que o objeto continua fazendo sentido. Ninguém de fora mexe direto, só pelos canais oficiais:

```java
class Termometro {
    private int temperatura;

    void ajustar(int novaTemperatura) {
        if (novaTemperatura < -273) return;
        temperatura = novaTemperatura;
    }

    int getTemperatura() {
        return temperatura;
    }
}

public class Main {
    public static void main(String[] args) {
        Termometro termometro = new Termometro();
        termometro.ajustar(25);
        termometro.ajustar(-500); // ignorado: abaixo do zero absoluto
        // termometro.temperatura = -500; // não compila: temperatura é private
        System.out.println(termometro.getTemperatura()); // 25
    }
}
```

- `private` vale por classe: dentro de `Main`, o `termometro.temperatura = -500;` não compila. O único jeito de mudar o valor é pelo `ajustar`, que valida antes.
- Por isso nada de criar um `setTemperatura` que aceita qualquer coisa. Isso devolveria o acesso livre que o `private` acabou de tirar.

## Tarefa
1. Cria a classe `ContaBancaria` com o campo `private int saldo`.
2. Cria `depositar(int valor)`, que ignora valores menores ou iguais a zero.
3. Cria `boolean sacar(int valor)`: se o valor for menor ou igual a zero, ou maior que o saldo, retorna `false` sem mexer no saldo. Se não, desconta e retorna `true`.
4. Cria `int getSaldo()`.
5. No `main`:
   - deposita `100` e depois tenta depositar `-50`;
   - imprime `Saque de 30: <resultado de sacar(30)>`;
   - imprime `Saque de 500: <resultado de sacar(500)>`;
   - imprime `Saldo final: <getSaldo()>`.
