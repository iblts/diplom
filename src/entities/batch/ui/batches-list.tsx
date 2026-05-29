import { GenerateReportButton } from '@/features/generate-report/ui/generate-report-button'

import type { FullBatch } from '@/shared/types/api'

interface Props
	extends React.HTMLAttributes<HTMLUListElement> {
	batches: FullBatch[]
}

export const BatchesList = ({
	batches,
	...props
}: Props) => {
	return (
		<ul className='space-y-4' {...props}>
			{batches.map(batch => (
				<li
					key={batch.id}
					className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
				>
					<p className='text-slate-900'>
						<strong className='text-slate-700'>
							Материал:
						</strong>{' '}
						{batch.rawMaterial.name}
					</p>

					<p className='text-slate-900'>
						<strong className='text-slate-700'>
							Дата производства:
						</strong>{' '}
						{new Date(
							batch.productionDate
						).toLocaleDateString()}
					</p>

					<p className='text-slate-900'>
						<strong className='text-slate-700'>
							Количество образцов:
						</strong>{' '}
						{batch.samples?.length ?? 0}
					</p>

					<p className='text-slate-900'>
						<strong className='text-slate-700'>
							Нарушений:
						</strong>{' '}
						{
							batch.samples
								?.flatMap(sample => sample.tests)
								.flatMap(test => test.alerts).length ?? 0
						}
					</p>

					<div className='mt-4'>
						<GenerateReportButton batchId={batch.id} />
					</div>
				</li>
			))}
		</ul>
	)
}