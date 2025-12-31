import bcrypt from 'bcrypt';
import { signToken, verifyToken, TokenPayload } from './auth-edge';

export { signToken, verifyToken };
export type { TokenPayload };

export async function hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
}
