import { z } from 'zod';

export const TodoCreateSchema = z.object({
	title: z.string().min(1),
	isDone: z.boolean(),
});

export const TodoUpdateSchema = z.object({
	title: z.string().min(1),
	isDone: z.boolean(),
});
