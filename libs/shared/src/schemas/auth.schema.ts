import { z } from 'zod';

export const selectUserSchema = z.object({
	userId: z.number().int().positive()
});
