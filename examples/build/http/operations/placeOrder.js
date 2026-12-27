import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/store/order']['post'];
const params = [];
const canHaveRequestBody = true;
const jsonRequestBodyDefined = true;
/**
 * Makes handler for operation placeOrder.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_placeOrder(app, pathOverride = '/store/order') {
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
        body: { content: spec.paths['/store/order']['post'].requestBody?.content },
    };
    app.post(pathOverride, { schema }, 
    /**
     * Place an order for a pet.
     * Place a new order in the store.
     */
    async function placeOrder(request, reply) {
        // TODO: Implement the logic for placeOrder
        reply.status(501).send({ code: '501', message: 'placeOrder is not implemented' });
    });
}
