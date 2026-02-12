import type { PermissionKey } from '@managment-system/shared/constants/permissions';
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/require-permissions.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
	constructor(private reflector: Reflector) {}

	canActivate(context: ExecutionContext): boolean {
		const required = this.reflector.getAllAndOverride<PermissionKey[]>(PERMISSIONS_KEY, [
			context.getHandler(),
			context.getClass()
		]);

		if (!required || required.length === 0) {
			return true;
		}

		const request = context.switchToHttp().getRequest();
		const user = request.user;

		if (!user) {
			throw new ForbiddenException('No user context');
		}

		const userPermissions = user.role.permissions.map((p: { key: string }) => p.key);
		const hasAll = required.every(p => userPermissions.includes(p));

		if (!hasAll) {
			throw new ForbiddenException('Insufficient permissions');
		}

		return true;
	}
}
