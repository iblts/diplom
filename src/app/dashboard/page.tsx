'use client'

import { useDashboard } from '@/entities/dashboard/api/use-dashboard'
import type { FullBatch } from '@/shared/types/api'

import { calcBatchSuccessRate } from '@/shared/lib/calc-success-rate'

import { BatchesTable } from '@/widgets/dashboard/ui/batches-table'
import { KpiCards } from '@/widgets/dashboard/ui/kpi-cards'
import { QualityChart } from '@/widgets/dashboard/ui/quality-chart'

export default function DashboardPage() {
	const { data, isLoading } = useDashboard()

	if (isLoading) return <p>Загрузка...</p>

	const chartData = data.batches.map((b: FullBatch) => ({
		date: new Date(b.productionDate).toLocaleDateString(),
		successRate: calcBatchSuccessRate(b),
	}))

	return (
		<div className='p-10 space-y-10'>
			<h1 className='text-3xl font-bold'>Dashboard</h1>

			<KpiCards
				tests={data.tests}
				alerts={data.alerts}
				successRate={data.successRate}
			/>

			<QualityChart data={chartData} />

			<BatchesTable batches={data.batches} />
		</div>
	)
}
