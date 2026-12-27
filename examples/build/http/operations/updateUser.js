import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/user/{username}']['put'];
const params = opObj.parameters || [];
const canHaveRequestBody = true;
const jsonRequestBodyDefined = true;
/**
 * Makes handler for operation updateUser.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_updateUser(app, pathOverride = '/user/:username') {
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
        body: { content: spec.paths['/user/{username}']['put'].requestBody?.content },
    };
    app.put(pathOverride, { schema }, 
    /**
     * Update user.
     * This can only be done by the logged in user.
     */
    async function updateUser(request, reply) {
        // TODO: Implement the logic for updateUser
        reply.status(501).send({ code: '501', message: 'updateUser is not implemented' });
    });
}
