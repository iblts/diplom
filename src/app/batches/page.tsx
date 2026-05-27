import { batchApi } from '@/entities/batch/model/batchApi'
import { CreateBatchForm } from '@/features/create-batch/ui/create-batch-form'

export default async function BatchesPage() {
	const batches = await batchApi.getBatches()

	return (
		<div className='p-8'>
			<h1 className='mb-6 text-2xl font-bold text-slate-900'>Партии</h1>
			<div className='mb-8 rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
				<CreateBatchForm />
			</div>
			<ul className='space-y-4'>
				{batches.data.map(batch => (
					<li
						key={batch.id}
						className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
					>
						<p className='text-slate-900'>
							<strong className='text-slate-700'>Материал:</strong>{' '}
							{batch.rawMaterial.name}
						</p>
						<p className='text-slate-900'>
							<strong className='text-slate-700'>Дата производства:</strong>{' '}
							{new Date(batch.productionDate).toLocaleDateString()}
						</p>
						<p className='text-slate-900'>
							<strong className='text-slate-700'>Количество образцов:</strong>{' '}
							{batch.samples.length}
						</p>
						<p className='text-slate-900'>
							<strong className='text-slate-700'>Нарушений:</strong>{' '}
							{batch.samples.flatMap(sample => sample.tests).flatMap(test => test.alerts)
								.length}
						</p>
					</li>
				))}
			</ul>
		</div>
	)
}
