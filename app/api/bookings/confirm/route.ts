import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import BookingSession from '@/models/BookingSession';
import Transaction from '@/models/Transaction';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            bookingId
        } = await req.json();

        // Verify Signature
        const keySecret = process.env.RAZORPAY_KEY_SECRET!;
        const generated_signature = crypto
            .createHmac('sha256', keySecret)
            .update(razorpay_order_id + '|' + razorpay_payment_id)
            .digest('hex');

        if (generated_signature !== razorpay_signature) {
            // Failed
            await Transaction.findOneAndUpdate(
                { razorpayOrderId: razorpay_order_id },
                { status: 'FAILED' }
            );
            return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
        }

        // Success
        // Update Transaction
        const transaction = await Transaction.findOneAndUpdate(
            { razorpayOrderId: razorpay_order_id },
            {
                status: 'SUCCESS',
                razorpayPaymentId: razorpay_payment_id,
                razorpaySignature: razorpay_signature
            },
            { new: true }
        );

        // Update Booking
        await BookingSession.findByIdAndUpdate(bookingId, {
            status: 'CONFIRMED',
            paymentId: transaction?._id
        });

        return NextResponse.json({ message: 'Payment verified', success: true });

    } catch (error: any) {
        console.error('Verification Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
