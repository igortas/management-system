<script setup lang="ts">
import { PERMISSIONS } from '@managment-system/shared/constants/permissions';
import Header from '@/components/layout/header.vue';
import { useFetchCurrentUserQuery, usePermissions } from '@/features/auth/auth.composable';
import RolesSection from '@/features/roles/roles.vue';
import UsersTable from '@/features/users/users-table.vue';

const { user } = useFetchCurrentUserQuery();
const { hasPermission } = usePermissions();
const canViewRoles = hasPermission(PERMISSIONS.ROLES_VIEW);
</script>

<template>
	<div>
		<Header />
		<main class="dashboard">
			<h2>Welcome, {{ user.name }}</h2>
			<p>
				You are logged in as <strong>{{ user.role.name }}</strong
				>.
			</p>
			<UsersTable />
			<RolesSection v-if="canViewRoles" />
		</main>
	</div>
</template>

<style scoped>
.dashboard {
	max-width: 900px;
	margin: 2rem auto;
	padding: 0 1rem;
	font-family:
		-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

h2 {
	color: #1a1a2e;
}

p {
	color: #555;
}
</style>
