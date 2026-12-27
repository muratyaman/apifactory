import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/user']['post'];
const params = [];
const canHaveRequestBody = true;
const jsonRequestBodyDefined = true;
/**
 * Makes handler for operation createUser.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_createUser(app, pathOverride = '/user') {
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
        body: { content: spec.paths['/user']['post'].requestBody?.content },
    };
    app.post(pathOverride, { schema }, 
    /**
     * Create user.
     * This can only be done by the logged in user.
     */
    async function createUser(request, reply) {
        // TODO: Implement the logic for createUser
        reply.status(501).send({ code: '501', message: 'createUser is not implemented' });
    });
}
