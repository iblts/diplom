'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { type CreateBatchInput, createBatchSchema } from '../model/schema'

export function CreateBatchForm() {
	const form = useForm<CreateBatchInput>({
		resolver: zodResolver(createBatchSchema),
	})

	const onSubmit = async (data: CreateBatchInput) => {
		await fetch('/api/batches', {
			method: 'POST',
			body: JSON.stringify(data),
		})

		form.reset()
	}

	return (
		<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4 max-w-md'>
			<input
				placeholder='Сырье'
				{...form.register('rawMaterial')}
				className='border p-2 w-full'
			/>

			<input
				placeholder='Дата производства'
				type='date'
				{...form.register('productionDate')}
				className='border p-2 w-full'
			/>

			<button
				type='submit'
				className='bg-green-600 text-white px-4 py-2 rounded'
			>
				Создать партию
			</button>
		</form>
	)
}
