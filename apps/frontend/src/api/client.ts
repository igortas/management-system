import { isResponseError, up } from 'up-fetch';
import { queryClient } from '@/api/queryClient';
import { useAuthStore } from '@/features/auth/auth.store';
import router from '@/router';

const api = up(fetch, () => {
	const authStore = useAuthStore();

	return {
		baseUrl: '/api',
		headers: authStore.token ? { Authorization: `Bearer ${authStore.token}` } : {},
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
