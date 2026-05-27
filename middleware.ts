import { verifyToken } from '@/shared/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
	const token = req.cookies.get('token')?.value

	if (!token && !req.nextUrl.pathname.startsWith('/auth')) {
		return NextResponse.redirect(new URL('/auth/login', req.url))
	}

	try {
		if (token) verifyToken(token)
	} catch {
		return NextResponse.redirect(new URL('/auth/login', req.url))
	}

	return NextResponse.next()
}
