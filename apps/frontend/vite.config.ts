import { resolve } from 'node:path';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [vue()],
	resolve: {
		alias: {
			'@managment-system/shared': resolve(__dirname, '../../libs/shared/src/index.ts'),
			'@': resolve(__dirname, './src')
		}
	},
	server: {
		port: 3000,
		proxy: {
			'/api': {
				target: 'http://localhost:4000',
				changeOrigin: true
			}
		}
	}
});
