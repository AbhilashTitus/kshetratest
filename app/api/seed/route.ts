import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { hashPassword } from '@/lib/auth';

export async function GET() {
    try {
        await connectDB();

        const email = 'admin@kshetra.com';
        const existing = await User.findOne({ email });

        if (existing) {
            return NextResponse.json({ message: 'Admin already exists', email });
        }

        const passwordHash = await hashPassword('Admin@123');
        await User.create({
            name: 'Super Admin',
            email,
            passwordHash,
            role: 'SUPER_ADMIN'
        });

        return NextResponse.json({ message: 'Super Admin created', email, password: 'Admin@123' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
