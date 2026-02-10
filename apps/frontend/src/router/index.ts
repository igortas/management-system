import { createRouter, createWebHistory } from 'vue-router';
import { queryClient } from '@/api/queryClient';
import { currentUserQueryOptions } from '@/features/auth/auth.composable';
import { useAuthStore } from '@/features/auth/auth.store';

const router = createRouter({
	history: createWebHistory(),
	routes: [
		{
			path: '/login',
			name: 'login',
			component: () => import('@/pages/login.page.vue')
		},
		{
			path: '/',
			name: 'dashboard',
			component: () => import('@/pages/dashboard.page.vue')
		}
	]
});

router.beforeEach(async to => {
	const authStore = useAuthStore();

	if (authStore.token && to.name !== 'login') {
		try {
			await queryClient.fetchQuery(currentUserQueryOptions);
		} catch {
			authStore.removeToken();
			return { name: 'login' };
		}
	}

	if (!authStore.token && to.name !== 'login') {
		return { name: 'login' };
	}

	if (authStore.token && to.name === 'login') {
		return { name: 'dashboard' };
	}
});

export default router;
