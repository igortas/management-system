<script setup lang="ts">
import type { Role } from '@managment-system/shared';
import { PERMISSIONS } from '@managment-system/shared/constants/permissions';
import { ref } from 'vue';
import { usePermissions } from '@/features/auth/auth.composable';
import EditRoleModal from '@/features/roles/edit-role-modal.vue';
import { useFetchRolesQuery } from '@/features/roles/roles.composable';

const { roles, isLoading } = useFetchRolesQuery();
const { hasPermission } = usePermissions();
const canEditRoles = hasPermission(PERMISSIONS.ROLES_EDIT);

const showEditModal = ref(false);
const selectedRole = ref<Role | null>(null);

function openEditModal(role: Role) {
	selectedRole.value = role;
	showEditModal.value = true;
}
</script>

<template>
	<section class="roles-section">
		<h3>Roles</h3>

		<div v-if="isLoading" class="loading">Loading roles...</div>

		<div v-else class="roles-grid">
			<div v-for="role in roles" :key="role.id" class="role-card">
				<div class="role-card-header">
					<h4>{{ role.name }}</h4>
					<button
						class="btn btn-sm"
						:disabled="!canEditRoles"
						@click="openEditModal(role)"
					>
						Edit Role
					</button>
				</div>
				<div class="permission-tags">
					<span
						v-for="perm in role.permissions"
						:key="perm.id"
						class="permission-tag"
					>
						{{ perm.key }}
					</span>
					<span v-if="role.permissions.length === 0" class="no-permissions"
						>No permissions</span
					>
				</div>
			</div>
		</div>
	</section>

	<EditRoleModal v-if="selectedRole && showEditModal" :role="selectedRole" :on-close="() => showEditModal = false" />
</template>

<style scoped>
.roles-section {
	margin-top: 2.5rem;
}

.roles-section h3 {
	margin: 0 0 1rem;
	color: #1a1a2e;
}

.roles-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
	gap: 1rem;
}

.role-card {
	border: 1px solid #e0e0e0;
	border-radius: 8px;
	padding: 1rem;
	background: #fff;
}

.role-card-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 0.75rem;
}

.role-card-header h4 {
	margin: 0;
	color: #1a1a2e;
	font-size: 1rem;
}

.permission-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;
}

.permission-tag {
	display: inline-block;
	padding: 0.15rem 0.5rem;
	border-radius: 12px;
	font-size: 0.7rem;
	font-weight: 600;
	background: #e8eaf6;
	color: #1a237e;
}

.no-permissions {
	font-size: 0.8rem;
	color: #999;
	font-style: italic;
}

.loading {
	text-align: center;
	padding: 2rem;
	color: #888;
}

.btn {
	padding: 0.35rem 0.8rem;
	border: 1px solid #ccc;
	border-radius: 4px;
	background: #fff;
	cursor: pointer;
	font-size: 0.85rem;
	transition: background 0.2s;
}

.btn:hover {
	background: #f0f0f0;
}

.btn:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}

.btn-sm {
	padding: 0.2rem 0.5rem;
	font-size: 0.8rem;
}
</style>
