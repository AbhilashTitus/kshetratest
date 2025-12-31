import mongoose, { Schema, Document, Model } from 'mongoose';

export type TransactionStatus = 'PENDING' | 'SUCCESS' | 'FAILED';

export interface ITransaction extends Document {
    bookingId: mongoose.Types.ObjectId;
    razorpayOrderId: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
    amount: number;
    currency: string;
    status: TransactionStatus;
    teacherShare?: number; // Calculated share for teachers involved
    platformShare?: number;
    createdAt: Date;
    updatedAt: Date;
}

const TransactionSchema: Schema<ITransaction> = new Schema(
    {
        bookingId: { type: Schema.Types.ObjectId, ref: 'BookingSession', required: true },
        razorpayOrderId: { type: String, required: true },
        razorpayPaymentId: { type: String },
        razorpaySignature: { type: String },
        amount: { type: Number, required: true },
        currency: { type: String, default: 'INR' },
        status: {
            type: String,
            enum: ['PENDING', 'SUCCESS', 'FAILED'],
            default: 'PENDING',
        },
        teacherShare: { type: Number, default: 0 },
        platformShare: { type: Number, default: 0 },
    },
    { timestamps: true }
);

const Transaction: Model<ITransaction> =
    mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);

export default Transaction;
