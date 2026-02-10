import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

export const DRIZZLE = Symbol('DRIZZLE');

const drizzleProvider = {
	provide: DRIZZLE,
	useFactory: (config: ConfigService) => {
		const client = postgres({
			host: config.get('DATABASE_HOST', 'localhost'),
			port: config.get<number>('DATABASE_PORT', 5432),
			user: config.get('DATABASE_USER', 'postgres'),
			password: config.get('DATABASE_PASSWORD', 'postgres'),
			database: config.get('DATABASE_NAME', 'managment_system')
		});
		return drizzle(client, { schema });
	},
	inject: [ConfigService]
};

@Global()
@Module({
	imports: [ConfigModule],
	providers: [drizzleProvider],
	exports: [DRIZZLE]
})
export class DatabaseModule {}
