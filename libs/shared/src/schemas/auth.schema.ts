import { z } from 'zod';
import { userSchema } from './user.schema';

export const loginSchema = z.object({
	email: z.email(),
	password: z.string().min(1)
});

export const authResponseSchema = userSchema.extend({
	token: z.string()
});
