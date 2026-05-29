import { CreateTestForm } from '@/features/create-test/ui/create-test-form'

export default function Page() {
	return (
		<div className='p-8'>
			<h1 className='mb-6 text-2xl font-bold text-slate-900'>
				Новое лабораторное испытание
			</h1>

			<div className='max-w-2xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm'>
				<CreateTestForm />
			</div>
		</div>
	)
}
