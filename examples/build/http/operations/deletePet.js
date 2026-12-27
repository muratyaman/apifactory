import spec from '../../generated/pet-store.json' with { type: 'json' };
const opObj = spec.paths['/pet/{petId}']['delete'];
const params = opObj.parameters || [];
const canHaveRequestBody = false;
const jsonRequestBodyDefined = false;
/**
 * Makes handler for operation deletePet.
 * @param app Fastify app instance.
 * @param pathOverride The path for the route.
 */
export default function register_deletePet(app, pathOverride = '/pet/:petId') {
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
    app.delete(pathOverride, { schema }, 
    /**
     * Deletes a pet.
     * delete a pet.
     */
    async function deletePet(request, reply) {
        // TODO: Implement the logic for deletePet
        reply.status(501).send({ code: '501', message: 'deletePet is not implemented' });
    });
}
