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
			<div className='p-6 border rounded'>
				<p className='text-gray-500'>Всего тестов</p>

				<p className='text-3xl font-bold'>{tests}</p>
			</div>

			<div className='p-6 border rounded'>
				<p className='text-gray-500'>Нарушений</p>

				<p className='text-3xl font-bold text-red-500'>{alerts}</p>
			</div>

			<div className='p-6 border rounded'>
				<p className='text-gray-500'>Успешных</p>

				<p className='text-3xl font-bold text-green-600'>
					{successRate.toFixed(1)}%
				</p>
			</div>
		</div>
	)
}
