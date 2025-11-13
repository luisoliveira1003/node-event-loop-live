// Demonstração simplificada das fases relacionadas a timers, poll e check.
// Na prática, isso é visível pela ordem entre setTimeout, setImmediate e process.nextTick.

export async function demoEventLoopPhases(): Promise<void> {
  console.log("Agendando callbacks para demonstrar ordem de execução...");

  setTimeout(() => {
    console.log("[setTimeout 0ms] Executado na fase de Timers.");
  }, 0);

  setImmediate(() => {
    console.log("[setImmediate] Executado na fase de Check.");
  });

  process.nextTick(() => {
    console.log("[process.nextTick] Executado antes de voltar ao Event Loop (microtask).");
  });

  Promise.resolve().then(() => {
    console.log("[Promise.then] Microtask da fila de Promises.");
  });

  // Pequeno delay só para garantir que todos os callbacks rodem antes
  await new Promise((resolve) => setTimeout(resolve, 50));
}
