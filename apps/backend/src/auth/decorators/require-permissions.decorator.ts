import type { PermissionKey } from '@managment-system/shared/constants/permissions';
import { SetMetadata } from '@nestjs/common';

export const PERMISSIONS_KEY = 'permissions';

export const RequirePermissions = (...permissions: PermissionKey[]) =>
	SetMetadata(PERMISSIONS_KEY, permissions);
