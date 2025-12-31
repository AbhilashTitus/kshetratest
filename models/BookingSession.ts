import mongoose, { Schema, Document, Model } from 'mongoose';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

interface BookingItem {
    serviceId: mongoose.Types.ObjectId;
    serviceName: string; // Snapshot of name
    price: number; // Snapshot of price
    date?: Date; // For Yoga sessions etc
}

export interface IBookingSession extends Document {
    userId: mongoose.Types.ObjectId;
    items: BookingItem[];
    totalAmount: number;
    status: BookingStatus;
    paymentId?: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const BookingSessionSchema: Schema<IBookingSession> = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        items: [
            {
                serviceId: { type: String, required: true },
                serviceName: { type: String, required: true },
                price: { type: Number, required: true },
                date: { type: Date },
            },
        ],
        totalAmount: { type: Number, required: true },
        status: {
            type: String,
            enum: ['PENDING', 'CONFIRMED', 'CANCELLED'],
            default: 'PENDING',
        },
        paymentId: { type: Schema.Types.ObjectId, ref: 'Transaction' },
    },
    { timestamps: true }
);

const BookingSession: Model<IBookingSession> =
    mongoose.models.BookingSession || mongoose.model<IBookingSession>('BookingSession', BookingSessionSchema);

export default BookingSession;
