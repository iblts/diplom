'use client'

import { fetchApi } from '@/shared/api/fetch-api'
import type { DashboardAnalytics } from '@/shared/types/api'
import { useQuery } from '@tanstack/react-query'

export function useDashboard() {
	return useQuery({
		queryKey: ['dashboard'],
		queryFn: () => fetchApi<DashboardAnalytics>('/api/analytics/dashboard'),
	})
}
