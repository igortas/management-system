import type { Role } from '@managment-system/shared';
import type { QueryClient } from '@tanstack/vue-query';

export function updateRoleToCache(queryClient: QueryClient, role: Role) {
	queryClient.setQueryData<Role[]>(['roles'], roles =>
		roles?.map(cachedRole => (cachedRole.id === role.id ? role : cachedRole))
	);
}
