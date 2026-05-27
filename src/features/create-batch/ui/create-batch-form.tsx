'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

import type { ApiResponse } from '@/shared/api/response'
import type { Option } from '@/shared/types/props'
import { Select } from '@/shared/ui/select'
import { useEffect, useMemo, useState } from 'react'
import { type CreateBatchInput, createBatchSchema } from '../model/schema'

export function CreateBatchForm() {
	const [rawMaterials, setRawMaterials] = useState<{ id: number; name: string }[]>([])
	const form = useForm<CreateBatchInput>({
		resolver: zodResolver(createBatchSchema),
	})

	useEffect(() => {
		void fetch('/api/raw-materials')
			.then(res => res.json() as Promise<ApiResponse<{ id: number; name: string }[]>>)
			.then(json => {
				if (json.success) setRawMaterials(json.data)
			})
	}, [])

	const rawMaterialOptions: Option[] = useMemo(
		() => rawMaterials.map(item => ({ id: item.id, label: item.name })),
		[rawMaterials]
	)

	const onSubmit = async (data: CreateBatchInput) => {
		await fetch('/api/batches', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		})

		form.reset()
	}

	return (
		<form onSubmit={form.handleSubmit(onSubmit)} className='max-w-md space-y-4'>
			<Controller
				control={form.control}
				name='rawMaterialId'
				render={({ field }) => (
					<Select
						options={rawMaterialOptions}
						placeholder='Сырье'
						defaultValue={field.value || undefined}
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
				className='rounded bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700'
			>
				Создать партию
			</button>
		</form>
	)
}
