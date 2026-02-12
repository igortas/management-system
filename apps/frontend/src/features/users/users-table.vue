<script setup lang="ts">
import type { User } from '@managment-system/shared';
import { PERMISSIONS } from '@managment-system/shared/constants/permissions';
import { ref } from 'vue';
import { usePermissions } from '@/features/auth/auth.composable';
import AddUserModal from '@/features/users/add-user-modal.vue';
import DeleteUserModal from '@/features/users/delete-user-modal.vue';
import EditUserModal from '@/features/users/edit-user-modal.vue';
import { useListUsersQuery } from '@/features/users/users.composable';

const { users, isLoading } = useListUsersQuery();
const { hasPermission } = usePermissions();

const canCreate = hasPermission(PERMISSIONS.USERS_CREATE);
const canEdit = hasPermission(PERMISSIONS.USERS_EDIT);
const canDelete = hasPermission(PERMISSIONS.USERS_DELETE);

const showAddModal = ref(false);
const showEditModal = ref(false);
const showDeleteModal = ref(false);
const selectedUser = ref<User | null>(null);

function openEditModal(user: User) {
	selectedUser.value = user;
	showEditModal.value = true;
}

function openDeleteModal(user: User) {
	selectedUser.value = user;
	showDeleteModal.value = true;
}
</script>

<template>
	<section class="users-section">
		<div class="users-header">
			<h3>Users</h3>
			<button v-if="canCreate" class="btn btn-primary" @click="showAddModal = true">
				Add User
			</button>
		</div>

		<div v-if="isLoading" class="loading">Loading users...</div>

		<table v-else class="users-table">
			<thead>
				<tr>
					<th>Name</th>
					<th>Email</th>
					<th>Status</th>
					<th v-if="canEdit">Role</th>
					<th v-if="canEdit || canDelete">Actions</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="user in users" :key="user.id">
					<td>{{ user.name }}</td>
					<td>{{ user.email }}</td>
					<td>
						<span
							class="status-badge"
							:class="user.isActive ? 'active' : 'inactive'"
						>
							{{ user.isActive ? 'Active' : 'Inactive' }}
						</span>
					</td>
					<td v-if="canEdit">
						<span class="role-badge">{{ user.role.name }}</span>
					</td>
					<td v-if="canEdit || canDelete" class="actions">
						<button
							v-if="canEdit"
							class="btn btn-sm"
							@click="openEditModal(user)"
						>
							Edit
						</button>
						<button
							v-if="canDelete"
							class="btn btn-sm btn-danger"
							@click="openDeleteModal(user)"
						>
							Delete
						</button>
					</td>
				</tr>
			</tbody>
		</table>
	</section>

	<AddUserModal v-if="showAddModal" :on-close="() => showAddModal = false" />
	<EditUserModal v-if="selectedUser && showEditModal" :user="selectedUser" :on-close="() => showEditModal = false" />
	<DeleteUserModal v-if="selectedUser && showDeleteModal" :user="selectedUser" :on-close="() => showDeleteModal = false" />
</template>

<style scoped>
.users-section {
	margin-top: 2rem;
}

.users-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 1rem;
}

.users-header h3 {
	margin: 0;
	color: #1a1a2e;
}

.users-table {
	width: 100%;
	border-collapse: collapse;
}

.users-table th,
.users-table td {
	padding: 0.6rem 0.8rem;
	text-align: left;
	border-bottom: 1px solid #e0e0e0;
}

.users-table th {
	background: #f5f5f5;
	font-weight: 600;
	color: #333;
	font-size: 0.85rem;
}

.users-table td {
	font-size: 0.9rem;
	color: #444;
}

.status-badge {
	display: inline-block;
	padding: 0.15rem 0.5rem;
	border-radius: 12px;
	font-size: 0.75rem;
	font-weight: 600;
}

.status-badge.active {
	background: #d4edda;
	color: #155724;
}

.status-badge.inactive {
	background: #f8d7da;
	color: #721c24;
}

.role-badge {
	display: inline-block;
	padding: 0.15rem 0.5rem;
	border-radius: 12px;
	font-size: 0.75rem;
	font-weight: 600;
	background: #e8eaf6;
	color: #1a237e;
}

.actions {
	display: flex;
	gap: 0.4rem;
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

.btn-primary {
	background: #1a1a2e;
	color: #fff;
	border-color: #1a1a2e;
}

.btn-primary:hover {
	background: #16213e;
}

.btn-danger {
	background: #dc3545;
	color: #fff;
	border-color: #dc3545;
}

.btn-danger:hover {
	background: #c82333;
}

.btn-sm {
	padding: 0.2rem 0.5rem;
	font-size: 0.8rem;
}

.loading {
	text-align: center;
	padding: 2rem;
	color: #888;
}
</style>
