import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import { computed } from 'vue';
import { emptyUser } from '@/features/auth/auth.constants';
import { authService } from '@/features/auth/auth.service';
import { useAuthStore } from '@/features/auth/auth.store';

export const currentUserQueryOptions = queryOptions({
	queryKey: ['current-user'],
	queryFn: () => authService.fetchCurrentUser()
});

export function useFetchCurrentUserQuery() {
	const authStore = useAuthStore();

	const {
		data: user,
		isPending,
		isError
	} = useQuery({
		...currentUserQueryOptions,
		enabled: !!authStore.token,
		placeholderData: emptyUser
	});

	return { user, isPending, isError };
}

export function useLoginMutation() {
	const queryClient = useQueryClient();
	const authStore = useAuthStore();

	return useMutation({
		mutationFn: authService.login,
		onSuccess: ({ user, token }) => {
			authStore.setToken(token);
			queryClient.setQueryData(['current-user'], user);
		}
	});
}

export function useLogoutMutation() {
	const queryClient = useQueryClient();
	const authStore = useAuthStore();

	return useMutation({
		mutationFn: authService.logout,
		onSuccess: () => {
			authStore.removeToken();
			queryClient.clear();
		}
	});
}

export function usePermissions() {
	const { user } = useFetchCurrentUserQuery();

	const permissions = computed(() => user.value?.role.permissions.map(p => p.key) ?? []);

	const hasPermission = (key: string) => computed(() => permissions.value.includes(key));
	const hasAnyPermission = (...keys: string[]) =>
		computed(() => keys.some(k => permissions.value.includes(k)));
	const hasAllPermissions = (...keys: string[]) =>
		computed(() => keys.every(k => permissions.value.includes(k)));

	return { permissions, hasPermission, hasAnyPermission, hasAllPermissions };
}
