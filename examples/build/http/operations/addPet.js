import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/pet']['post'];
const params = [];
const canHaveRequestBody = true;
const jsonRequestBodyDefined = true;
/**
 * Makes handler for operation addPet.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_addPet(app, pathOverride = '/pet') {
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
        body: { content: spec.paths['/pet']['post'].requestBody?.content },
    };
    app.post(pathOverride, { schema }, 
    /**
     * Add a new pet to the store.
     * Add a new pet to the store.
     */
    async function addPet(request, reply) {
        // TODO: Implement the logic for addPet
        reply.status(501).send({ code: '501', message: 'addPet is not implemented' });
    });
}
