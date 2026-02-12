import * as path from 'node:path';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';
import { AppModule } from './app/app.module';

async function runMigrations() {
	const logger = new Logger('Migrations');
	const migrationsFolder =
		process.env.MIGRATIONS_FOLDER ||
		path.join(process.cwd(), 'apps', 'backend', 'src', 'database', 'migrations');

	const client = postgres({
		host: process.env.DATABASE_HOST || 'localhost',
		port: Number(process.env.DATABASE_PORT) || 5432,
		user: process.env.DATABASE_USER || 'postgres',
		password: process.env.DATABASE_PASSWORD || 'postgres',
		database: process.env.DATABASE_NAME || 'managment_system',
		max: 1
	});

	try {
		await migrate(drizzle(client), { migrationsFolder });
		logger.log('Migrations applied successfully');
	} finally {
		await client.end();
	}
}

async function bootstrap() {
	await runMigrations();

	const app = await NestFactory.create(AppModule);
	app.setGlobalPrefix('api');
	app.enableCors({ origin: 'http://localhost:3000' });
	await app.listen(4000);
}
bootstrap();
