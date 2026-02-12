import { loginSchema } from '@managment-system/shared/schemas/auth.schema';
import type { LoginPayload } from '@managment-system/shared/types/index';
import {
	Body,
	Controller,
	Get,
	Headers,
	HttpCode,
	HttpStatus,
	Post,
	UsePipes
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ZodValidationPipe } from 'nestjs-zod';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
	constructor(
		private authService: AuthService,
		private jwtService: JwtService
	) {}

	@Post('login')
	@HttpCode(HttpStatus.OK)
	@UsePipes(new ZodValidationPipe(loginSchema))
	async login(@Body() body: LoginPayload) {
		const user = await this.authService.login(body.email, body.password);
		const token = this.jwtService.sign({ sub: user.id });
		return { ...user, token };
	}

	@Get('me')
	async me(@Headers('authorization') authHeader?: string) {
		if (!authHeader?.startsWith('Bearer ')) {
			return null;
		}
		try {
			const token = authHeader.slice(7);
			const payload = this.jwtService.verify(token);
			return this.authService.getUserWithPermissions(payload.sub);
		} catch {
			return null;
		}
	}

	@Post('logout')
	@HttpCode(HttpStatus.OK)
	logout(): { message: string } {
		return { message: 'Logged out' };
	}
}
