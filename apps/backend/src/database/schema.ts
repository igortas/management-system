import { boolean, integer, pgTable, primaryKey, serial, varchar } from 'drizzle-orm/pg-core';

export const permissions = pgTable('permissions', {
	id: serial('id').primaryKey(),
	key: varchar('key', { length: 100 }).notNull().unique(),
	description: varchar('description', { length: 255 })
});

export const roles = pgTable('roles', {
	id: serial('id').primaryKey(),
	name: varchar('name', { length: 50 }).notNull().unique()
});

export const rolePermissions = pgTable(
	'role_permissions',
	{
		roleId: integer('role_id')
			.notNull()
			.references(() => roles.id),
		permissionId: integer('permission_id')
			.notNull()
			.references(() => permissions.id)
	},
	t => [primaryKey({ columns: [t.roleId, t.permissionId] })]
);

export const users = pgTable('users', {
	id: serial('id').primaryKey(),
	name: varchar('name', { length: 100 }).notNull(),
	email: varchar('email', { length: 255 }).notNull().unique(),
	password: varchar('password', { length: 255 }).notNull(),
	isActive: boolean('is_active').notNull().default(true),
	roleId: integer('role_id')
		.notNull()
		.references(() => roles.id)
});
