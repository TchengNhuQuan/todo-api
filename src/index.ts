// /**
//  * Welcome to Cloudflare Workers! This is your first worker.
//  *
//  * - Run `npm run dev` in your terminal to start a development server
//  * - Open a browser tab at http://localhost:8787/ to see your worker in action
//  * - Run `npm run deploy` to publish your worker
//  *
//  * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
//  * `Env` object can be regenerated with `npm run cf-typegen`.
//  *
//  * Learn more at https://developers.cloudflare.com/workers/
//  */

// import { DocsPage } from './docs';
// import { openapi } from './docs/openapi';
// // import { DocsPage } from './routes/docs';
// import { todoRouter } from './routes/todos';

// export default {
// 	async fetch(request, env) {
// 		const url = new URL(request.url);
// 		const method = request.method;

// 		// GET /todos
// 		if (url.pathname === '/todos' && method === 'GET') {
// 			return Response.json(await todoRouter.list(env));
// 		}

// 		// POST /todos
// 		if (url.pathname === '/todos' && method === 'POST') {
// 			const body = await request.json();
// 			return Response.json(await todoRouter.create(env, body));
// 		}

// 		// PATCH /todos/:id
// 		if (url.pathname.startsWith('/todos/') && method === 'PATCH') {
// 			const id = url.pathname.split('/')[2];
// 			const body = await request.json();
// 			return Response.json(await todoRouter.update(env, id, body));
// 		}

// 		// DELETE /todos/:id
// 		if (url.pathname.startsWith('/todos/') && method === 'DELETE') {
// 			const id = url.pathname.split('/')[2];
// 			return Response.json(await todoRouter.delete(env, id));
// 		}

// 		// if (url.pathname === '/docs') {
// 		// 	return new Response(DocsPage(), { headers: { 'Content-Type': 'text/html' } });
// 		// }
// 		// serve openapi.json
// 		if (url.pathname === '/openapi.json') {
// 			console.log('Serving openapi.json');
// 			return Response.json(openapi);
// 		}

// 		// serve Scalar docs
// 		if (url.pathname === '/docs') {
// 			return DocsPage(request, env);
// 		}

// 		const asset = await env.ASSETS.fetch(request);
// 		if (asset.status !== 404) return asset;

// 		return new Response('Not found', { status: 404 });
// 	},
// };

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
