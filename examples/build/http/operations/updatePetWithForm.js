import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/pet/{petId}']['post'];
const params = opObj.parameters || [];
const canHaveRequestBody = true;
const jsonRequestBodyDefined = false;
/**
 * Makes handler for operation updatePetWithForm.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_updatePetWithForm(app, pathOverride = '/pet/:petId') {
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
        body: { content: spec.paths['/pet/{petId}']['post'].requestBody?.content },
    };
    app.post(pathOverride, { schema }, 
    /**
     * Updates a pet in the store with form data.
     * update a pet via the form data.
     */
    async function updatePetWithForm(request, reply) {
        // TODO: Implement the logic for updatePetWithForm
        reply.status(501).send({ code: '501', message: 'updatePetWithForm is not implemented' });
    });
}
