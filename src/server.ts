import Fastify from 'fastify';
import swagger from '@fastify/swagger';
import { PrismaClient } from '@prisma/client';
import projectionRoutes from './routes/projection';

const prisma = new PrismaClient();
const app = Fastify({ logger: true });

app.register(swagger, {
  swagger: {
    info: { title: 'Planner API', version: '0.1.0' },
  },
});

app.decorate('prisma', prisma);
app.register(projectionRoutes, { prefix: '/api' });

// Para acessar a documentação em /docs
app.get('/docs', async (req, reply) => {
  reply.send(await app.swagger());
});

const start = async () => {
  try {
    await app.listen({ port: 4000, host: '0.0.0.0' });
    console.log('🚀 Server running on http://localhost:4000');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
