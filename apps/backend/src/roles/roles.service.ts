import { UpdateRole } from '@managment-system/shared/types';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { DRIZZLE } from '../database/database.module';
import * as schema from '../database/schema';

@Injectable()
export class RolesService {
	constructor(@Inject(DRIZZLE) private db: PostgresJsDatabase<typeof schema>) {}

	async findAll() {
		const allRoles = await this.db.select().from(schema.roles);

		const permRows = await this.db
			.select({
				roleId: schema.rolePermissions.roleId,
				id: schema.permissions.id,
				key: schema.permissions.key,
				description: schema.permissions.description
			})
			.from(schema.rolePermissions)
			.innerJoin(
				schema.permissions,
				eq(schema.rolePermissions.permissionId, schema.permissions.id)
			);

		const permsByRole = new Map<number, { id: number; key: string; description: string }[]>();
		for (const p of permRows) {
			if (!permsByRole.has(p.roleId)) permsByRole.set(p.roleId, []);
			permsByRole.get(p.roleId)?.push({ id: p.id, key: p.key, description: p.description ?? '' });
		}

		return allRoles.map(role => ({
			id: role.id,
			name: role.name,
			permissions: permsByRole.get(role.id) ?? []
		}));
	}

	async findAllPermissions() {
		return this.db
			.select({
				id: schema.permissions.id,
				key: schema.permissions.key,
				description: schema.permissions.description
			})
			.from(schema.permissions);
	}

	async update(id: number, data: UpdateRole) {
		const [role] = await this.db
			.select({ id: schema.roles.id })
			.from(schema.roles)
			.where(eq(schema.roles.id, id))
			.limit(1);

		if (!role) {
			throw new NotFoundException(`Role #${id} not found`);
		}

		await this.db.transaction(async tx => {
			await tx.delete(schema.rolePermissions).where(eq(schema.rolePermissions.roleId, id));
			for (const permId of data.permissionIds) {
				await tx.insert(schema.rolePermissions).values({ roleId: id, permissionId: permId });
			}
		});

		return this.findById(id);
	}

	private async findById(id: number) {
		const [role] = await this.db
			.select()
			.from(schema.roles)
			.where(eq(schema.roles.id, id))
			.limit(1);

		if (!role) {
			throw new NotFoundException(`Role #${id} not found`);
		}

		const perms = await this.db
			.select({
				id: schema.permissions.id,
				key: schema.permissions.key,
				description: schema.permissions.description
			})
			.from(schema.rolePermissions)
			.innerJoin(schema.permissions, eq(schema.rolePermissions.permissionId, schema.permissions.id))
			.where(eq(schema.rolePermissions.roleId, id));

		return {
			id: role.id,
			name: role.name,
			permissions: perms.map(p => ({
				id: p.id,
				key: p.key,
				description: p.description ?? ''
			}))
		};
	}
}
