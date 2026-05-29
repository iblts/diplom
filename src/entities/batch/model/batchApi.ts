import { fetchApi } from '@/shared/api/fetch-api'
import { BASE_URL } from '@/shared/constants'
import type { FullBatch } from '@/shared/types/api'

export const batchApi = {
	getBatches: async () => {
		return fetchApi<FullBatch[]>(`${BASE_URL}/api/batches`)
	},
	getBatchDetails: async (id: number) => {
		return fetchApi<FullBatch>(`${BASE_URL}/api/batches/${id}`)
	},
}
