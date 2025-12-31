'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

interface Booking {
    _id: string;
    items: { serviceName: string; price: number }[];
    totalAmount: number;
    status: string;
    createdAt: string;
}

export default function CustomerDashboard() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetch('/api/bookings/my')
            .then((res) => {
                if (res.status === 401) router.push('/login');
                return res.json();
            })
            .then((data) => {
                if (data.bookings) setBookings(data.bookings);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [router]);

    if (loading) return <div className="text-center py-20 text-white">Loading...</div>;

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-white">My Retreats</h1>
                <Button onClick={() => router.push('/booking')} variant="secondary">
                    Book New Retreat
                </Button>
            </div>

            {bookings.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-xl text-white/50 mb-4">You haven't booked any retreats yet.</p>
                    <Button onClick={() => router.push('/booking')}>Start Your Journey</Button>
                </div>
            ) : (
                <div className="grid gap-6">
                    {bookings.map((booking) => (
                        <div key={booking._id} className="bg-white/5 p-6 rounded-xl border border-white/10">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-primary mb-1">
                                        Booking #{booking._id.slice(-6).toUpperCase()}
                                    </h3>
                                    <p className="text-sm text-white/40">
                                        {new Date(booking.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === 'CONFIRMED' ? 'bg-green-500/20 text-green-400' :
                                        booking.status === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' :
                                            'bg-red-500/20 text-red-400'
                                    }`}>
                                    {booking.status}
                                </div>
                            </div>

                            <div className="space-y-2 mb-4">
                                {booking.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                        <span>{item.serviceName}</span>
                                        <span className="text-white/60">₹{item.price}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-white/10 pt-4 flex justify-between font-bold">
                                <span>Total Paid</span>
                                <span>₹{booking.totalAmount}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
