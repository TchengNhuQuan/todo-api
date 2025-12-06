import { DocsPage } from './docs';
import { openapi } from './docs/openapi';
import { todoRouter } from './routes/todos';

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		const method = request.method;

		// Handle CORS preflight requests
		if (method === 'OPTIONS') {
			return new Response(null, {
				headers: {
					'Access-Control-Allow-Origin': '*',
					'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
					'Access-Control-Allow-Headers': 'Content-Type',
				},
			});
		}

		let response: Response;

		try {
			// GET /todos
			if (url.pathname === '/todos' && method === 'GET') {
				const todos = await todoRouter.list(env);
				response = Response.json(todos);
			}
			// POST /todos
			else if (url.pathname === '/todos' && method === 'POST') {
				const body = await request.json();
				const created = await todoRouter.create(env, body);
				response = Response.json(created);
			}
			// PATCH /todos/:id
			else if (url.pathname.startsWith('/todos/') && method === 'PATCH') {
				const id = url.pathname.split('/')[2];
				const body = await request.json();
				const updated = await todoRouter.update(env, id, body);
				response = Response.json(updated);
			}
			// DELETE /todos/:id
			else if (url.pathname.startsWith('/todos/') && method === 'DELETE') {
				const id = url.pathname.split('/')[2];
				const deleted = await todoRouter.delete(env, id);
				response = Response.json(deleted);
			}
			// serve openapi.json
			else if (url.pathname === '/openapi.json') {
				response = Response.json(openapi);
			}
			// serve Scalar docs
			else if (url.pathname === '/docs') {
				response = await DocsPage(request, env);
			} else {
				const asset = await env.ASSETS.fetch(request);
				response = asset.status !== 404 ? asset : new Response('Not found', { status: 404 });
			}
		} catch (err) {
			response = new Response(JSON.stringify({ error: err.message }), { status: 500 });
		}

		// Add CORS headers to all responses
		const headers = new Headers(response.headers);
		headers.set('Access-Control-Allow-Origin', '*'); // allow all origins for testing
		headers.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
		headers.set('Access-Control-Allow-Headers', 'Content-Type');

		return new Response(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers,
		});
	},
};
