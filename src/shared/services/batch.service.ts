import { prisma } from '@/shared/prisma/client'

export async function createBatch(data: {
	rawMaterialId: number
	productionDate: Date
}) {
	return prisma.batch.create({
		data,
		include: {
			rawMaterial: true,
			samples: {
				include: {
					tests: {
						include: {
							testType: {
								include: {
									gost: true,
								},
							},
							results: {
								include: {
									parameter: {
										include: {
											unit: true,
											normative: true,
										},
									},
								},
							},
							alerts: true,
						},
					},
					materialType: {
						include: {
							category: true,
						},
					},
				},
			},
			reports: true,
		},
	})
}

export async function getBatches() {
	return prisma.batch.findMany({
		include: {
			rawMaterial: true,
			samples: {
				include: {
					tests: {
						include: {
							testType: {
								include: {
									gost: true,
								},
							},
							results: {
								include: {
									parameter: {
										include: {
											unit: true,
											normative: true,
										},
									},
								},
							},
							alerts: true,
						},
					},
					materialType: {
						include: {
							category: true,
						},
					},
				},
			},
			reports: true,
		},
		orderBy: {
			createdAt: 'desc',
		},
	})
}

export async function getBatchDetails(batchId: number) {
	return prisma.batch.findUnique({
		where: { id: batchId },
		include: {
			rawMaterial: true,
			samples: {
				include: {
					materialType: {
						include: {
							category: true,
						},
					},
					tests: {
						include: {
							testType: {
								include: {
									gost: true,
								},
							},
							results: {
								include: {
									parameter: {
										include: {
											normative: true,
											unit: true,
										},
									},
								},
							},
							alerts: {
								include: {
									severity: true,
								},
							},
						},
					},
				},
			},
			reports: true,
		},
	})
}
