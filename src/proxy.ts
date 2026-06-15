import { verifyToken } from '@/shared/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function proxy(req: NextRequest) {
	const token = req.cookies.get('token')?.value
	const pathname = req.nextUrl.pathname

	if (!token && !pathname.startsWith('/auth')) {
		return NextResponse.redirect(new URL('/auth/login', req.url))
	}

	if (token) {
		try {
			await verifyToken(token)
		} catch (error) {
			console.error('invalid token', error)

			const response = NextResponse.redirect(new URL('/auth/login', req.url))

			response.cookies.delete('token')

			return response
		}
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
