import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/store/inventory']['get'];
const params = [];
const canHaveRequestBody = false;
const jsonRequestBodyDefined = false;
/**
 * Makes handler for operation getInventory.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_getInventory(app, pathOverride = '/store/inventory') {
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
    };
    app.get(pathOverride, { schema }, 
    /**
     * Returns pet inventories by status.
     * Returns a map of status codes to quantities.
     */
    async function getInventory(request, reply) {
        // TODO: Implement the logic for getInventory
        reply.status(501).send({ code: '501', message: 'getInventory is not implemented' });
    });
}
