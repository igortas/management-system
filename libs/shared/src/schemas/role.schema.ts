import { z } from 'zod';
import { permissionSchema } from './permission.schema';

export const roleSchema = z.object({
	id: z.number().int().positive(),
	name: z.string().min(1),
	permissions: z.array(permissionSchema)
});

export const updateRoleSchema = z.object({
	permissionIds: z.array(z.number().int().positive())
});
