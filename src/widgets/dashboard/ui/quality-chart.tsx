'use client'

import {
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts'
import type { ChartData } from 'recharts/types/state/chartDataSlice'

export function QualityChart({ data }: { data: ChartData }) {
	return (
		<div className='h-80 border rounded p-4 pb-6'>
			<h3 className='mb-4 font-semibold'>График качества</h3>

			<ResponsiveContainer width='100%' height='90%'>
				<LineChart data={data}>
					<XAxis dataKey='date' />

					<YAxis />

					<Tooltip
						contentStyle={{
							borderRadius: '8px',
							borderColor: '#e5e7eb',
							backgroundColor: '#f9fafb',
							color: '#111827',
							boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
							padding: '8px',
							fontSize: '14px',
							fontFamily: 'Inter, sans-serif',
						}}
					/>

					<Line type='monotone' dataKey='successRate' stroke='#22c55e' />
				</LineChart>
			</ResponsiveContainer>
		</div>
	)
}
