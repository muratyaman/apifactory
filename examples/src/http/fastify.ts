import fastify, { type FastifyInstance } from 'fastify';
import fastifyEnv from '@fastify/env';

import registerOps from './operations/index.js';

export default function makeApp(): FastifyInstance {
  const app = fastify({
    logger: true,
  });

  const envSchema = {
    type: 'object',
    required: [ 'PORT' ],
    properties: {
      PORT: {
        type: 'string',
        default: 3000,
      },
    },
  };

  const options = {
    confKey: 'config', // optional, default: 'config'
    schema: envSchema,
    dotenv: true, // will read .env in root folder
  };

  app.register(fastifyEnv, options).ready((err) => {
    if (err) console.error(err);
  });

  app.get<{
    Headers: {};
    Querystring: {};
    Params: {};
    Body: {};
    Reply: { status: string; ts: Date };
  }>('/health', async (_request, reply) => {
    reply.send({ status: 'ok', ts: new Date() });
  });

  registerOps(app);

  return app;
}
