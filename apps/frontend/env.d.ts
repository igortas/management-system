/// <reference types="vite/client" />

declare module '*.vue' {
	import type { DefineComponent } from 'vue';
	// biome-ignore lint/complexity/noBannedTypes lint/suspicious/noExplicitAny: standard Vue type shim
	const component: DefineComponent<{}, {}, any>;
	export default component;
}
