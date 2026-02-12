import type { CreateUser, UpdateUser } from '@managment-system/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query';
import {
	addUserToCache,
	removeUserFromCache,
	updateCurrentUserToCache,
	updateUserToCache
} from '@/features/users/users.cache';
import { usersService } from '@/features/users/users.service';

export function useRolesQuery() {
	const { data: roles } = useQuery({
		queryKey: ['roles'],
		queryFn: () => usersService.listRoles(),
		placeholderData: []
	});

	return { roles };
}

export function useListUsersQuery() {
	const { data: users, isLoading } = useQuery({
		queryKey: ['users'],
		queryFn: () => usersService.listUsers(),
		placeholderData: []
	});

	return { users, isLoading };
}

export function useCreateUserMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: CreateUser) => usersService.createUser(data),
		onSuccess: user => {
			addUserToCache(queryClient, user);
		}
	});
}

export function useUpdateUserMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, data }: { id: number; data: UpdateUser }) =>
			usersService.updateUser(id, data),
		onSuccess: user => {
			updateUserToCache(queryClient, user);
			updateCurrentUserToCache(queryClient, user);
		}
	});
}

export function useDeleteUserMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: number) => usersService.deleteUser(id),
		onSuccess: (_data, id) => {
			removeUserFromCache(queryClient, id);
		}
	});
}
