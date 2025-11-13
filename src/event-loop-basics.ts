// Noções básicas do Event Loop: diferença entre código síncrono e assíncrono.

export function demoEventLoopBasics(): void {
  console.log("Início do demoEventLoopBasics");

  setTimeout(() => {
    console.log("[setTimeout 0ms] Executado depois da pilha principal esvaziar.");
  }, 0);

  Promise.resolve().then(() => {
    console.log("[Promise.then] Microtask executada antes dos timeouts.");
  });

  console.log("Fim do demoEventLoopBasics (código síncrono).");
}
