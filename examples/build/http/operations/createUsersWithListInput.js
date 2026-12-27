import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/user/createWithList']['post'];
const params = [];
const canHaveRequestBody = true;
const jsonRequestBodyDefined = true;
/**
 * Makes handler for operation createUsersWithListInput.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_createUsersWithListInput(app, pathOverride = '/user/createWithList') {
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
        body: { content: spec.paths['/user/createWithList']['post'].requestBody?.content },
    };
    app.post(pathOverride, { schema }, 
    /**
     * Creates list of users with given input array.
     * Creates list of users with given input array.
     */
    async function createUsersWithListInput(request, reply) {
        // TODO: Implement the logic for createUsersWithListInput
        reply.status(501).send({ code: '501', message: 'createUsersWithListInput is not implemented' });
    });
}
