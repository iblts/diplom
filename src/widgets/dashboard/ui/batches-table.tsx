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
							Материал
						</th>

						<th className='w-10 p-2 text-left text-slate-700'>Количество</th>
					</tr>
				</thead>

				<tbody>
					{batches.map(b => (
						<tr key={b.id} className='border-b border-slate-200 last:border-0'>
							<td className='border-r border-slate-200 p-2 text-center text-slate-900'>
								#{b.id}
							</td>

							<td className='border-r border-slate-200 p-2 text-slate-900'>
								{b.rawMaterial.name}
							</td>

							<td className='p-2 text-center text-slate-900'>
								{b.samples.length}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}
