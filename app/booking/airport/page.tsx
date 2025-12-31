'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { useBookingStore } from '@/store/bookingStore';
import { useRouter } from 'next/navigation';
import { Plane } from 'lucide-react';

export default function AirportStep() {
    const router = useRouter();
    const { addService, removeService, services } = useBookingStore();
    const hasAirport = services.some((s) => s.type === 'AIRPORT');

    const handleSelect = () => {
        addService({
            id: 'airport-pickup',
            name: 'Airport Pickup',
            price: 2000,
            type: 'AIRPORT',
            details: 'Premium SUV Pickup',
        });
        router.push('/booking/yoga');
    };

    const handleSkip = () => {
        // Remove if previously selected
        const existing = services.find(s => s.type === 'AIRPORT');
        if (existing) removeService(existing.id);
        router.push('/booking/yoga');
    };

    return (
        <div className="max-w-2xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Plane size={40} />
                </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">Shall we pick you up?</h2>
            <p className="text-white/60 mb-8">
                Arrive in comfort. Our driver will meet you at the airport with a premium vehicle
                to whisk you away to Kshetra.
            </p>

            <div className="bg-white/5 p-6 rounded-xl border border-white/10 mb-8 text-left">
                <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-lg">Premium Airport Transfer</span>
                    <span className="text-primary font-bold">₹2,000</span>
                </div>
                <p className="text-sm text-white/50">Includes meet & greet, luggage assistance, and refreshments.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleSelect} size="lg" className="w-full sm:w-auto">
                    Yes, Pick Me Up
                </Button>
                <Button onClick={handleSkip} variant="ghost" size="lg" className="w-full sm:w-auto">
                    No, I'll arrive on my own
                </Button>
            </div>
        </div>
    );
}
