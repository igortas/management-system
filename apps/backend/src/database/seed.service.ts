import { PERMISSIONS, ROLE_PERMISSIONS } from '@managment-system/shared/constants/permissions';
import { Inject, Injectable, Logger, type OnModuleInit } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { DRIZZLE } from './database.module';
import * as schema from './schema';

@Injectable()
export class SeedService implements OnModuleInit {
	private readonly logger = new Logger(SeedService.name);

	constructor(@Inject(DRIZZLE) private db: PostgresJsDatabase<typeof schema>) {}

	async onModuleInit() {
		const existingUsers = await this.db.select().from(schema.users).limit(1);
		if (existingUsers.length > 0) {
			this.logger.log('Database already seeded, skipping');
			return;
		}
		await this.seed();
	}

	private async seed() {
		this.logger.log('Seeding database...');

		// 1. Insert permissions
		const permEntities: Record<string, { id: number }> = {};
		for (const [, value] of Object.entries(PERMISSIONS)) {
			const [inserted] = await this.db
				.insert(schema.permissions)
				.values({ key: value, description: value })
				.returning({ id: schema.permissions.id });
			permEntities[value] = inserted;
		}

		// 2. Insert roles
		const roleEntities: Record<string, { id: number }> = {};
		for (const roleName of Object.keys(ROLE_PERMISSIONS)) {
			const [inserted] = await this.db
				.insert(schema.roles)
				.values({ name: roleName })
				.returning({ id: schema.roles.id });
			roleEntities[roleName] = inserted;
		}

		// 3. Insert role_permissions join rows
		for (const [roleName, permKeys] of Object.entries(ROLE_PERMISSIONS)) {
			for (const permKey of permKeys) {
				await this.db.insert(schema.rolePermissions).values({
					roleId: roleEntities[roleName].id,
					permissionId: permEntities[permKey].id
				});
			}
		}

		// 4. Insert seed users (all with password: "password")
		const hashedPassword = await bcrypt.hash('password', 10);
		const seedUsers = [
			{ name: 'Admin User', email: 'admin@test.com', password: hashedPassword, roleId: roleEntities.Admin.id },
			{ name: 'Editor User', email: 'editor@test.com', password: hashedPassword, roleId: roleEntities.Editor.id },
			{ name: 'Viewer User', email: 'viewer@test.com', password: hashedPassword, roleId: roleEntities.Viewer.id }
		];
		for (const userData of seedUsers) {
			await this.db.insert(schema.users).values(userData);
		}

		this.logger.log('Database seeded successfully');
	}
}
