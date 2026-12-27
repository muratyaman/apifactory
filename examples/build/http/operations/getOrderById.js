import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/store/order/{orderId}']['get'];
const params = opObj.parameters || [];
const canHaveRequestBody = false;
const jsonRequestBodyDefined = false;
/**
 * Makes handler for operation getOrderById.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_getOrderById(app, pathOverride = '/store/order/:orderId') {
    const queryStringJsonSchema = {
        type: 'object',
        properties: params.filter(p => p.in === 'query').reduce((acc, p) => { acc[p.name] = p.schema; return acc; }, {}),
        required: params.filter(p => p.in === 'query' && p.required).map(p => p.name),
    };
    const pathParamsJsonSchema = {
        type: 'object',
        properties: params.filter(p => p.in === 'path').reduce((acc, p) => { acc[p.name] = p.schema; return acc; }, {}),
        required: params.filter(p => p.in === 'path' && p.required).map(p => p.name),
    };
    const headersJsonSchema = {
        type: 'object',
        properties: params.filter(p => p.in === 'header').reduce((acc, p) => { acc[p.name] = p.schema; return acc; }, {}),
        required: params.filter(p => p.in === 'header' && p.required).map(p => p.name),
    };
    const schema = {
        querystring: queryStringJsonSchema,
        params: pathParamsJsonSchema,
        headers: headersJsonSchema,
    };
    app.get(pathOverride, { schema }, 
    /**
     * Find purchase order by identifier.
     * For valid response try integer IDs with value <= 5 or > 10. Other values will generate exceptions.
     */
    async function getOrderById(request, reply) {
        // TODO: Implement the logic for getOrderById
        reply.status(501).send({ code: '501', message: 'getOrderById is not implemented' });
    });
}
