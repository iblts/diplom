export const debounce = <T extends unknown[]>(
	callback: (...args: T) => void,
	delay: number = 800
) => {
	let timeout: ReturnType<typeof setTimeout> | undefined = undefined

	return (...args: T) => {
		if (timeout) {
			clearTimeout(timeout)
		}

		timeout = setTimeout(() => callback(...args), delay)
	}
}
