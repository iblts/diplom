'use client'

import { formatNormative } from '@/shared/lib/normative'
import type { ReportSummary } from '@/shared/types/api'

export function ReportPreview({ summary }: { summary: ReportSummary }) {
	return (
		<div className='mt-3 overflow-hidden rounded border border-slate-200'>
			<table className='w-full text-sm'>
				<thead className='bg-slate-50 text-left text-slate-600'>
					<tr>
						<th className='p-2'>Параметр</th>
						<th className='p-2'>ГОСТ</th>
						<th className='p-2'>Норма</th>
						<th className='p-2'>Факт</th>
						<th className='p-2'>Отклонение</th>
						<th className='p-2'>Статус</th>
					</tr>
				</thead>
				<tbody>
					{summary.rows.map((row, index) => (
						<tr key={`${row.parameter}-${index}`} className='border-t border-slate-200'>
							<td className='p-2 text-slate-900'>{row.parameter}</td>
							<td className='p-2 text-slate-600'>{row.gost}</td>
							<td className='p-2 text-slate-600'>
								{formatNormative({
									minValue: row.normative.min,
									maxValue: row.normative.max,
								})}
							</td>
							<td className='p-2 text-slate-900'>
								{row.actual} {row.unit}
							</td>
							<td className='p-2 text-slate-900'>{row.deviation ?? '-'}</td>
							<td className={row.isPassed ? 'p-2 text-green-700' : 'p-2 text-red-700'}>
								{row.isPassed ? 'Соответствует' : 'Не соответствует'}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}
