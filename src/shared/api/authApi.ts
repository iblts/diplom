export const authApi = {
	login: async (data: { email: string; password: string }) => {
		const res = await fetch('/api/auth/login', {
			method: 'POST',
			body: JSON.stringify(data),
		})

		if (!res.ok) throw new Error('Login failed')

		return res.json()
	},

	register: async (data: { email: string; password: string; name: string }) => {
		const res = await fetch('/api/auth/register', {
			method: 'POST',
			body: JSON.stringify(data),
		})

		if (!res.ok) throw new Error('Register failed')

		return res.json()
	},

	me: async () => {
		const res = await fetch('/api/auth/me')

		return res.json()
	},

	logout: async () => {
		await fetch('/api/auth/logout', {
			method: 'POST',
		})
	},
}
