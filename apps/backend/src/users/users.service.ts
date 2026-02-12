import { CreateUser, UpdateUser } from '@managment-system/shared/types';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { eq } from 'drizzle-orm';
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { DRIZZLE } from '../database/database.module';
import * as schema from '../database/schema';

@Injectable()
export class UsersService {
	constructor(@Inject(DRIZZLE) private db: PostgresJsDatabase<typeof schema>) {}

	async findAllRoles() {
		return this.db.select({ id: schema.roles.id, name: schema.roles.name }).from(schema.roles);
	}

	async findAll() {
		const rows = await this.db
			.select({
				id: schema.users.id,
				name: schema.users.name,
				email: schema.users.email,
				isActive: schema.users.isActive,
				roleId: schema.users.roleId,
				roleName: schema.roles.name
			})
			.from(schema.users)
			.innerJoin(schema.roles, eq(schema.users.roleId, schema.roles.id));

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

		return rows.map(row => ({
			id: row.id,
			name: row.name,
			email: row.email,
			isActive: row.isActive,
			role: {
				id: row.roleId,
				name: row.roleName,
				permissions: permsByRole.get(row.roleId) ?? []
			}
		}));
	}

	async create(data: CreateUser) {
		const hashedPassword = await bcrypt.hash(data.password, 10);
		const [inserted] = await this.db
			.insert(schema.users)
			.values({
				name: data.name,
				email: data.email,
				password: hashedPassword,
				roleId: data.roleId
			})
			.returning({ id: schema.users.id });

		return this.findById(inserted.id);
	}

	async update(id: number, data: UpdateUser) {
		const values: Record<string, any> = {};
		if (data.name !== undefined) values.name = data.name;
		if (data.email !== undefined) values.email = data.email;
		if (data.roleId !== undefined) values.roleId = data.roleId;
		if (data.password !== undefined) values.password = await bcrypt.hash(data.password, 10);

		if (Object.keys(values).length === 0) {
			return this.findById(id);
		}

		const [updated] = await this.db
			.update(schema.users)
			.set(values)
			.where(eq(schema.users.id, id))
			.returning({ id: schema.users.id });

		if (!updated) {
			throw new NotFoundException(`User #${id} not found`);
		}

		return this.findById(updated.id);
	}

	async remove(id: number) {
		const [deleted] = await this.db
			.delete(schema.users)
			.where(eq(schema.users.id, id))
			.returning({ id: schema.users.id });

		if (!deleted) {
			throw new NotFoundException(`User #${id} not found`);
		}
	}

	private async findById(id: number) {
		const [user] = await this.db
			.select({
				id: schema.users.id,
				name: schema.users.name,
				email: schema.users.email,
				isActive: schema.users.isActive,
				roleId: schema.users.roleId,
				roleName: schema.roles.name
			})
			.from(schema.users)
			.innerJoin(schema.roles, eq(schema.users.roleId, schema.roles.id))
			.where(eq(schema.users.id, id))
			.limit(1);

		if (!user) {
			throw new NotFoundException(`User #${id} not found`);
		}

		const perms = await this.db
			.select({
				id: schema.permissions.id,
				key: schema.permissions.key,
				description: schema.permissions.description
			})
			.from(schema.rolePermissions)
			.innerJoin(schema.permissions, eq(schema.rolePermissions.permissionId, schema.permissions.id))
			.where(eq(schema.rolePermissions.roleId, user.roleId));

		return {
			id: user.id,
			name: user.name,
			email: user.email,
			isActive: user.isActive,
			role: {
				id: user.roleId,
				name: user.roleName,
				permissions: perms.map(p => ({
					id: p.id,
					key: p.key,
					description: p.description ?? ''
				}))
			}
		};
	}
}
