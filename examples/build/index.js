import openApiObj from './generated/pet-store.json' with { type: 'json' };
import makeApp from './http/fastify.js';
async function main() {
    const app = makeApp();
    app.get('/openapi.json', async (_request, reply) => {
        reply.send(openApiObj);
    });
    await app.listen({ port: 3000 });
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
