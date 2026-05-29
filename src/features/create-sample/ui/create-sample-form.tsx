'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { BeakerIcon } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { fetchApi } from '@/shared/api/fetch-api'
import type {
	FullBatch,
	MaterialCategory,
	MaterialType,
} from '@/shared/types/api'
import { Select } from '@/shared/ui/select'
import type { Dispatch, SetStateAction } from 'react'
import { type CreateSampleInput, createSampleFormSchema } from '../model/schema'

interface Props {
	batches: FullBatch[]
	setBatches: Dispatch<SetStateAction<FullBatch[]>>
}

export function CreateSampleForm({ batches, setBatches }: Props) {
	const [categories, setCategories] = useState<MaterialCategory[]>([])
	const [materialTypes, setMaterialTypes] = useState<MaterialType[]>([])
	const [categoryId, setCategoryId] = useState<number>()
	const form = useForm<CreateSampleInput>({
		resolver: zodResolver(createSampleFormSchema),
		defaultValues: { batchId: 0, materialTypeId: 0, name: '' },
	})

	useEffect(() => {
		void fetchApi<MaterialCategory[]>('/api/material-categories').then(
			setCategories
		)
	}, [])

	useEffect(() => {
		if (!categoryId) return
		void fetchApi<MaterialType[]>(
			`/api/material-types?categoryId=${categoryId}`
		).then(items => {
			setMaterialTypes(items)
			form.setValue('materialTypeId', 0)
		})
	}, [categoryId, form])

	const batchOptions = useMemo(
		() =>
			batches.map(batch => ({
				id: batch.id,
				label: `#${batch.id} · ${batch.rawMaterial.name} · ${new Date(
					batch.productionDate
				).toLocaleDateString()}`,
			})),
		[batches]
	)

	const categoryOptions = categories.map(item => ({
		id: item.id,
		label: item.name,
	}))
	const materialOptions = materialTypes.map(item => ({
		id: item.id,
		label: item.name,
	}))

	const onSubmit = async (data: CreateSampleInput) => {
		const updatedBatch = await fetchApi<FullBatch>('/api/samples', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		})

		setBatches(prev =>
			prev.map(batch => (batch.id === updatedBatch.id ? updatedBatch : batch))
		)

		form.reset({
			batchId: 0,
			materialTypeId: 0,
			name: '',
		})
	}

	return (
		<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
			<input
				placeholder='Название образца'
				{...form.register('name')}
				className='w-full rounded border border-slate-300 bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
			/>
			<Controller
				control={form.control}
				name='batchId'
				render={({ field }) => (
					<Select
						className='w-full block'
						options={batchOptions}
						placeholder='Партия'
						value={field.value || undefined}
						onChange={value => field.onChange(Number(value))}
					/>
				)}
			/>
			<Select
				className='w-full block'
				options={categoryOptions}
				placeholder='Направление'
				value={categoryId}
				onChange={value => setCategoryId(Number(value))}
			/>
			<Controller
				control={form.control}
				name='materialTypeId'
				render={({ field }) => (
					<Select
						className='w-full block'
						options={materialOptions}
						placeholder='Тип материала'
						value={field.value || undefined}
						onChange={value => field.onChange(Number(value))}
					/>
				)}
			/>
			<button
				disabled={form.formState.isSubmitting}
				type='submit'
				className='flex cursor-pointer items-center gap-2 rounded bg-slate-900 px-4 py-2 text-white transition-colors hover:bg-slate-700'
			>
				<BeakerIcon size={18} />
				{form.formState.isSubmitting ? 'Создание...' : 'Создать образец'}
			</button>
		</form>
	)
}
