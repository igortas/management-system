import { resolve } from 'node:path';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [vue()],
	resolve: {
		alias: {
			'@managment-system/shared': resolve(__dirname, '../../libs/shared/src'),
			'@': resolve(__dirname, './src')
		}
	},
	server: {
		port: 3000,
		host: '0.0.0.0',
		watch: {
			usePolling: true
		},
		proxy: {
			'/api': {
				target: process.env.VITE_API_URL || 'http://localhost:4000',
				changeOrigin: true
			}
		}
	}
});
