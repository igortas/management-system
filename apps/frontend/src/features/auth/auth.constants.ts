import type { User } from '@managment-system/shared';
export const emptyUser: User = {
	id: 0,
	name: '',
	email: '',
	isActive: false,
	role: { id: 0, name: '', permissions: [] }
};
