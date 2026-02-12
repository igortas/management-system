<script setup lang="ts">
import { loginSchema } from '@managment-system/shared/schemas/auth.schema';
import { isResponseError } from 'up-fetch';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useLoginMutation } from '@/features/auth/auth.composable';

const router = useRouter();
const { mutateAsync, isPending, error } = useLoginMutation();

const email = ref('');
const password = ref('');

const errorMessage = computed(() => {
	if (!error.value) return '';
	if (isResponseError(error.value)) {
		return error.value.data?.message || 'Invalid email or password';
	}
	return 'Invalid email or password';
});

const validationError = ref('');

async function handleLogin() {
	validationError.value = '';
	const result = loginSchema.safeParse({ email: email.value, password: password.value });
	if (!result.success) {
		validationError.value = result.error.issues[0].message;
		return;
	}
	try {
		await mutateAsync(result.data);
		router.push('/');
	} catch {}
}
</script>

<template>
	<div class="login-page">
		<h1>Management System</h1>
		<p class="subtitle">Sign in to your account</p>

		<form class="login-form" @submit.prevent="handleLogin">
			<div class="form-group">
				<label for="email">Email</label>
				<input
					id="email"
					v-model="email"
					type="email"
					placeholder="admin@test.com"
					required
					autocomplete="email"
				/>
			</div>

			<div class="form-group">
				<label for="password">Password</label>
				<input
					id="password"
					v-model="password"
					type="password"
					placeholder="password"
					required
					autocomplete="current-password"
				/>
			</div>

			<div v-if="validationError" class="error">{{ validationError }}</div>
			<div v-if="errorMessage" class="error">{{ errorMessage }}</div>

			<button type="submit" class="login-btn" :disabled="isPending">
				{{ isPending ? 'Signing in...' : 'Sign in' }}
			</button>
		</form>
	</div>
</template>

<style scoped>
.login-page {
	max-width: 400px;
	margin: 80px auto;
	text-align: center;
	font-family:
		-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

h1 {
	font-size: 1.8rem;
	color: #1a1a2e;
	margin-bottom: 0.25rem;
}

.subtitle {
	color: #666;
	margin-bottom: 2rem;
}

.login-form {
	display: flex;
	flex-direction: column;
	gap: 1rem;
	padding: 0 1rem;
	text-align: left;
}

.form-group {
	display: flex;
	flex-direction: column;
	gap: 0.25rem;
}

.form-group label {
	font-size: 0.875rem;
	font-weight: 600;
	color: #333;
}

.form-group input {
	padding: 0.75rem 1rem;
	border: 1px solid #e0e0e0;
	border-radius: 8px;
	font-size: 1rem;
	transition: border-color 0.2s;
}

.form-group input:focus {
	outline: none;
	border-color: #4a6cf7;
	box-shadow: 0 0 0 3px rgba(74, 108, 247, 0.1);
}

.error {
	color: #e53935;
	font-size: 0.875rem;
	text-align: center;
}

.login-btn {
	padding: 0.75rem;
	background: #4a6cf7;
	color: #fff;
	border: none;
	border-radius: 8px;
	font-size: 1rem;
	font-weight: 600;
	cursor: pointer;
	transition: background 0.2s;
}

.login-btn:hover:not(:disabled) {
	background: #3b5de7;
}

.login-btn:disabled {
	opacity: 0.6;
	cursor: wait;
}
</style>
