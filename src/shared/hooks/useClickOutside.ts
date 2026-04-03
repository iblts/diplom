import { useEffect } from 'react'

export const useClickOutside = (
	ref: React.RefObject<HTMLElement | null>,
	callback: () => void
) => {
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (ref.current && ref.current.contains(event.target as Node)) {
				return
			}
			callback()
		}

		document.addEventListener('mousedown', handleClickOutside)

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [callback, ref])
}
