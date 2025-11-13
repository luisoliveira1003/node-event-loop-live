// Ponto de entrada da live "Node.js e Event Loop".
// Aqui chamamos as funções de demonstração definidas em arquivos separados.

import { demoIntroNode } from "./intro-node";
import { demoArchitecture } from "./architecture";
import { demoEventLoopBasics } from "./event-loop-basics";
import { demoEventLoopPhases } from "./event-loop-phases";
import { demoAsyncPatterns } from "./async-patterns";
import { demoIoVsCpu } from "./io-vs-cpu";

async function main() {
  console.log("=== Introdução ao Node.js ===");
  demoIntroNode();

  console.log("\n=== Arquitetura do Node.js ===");
  demoArchitecture();

  console.log("\n=== Event Loop: visão geral ===");
  demoEventLoopBasics();

  console.log("\n=== Event Loop: fases e ordem de execução ===");
  await demoEventLoopPhases();

  console.log("\n=== Programação Assíncrona: callbacks, Promises e async/await ===");
  await demoAsyncPatterns();

  console.log("\n=== I/O-bound vs CPU-bound e bloqueio do Event Loop ===");
  await demoIoVsCpu();
}

main().catch((err) => {
  console.error("[main] Erro inesperado:", err);
});
