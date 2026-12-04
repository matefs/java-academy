# Java Academy

Monolito Node.js com Hono e Vue 3: 20 lições de Java, Monaco nos exemplos e no editor, e compilação/execução no navegador com CheerpJ 5 (Java 21). Não há exercícios de Spring. O progresso fica no armazenamento local do navegador.

## Iniciar

Requer Node.js 20.19+ e acesso à internet para baixar o CheerpJ na primeira execução.

```sh
npm ci
npm run build
npm start
```

Acesse http://127.0.0.1:3000. Para desenvolvimento, inicie `npm start` em um terminal e `npm run dev` em outro. O Vite encaminha `/api` ao Hono.

`npm test` verifica os dados, a API e a validação. O arquivo `public/runner.jar` é uma pequena ponte compilada de `bridge/Runner.java`; para regenerá-lo, use JDK 21: `javac --release 21 -d bridge/build bridge/Runner.java && jar --create --file public/runner.jar -C bridge/build .`.

O CheerpJ é carregado do CDN oficial e tem termos de licença próprios; consulte https://cheerpj.com/licensing/. Ao abrir o site, um worker inicializa o CheerpJ e aquece o compilador com um programa mínimo. As execuções reutilizam esse worker. Se uma execução ultrapassar 120 segundos, o worker é encerrado e a próxima tentativa cria outro.

Para executar as 20 soluções e verificar erros de compilação e execução em um navegador real: `npm run build`, `npx playwright install chromium` e `npm run test:browser`. Também é possível definir `CHROME_PATH` para usar um Chrome instalado. O teste acessa o CDN do CheerpJ.
