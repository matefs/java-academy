# Java Academy

Monolito Node.js com Hono e Vue 3: 20 lições de Java e uma seção LeetCode Entrevistas com os 150 exercícios Top Interview 150, além de 2 desafios extras, Monaco nos exemplos e no editor, e compilação/execução no navegador com CheerpJ 5 (Java 21). Não há exercícios de Spring. O progresso fica no armazenamento local do navegador.

## Iniciar

Requer Node.js 20.19+ e acesso à internet para baixar o CheerpJ na primeira execução.

```sh
npm ci
npm run build
npm start
```

Acesse http://127.0.0.1:3000. Para desenvolvimento, inicie `npm start` em um terminal e `npm run dev` em outro. O Vite encaminha `/api` ao Hono.

`npm test` verifica os dados, a API e a validação. O arquivo `public/runner.jar` é uma pequena ponte compilada de `bridge/Runner.java`; para regenerá-lo, use JDK 21: `javac --release 21 -d bridge/build bridge/Runner.java && jar --create --file public/runner.jar -C bridge/build .`.

O CheerpJ é carregado do CDN oficial e tem termos de licença próprios; consulte https://cheerpj.com/licensing/. Cada execução ocorre em um worker separado, encerrado após 120 segundos. A primeira execução pode levar mais tempo para baixar o ambiente Java.

Para executar as 30 soluções existentes e verificar erros de compilação e execução em um navegador real: `npm run build`, `npx playwright install chromium` e `npm run test:browser`. Também é possível definir `CHROME_PATH` para usar um Chrome instalado. O teste acessa o CDN do CheerpJ.

Os 150 exercícios Top Interview e os dois extras têm enunciados em português, pré-requisitos de Java e estruturas de dados, links oficiais, todos os exemplos públicos e todas as restrições da seção oficial, com revisão de 23/12/2026 nas 152 páginas do LeetCode. Os 373 exemplos oficiais são apresentados com entrada e saída no formato original e explicações em português; os 494 itens de restrições e os 32 follow-ups são reproduzidos em notação equivalente ou redação própria. A coleção é definida em `server/interview-problems.js`; os enunciados em `server/interview-statements.js`, a revisão em `server/interview-official.js` e os pré-requisitos em `server/interview-prerequisites.js`. Os testes locais e IDs são preservados; a validação local não substitui o avaliador completo do LeetCode.
