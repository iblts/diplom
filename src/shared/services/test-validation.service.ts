import { Standard } from '@prisma/client'

export function validateTest(
	test: {
		strength: number
		weight: number
		width: number
		height: number
		depth: number
	},
	standard: Standard
) {
	const violations: string[] = []

	if (test.strength < standard.minStrength)
		violations.push('Strength below standard')

	if (test.weight > standard.maxWeight)
		violations.push('Weight exceeds standard')

	if (test.width < standard.minWidth || test.width > standard.maxWidth)
		violations.push('Width out of range')

	if (test.height < standard.minHeight || test.height > standard.maxHeight)
		violations.push('Height out of range')

	if (test.depth < standard.minDepth || test.depth > standard.maxDepth)
		violations.push('Depth out of range')

	return violations
}
