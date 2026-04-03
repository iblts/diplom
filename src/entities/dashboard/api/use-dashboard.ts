'use client'

import { useQuery } from '@tanstack/react-query'

export function useDashboard() {
	return useQuery({
		queryKey: ['dashboard'],
		queryFn: async () => {
			const res = await fetch('/api/analytics/dashboard')

			const json = await res.json()

			return json.data
		},
	})
}
