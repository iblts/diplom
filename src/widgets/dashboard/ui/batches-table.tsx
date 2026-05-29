'use client'

import type { FullBatch } from '@/shared/types/api'

export function BatchesTable({ batches }: { batches: FullBatch[] }) {
	return (
		<div className='overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm'>
			<table className='w-full'>
				<thead className='bg-slate-50'>
					<tr className='border-b border-slate-200'>
						<th className='w-10 border-r border-slate-200 p-2 text-left text-slate-700'>
							Партия
						</th>

						<th className='border-r border-slate-200 p-2 text-left text-slate-700'>
							Сырье
						</th>

						<th className='border-r border-slate-200 p-2 text-left text-slate-700'>
							Тип
						</th>

						<th className='w-10 border-r border-slate-200 p-2 text-left text-slate-700'>
							Испытания
						</th>

						<th className='w-10 p-2 text-left text-slate-700'>Отклонения</th>
					</tr>
				</thead>

				<tbody>
					{batches.map(b => (
						<BatchRow key={b.id} batch={b} />
					))}
				</tbody>
			</table>
		</div>
	)
}

function BatchRow({ batch }: { batch: FullBatch }) {
	const tests = batch.samples.flatMap(sample => sample.tests)
	const alerts = tests.flatMap(test => test.alerts)
	const categories = Array.from(
		new Set(batch.samples.map(sample => sample.materialType.category.name))
	)

	return (
		<tr className='border-b border-slate-200 last:border-0'>
			<td className='border-r border-slate-200 p-2 text-center text-slate-900'>
				#{batch.id}
			</td>
			<td className='border-r border-slate-200 p-2 text-slate-900'>
				{batch.rawMaterial.name}
			</td>
			<td className='border-r border-slate-200 p-2 text-slate-900'>
				{categories.join(', ') || '-'}
			</td>
			<td className='border-r border-slate-200 p-2 text-center text-slate-900'>
				{tests.length}
			</td>
			<td className='p-2 text-center text-red-600'>{alerts.length}</td>
		</tr>
	)
}
