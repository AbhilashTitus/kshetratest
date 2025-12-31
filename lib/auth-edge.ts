import { SignJWT, jwtVerify } from 'jose';
import { UserRole } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET!;
if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
}

export interface TokenPayload {
    userId: string;
    role: UserRole;
    email: string;
}

const secretKey = new TextEncoder().encode(JWT_SECRET);

export async function signToken(payload: TokenPayload, expiresIn = '7d'): Promise<string> {
    return new SignJWT({ ...payload })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime(expiresIn)
        .sign(secretKey);
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
    try {
        const { payload } = await jwtVerify(token, secretKey);
        return payload as unknown as TokenPayload;
    } catch (error) {
        return null;
    }
}
