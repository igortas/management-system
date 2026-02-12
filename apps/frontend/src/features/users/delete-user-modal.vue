<script setup lang="ts">
import type { User } from '@managment-system/shared';
import { useDeleteUserMutation } from '@/features/users/users.composable';

const props = defineProps<{ user: User; onClose: () => void }>();
const deleteMutation = useDeleteUserMutation();

async function handleDelete() {
	await deleteMutation.mutateAsync(props.user.id);
	props.onClose();
}
</script>

<template>
	<Teleport to="body">
		<div class="modal-overlay" @click.self="props.onClose">
			<div class="modal">
				<h3>Delete User</h3>
				<p>
					Are you sure you want to delete
					<strong>{{ props.user.name }}</strong>?
				</p>
				<div class="modal-actions">
					<button type="button" class="btn" @click="props.onClose">
						Cancel
					</button>
					<button
						class="btn btn-danger"
						:disabled="deleteMutation.isPending.value"
						@click="handleDelete"
					>
						{{ deleteMutation.isPending.value ? 'Deleting...' : 'Delete' }}
					</button>
				</div>
			</div>
		</div>
	</Teleport>
</template>
