import { prisma } from '@/shared/prisma/client'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
	const { name } = await req.json()

	const type = await prisma.productType.create({
		data: { name },
	})

	return NextResponse.json(type)
}

export async function GET() {
	const types = await prisma.productType.findMany()

	return Response.json(types)
}
