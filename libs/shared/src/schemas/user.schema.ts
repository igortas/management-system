import { z } from 'zod';
import { roleSchema } from './role.schema';

export const userSchema = z.object({
	id: z.number().int().positive(),
	name: z.string().min(1).max(100),
	email: z.string().email(),
	isActive: z.boolean().default(true),
	role: roleSchema
});

export const createUserSchema = z.object({
	name: z.string().min(1).max(100),
	email: z.string().email(),
	password: z.string().min(6),
	roleId: z.number().int().positive()
});

export const updateUserSchema = createUserSchema.partial();
