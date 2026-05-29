'use client'

export function KpiCards({
	tests,
	alerts,
	successRate,
}: {
	tests: number
	alerts: number
	successRate: number
}) {
	return (
		<div className='grid grid-cols-3 gap-6'>
			<div className='rounded-lg border border-slate-200 bg-white p-6 shadow-sm'>
				<p className='text-slate-500'>Всего испытаний</p>

				<p className='text-3xl font-bold text-slate-900'>{tests}</p>
			</div>

			<div className='rounded-lg border border-slate-200 bg-white p-6 shadow-sm'>
				<p className='text-slate-500'>Отклонений</p>

				<p className='text-3xl font-bold text-red-600'>{alerts}</p>
			</div>

			<div className='rounded-lg border border-slate-200 bg-white p-6 shadow-sm'>
				<p className='text-slate-500'>Соответствие</p>

				<p className='text-3xl font-bold text-green-600'>
					{successRate.toFixed(1)}%
				</p>
			</div>
		</div>
	)
}
