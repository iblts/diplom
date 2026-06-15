'use client';

import { fetchApi } from '@/shared/api/fetch-api';
import type { GeneratedReport } from '@/shared/types/api';
import { FileTextIcon } from 'lucide-react';
import { useState } from 'react';
import { ReportPreview } from './report-preview';

export function GenerateReportButton({ batchId }: { batchId: number; }) {
	const [report, setReport] = useState<GeneratedReport>();
	const [isLoading, setIsLoading] = useState(false);

	const generateReport = async () => {
		setIsLoading(true);
		try {
			const nextReport = await fetchApi<GeneratedReport>(
				'/api/reports',
				{
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ batchId }),
				}
			);
			console.log('Generated report:', nextReport);
			setReport(nextReport);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div>
			<button
				type='button'
				onClick={generateReport}
				disabled={isLoading}
				className='inline-flex cursor-pointer items-center gap-2 rounded border border-slate-300 px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400'
			>
				<FileTextIcon size={16} />
				{isLoading ? 'Генерация...' : 'Сформировать отчет'}
			</button>
			{report && <ReportPreview summary={report.summary} />}
		</div>
	);
}
