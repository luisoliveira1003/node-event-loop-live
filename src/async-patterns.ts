// Padrões de programação assíncrona em Node.js:
// - callbacks
// - Promises
// - async/await

type Callback<T> = (err: Error | null, result?: T) => void;

// Exemplo simples de "tarefa assíncrona" com callback
export function doubleWithCallback(value: number, cb: Callback<number>): void {
  setTimeout(() => {
    if (value < 0) {
      cb(new Error("Valor não pode ser negativo"));
      return;
    }
    cb(null, value * 2);
  }, 50);
}

// Versão com Promise
export function doubleWithPromise(value: number): Promise<number> {
  return new Promise((resolve, reject) => {
    doubleWithCallback(value, (err, result) => {
      if (err || result === undefined) {
        reject(err);
      } else {
        resolve(result);
      }
    });
  });
}

// Versão com async/await (apenas um açúcar sintático sobre Promises)
export async function doubleAfter(ms: number, value: number): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, ms));
  if (value < 0) {
    throw new Error("Valor não pode ser negativo");
  }
  return value * 2;
}

export async function demoAsyncPatterns(): Promise<void> {
  console.log("== Callback ==");
  doubleWithCallback(10, (err, result) => {
    if (err) {
      console.error("Erro no callback:", err.message);
    } else {
      console.log("Resultado via callback:", result);
    }
  });

  console.log("== Promise ==");
  try {
    const result = await doubleWithPromise(20);
    console.log("Resultado via Promise:", result);
  } catch (err: any) {
    console.error("Erro na Promise:", err?.message);
  }

  console.log("== async/await ==");
  try {
    const result = await doubleAfter(30, 5);
    console.log("Resultado via async/await:", result);
  } catch (err: any) {
    console.error("Erro no async/await:", err?.message);
  }
}
