'use client';

import { useClickOutside } from '@/shared/hooks/useClickOutside';
import { ChevronDownIcon } from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface SelectProps<T extends string | number>
	extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
	options: { id: T; label: string; }[];
	defaultValue?: T;
	value?: T;
	placeholder?: string;
	onSearch?: (query: string) => void;
	searchable?: boolean;
	onChange?: (value: T) => void;
	isLoading?: boolean;
}

export const Select = <T extends string | number>({
	options,
	defaultValue,
	value,
	placeholder,
	onSearch,
	searchable,
	onChange,
	className,
	isLoading,
	...props
}: SelectProps<T>) => {
	const [isOpen, setIsOpen] = useState(false);
	const [isSearch, setIsSearch] = useState(false);
	const [selectedOption, setSelectedOption] = useState<T | undefined>(
		value ?? defaultValue
	);
	const [width, setWidth] = useState(100);

	const ref = useRef<HTMLDivElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const callback = useCallback(() => setIsOpen(false), []);
	useClickOutside(ref, callback);

	const optionsMap = useMemo(() => {
		const map = new Map<T, string>();
		options.forEach(option => map.set(option.id, option.label));
		return map;
	}, [options]);

	useEffect(() => {
		setSelectedOption(value ?? defaultValue);
	}, [defaultValue, value]);

	useEffect(() => {
		let maxWidth = 0;
		if (listRef.current) {
			maxWidth = Math.max(listRef.current.scrollWidth, maxWidth);
		}
		if (ref.current) {
			maxWidth = Math.max(ref.current.scrollWidth, maxWidth);
		}
		setWidth(maxWidth);

		const handleBlur = (event: FocusEvent) => {
			if (event.relatedTarget === null) {
				setIsOpen(false);
				setIsSearch(false);
				return;
			}
			if (!listRef.current?.contains(event.relatedTarget as Node)) {
				setIsOpen(false);
			}
		};

		listRef.current?.querySelectorAll('button').forEach(button => {
			button.addEventListener('blur', handleBlur);
		});
	}, []);

	const handleClickOption = (optionId: T) => {
		setSelectedOption(optionId);
		onChange?.(optionId);
		setIsOpen(false);
		setIsSearch(false);
	};

	return (
		<div
			className={`relative inline-block ${className ?? ''}`}
			style={{
				minWidth: `${width}px`,
			}}
			ref={ref}
			{...props}
		>
			{isSearch ? (
				<div className='relative flex w-full cursor-pointer items-center justify-between gap-2 rounded border border-slate-300 bg-white text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'>
					<input
						type='text'
						placeholder={placeholder ?? 'Выберите значение'}
						className='flex w-full cursor-pointer items-center justify-between gap-2 rounded bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
						onClick={() => setIsOpen(true)}
						onChange={e => onSearch?.(e.target.value)}
						autoFocus
						onBlur={() => setIsSearch(false)}
					/>
					<ChevronDownIcon
						width={20}
						height={20}
						className={`${isOpen ? 'scale-y-[-1]' : ''
							} flex items-center transition-transform duration-200 justify-center absolute right-2 top-1/2 -translate-y-1/2`}
						onClick={() => setIsOpen(prev => !prev)}
					/>
				</div>
			) : (
				<button
					className='flex w-full cursor-pointer items-center justify-between gap-2 rounded border border-slate-300 bg-white p-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500'
					onClick={() => {
						if (searchable) {
							setIsSearch(true);
							setIsOpen(true);
							return;
						}
						setIsOpen(prev => !prev);
					}}
					type='button'
				>
					{selectedOption ? (
						<span>{optionsMap.get(selectedOption)}</span>
					) : (
						<span>{placeholder ?? 'Выберите значение'}</span>
					)}
					<ChevronDownIcon
						width={20}
						height={20}
						className={`${isOpen ? 'scale-y-[-1]' : ''
							} flex items-center transition-transform duration-200 justify-center`}
					/>
				</button>
			)}

			<ul
				className='absolute top-full z-10 mt-1 flex max-h-0 w-full flex-col overflow-hidden rounded border border-slate-200 bg-white p-1 text-slate-900 shadow-md transition-all duration-200'
				style={{
					maxHeight: isOpen ? '1000px' : '0',
					opacity: isOpen ? 1 : 0,
					padding: isOpen ? 4 : 0,
					marginTop: isOpen ? 4 : 0,
				}}
				ref={listRef}
			>
				{options.length === 0 && (
					<li className='px-2 py-1 text-slate-500'>
						{isLoading ? 'Загрузка...' : searchable ? 'Нет результатов' : 'Нет значений'}
					</li>
				)}
				{options.map(option => (
					<li key={option.id} className=''>
						<button
							tabIndex={!isOpen ? -1 : undefined}
							className='w-full cursor-pointer rounded px-2 py-1 text-left hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-500'
							onClick={() => handleClickOption(option.id)}
							type='button'
						>
							{option.label}
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};
