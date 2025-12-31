'use client';

import { Button } from '@/components/ui/Button';
import { useBookingStore } from '@/store/bookingStore';
import { useRouter } from 'next/navigation';
import { Bike } from 'lucide-react';

export default function VehicleStep() {
    const router = useRouter();
    const { addService, removeService, services } = useBookingStore();

    const handleSelect = () => {
        const existing = services.find(s => s.type === 'VEHICLE');
        if (existing) removeService(existing.id);

        addService({
            id: 'vehicle-scooter',
            name: 'Electric Scooter Rental',
            price: 800,
            type: 'VEHICLE',
            details: 'Daily Rate',
        });
        router.push('/booking/checkout');
    };

    const handleSkip = () => {
        const existing = services.find(s => s.type === 'VEHICLE');
        if (existing) removeService(existing.id);
        router.push('/booking/checkout');
    };

    return (
        <div className="max-w-2xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Bike size={40} />
                </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">Freedom to explore?</h2>
            <p className="text-white/60 mb-8">
                Rent an electric scooter to move around freely. Eco-friendly and silent.
            </p>

            <div className="bg-white/5 p-6 rounded-xl border border-white/10 mb-8 text-left max-w-md mx-auto">
                <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-lg">E-Scooter (24h)</span>
                    <span className="text-primary font-bold">₹800</span>
                </div>
                <p className="text-sm text-white/50">Includes helmet and charging.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleSelect} size="lg" className="w-full sm:w-auto">
                    Add Scooter
                </Button>
                <Button onClick={handleSkip} variant="ghost" size="lg" className="w-full sm:w-auto">
                    No thanks
                </Button>
            </div>
        </div>
    );
}
