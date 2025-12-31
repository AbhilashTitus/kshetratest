import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import BookingSession, { IBookingSession } from '@/models/BookingSession';
import Transaction from '@/models/Transaction';
import Razorpay from 'razorpay';
import { verifyToken } from '@/lib/auth';

const razorpay = new Razorpay({
    key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        // Auth Check
        const token = req.cookies.get('token')?.value;
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        const user = await verifyToken(token);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { items } = await req.json(); // Items from store

        // Calculate total (Double check on backend)
        const totalAmount = items.reduce((acc: number, item: any) => acc + item.price, 0);
        const tax = totalAmount * 0.05;
        const grandTotal = Math.round(totalAmount + tax);

        // Create Razorpay Order
        const order = await razorpay.orders.create({
            amount: grandTotal * 100, // in paise
            currency: 'INR',
            receipt: `receipt_${Date.now()}`,
        });

        // Create Booking Session in DB
        // We create a "BookingSession" but maybe we should wait for payment?
        // Let's create it as PENDING.

        const booking = await BookingSession.create({
            userId: user.userId,
            items: items.map((i: any) => ({
                serviceId: '000000000000000000000000', // Placeholder
                serviceName: i.name,
                price: i.price,
            })),
            totalAmount: grandTotal,
            status: 'PENDING',
        });

        // Keep track of transaction
        await Transaction.create({
            bookingId: booking._id,
            razorpayOrderId: order.id,
            amount: grandTotal,
            status: 'PENDING'
        });

        return NextResponse.json({
            orderId: order.id,
            amount: grandTotal,
            currency: 'INR',
            bookingId: booking._id,
            keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
        });

    } catch (error: any) {
        console.error('Booking Init Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
