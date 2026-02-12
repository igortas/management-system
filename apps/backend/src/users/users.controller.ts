import { PERMISSIONS } from '@managment-system/shared/constants/permissions';
import { createUserSchema, updateUserSchema } from '@managment-system/shared/schemas/user.schema';
import { CreateUser, UpdateUser } from '@managment-system/shared/types';
import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	ParseIntPipe,
	Post,
	Put,
	UseGuards
} from '@nestjs/common';
import { ZodValidationPipe } from 'nestjs-zod';
import { RequirePermissions } from '../auth/decorators/require-permissions.decorator';
import { AuthGuard } from '../auth/guards/auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { UsersService } from './users.service';

@Controller('users')
@UseGuards(AuthGuard, PermissionsGuard)
export class UsersController {
	constructor(private usersService: UsersService) {}

	@Get()
	@RequirePermissions(PERMISSIONS.USERS_VIEW)
	findAll() {
		return this.usersService.findAll();
	}

	@Get('roles')
	@RequirePermissions(PERMISSIONS.USERS_EDIT)
	findAllRoles() {
		return this.usersService.findAllRoles();
	}

	@Post()
	@RequirePermissions(PERMISSIONS.USERS_CREATE)
	create(@Body(new ZodValidationPipe(createUserSchema)) body: CreateUser) {
		return this.usersService.create(body);
	}

	@Put(':id')
	@RequirePermissions(PERMISSIONS.USERS_EDIT)
	update(
		@Param('id', ParseIntPipe) id: number,
		@Body(new ZodValidationPipe(updateUserSchema)) body: UpdateUser
	) {
		return this.usersService.update(id, body);
	}

	@Delete(':id')
	@RequirePermissions(PERMISSIONS.USERS_DELETE)
	remove(@Param('id', ParseIntPipe) id: number) {
		return this.usersService.remove(id);
	}
}
