<script setup lang="ts">
import Header from '@/components/layout/header.vue';
import { useFetchCurrentUserQuery } from '@/features/auth/auth.composable';

const { user } = useFetchCurrentUserQuery();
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
		</main>
	</div>
</template>

<style scoped>
.dashboard {
	max-width: 800px;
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
