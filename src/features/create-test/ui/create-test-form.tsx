'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import type { ApiResponse } from '@/shared/api/response'
import { useDebounced } from '@/shared/hooks/useDebounced'
import type { Option } from '@/shared/types/props'
import { Select } from '@/shared/ui/select'
import type { ProductType } from '@prisma/client'
import { useState } from 'react'
import { type CreateTestInput, createTestSchema } from '../model/schema'

export function CreateTestForm() {
	const form = useForm<CreateTestInput>({
		resolver: zodResolver(createTestSchema),
	})

	const onSubmit = async (data: CreateTestInput) => {
		await fetch('/api/tests', {
			method: 'POST',
			body: JSON.stringify(data),
		})
	}

	const [options, setOptions] = useState<Option[]>([])

	const onSearch = async (query: string) => {
		const response = await fetch(`/api/products?query=${query}`)
		const data = (await response.json()) as ApiResponse<ProductType[]>
		if (!data.success) return
		const newOptions = data.data.map(product => ({
			id: product.id,
			label: product.name,
		}))
		setOptions(newOptions)
	}

	const debouncedOnSearch = useDebounced(onSearch, 300)

	return (
		<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4 max-w-md'>
			<Select options={options} searchable onSearch={debouncedOnSearch} />
			<input
				type='number'
				placeholder='productId'
				{...form.register('productId', { valueAsNumber: true })}
				className='border p-2 w-full focus-visible:outline-blue-500 focus-visible:outline-2 rounded'
			/>

			<input
				type='number'
				placeholder='Прочность'
				{...form.register('strength', { valueAsNumber: true })}
				className='border p-2 w-full focus-visible:outline-blue-500 focus-visible:outline-2 rounded'
			/>

			<input
				type='number'
				placeholder='Вес'
				{...form.register('weight', { valueAsNumber: true })}
				className='border p-2 w-full focus-visible:outline-blue-500 focus-visible:outline-2 rounded'
			/>

			<input
				type='number'
				placeholder='Ширина'
				{...form.register('width', { valueAsNumber: true })}
				className='border p-2 w-full focus-visible:outline-blue-500 focus-visible:outline-2 rounded'
			/>

			<input
				type='number'
				placeholder='Высота'
				{...form.register('height', { valueAsNumber: true })}
				className='border p-2 w-full focus-visible:outline-blue-500 focus-visible:outline-2 rounded'
			/>

			<input
				type='number'
				placeholder='Глубина'
				{...form.register('depth', { valueAsNumber: true })}
				className='border p-2 w-full focus-visible:outline-blue-500 focus-visible:outline-2 rounded'
			/>

			<button
				type='submit'
				className='bg-blue-500 text-white px-4 py-2 rounded'
			>
				Добавить тест
			</button>
		</form>
	)
}
