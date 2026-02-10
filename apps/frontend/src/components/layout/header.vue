<script setup lang="ts">
import { useRouter } from 'vue-router';
import {
	useFetchCurrentUserQuery,
	useLogoutMutation
} from '@/features/auth/auth.composable';

const router = useRouter();
const { user } = useFetchCurrentUserQuery();
const { mutateAsync: logout, isPending } = useLogoutMutation();

async function handleLogout() {
	await logout();
	router.push('/login');
}
</script>

<template>
	<header class="app-header">
		<span class="app-title">Management System</span>
		<div v-if="user" class="user-info">
			<span class="user-name">{{ user.name }}</span>
			<span class="role-badge">{{ user.role.name }}</span>
			<button class="logout-btn" :disabled="isPending" @click="handleLogout">
				{{ isPending ? 'Logging out...' : 'Logout' }}
			</button>
		</div>
	</header>
</template>

<style scoped>
.app-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0.75rem 1.5rem;
	background: #1a1a2e;
	color: #fff;
	font-family:
		-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.app-title {
	font-weight: 700;
	font-size: 1.1rem;
}

.user-info {
	display: flex;
	align-items: center;
	gap: 0.75rem;
}

.user-name {
	font-size: 0.9rem;
}

.role-badge {
	display: inline-block;
	padding: 0.15rem 0.5rem;
	border-radius: 12px;
	font-size: 0.7rem;
	font-weight: 600;
	background: rgba(255, 255, 255, 0.2);
	color: #fff;
}

.logout-btn {
	padding: 0.3rem 0.8rem;
	border: 1px solid rgba(255, 255, 255, 0.3);
	border-radius: 4px;
	background: transparent;
	color: #fff;
	cursor: pointer;
	font-size: 0.8rem;
	transition: background 0.2s;
}

.logout-btn:hover {
	background: rgba(255, 255, 255, 0.1);
}
</style>
