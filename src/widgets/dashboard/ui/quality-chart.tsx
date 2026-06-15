'use client';

import {
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';

const axisTick = { fill: '#64748b', fontSize: 12 };
type QualityPoint = { date: string; quality: number; };

export function QualityChart({ data }: { data: QualityPoint[]; }) {
	return (
		<div className='h-80 rounded-lg border border-slate-200 bg-white p-4 pb-6 shadow-sm'>
			<h3 className='mb-4 font-semibold text-slate-900'>
				Соответствие партий нормативам
			</h3>

			<ResponsiveContainer width='100%' height='90%'>
				<LineChart data={data}>
					<XAxis dataKey='date' tick={axisTick} stroke='#cbd5e1' />

					<YAxis tick={axisTick} stroke='#cbd5e1' />

					<Tooltip
						contentStyle={{
							borderRadius: '8px',
							borderColor: '#e2e8f0',
							backgroundColor: '#ffffff',
							color: '#0f172a',
							boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
							padding: '8px',
							fontSize: '14px',
							fontFamily: 'Inter, sans-serif',
						}}
					/>

					<Line type='monotone' dataKey='quality' name='Соответствие, %' stroke='#16a34a' />
				</LineChart>
			</ResponsiveContainer>
		</div>
	);
}
