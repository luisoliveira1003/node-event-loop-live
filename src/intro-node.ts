// Introdução ao Node.js
// Foca em explicar, via logs, os conceitos principais: single-thread, non-blocking, V8, libuv.

export function demoIntroNode(): void {
  console.log("Node.js permite rodar JavaScript fora do navegador (server-side).");
  console.log("Modelo de I/O é assíncrono e não-bloqueante, ideal para muitas conexões simultâneas.");
  console.log("Internamente usa o motor V8 (Google Chrome) para executar JS com alta performance.");
  console.log("A biblioteca libuv fornece o Event Loop e abstração de I/O multiplataforma.");
}
