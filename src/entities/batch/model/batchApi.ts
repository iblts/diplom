import type { ApiSuccess } from '@/shared/api/response'
import { BASE_URL } from '@/shared/constants'
import type { FullBatch } from '@/shared/types/api'

export const batchApi = {
	getBatches: async () => {
		const response = await fetch(`${BASE_URL}/api/batches`)

		if (!response.ok) {
			throw new Error('Failed to fetch batches')
		}

		return response.json() as Promise<ApiSuccess<FullBatch[]>>
	},
}
