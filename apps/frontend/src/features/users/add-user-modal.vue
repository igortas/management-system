<script setup lang="ts">
import { createUserSchema } from '@managment-system/shared/schemas/user.schema';
import { ref } from 'vue';
import { getErrorMessage } from '@/api/error';
import { useCreateUserMutation, useRolesQuery } from '@/features/users/users.composable';

const props = defineProps<{ onClose: () => void }>();
const { roles } = useRolesQuery();
const createMutation = useCreateUserMutation();

const form = ref({ name: '', email: '', password: '', roleId: roles.value?.[0]?.id ?? 0 });
const error = ref('');

async function handleSubmit() {
	error.value = '';
	const result = createUserSchema.safeParse(form.value);
	if (!result.success) {
		error.value = result.error.issues[0].message;
		return;
	}
	try {
		await createMutation.mutateAsync(result.data);
		props.onClose();
	} catch (e) {
		error.value = getErrorMessage(e, 'Failed to create user');
	}
}
</script>

<template>
	<Teleport to="body">
		<div class="modal-overlay" @click.self="props.onClose">
			<div class="modal">
				<h3>Add User</h3>
				<form @submit.prevent="handleSubmit">
					<label>
						Name
						<input v-model="form.name" type="text" required />
					</label>
					<label>
						Email
						<input v-model="form.email" type="email" required />
					</label>
					<label>
						Password
						<input
							v-model="form.password"
							type="password"
							required
							minlength="6"
						/>
					</label>
					<label>
						Role
						<select v-model="form.roleId">
							<option v-for="role in roles" :key="role.id" :value="role.id">
								{{ role.name }}
							</option>
						</select>
					</label>
					<p v-if="error" class="error">{{ error }}</p>
					<div class="modal-actions">
						<button type="button" class="btn" @click="props.onClose">
							Cancel
						</button>
						<button
							type="submit"
							class="btn btn-primary"
							:disabled="createMutation.isPending.value"
						>
							{{ createMutation.isPending.value ? 'Creating...' : 'Create' }}
						</button>
					</div>
				</form>
			</div>
		</div>
	</Teleport>
</template>
