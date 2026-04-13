import Fastify from 'fastify';
import { loadConfig } from './config/env.js';
import { registerForwardRoutes } from './routes/forward.js';

export function buildServer() {
  const app = Fastify({
    logger: {
      transport:
        process.env.NODE_ENV === 'production'
          ? undefined
          : { target: 'pino-pretty', options: { translateTime: 'HH:MM:ss' } }
    },
    ajv: {
      customOptions: {
        allowUnionTypes: true
      }
    }
  });

  app.addHook('onRequest', async (req) => {
    // Redact token from logs if present
    if (typeof req.params === 'object' && req.params && 'token' in req.params) {
      req.log = req.log.child({ token: '[redacted]' });
    }
  });

  app.register(registerForwardRoutes);
  return app;
}

async function main() {
  const config = loadConfig();
  const app = buildServer();

  try {
    await app.listen({ port: config.port, host: '0.0.0.0' });
    app.log.info(`Server listening on port ${config.port}`);
  } catch (err) {
    app.log.error(err, 'Failed to start server');
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
