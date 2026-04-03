'use client'

import type { FullBatch } from '@/shared/types/api'

export function BatchesTable({ batches }: { batches: FullBatch[] }) {
	return (
		<table className='w-full border'>
			<thead>
				<tr className='border-b'>
					<th className='p-2 border w-10'>Партия</th>

					<th className='p-2 border'>Материал</th>

					<th className='p-2 border w-10'>Количество</th>
				</tr>
			</thead>

			<tbody>
				{batches.map(b => (
					<tr key={b.id} className='border'>
						<td className='p-2 border text-center'>#{b.id}</td>

						<td className='p-2 border'>{b.rawMaterial}</td>

						<td className='p-2 border text-center'>{b.products.length}</td>
					</tr>
				))}
			</tbody>
		</table>
	)
}
