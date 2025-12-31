'use client';

import { Button } from '@/components/ui/Button';
import { useBookingStore } from '@/store/bookingStore';
import { useRouter } from 'next/navigation';
import { Mountain } from 'lucide-react';

export default function AdventureStep() {
    const router = useRouter();
    const { addService, removeService, services } = useBookingStore();

    const handleSelect = (activity: string, price: number) => {
        // Clear existing adventure
        const existing = services.find(s => s.type === 'ADVENTURE');
        if (existing) removeService(existing.id);

        addService({
            id: `adventure-${activity.toLowerCase()}`,
            name: `${activity} Adventure`,
            price: price,
            type: 'ADVENTURE',
            details: activity,
        });
        router.push('/booking/vehicle');
    };

    const handleSkip = () => {
        const existing = services.find(s => s.type === 'ADVENTURE');
        if (existing) removeService(existing.id);
        router.push('/booking/vehicle');
    };

    return (
        <div className="max-w-2xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Mountain size={40} />
                </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">Ready for adventure?</h2>
            <p className="text-white/60 mb-8">
                Explore the untamed beauty of the surroundings. Surfing, trekking, or kayaking?
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
                {['Surfing', 'Trekking', 'Kayaking'].map((act, i) => (
                    <div key={act} className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => handleSelect(act, 1500)}>
                        <h3 className="font-bold text-lg mb-2">{act}</h3>
                        <p className="text-xl font-bold text-primary mb-2">₹1,500</p>
                        <p className="text-sm text-white/50">Instructor included.</p>
                    </div>
                ))}
            </div>

            <div className="flex justify-center">
                <Button onClick={handleSkip} variant="ghost" size="lg">
                    I'll relax at the retreat
                </Button>
            </div>
        </div>
    );
}
