import type { CreateUser, UpdateUser, User } from '@managment-system/shared';
import { userSchema } from '@managment-system/shared/schemas/user.schema';
import { z } from 'zod';
import api from '@/api/client';

const roleListSchema = z.array(z.object({ id: z.number(), name: z.string() }));

export type RoleOption = { id: number; name: string };

export const usersService = {
	async listRoles(): Promise<RoleOption[]> {
		return api('/users/roles', { schema: roleListSchema });
	},

	async listUsers(): Promise<User[]> {
		return api('/users', {
			schema: z.array(userSchema)
		});
	},

	async createUser(data: CreateUser): Promise<User> {
		return api('/users', {
			method: 'POST',
			body: data,
			schema: userSchema
		});
	},

	async updateUser(id: number, data: UpdateUser): Promise<User> {
		return api(`/users/${id}`, {
			method: 'PUT',
			body: data,
			schema: userSchema
		});
	},

	async deleteUser(id: number): Promise<void> {
		await api(`/users/${id}`, { method: 'DELETE' });
	}
};
