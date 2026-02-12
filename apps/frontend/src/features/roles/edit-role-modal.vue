<script setup lang="ts">
import type { Role } from '@managment-system/shared';
import { updateRoleSchema } from '@managment-system/shared/schemas/role.schema';
import { ref } from 'vue';
import { getErrorMessage } from '@/api/error';
import {
	useFetchPermissionsQuery,
	useUpdateRoleMutation
} from '@/features/roles/roles.composable';

const props = defineProps<{ role: Role; onClose: () => void }>();
const { permissions: allPermissions } = useFetchPermissionsQuery();
const updateMutation = useUpdateRoleMutation();

const selectedPermissionIds = ref<number[]>(props.role.permissions.map(p => p.id));
const error = ref('');

function togglePermission(permId: number) {
	const idx = selectedPermissionIds.value.indexOf(permId);
	if (idx >= 0) {
		selectedPermissionIds.value.splice(idx, 1);
	} else {
		selectedPermissionIds.value.push(permId);
	}
}

async function handleSave() {
	error.value = '';
	const result = updateRoleSchema.safeParse({
		permissionIds: selectedPermissionIds.value
	});
	if (!result.success) {
		error.value = result.error.issues[0].message;
		return;
	}
	try {
		await updateMutation.mutateAsync({ id: props.role.id, data: result.data });
		props.onClose();
	} catch (e) {
		error.value = getErrorMessage(e, 'Failed to update role');
	}
}
</script>

<template>
	<Teleport to="body">
		<div class="modal-overlay" @click.self="props.onClose">
			<div class="modal">
				<h3>Edit Role: {{ props.role.name }}</h3>
				<div class="permission-checklist">
					<label
						v-for="perm in allPermissions"
						:key="perm.id"
						class="checkbox-label"
					>
						<input
							type="checkbox"
							:checked="selectedPermissionIds.includes(perm.id)"
							@change="togglePermission(perm.id)"
						/>
						<span>{{ perm.key }}</span>
					</label>
				</div>
				<p v-if="error" class="error">{{ error }}</p>
				<div class="modal-actions">
					<button type="button" class="btn" @click="props.onClose">
						Cancel
					</button>
					<button
						class="btn btn-primary"
						:disabled="updateMutation.isPending.value"
						@click="handleSave"
					>
						{{ updateMutation.isPending.value ? 'Saving...' : 'Save' }}
					</button>
				</div>
			</div>
		</div>
	</Teleport>
</template>
