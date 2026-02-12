<script setup lang="ts">
import type { User } from '@managment-system/shared';
import { updateUserSchema } from '@managment-system/shared/schemas/user.schema';
import { ref } from 'vue';
import { getErrorMessage } from '@/api/error';
import { useRolesQuery, useUpdateUserMutation } from '@/features/users/users.composable';

const props = defineProps<{ user: User; onClose: () => void }>();
const { roles } = useRolesQuery();
const updateMutation = useUpdateUserMutation();

const form = ref({ name: props.user.name, email: props.user.email, roleId: props.user.role.id });
const error = ref('');

async function handleSubmit() {
	error.value = '';
	const result = updateUserSchema.safeParse(form.value);
	if (!result.success) {
		error.value = result.error.issues[0].message;
		return;
	}
	try {
		await updateMutation.mutateAsync({ id: props.user.id, data: result.data });
		props.onClose();
	} catch (e) {
		error.value = getErrorMessage(e, 'Failed to update user');
	}
}
</script>

<template>
	<Teleport to="body">
		<div class="modal-overlay" @click.self="props.onClose">
			<div class="modal">
				<h3>Edit User</h3>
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
							:disabled="updateMutation.isPending.value"
						>
							{{ updateMutation.isPending.value ? 'Saving...' : 'Save' }}
						</button>
					</div>
				</form>
			</div>
		</div>
	</Teleport>
</template>
