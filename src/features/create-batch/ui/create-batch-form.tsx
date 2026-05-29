'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { PackagePlusIcon } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'

import { fetchApi } from '@/shared/api/fetch-api'
import type { Option } from '@/shared/types/props'
import { Select } from '@/shared/ui/select'
import { useEffect, useMemo, useState } from 'react'
import { type CreateBatchInput, createBatchSchema } from '../model/schema'
import type { FullBatch } from '@/shared/types/api'
import type { Dispatch, SetStateAction } from 'react'

interface Props {
	batches: FullBatch[]
	setBatches: Dispatch<SetStateAction<FullBatch[]>>
}

export function CreateBatchForm({
	batches,
	setBatches,
}: Props) {
	const [rawMaterials, setRawMaterials] = useState<{ id: number; name: string }[]>([])
	const form = useForm<CreateBatchInput>({
		resolver: zodResolver(createBatchSchema),
	})

	useEffect(() => {
		void fetchApi<{ id: number; name: string }[]>('/api/raw-materials').then(
			setRawMaterials
		)
	}, [])

	const rawMaterialOptions: Option[] = useMemo(
		() => rawMaterials.map(item => ({ id: item.id, label: item.name })),
		[rawMaterials]
	)

	const onSubmit = async (data: CreateBatchInput) => {
		const createdBatch = await fetchApi<FullBatch>('/api/batches', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		})

		setBatches(prev => [createdBatch, ...prev])
		
		form.reset()
	}

	return (
		<form onSubmit={form.handleSubmit(onSubmit)} className='w-full space-y-4'>
			<Controller
				control={form.control}
				name='rawMaterialId'
				render={({ field }) => (
					<Select
						className='w-full'
						options={rawMaterialOptions}
						placeholder='Сырье'
						value={field.value || undefined}
						onChange={value => field.onChange(Number(value))}
					/>
				)}
			/>

			<input
				placeholder='Дата производства'
				type='date'
				{...form.register('productionDate')}
				className='w-full rounded border border-slate-300 bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
			/>

			<button
				type='submit'
				className='inline-flex cursor-pointer items-center gap-2 rounded bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700'
			>
				<PackagePlusIcon size={18} />
				Создать партию
			</button>
		</form>
	)
}
