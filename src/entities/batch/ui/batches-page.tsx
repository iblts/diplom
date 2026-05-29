'use client'

import { useState } from 'react'

import { BatchesList } from '@/entities/batch/ui/batches-list'
import { CreateBatchForm } from '@/features/create-batch/ui/create-batch-form'
import { CreateSampleForm } from '@/features/create-sample/ui/create-sample-form'

import type { FullBatch } from '@/shared/types/api'

interface Props {
	initialBatches: FullBatch[]
}

export function BatchesPageClient({ initialBatches }: Props) {
	const [batches, setBatches] = useState(initialBatches)

	return (
		<div className='space-y-8 p-8'>
			<h1 className='text-2xl font-bold text-slate-900'>
				Партии и образцы
			</h1>

			<div className='grid gap-6 lg:grid-cols-2'>
				<section className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
					<h2 className='mb-4 font-semibold text-slate-900'>
						Новая партия
					</h2>

					<CreateBatchForm
						batches={batches}
						setBatches={setBatches}
					/>
				</section>

				<section className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
					<h2 className='mb-4 font-semibold text-slate-900'>
						Новый образец
					</h2>

					<CreateSampleForm
						batches={batches}
						setBatches={setBatches}
					/>
				</section>
			</div>

			<BatchesList batches={batches} />
		</div>
	)
}