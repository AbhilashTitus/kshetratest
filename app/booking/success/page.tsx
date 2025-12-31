'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, ArrowRight, Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

function SuccessContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const bookingId = searchParams.get('bookingId');

    return (
        <div className="max-w-2xl mx-auto py-20 px-6 text-center">
            <div className="mb-8 flex justify-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary animate-bounce">
                    <CheckCircle2 size={48} />
                </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                Booking Confirmed
            </h1>
            <p className="text-xl text-white/60 mb-10">
                Your retreat at Kshetra is secured. We've sent a confirmation email with all the details.
            </p>

            {bookingId && (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10 text-left">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-white/40 text-sm uppercase tracking-widest">Booking ID</span>
                        <span className="text-primary font-mono font-bold">#{bookingId.slice(-8).toUpperCase()}</span>
                    </div>
                    <div className="space-y-4">
                        <div className="flex gap-4 items-start">
                            <div className="p-2 bg-white/5 rounded-lg text-primary">
                                <Calendar size={20} />
                            </div>
                            <div>
                                <p className="text-white font-medium">Check-in Instructions</p>
                                <p className="text-sm text-white/40">Please arrive 15 minutes before your first session.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="p-2 bg-white/5 rounded-lg text-primary">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="text-white font-medium">Location</p>
                                <p className="text-sm text-white/40">Kshetra Boutique Retreat, Serenity Valley.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard/customer">
                    <Button size="lg" className="w-full sm:w-auto">
                        Go to Dashboard <ArrowRight className="ml-2" size={18} />
                    </Button>
                </Link>
                <Link href="/">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/10 text-white">
                        Back to Home
                    </Button>
                </Link>
            </div>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <div className="min-h-[70vh] flex items-center justify-center">
            <Suspense fallback={<div className="text-white">Loading confirmation...</div>}>
                <SuccessContent />
            </Suspense>
        </div>
    );
}
