import { hashPassword } from '@/shared/lib/hash'
import { prisma } from '@/shared/prisma/client'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
	const { email, password, name } = await req.json()

	const existing = await prisma.user.findUnique({
		where: { email },
	})

	if (existing) {
		return NextResponse.json({ error: 'User exists' }, { status: 400 })
	}

	const hashed = await hashPassword(password)
	const clientRole = await prisma.role.findUnique({
		where: { name: 'CLIENT' },
	})
	if (!clientRole) {
		return NextResponse.json(
			{ error: 'Role CLIENT is not configured' },
			{ status: 500 }
		)
	}

	const user = await prisma.user.create({
		data: {
			email,
			name,
			roleId: clientRole.id,
			password: hashed,
		},
	})

	return NextResponse.json({ id: user.id })
}
