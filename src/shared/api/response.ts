import { NextResponse } from 'next/server'

export type ApiSuccess<T> = {
	success: true
	data: T
}

export type ApiError = {
	success: false
	error: string
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

export function ok<T>(data: T): NextResponse<ApiSuccess<T>> {
	return NextResponse.json({
		success: true,
		data,
	})
}

export function fail(message: string, status = 400): NextResponse<ApiError> {
	return NextResponse.json(
		{
			success: false,
			error: message,
		},
		{ status }
	)
}
