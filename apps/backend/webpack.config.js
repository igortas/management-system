const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('node:path');

module.exports = (config, { options }) => ({
	...config,
	watch: options.watch ?? false,
	output: {
		path: join(__dirname, '../../dist/apps/backend')
	},
	watchOptions: {
		ignored: ['**/node_modules/**', '**/dist/**']
	},
	plugins: [
		new NxAppWebpackPlugin({
			target: 'node',
			compiler: 'tsc',
			main: './src/main.ts',
			tsConfig: './tsconfig.json',
			optimization: false,
			outputHashing: 'none',
			externalDependencies: [
				'class-validator',
				'class-transformer',
				'@nestjs/websockets',
				'@nestjs/websockets/socket-module',
				'@nestjs/microservices',
				'@nestjs/microservices/microservices-module',
				'bcrypt'
			]
		})
	]
});
