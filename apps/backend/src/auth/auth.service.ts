import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { eq } from 'drizzle-orm';
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { DRIZZLE } from '../database/database.module';
import * as schema from '../database/schema';

@Injectable()
export class AuthService {
	constructor(@Inject(DRIZZLE) private db: PostgresJsDatabase<typeof schema>) {}

	async getUserWithPermissions(userId: number) {
		const [user] = await this.db
			.select({
				id: schema.users.id,
				name: schema.users.name,
				email: schema.users.email,
				isActive: schema.users.isActive,
				roleId: schema.users.roleId,
				roleName: schema.roles.name,
			})
			.from(schema.users)
			.innerJoin(schema.roles, eq(schema.users.roleId, schema.roles.id))
			.where(eq(schema.users.id, userId))
			.limit(1);

		if (!user) return null;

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

	async login(email: string, password: string) {
		const [user] = await this.db
			.select()
			.from(schema.users)
			.where(eq(schema.users.email, email))
			.limit(1);

		if (!user) {
			throw new UnauthorizedException('Invalid email or password');
		}

		const isValid = await bcrypt.compare(password, user.password);
		if (!isValid) {
			throw new UnauthorizedException('Invalid email or password');
		}

		const userWithPerms = await this.getUserWithPermissions(user.id);
		if (!userWithPerms) {
			throw new UnauthorizedException('Invalid email or password');
		}

		return userWithPerms;
	}
}
