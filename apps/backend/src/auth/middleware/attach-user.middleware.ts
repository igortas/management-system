import { Injectable, type NestMiddleware } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { NextFunction, Request, Response } from 'express';
import { AuthService } from '../auth.service';

@Injectable()
export class AttachUserMiddleware implements NestMiddleware {
	constructor(
		private authService: AuthService,
		private jwtService: JwtService
	) {}

	async use(req: Request, _res: Response, next: NextFunction) {
		const authHeader = req.headers.authorization;
		if (authHeader?.startsWith('Bearer ')) {
			try {
				const token = authHeader.slice(7);
				const payload = this.jwtService.verify(token);
				(req as any).user = await this.authService.getUserWithPermissions(payload.sub);
			} catch {
				// Invalid token — continue without user
			}
		}
		next();
	}
}
