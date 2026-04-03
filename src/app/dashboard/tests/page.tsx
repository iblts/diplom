import { CreateTestForm } from '@/features/create-test/ui/create-test-form'

export default function Page() {
	return (
		<div className='p-10'>
			<h1 className='text-2xl font-bold mb-6'>Добавить тест качества</h1>

			<CreateTestForm />
		</div>
	)
}
