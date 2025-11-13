// Arquitetura em camadas do Node.js.
// Esta função apenas ilustra, em texto, a visão em camadas citada nos slides.

export function demoArchitecture(): void {
  const camadas = [
    "Código JavaScript da aplicação (sua camada)",
    "Node.js Core API (fs, http, crypto, etc.)",
    "Bindings C++ que conectam JS ao mundo nativo",
    "Motor V8 (compila e executa seu JavaScript)",
    "libuv (Event Loop, thread pool e abstração de I/O)",
    "Sistema Operacional (kernel, drivers, hardware)",
  ];

  console.log("Camadas da arquitetura do Node.js:");
  camadas.forEach((c, index) => {
    console.log(`  ${index + 1}. ${c}`);
  });
}
