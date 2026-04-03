export class ApiError extends Error {
	status: number

	constructor(message: string, status = 400) {
		super(message)
		this.status = status
	}
}

export class NotFoundError extends ApiError {
	constructor(message = 'Not found') {
		super(message, 404)
	}
}

export class ValidationError extends ApiError {
	constructor(message = 'Invalid data') {
		super(message, 400)
	}
}
