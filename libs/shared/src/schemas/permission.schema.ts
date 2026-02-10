import { z } from 'zod';

export const permissionSchema = z.object({
	id: z.number().int().positive(),
	key: z.string().min(1),
	description: z.string().nullable().optional()
});

export const createPermissionSchema = permissionSchema.omit({ id: true });
