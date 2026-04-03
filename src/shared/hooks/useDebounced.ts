import { useRef } from 'react'

export const useDebounced = <T>(
	callback: (...args: T[]) => void,
	delay: number
) => {
	const timeoutRef = useRef<NodeJS.Timeout | null>(null)

	const debouncedCallback = (...args: T[]) => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current)
		}

		timeoutRef.current = setTimeout(() => {
			callback(...args)
		}, delay)

		return () => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current)
			}
		}
	}

	return debouncedCallback
}
