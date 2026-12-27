import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/pet']['put'];
const params = [];
const canHaveRequestBody = true;
const jsonRequestBodyDefined = true;
/**
 * Makes handler for operation updatePet.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_updatePet(app, pathOverride = '/pet') {
    const queryStringJsonSchema = {
        type: 'object',
        properties: {},
        required: [],
    };
    const pathParamsJsonSchema = {
        type: 'object',
        properties: {},
        required: [],
    };
    const headersJsonSchema = {
        type: 'object',
        properties: {},
        required: [],
    };
    const schema = {
        querystring: queryStringJsonSchema,
        params: pathParamsJsonSchema,
        headers: headersJsonSchema,
        body: { content: spec.paths['/pet']['put'].requestBody?.content },
    };
    app.put(pathOverride, { schema }, 
    /**
     * Update an existing pet.
     * Update an existing pet by Id.
     */
    async function updatePet(request, reply) {
        // TODO: Implement the logic for updatePet
        reply.status(501).send({ code: '501', message: 'updatePet is not implemented' });
    });
}
