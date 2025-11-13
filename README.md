# Node.js e Event Loop

Exemplos utilizados/planejados para a live **Node.js e Event Loop**.

Baseado nos tópicos da apresentação:

- Introdução ao Node.js
- Arquitetura do Node.js (V8, libuv, bindings, APIs)
- O que é o Event Loop
- Fases do Event Loop
- Call Stack, Callback Queue e Event Loop
- Programação assíncrona: callbacks, Promises e async/await
- Diferença entre operações I/O-bound e CPU-bound

## Requisitos

- Node.js 18+
- npm, yarn ou pnpm

## Como rodar

```bash
# instalar dependências
npm install

# rodar exemplos no modo desenvolvimento
npm run dev

# executar testes
npm test

# compilar para JavaScript
npm run build

# executar a versão compilada
npm start
```

## Arquivos principais

- `src/intro-node.ts` — visão geral do Node.js e do modelo non-blocking
- `src/architecture.ts` — visão em camadas (V8, libuv, bindings, SO)
- `src/event-loop-basics.ts` — logs de ordem de execução síncrona vs assíncrona
- `src/event-loop-phases.ts` — exemplos com `setTimeout`, `setImmediate`, `process.nextTick` e Promises
- `src/async-patterns.ts` — callbacks, Promises e `async/await` em exemplos simples
- `src/io-vs-cpu.ts` — comparação conceitual entre I/O-bound e CPU-bound, com simulação de bloqueio
- `src/index.ts` — ponto de entrada que executa todos os exemplos

Os testes em `tests/node-event-loop.test.ts` garantem que as funções principais
estão se comportando como esperado (ex.: `doubleAfter` e `isPrime`).
