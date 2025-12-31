'use client';

import { Button } from '@/components/ui/Button';
import { useBookingStore } from '@/store/bookingStore';
import { useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';

export default function YogaStep() {
    const router = useRouter();
    const { addService, removeService, services } = useBookingStore();

    const handleSelect = (plan: 'drop-in' | 'package') => {
        // Clear existing yoga
        const existing = services.find(s => s.type === 'YOGA');
        if (existing) removeService(existing.id);

        if (plan === 'drop-in') {
            addService({
                id: 'yoga-dropin',
                name: 'Drop-in Yoga Session',
                price: 500,
                type: 'YOGA',
                details: 'One session',
            });
        } else {
            addService({
                id: 'yoga-package',
                name: '3-Day Yoga Retreat',
                price: 4000,
                type: 'YOGA',
                details: 'Full access for 3 days',
            });
        }
        router.push('/booking/adventure');
    };

    const handleSkip = () => {
        const existing = services.find(s => s.type === 'YOGA');
        if (existing) removeService(existing.id);
        router.push('/booking/adventure');
    };

    return (
        <div className="max-w-2xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Heart size={40} />
                </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">Refresh your mind?</h2>
            <p className="text-white/60 mb-8">
                Immerse yourself in traditional Hatha Yoga. Choose a single revitalizing session
                or commit to our signature 3-day retreat package.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => handleSelect('drop-in')}>
                    <h3 className="font-bold text-lg mb-2">Drop-in Session</h3>
                    <p className="text-2xl font-bold text-primary mb-2">₹500</p>
                    <p className="text-sm text-white/50">One hour guided session.</p>
                </div>
                <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => handleSelect('package')}>
                    <h3 className="font-bold text-lg mb-2">3-Day Package</h3>
                    <p className="text-2xl font-bold text-primary mb-2">₹4,000</p>
                    <p className="text-sm text-white/50">Morning & Evening sessions + Meditation.</p>
                </div>
            </div>

            <div className="flex justify-center">
                <Button onClick={handleSkip} variant="ghost" size="lg">
                    No Thanks, I'll meditate on my own
                </Button>
            </div>
        </div>
    );
}
