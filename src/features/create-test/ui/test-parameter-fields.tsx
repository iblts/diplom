'use client'

import {
	formatNormative,
	isValueWithinNormative,
} from '@/shared/lib/normative'
import type { TestParameterWithNormative } from '@/shared/types/api'
import type { Control, FieldArrayWithId } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import type { CreateTestInput } from '../model/schema'

type Props = {
	control: Control<CreateTestInput>
	fields: FieldArrayWithId<CreateTestInput, 'results', 'id'>[]
	parameters: TestParameterWithNormative[]
	results: CreateTestInput['results']
}

export function TestParameterFields({
	control,
	fields,
	parameters,
	results,
}: Props) {
	if (!fields.length) {
		return (
			<p className='rounded border border-dashed border-slate-300 p-3 text-sm text-slate-500'>
				Параметры появятся после выбора типа испытания.
			</p>
		)
	}

	return (
		<div className='space-y-3'>
			{fields.map((field, index) => {
				const parameter = parameters[index]
				const value = results[index]?.value ?? 0
				const isPassed = isValueWithinNormative(value, parameter?.normative)

				return (
					<div
						key={field.id}
						className='space-y-2 rounded border border-slate-200 p-3'
					>
						<div className='flex items-start justify-between gap-3'>
							<div>
								<p className='font-medium text-slate-900'>{parameter?.name}</p>
								<p className='text-sm text-slate-500'>
									Ед.: {parameter?.unit.symbol} · Норма:{' '}
									{formatNormative(parameter?.normative)}
								</p>
							</div>
							<span
								className={`rounded px-2 py-1 text-xs font-medium ${
									isPassed
										? 'bg-green-50 text-green-700'
										: 'bg-red-50 text-red-700'
								}`}
							>
								{isPassed ? 'Соответствует' : 'Отклонение'}
							</span>
						</div>
						<Controller
							control={control}
							name={`results.${index}.value`}
							render={({ field: resultField }) => (
								<input
									type='number'
									step='any'
									value={resultField.value}
									onChange={event =>
										resultField.onChange(Number(event.target.value))
									}
									className='w-full rounded border border-slate-300 bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
								/>
							)}
						/>
					</div>
				)
			})}
		</div>
	)
}
