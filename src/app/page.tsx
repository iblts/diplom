'use client';

import { useDashboard } from '@/entities/dashboard/api/use-dashboard';
import { calcBatchSuccessRate } from '@/shared/lib/calc-success-rate';
import type { FullBatch } from '@/shared/types/api';
import { BatchesTable } from '@/widgets/dashboard/ui/batches-table';
import { KpiCards } from '@/widgets/dashboard/ui/kpi-cards';
import { QualityChart } from '@/widgets/dashboard/ui/quality-chart';

export default function DashboardPage() {
	const { data, isLoading } = useDashboard();

	if (isLoading || !data)
		return <p className='mt-8 text-center text-slate-600'>Загрузка...</p>;

	const chartData = data.batches.map((b: FullBatch) => ({
		date: new Date(b.productionDate).toLocaleDateString(),
		quality: calcBatchSuccessRate(b),
	}));

	return (
		<div className='space-y-10 p-8'>
			<h1 className='text-3xl font-bold text-slate-900'>
				Лабораторная система контроля качества
			</h1>

			<KpiCards
				tests={data.tests}
				alerts={data.alerts}
				successRate={data.successRate}
			/>

			<QualityChart data={chartData} />

			<BatchesTable batches={data.batches} />
		</div>
	);
}
