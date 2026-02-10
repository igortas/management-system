export const PERMISSIONS = {
	USERS_VIEW: 'users:view',
	USERS_CREATE: 'users:create',
	USERS_EDIT: 'users:edit',
	USERS_DELETE: 'users:delete',
	ROLES_VIEW: 'roles:view',
	ROLES_EDIT: 'roles:edit'
} as const;

export type PermissionKey = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ROLE_PERMISSIONS: Record<string, PermissionKey[]> = {
	Admin: [
		PERMISSIONS.USERS_VIEW,
		PERMISSIONS.USERS_CREATE,
		PERMISSIONS.USERS_EDIT,
		PERMISSIONS.USERS_DELETE,
		PERMISSIONS.ROLES_VIEW,
		PERMISSIONS.ROLES_EDIT
	],
	Editor: [PERMISSIONS.USERS_VIEW, PERMISSIONS.USERS_EDIT, PERMISSIONS.ROLES_VIEW],
	Viewer: [PERMISSIONS.USERS_VIEW]
};
