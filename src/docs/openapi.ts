export const openapi = {
	openapi: '3.1.0',
	info: {
		title: 'Todo API',
		version: '1.0.0',
		description: 'A simple Todo API built with Cloudflare Workers, Drizzle ORM, and Zod.',
	},

	servers: [
		{
			url: 'http://localhost:8787',
			description: 'Local dev',
		},
		{
			url: 'https://your-uat-domain.com',
			description: 'UAT',
		},
		{
			url: 'https://your-production-domain.com',
			description: 'Production',
		},
	],

	paths: {
		'/todos': {
			get: {
				summary: 'List all todos',
				operationId: 'listTodos',
				responses: {
					200: {
						description: 'Array of todo items',
						content: {
							'application/json': {
								schema: {
									type: 'array',
									items: { $ref: '#/components/schemas/Todo' },
								},
							},
						},
					},
				},
			},

			post: {
				summary: 'Create a new todo',
				operationId: 'createTodo',
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/TodoCreate' },
						},
					},
				},
				responses: {
					200: {
						description: 'The created todo',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/Todo' },
							},
						},
					},
				},
			},
		},

		'/todos/{id}': {
			patch: {
				summary: 'Update a todo',
				operationId: 'updateTodo',
				parameters: [
					{
						name: 'id',
						in: 'path',
						required: true,
						schema: { type: 'integer' },
					},
				],
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/TodoUpdate' },
						},
					},
				},
				responses: {
					200: {
						description: 'Updated todo',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/Todo' },
							},
						},
					},
				},
			},

			delete: {
				summary: 'Delete a todo',
				operationId: 'deleteTodo',
				parameters: [
					{
						name: 'id',
						in: 'path',
						required: true,
						schema: { type: 'integer' },
					},
				],
				responses: {
					200: {
						description: 'Delete success response',
						content: {
							'application/json': {
								schema: {
									type: 'object',
									properties: {
										success: { type: 'boolean' },
									},
								},
							},
						},
					},
				},
			},
		},
	},

	components: {
		schemas: {
			Todo: {
				type: 'object',
				properties: {
					id: { type: 'integer' },
					title: { type: 'string' },
					completed: { type: 'boolean' },
					createdAt: { type: 'string', format: 'date-time' },
				},
				required: ['id', 'title', 'completed'],
			},

			TodoCreate: {
				type: 'object',
				properties: {
					title: { type: 'string' },
					isDone: { type: 'boolean' },
				},
				required: ['title'],
			},

			TodoUpdate: {
				type: 'object',
				properties: {
					title: { type: 'string' },
					isDone: { type: 'boolean' },
				},
			},
		},
	},
};
