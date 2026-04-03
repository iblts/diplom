import { prisma } from '@/shared/prisma/client'

export async function POST(req: Request) {
	const data = await req.json()

	const standard = await prisma.standard.create({
		data,
	})

	return Response.json(standard)
}

export async function GET() {
	const standards = await prisma.standard.findMany({
		include: {
			productType: true,
		},
	})

	return Response.json(standards)
}
