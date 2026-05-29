'use client'

import { authApi } from '@/shared/api/authApi'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

interface FormData {
	email: string
	password: string
	name: string
}

export default function RegisterPage() {
	const { register, handleSubmit } = useForm<FormData>()
	const router = useRouter()

	const onSubmit = async (data: FormData) => {
		try {
			await authApi.register(data)
			router.push('/')
		} catch {
			alert('Ошибка входа')
		}
	}

	return (
		<div className='flex flex-col items-center gap-4 px-4 pt-12'>
			<div className='w-full max-w-sm rounded-lg border border-slate-200 bg-white p-8 shadow-sm'>
				<h1 className='mb-6 text-center text-2xl font-bold text-slate-900'>
					Регистрация
				</h1>

				<form
					onSubmit={handleSubmit(onSubmit)}
					className='flex flex-col gap-4'
				>
					<input
						{...register('name')}
						placeholder='Имя пользователя'
						className='w-full rounded border border-slate-300 bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
					/>
					<input
						{...register('email')}
						placeholder='Email'
						className='w-full rounded border border-slate-300 bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
					/>
					<input
						{...register('password')}
						type='password'
						placeholder='Пароль'
						className='w-full rounded border border-slate-300 bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
					/>

					<button
						type='submit'
						className='cursor-pointer rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700'
					>
						Зарегистрироваться
					</button>
				</form>
			</div>
		</div>
	)
}
