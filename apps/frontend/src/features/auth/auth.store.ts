import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore(
	'auth',
	() => {
		const token = ref('');

		function setToken(value: string) {
			token.value = value;
		}

		function removeToken() {
			token.value = '';
		}

		return { token, setToken, removeToken };
	},
	{
		persist: { pick: ['token'], storage: sessionStorage }
	}
);
