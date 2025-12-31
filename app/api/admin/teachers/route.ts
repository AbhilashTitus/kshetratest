import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import TeacherProfile from '@/models/TeacherProfile';
import { verifyToken, hashPassword } from '@/lib/auth';

export async function GET(req: NextRequest) {
    try {
        await connectDB();
        // Auth Check (Super Admin)
        const token = req.cookies.get('token')?.value;
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        const user = await verifyToken(token);
        if (!user || user.role !== 'SUPER_ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

        const teachers = await TeacherProfile.find().populate('userId', 'name email').lean();
        return NextResponse.json({ teachers });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const token = req.cookies.get('token')?.value;
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        const user = await verifyToken(token);
        if (!user || user.role !== 'SUPER_ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

        const { name, email, specialization, payoutRate } = await req.json();

        // 1. Create User
        const existingUser = await User.findOne({ email });
        if (existingUser) return NextResponse.json({ error: 'User exists' }, { status: 409 });

        const passwordHash = await hashPassword('Teacher@123'); // Default password
        const newUser = await User.create({
            name,
            email,
            passwordHash,
            role: 'TEACHER',
        });

        // 2. Create Profile
        const profile = await TeacherProfile.create({
            userId: newUser._id,
            specialization,
            payoutRate: Number(payoutRate),
        });

        return NextResponse.json({ message: 'Teacher created', teacher: profile }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
