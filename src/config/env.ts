export type AppConfig = {
  port: number;
  requestTimeoutMs: number;
};

export function loadConfig(): AppConfig {
  const port = Number(process.env.PORT ?? '3000');
  const requestTimeoutMs = Number(process.env.REQUEST_TIMEOUT_MS ?? '5000');

  if (Number.isNaN(port) || port <= 0) {
    throw new Error('PORT must be a positive number');
  }

  return { port, requestTimeoutMs };
}
