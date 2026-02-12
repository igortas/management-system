import { PERMISSIONS } from '@managment-system/shared/constants/permissions';
import { updateRoleSchema } from '@managment-system/shared/schemas/role.schema';
import { UpdateRole } from '@managment-system/shared/types';
import { Body, Controller, Get, Param, ParseIntPipe, Put, UseGuards } from '@nestjs/common';
import { ZodValidationPipe } from 'nestjs-zod';
import { RequirePermissions } from '../auth/decorators/require-permissions.decorator';
import { AuthGuard } from '../auth/guards/auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { RolesService } from './roles.service';

@Controller('roles')
@UseGuards(AuthGuard, PermissionsGuard)
export class RolesController {
	constructor(private rolesService: RolesService) {}

	@Get()
	@RequirePermissions(PERMISSIONS.ROLES_VIEW)
	findAll() {
		return this.rolesService.findAll();
	}

	@Get('permissions')
	@RequirePermissions(PERMISSIONS.ROLES_VIEW)
	findAllPermissions() {
		return this.rolesService.findAllPermissions();
	}

	@Put(':id')
	@RequirePermissions(PERMISSIONS.ROLES_EDIT)
	update(
		@Param('id', ParseIntPipe) id: number,
		@Body(new ZodValidationPipe(updateRoleSchema)) body: UpdateRole
	) {
		return this.rolesService.update(id, body);
	}
}
