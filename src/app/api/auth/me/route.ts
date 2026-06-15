import { verifyToken } from '@/shared/lib/auth'
import { prisma } from '@/shared/prisma/client'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
	const token = (await cookies()).get('token')?.value

	if (!token) {
		return NextResponse.json({ user: null })
	}

	try {
		const data = await verifyToken(token)

		const user = await prisma.user.findUnique({
			where: { id: data.userId },
			select: {
				id: true,
				email: true,
				name: true,
				role: {
					select: {
						name: true,
					},
				},
			},
		})

		return NextResponse.json({ user })
	} catch {
		return NextResponse.json({ user: null })
	}
}
