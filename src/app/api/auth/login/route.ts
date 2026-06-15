import { signToken } from '@/shared/lib/auth'
import { comparePassword } from '@/shared/lib/hash'
import { prisma } from '@/shared/prisma/client'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
	const { email, password } = await req.json()

	const user = await prisma.user.findUnique({
		where: { email },
		include: {
			role: true,
		},
	})

	if (!user) {
		return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
	}

	const isValid = await comparePassword(password, user.password)

	if (!isValid) {
		return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
	}

	const token = await signToken({
		userId: user.id,
		role: user.role.name,
	})

	const res = NextResponse.json({ ok: true })

	res.cookies.set('token', token, {
		httpOnly: false,
		secure: false,
		path: '/',
	})

	return res
}
