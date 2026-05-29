import type { ApiResponse } from './response'

export async function fetchApi<T>(
	input: RequestInfo | URL,
	init?: RequestInit
): Promise<T> {
	const response = await fetch(input, init)
	const json = (await response.json()) as ApiResponse<T>

	if (!response.ok || !json.success) {
		const message = json.success
			? `${response.status} ${response.statusText}`
			: json.error

		throw new Error(message)
	}

	return json.data
}
