import { drizzle } from 'drizzle-orm/d1';
import { todos } from '../db/schema';
import { TodoCreateSchema, TodoUpdateSchema } from '../validators/todo';
import { eq } from 'drizzle-orm';

export const todoRouter = {
	list: async (env) => {
		const db = drizzle(env.todo_db);
		return await db.select().from(todos).all();
	},

	create: async (env, body) => {
		const parsed = TodoCreateSchema.parse(body);

		const db = drizzle(env.todo_db);
		const result = await db.insert(todos).values(parsed).returning();
		return result[0];
	},

	update: async (env, id, body) => {
		const parsed = TodoUpdateSchema.parse(body);
		console.log('parsed', parsed);
		const db = drizzle(env.todo_db);
		const result = await db
			.update(todos)
			.set(parsed)
			.where(eq(todos.id, Number(id)))
			.returning();

		return result[0];
	},

	delete: async (env, id) => {
		const db = drizzle(env.todo_db);
		await db.delete(todos).where(eq(todos.id, Number(id)));
		return { success: true };
	},
};
