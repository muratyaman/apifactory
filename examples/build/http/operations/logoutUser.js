import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/user/logout']['get'];
const params = [];
const canHaveRequestBody = false;
const jsonRequestBodyDefined = false;
/**
 * Makes handler for operation logoutUser.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_logoutUser(app, pathOverride = '/user/logout') {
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
     * Logs out current logged in user session.
     * Log user out of system.
     */
    async function logoutUser(request, reply) {
        // TODO: Implement the logic for logoutUser
        reply.status(501).send({ code: '501', message: 'logoutUser is not implemented' });
    });
}
