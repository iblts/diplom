'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { SaveIcon } from 'lucide-react'
import { useCallback } from 'react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'

import { fetchApi } from '@/shared/api/fetch-api'
import { Select } from '@/shared/ui/select'
import { getCreateTestDefaultValues } from '../model/data'
import { type CreateTestInput, createTestSchema } from '../model/schema'
import { useTestReferences } from '../model/use-test-references'
import { TestParameterFields } from './test-parameter-fields'

export function CreateTestForm() {
	const form = useForm<CreateTestInput>({
		resolver: zodResolver(createTestSchema),
		defaultValues: getCreateTestDefaultValues(0),
	})
	const { fields, replace } = useFieldArray({
		control: form.control,
		name: 'results',
	})
	const selectedTestType = form.watch('testTypeId')
	const results = form.watch('results')
	const setFormValue = useCallback(
		(field: 'sampleId' | 'testTypeId', value: number) => {
			form.setValue(field, value)
		},
		[form]
	)
	const references = useTestReferences({
		selectedTestType,
		setFormValue,
		replaceResults: replace,
	})

	const onSubmit = async (data: CreateTestInput) => {
		await fetchApi('/api/tests', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		})
		form.reset(getCreateTestDefaultValues(form.getValues('sampleId') ?? 0))
		replace([])
	}

	return (
		<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
			<Select
				className='w-full block'
				options={references.categoryOptions}
				placeholder='Тип'
				value={references.selectedCategory}
				onChange={value => references.setSelectedCategory(Number(value))}
			/>
			<Select
				className='w-full block'
				options={references.materialOptions}
				placeholder='Тип материала'
				value={references.selectedMaterialType}
				onChange={value => references.setSelectedMaterialType(Number(value))}
			/>
			<Controller
				control={form.control}
				name='sampleId'
				render={({ field }) => (
					<Select
						className='w-full block'
						options={references.sampleOptions}
						placeholder='Образец'
						value={field.value || undefined}
						onChange={value => field.onChange(Number(value))}
					/>
				)}
			/>
			<Controller
				control={form.control}
				name='testTypeId'
				render={({ field }) => (
					<Select
						className='w-full block'
						options={references.testTypeOptions}
						placeholder='Тип испытания'
						value={field.value || undefined}
						onChange={value => field.onChange(Number(value))}
						isLoading={references.isParametersLoading}
					/>
				)}
			/>

			<TestParameterFields
				control={form.control}
				fields={fields}
				parameters={references.parameters}
				results={results}
			/>

			<button
				type='submit'
				disabled={form.formState.isSubmitting}
				className='inline-flex cursor-pointer items-center gap-2 rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400'
			>
				<SaveIcon size={18} />
				{form.formState.isSubmitting ? 'Сохранение...' : 'Сохранить испытание'}
			</button>
		</form>
	)
}
