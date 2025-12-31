import mongoose, { Schema, Document, Model } from 'mongoose';

export type ServiceType = 'YOGA' | 'AIRPORT' | 'ADVENTURE' | 'VEHICLE';

export interface IService extends Document {
    name: string;
    description?: string;
    type: ServiceType;
    basePrice: number;
    assignedTeacherId?: mongoose.Types.ObjectId; // If applicable (e.g. Yoga)
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const ServiceSchema: Schema<IService> = new Schema(
    {
        name: { type: String, required: true },
        description: { type: String },
        type: {
            type: String,
            enum: ['YOGA', 'AIRPORT', 'ADVENTURE', 'VEHICLE'],
            required: true,
        },
        basePrice: { type: Number, required: true },
        assignedTeacherId: { type: Schema.Types.ObjectId, ref: 'User' },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

const Service: Model<IService> = mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);

export default Service;
