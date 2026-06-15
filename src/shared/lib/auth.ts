import { jwtVerify, SignJWT } from 'jose'

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET)

export const signToken = async (payload: { userId: number; role: string }) => {
	return new SignJWT(payload)
		.setProtectedHeader({
			alg: 'HS256',
		})
		.setIssuedAt()
		.setExpirationTime('7d')
		.sign(JWT_SECRET)
}

export const verifyToken = async (token: string) => {
	const { payload } = await jwtVerify(token, JWT_SECRET)

	return payload as {
		userId: number
		role: string
	}
}
