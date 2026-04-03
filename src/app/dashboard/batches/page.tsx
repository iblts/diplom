import { batchApi } from '@/entities/batch/model/batchApi'

export default async function BatchesPage() {
	const batches = await batchApi.getBatches()

	return (
		<div className='p-4'>
			<h1 className='text-2xl font-bold mb-4'>Партии</h1>
			<ul className='space-y-4'>
				{batches.data.map(batch => (
					<li key={batch.id} className='p-4 border rounded'>
						<p>
							<strong>Материал:</strong> {batch.rawMaterial}
						</p>
						<p>
							<strong>Дата производства:</strong>{' '}
							{new Date(batch.productionDate).toLocaleDateString()}
						</p>
						<p>
							<strong>Количество продуктов:</strong> {batch.products.length}
						</p>
						<p>
							<strong>Успешность:</strong>{' '}
							{
								batch.products
									.flatMap(p => p.tests.map(test => test.alerts.length))
									.filter(Boolean).length
							}{' '}
							из {batch.products.length}
						</p>
					</li>
				))}
			</ul>
		</div>
	)
}
