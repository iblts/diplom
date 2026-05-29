'use client'

import { fetchApi } from '@/shared/api/fetch-api'
import type {
	MaterialCategory,
	MaterialType,
	Sample,
	TestParameterWithNormative,
	TestTypeWithGost,
} from '@/shared/types/api'
import { useEffect, useMemo, useState } from 'react'
import type { CreateTestInput } from './schema'

type SetFormValue = (field: 'sampleId' | 'testTypeId', value: number) => void
type ReplaceResults = (results: CreateTestInput['results']) => void
type TestTypeOption = Pick<TestTypeWithGost, 'id' | 'name'>

export function useTestReferences({
	selectedTestType,
	setFormValue,
	replaceResults,
}: {
	selectedTestType: number
	setFormValue: SetFormValue
	replaceResults: ReplaceResults
}) {
	const [categories, setCategories] = useState<MaterialCategory[]>([])
	const [materialTypes, setMaterialTypes] = useState<MaterialType[]>([])
	const [samples, setSamples] = useState<Sample[]>([])
	const [testTypes, setTestTypes] = useState<TestTypeOption[]>([])
	const [parameters, setParameters] = useState<TestParameterWithNormative[]>([])
	const [selectedCategory, setSelectedCategory] = useState<number>()
	const [selectedMaterialType, setSelectedMaterialType] = useState<number>()
	const [isParametersLoading, setParametersLoading] = useState(false)

	useEffect(() => {
		const load = async () => {
			const categoryItems = await fetchApi<MaterialCategory[]>(
				'/api/material-categories',
				{
					next: { revalidate: 60 },
				}
			)
			setCategories(categoryItems)
		}

		void load()
	}, [])

	useEffect(() => {
		if (!selectedCategory) return
		void fetchApi<MaterialType[]>(
			`/api/material-types?categoryId=${selectedCategory}`,
			{
				next: { revalidate: 60 },
			}
		).then(setMaterialTypes)
		setSelectedMaterialType(undefined)
		setTestTypes([])
		setParameters([])
		replaceResults([])
		setFormValue('sampleId', 0)
		setFormValue('testTypeId', 0)
	}, [replaceResults, selectedCategory, setFormValue])

	useEffect(() => {
		if (!selectedMaterialType) return
		const load = async () => {
			const [testTypeItems, sampleItems] = await Promise.all([
				fetchApi<TestTypeOption[]>(
					`/api/test-types?materialTypeId=${selectedMaterialType}`,
					{
						next: { revalidate: 60 },
					}
				),
				fetchApi<Sample[]>(
					`/api/samples?materialTypeId=${selectedMaterialType}`,
					{
						next: { revalidate: 60 },
					}
				),
			])
			setTestTypes(testTypeItems)
			setSamples(sampleItems)
		}
		void load()
		setParameters([])
		replaceResults([])
		setFormValue('sampleId', 0)
		setFormValue('testTypeId', 0)
	}, [replaceResults, selectedMaterialType, setFormValue])

	useEffect(() => {
		if (!selectedTestType) return
		setParametersLoading(true)
		void fetchApi<TestParameterWithNormative[]>(
			`/api/test-parameters?testTypeId=${selectedTestType}`,
			{
				next: { revalidate: 60 },
			}
		)
			.then(items => {
				setParameters(items)
				replaceResults(
					items.map(parameter => ({
						parameterId: parameter.id,
						value: 0,
					}))
				)
			})
			.finally(() => setParametersLoading(false))
	}, [replaceResults, selectedTestType])

	const sampleOptions = useMemo(
		() => samples.map(item => ({ id: item.id, label: item.name })),
		[samples]
	)

	return {
		categoryOptions: categories.map(item => ({
			id: item.id,
			label: item.name,
		})),
		materialOptions: materialTypes.map(item => ({
			id: item.id,
			label: item.name,
		})),
		sampleOptions,
		testTypeOptions: testTypes.map(item => ({ id: item.id, label: item.name })),
		parameters,
		selectedCategory,
		selectedMaterialType,
		setSelectedCategory,
		setSelectedMaterialType,
		isParametersLoading,
	}
}
