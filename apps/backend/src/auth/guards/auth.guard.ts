import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
	constructor(private jwtService: JwtService) {}

	canActivate(context: ExecutionContext): boolean {
		const request = context.switchToHttp().getRequest();
		const authHeader = request.headers.authorization;

		if (!authHeader?.startsWith('Bearer ')) {
			throw new UnauthorizedException('Not authenticated');
		}

		try {
			const token = authHeader.slice(7);
			request.jwtPayload = this.jwtService.verify(token);
			return true;
		} catch {
			throw new UnauthorizedException('Not authenticated');
		}
	}
}
