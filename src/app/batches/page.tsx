import { batchApi } from '@/entities/batch/model/batchApi'
import { BatchesPageClient } from '@/entities/batch/ui/batches-page'

export const dynamic = 'force-dynamic'

export default async function BatchesPage() {
	const initialBatches = await batchApi.getBatches()

	return <BatchesPageClient initialBatches={initialBatches} />
}
