'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useFieldArray, useForm } from 'react-hook-form'

import type { ApiResponse } from '@/shared/api/response'
import type { Option } from '@/shared/types/props'
import { Select } from '@/shared/ui/select'
import { useEffect, useMemo, useState } from 'react'
import { CREATE_TEST_DEFAULT_VALUES } from '../model/data'
import { type CreateTestInput, createTestSchema } from '../model/schema'

type MaterialCategoryDto = { id: number; name: string }
type MaterialTypeDto = { id: number; name: string; categoryId: number }
type SampleDto = { id: number; name: string; materialTypeId: number }
type TestTypeDto = { id: number; name: string }
type TestParameterDto = {
	id: number
	name: string
	unit: { symbol: string }
	normative: { minValue: number | null; maxValue: number | null } | null
}

export function CreateTestForm() {
	const { handleSubmit, reset, control, setValue, watch } = useForm<CreateTestInput>({
		resolver: zodResolver(createTestSchema),
		defaultValues: CREATE_TEST_DEFAULT_VALUES,
	})
	const { fields, replace } = useFieldArray({ control, name: 'results' })
	const [categories, setCategories] = useState<MaterialCategoryDto[]>([])
	const [materialTypes, setMaterialTypes] = useState<MaterialTypeDto[]>([])
	const [samples, setSamples] = useState<SampleDto[]>([])
	const [testTypes, setTestTypes] = useState<TestTypeDto[]>([])
	const [parameters, setParameters] = useState<TestParameterDto[]>([])
	const [selectedCategory, setSelectedCategory] = useState<number>()
	const [selectedMaterialType, setSelectedMaterialType] = useState<number>()
	const selectedTestType = watch('testTypeId')

	const onSubmit = async (data: CreateTestInput) => {
		await fetch('/api/tests', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data),
		})
		reset(CREATE_TEST_DEFAULT_VALUES)
		replace([])
	}

	useEffect(() => {
		const load = async () => {
			const [categoriesRes, samplesRes] = await Promise.all([
				fetch('/api/material-categories'),
				fetch('/api/samples'),
			])
			const categoriesJson =
				(await categoriesRes.json()) as ApiResponse<MaterialCategoryDto[]>
			const samplesJson = (await samplesRes.json()) as ApiResponse<SampleDto[]>
			if (categoriesJson.success) setCategories(categoriesJson.data)
			if (samplesJson.success) setSamples(samplesJson.data)
		}
		void load()
	}, [])

	useEffect(() => {
		if (!selectedCategory) return
		void fetch(`/api/material-types?categoryId=${selectedCategory}`)
			.then(res => res.json() as Promise<ApiResponse<MaterialTypeDto[]>>)
			.then(json => {
				if (json.success) setMaterialTypes(json.data)
			})
		setSelectedMaterialType(undefined)
		setValue('sampleId', 0)
		setValue('testTypeId', 0)
	}, [selectedCategory, setValue])

	useEffect(() => {
		if (!selectedMaterialType) return
		void fetch(`/api/test-types?materialTypeId=${selectedMaterialType}`)
			.then(res => res.json() as Promise<ApiResponse<TestTypeDto[]>>)
			.then(json => {
				if (json.success) setTestTypes(json.data)
			})
		setValue('sampleId', 0)
		setValue('testTypeId', 0)
	}, [selectedMaterialType, setValue])

	useEffect(() => {
		if (!selectedTestType) return
		void fetch(`/api/test-parameters?testTypeId=${selectedTestType}`)
			.then(res => res.json() as Promise<ApiResponse<TestParameterDto[]>>)
			.then(json => {
				if (!json.success) return
				setParameters(json.data)
				replace(
					json.data.map(parameter => ({
						parameterId: parameter.id,
						value: 0,
					}))
				)
			})
	}, [replace, selectedTestType])

	const categoryOptions: Option[] = useMemo(
		() => categories.map(item => ({ id: item.id, label: item.name })),
		[categories]
	)
	const materialOptions: Option[] = useMemo(
		() => materialTypes.map(item => ({ id: item.id, label: item.name })),
		[materialTypes]
	)
	const sampleOptions: Option[] = useMemo(
		() =>
			samples
				.filter(item => item.materialTypeId === selectedMaterialType)
				.map(item => ({ id: item.id, label: item.name })),
		[samples, selectedMaterialType]
	)
	const testTypeOptions: Option[] = useMemo(
		() => testTypes.map(item => ({ id: item.id, label: item.name })),
		[testTypes]
	)

	return (
		<form onSubmit={handleSubmit(onSubmit)} className='space-y-4 max-w-md'>
			<Controller
				control={control}
				name='sampleId'
				render={({ field }) => (
					<Select
						options={categoryOptions}
						placeholder='Категория материала'
						onChange={value => setSelectedCategory(Number(value))}
					/>
				)}
			/>
			<Select
				options={materialOptions}
				placeholder='Тип материала'
				onChange={value => setSelectedMaterialType(Number(value))}
			/>
			<Controller
				control={control}
				name='sampleId'
				render={({ field }) => (
					<Select
						options={sampleOptions}
						placeholder='Образец'
						defaultValue={field.value || undefined}
						onChange={value => field.onChange(Number(value))}
					/>
				)}
			/>
			<Controller
				control={control}
				name='testTypeId'
				render={({ field }) => (
					<Select
						options={testTypeOptions}
						placeholder='Тип испытания'
						defaultValue={field.value || undefined}
						onChange={value => field.onChange(Number(value))}
					/>
				)}
			/>
			{fields.map((field, index) => (
				<div key={field.id} className='space-y-1 rounded border border-slate-200 p-3'>
					<p className='text-sm text-slate-600'>
						{parameters[index]?.name} ({parameters[index]?.unit.symbol}) | Норма:{' '}
						{parameters[index]?.normative?.minValue ?? '-∞'}..{parameters[index]?.normative?.maxValue ?? '+∞'}
					</p>
					<Controller
						control={control}
						name={`results.${index}.value`}
						render={({ field: resultField }) => (
							<input
								type='number'
								value={resultField.value}
								onChange={event => resultField.onChange(Number(event.target.value))}
								className='w-full rounded border border-slate-300 bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
							/>
						)}
					/>
				</div>
			))}

			<button
				type='submit'
				className='cursor-pointer rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700'
			>
				Сохранить испытание
			</button>
		</form>
	)
}
