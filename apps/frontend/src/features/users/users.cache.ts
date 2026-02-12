import type { Role, User } from '@managment-system/shared';
import type { QueryClient } from '@tanstack/vue-query';

export function addUserToCache(queryClient: QueryClient, user: User) {
	queryClient.setQueryData<User[]>(['users'], users => (users ? [...users, user] : [user]));
}

export function updateUserToCache(queryClient: QueryClient, user: User) {
	queryClient.setQueryData<User[]>(['users'], cachedUsers =>
		cachedUsers?.map(cachedUser => (cachedUser.id === user.id ? user : cachedUser))
	);
}

export function removeUserFromCache(queryClient: QueryClient, id: number) {
	queryClient.setQueryData<User[]>(['users'], users => users?.filter(user => user.id !== id));
}

export function updateUsersRoleToCache(queryClient: QueryClient, role: Role) {
	queryClient.setQueryData<User[]>(['users'], users =>
		users?.map(user => (user.role.id === role.id ? { ...user, role } : user))
	);
}

export function updateCurrentUserToCache(queryClient: QueryClient, user: User) {
	queryClient.setQueryData<User>(['current-user'], cachedUser =>
		cachedUser?.id === user.id ? user : cachedUser
	);
}

export function updateCurrentUserRoleToCache(queryClient: QueryClient, role: Role) {
	queryClient.setQueryData<User>(['current-user'], user =>
		user?.role.id === role.id ? { ...user, role } : user
	);
}
