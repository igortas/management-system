import { type MiddlewareConsumer, Module, type NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from '../auth/auth.module';
import { AttachUserMiddleware } from '../auth/middleware/attach-user.middleware';
import { DatabaseModule } from '../database/database.module';
import { SeedModule } from '../database/seed.module';
import { RolesModule } from '../roles/roles.module';
import { UsersModule } from '../users/users.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		DatabaseModule,
		SeedModule,
		AuthModule,
		UsersModule,
		RolesModule
	],
	controllers: [AppController],
	providers: [AppService]
})
export class AppModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(AttachUserMiddleware).forRoutes('*path');
	}
}
