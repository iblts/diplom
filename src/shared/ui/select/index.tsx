'use client'

import ArrowDown from '@/assets/icons/arrow-down.svg'
import { useClickOutside } from '@/shared/hooks/useClickOutside'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

interface SelectProps<T extends string | number> {
	options: { id: T; label: string }[]
	defaultValue?: T
	placeholder?: string
	onSearch?: (query: string) => void
	searchable?: boolean
}

export const Select = <T extends string | number>({
	options,
	defaultValue,
	placeholder,
	onSearch,
	searchable,
}: SelectProps<T>) => {
	const [isOpen, setIsOpen] = useState(false)
	const [isSearch, setIsSearch] = useState(false)
	const [selectedOption, setSelectedOption] = useState<T | undefined>(
		defaultValue
	)
	const [width, setWidth] = useState(100)

	const ref = useRef<HTMLDivElement>(null)
	const listRef = useRef<HTMLUListElement>(null)
	const callback = useCallback(() => setIsOpen(false), [])
	useClickOutside(ref, callback)

	const optionsMap = useMemo(() => {
		const map = new Map<T, string>()
		options.forEach(option => map.set(option.id, option.label))
		return map
	}, [options])

	useEffect(() => {
		let maxWidth = 0
		if (listRef.current) {
			maxWidth = Math.max(listRef.current.scrollWidth, maxWidth)
		}
		if (ref.current) {
			maxWidth = Math.max(ref.current.scrollWidth, maxWidth)
		}
		setWidth(maxWidth)

		const handleBlur = (event: FocusEvent) => {
			if (event.relatedTarget === null) {
				setIsOpen(false)
				setIsSearch(false)
				return
			}
			if (!listRef.current?.contains(event.relatedTarget as Node)) {
				setIsOpen(false)
			}
		}

		listRef.current?.querySelectorAll('button').forEach(button => {
			button.addEventListener('blur', handleBlur)
		})
	}, [])

	const handleClickOption = (optionId: T) => {
		setSelectedOption(optionId)
		setIsOpen(false)
		setIsSearch(false)
	}

	return (
		<div
			className={`relative inline-block`}
			style={{
				minWidth: `${width}px`,
			}}
			ref={ref}
		>
			{isSearch ? (
				<div className='w-full bg-white text-black rounded cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-blue-500 relative'>
					<input
						type='text'
						placeholder={placeholder ?? 'Выберите опцию'}
						className='w-full px-2 py-1 bg-white text-black rounded cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-blue-500'
						onClick={() => setIsOpen(true)}
						onChange={e => onSearch?.(e.target.value)}
						autoFocus
					/>
					<ArrowDown
						width={20}
						height={20}
						className={`${
							isOpen ? 'scale-y-[-1]' : ''
						} flex items-center transition-transform duration-200 justify-center absolute right-2 top-1/2 -translate-y-1/2`}
						onClick={() => setIsOpen(prev => !prev)}
					/>
				</div>
			) : (
				<button
					className='w-full px-2 py-1 bg-white text-black rounded cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-blue-500'
					onClick={() => {
						if (searchable) {
							setIsSearch(true)
							setIsOpen(true)
							return
						}
						setIsOpen(prev => !prev)
					}}
				>
					{selectedOption ? (
						<span>{optionsMap.get(selectedOption)}</span>
					) : (
						<span>{placeholder ?? 'Выберите опцию'}</span>
					)}
					<ArrowDown
						width={20}
						height={20}
						className={`${
							isOpen ? 'scale-y-[-1]' : ''
						} flex items-center transition-transform duration-200 justify-center`}
					/>
				</button>
			)}

			<ul
				className='flex flex-col absolute top-full p-1 bg-white rounded mt-1 w-full z-10 text-black max-h-0 overflow-hidden transition-all duration-200'
				style={{
					maxHeight: isOpen ? '200px' : '0',
					opacity: isOpen ? 1 : 0,
					padding: isOpen ? 4 : 0,
					marginTop: isOpen ? 4 : 0,
				}}
				ref={listRef}
			>
				{options.length === 0 && (
					<li className='px-2 py-1 text-gray-500'>
						{searchable ? 'Нет результатов' : 'Нет опций'}
					</li>
				)}
				{options.map(option => (
					<li key={option.id} className=''>
						<button
							tabIndex={!isOpen ? -1 : undefined}
							className='w-full text-left px-2 py-1 hover:bg-gray-200 rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500'
							onClick={() => handleClickOption(option.id)}
						>
							{option.label}
						</button>
					</li>
				))}
			</ul>
		</div>
	)
}
