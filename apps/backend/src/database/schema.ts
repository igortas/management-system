import { relations } from 'drizzle-orm';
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
	isActive: boolean('is_active').notNull().default(true),
	roleId: integer('role_id')
		.notNull()
		.references(() => roles.id)
});

// Drizzle relations (for query builder joins)
export const rolesRelations = relations(roles, ({ many }) => ({
	permissions: many(rolePermissions),
	users: many(users)
}));

export const usersRelations = relations(users, ({ one }) => ({
	role: one(roles, { fields: [users.roleId], references: [roles.id] })
}));

export const rolePermissionsRelations = relations(rolePermissions, ({ one }) => ({
	role: one(roles, { fields: [rolePermissions.roleId], references: [roles.id] }),
	permission: one(permissions, {
		fields: [rolePermissions.permissionId],
		references: [permissions.id]
	})
}));
