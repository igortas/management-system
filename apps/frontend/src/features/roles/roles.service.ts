import type { Permission, Role, UpdateRole } from '@managment-system/shared';
import { permissionSchema } from '@managment-system/shared/schemas/permission.schema';
import { roleSchema } from '@managment-system/shared/schemas/role.schema';
import { z } from 'zod';
import api from '@/api/client';

export const rolesService = {
	async fetchRoles(): Promise<Role[]> {
		return api('/roles', { schema: z.array(roleSchema) });
	},

	async fetchPermissions(): Promise<Permission[]> {
		return api('/roles/permissions', { schema: z.array(permissionSchema) });
	},

	async updateRole(id: number, data: UpdateRole): Promise<Role> {
		return api(`/roles/${id}`, {
			method: 'PUT',
			body: data,
			schema: roleSchema
		});
	}
};
