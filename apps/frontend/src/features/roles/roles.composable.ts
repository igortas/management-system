import type { UpdateRole } from '@managment-system/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { updateRoleToCache } from '@/features/roles/roles.cache';
import { rolesService } from '@/features/roles/roles.service';
import { updateCurrentUserRoleToCache, updateUsersRoleToCache } from '@/features/users/users.cache';

export function useFetchRolesQuery() {
	const { data: roles, isLoading } = useQuery({
		queryKey: ['roles'],
		queryFn: () => rolesService.fetchRoles(),
		placeholderData: []
	});

	return { roles, isLoading };
}

export function useFetchPermissionsQuery() {
	const { data: permissions } = useQuery({
		queryKey: ['permissions'],
		queryFn: () => rolesService.fetchPermissions(),
		placeholderData: []
	});

	return { permissions };
}

export function useUpdateRoleMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, data }: { id: number; data: UpdateRole }) =>
			rolesService.updateRole(id, data),
		onSuccess: updatedRole => {
			updateRoleToCache(queryClient, updatedRole);
			updateUsersRoleToCache(queryClient, updatedRole);
			updateCurrentUserRoleToCache(queryClient, updatedRole);
		}
	});
}
