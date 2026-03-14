import pino from 'pino';

const logger = pino({ name: 'mty-worker' });

async function bootstrap() {
  logger.info('Worker bootstrap initialized');
  logger.info('TODO(phase-2+): register BullMQ queues, processors, and retry policies');
}

bootstrap().catch((error) => {
  logger.error({ error }, 'Worker bootstrap failed');
  process.exitCode = 1;
});
