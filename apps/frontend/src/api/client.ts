import { isResponseError, up } from 'up-fetch';
import { queryClient } from '@/api/queryClient';
import router from '@/router';
import { useAuthStore } from '@/features/auth/auth.store';

const api = up(fetch, () => {
	const authStore = useAuthStore();

	return {
		baseUrl: '/api',
		headers: authStore.token
			? { Authorization: `Bearer ${authStore.token}` }
			: {},
		onError: (error: unknown) => {
			if (isResponseError(error) && error.status === 401) {
				authStore.removeToken();
				queryClient.clear();
				router.push({ name: 'login' });
			}
		}
	};
});

export default api;
