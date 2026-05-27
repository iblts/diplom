import { prisma } from '@/shared/prisma/client'

export async function GET() {
	const alerts = await prisma.alert.findMany({
		include: {
			test: {
				include: {
					sample: {
						include: {
							batch: {
								include: {
									rawMaterial: true,
								},
							},
						},
					},
				},
			},
			severity: true,
		},
		orderBy: {
			createdAt: 'desc',
		},
	})

	return Response.json(alerts)
}
