import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITeacherProfile extends Document {
    userId: mongoose.Types.ObjectId;
    specialization: string;
    payoutRate: number; // Percentage or fixed amount per session
    totalEarnings: number;
    createdAt: Date;
    updatedAt: Date;
}

const TeacherProfileSchema: Schema<ITeacherProfile> = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
        specialization: { type: String, required: true },
        payoutRate: { type: Number, default: 70 }, // Default 70% share, for example
        totalEarnings: { type: Number, default: 0 },
    },
    { timestamps: true }
);

const TeacherProfile: Model<ITeacherProfile> =
    mongoose.models.TeacherProfile || mongoose.model<ITeacherProfile>('TeacherProfile', TeacherProfileSchema);

export default TeacherProfile;
