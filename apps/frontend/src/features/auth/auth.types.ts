import type { User } from '@managment-system/shared';

export interface LoginCredentials {
	email: string;
	password: string;
}

export interface LoginResponse {
	user: User;
	token: string;
}
