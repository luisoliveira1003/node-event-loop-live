// I/O-bound vs CPU-bound em Node.js
// Aqui simulamos uma operação I/O-bound (espera não bloqueante)
// e uma CPU-bound (loop pesado que bloqueia o Event Loop).

export function isPrime(n: number): boolean {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

export function simulateCpuBound(durationMs: number): void {
  const start = Date.now();
  while (Date.now() - start < durationMs) {
    // trabalho pesado fictício
    isPrime(10_000_019);
  }
}

export async function simulateIoBound(durationMs: number): Promise<void> {
  // Em um cenário real, aqui teríamos um I/O de disco, rede, etc.
  // Para fins didáticos, usamos apenas setTimeout para simular uma espera não bloqueante.
  await new Promise((resolve) => setTimeout(resolve, durationMs));
}

export async function demoIoVsCpu(): Promise<void> {
  console.log("Iniciando comparação entre I/O-bound e CPU-bound...");

  console.time("I/O-bound (simulado)");
  await simulateIoBound(200);
  console.timeEnd("I/O-bound (simulado)");

  console.time("CPU-bound (simulado) - bloqueia o Event Loop");
  simulateCpuBound(500);
  console.timeEnd("CPU-bound (simulado) - bloqueia o Event Loop");

  console.log("Repare que durante o CPU-bound o Event Loop fica travado.");
}
