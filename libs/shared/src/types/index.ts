import type { z } from 'zod';
import type { authResponseSchema, loginSchema } from '../schemas/auth.schema';
import type { permissionSchema } from '../schemas/permission.schema';
import type { roleSchema, updateRoleSchema } from '../schemas/role.schema';
import type { createUserSchema, updateUserSchema, userSchema } from '../schemas/user.schema';

export type User = z.infer<typeof userSchema>;
export type CreateUser = z.infer<typeof createUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
export type Role = z.infer<typeof roleSchema>;
export type UpdateRole = z.infer<typeof updateRoleSchema>;
export type Permission = z.infer<typeof permissionSchema>;
export type LoginPayload = z.infer<typeof loginSchema>;
export type AuthResponsePayload = z.infer<typeof authResponseSchema>;
