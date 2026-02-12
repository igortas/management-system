import type { User } from '@managment-system/shared';
import { authResponseSchema } from '@managment-system/shared/schemas/auth.schema';
import { userSchema } from '@managment-system/shared/schemas/user.schema';
import api from '@/api/client';
import { emptyUser } from '@/features/auth/auth.constants';
import type { LoginCredentials, LoginResponse } from '@/features/auth/auth.types';

export const authService = {
	async fetchCurrentUser(): Promise<User> {
		return (
			api('/auth/me', {
				schema: userSchema
			}) ?? emptyUser
		);
	},

	async login(credentials: LoginCredentials): Promise<LoginResponse> {
		const { token, ...user } = await api('/auth/login', {
			method: 'POST',
			body: { email: credentials.email, password: credentials.password },
			schema: authResponseSchema
		});
		return { user, token };
	},

	async logout(): Promise<void> {
		await api('/auth/logout', { method: 'POST' });
	}
};
