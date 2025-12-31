'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { LogOut, Calendar, CreditCard, Sparkles, ShoppingBag } from 'lucide-react';

interface Booking {
    _id: string;
    items: { serviceName: string; price: number }[];
    totalAmount: number;
    status: string;
    createdAt: string;
}

export default function CustomerDashboard() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [meRes, bookingsRes] = await Promise.all([
                    fetch('/api/auth/me'),
                    fetch('/api/bookings/my')
                ]);

                const meData = await meRes.json();
                setUser(meData.user);

                if (bookingsRes.status === 401) {
                    router.push('/login');
                    return;
                }
                const bookingsData = await bookingsRes.json();
                if (bookingsData.bookings) setBookings(bookingsData.bookings);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [router]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-dark">
            <div className="text-white flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="font-serif italic text-lg opacity-50">Preparing your sanctuary...</p>
            </div>
        </div>
    );

    return (
        <div className="container mx-auto px-6 py-12 max-w-6xl">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                <div>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
                        Welcome, {user?.email?.split('@')[0] || 'Seeker'}
                    </h1>
                    <p className="text-white/40 text-lg">Manage your retreat experiences at Kshetra.</p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <Button onClick={handleLogout} variant="outline" className="flex-1 md:flex-none border-white/10 text-white">
                        <LogOut size={18} className="mr-2" /> Logout
                    </Button>
                    <Button onClick={() => router.push('/booking')} className="flex-1 md:flex-none shadow-lg shadow-primary/20">
                        <ShoppingBag size={18} className="mr-2" /> Book New Retreat
                    </Button>
                </div>
            </div>

            {/* Removed Quick Stats Section */}

            <h2 className="text-2xl font-serif font-bold text-white mb-6 flex items-center gap-2">
                Your Journey History <div className="h-px flex-1 bg-white/10" />
            </h2>

            {bookings.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-2xl border border-dashed border-white/10">
                    <p className="text-xl text-white/30 mb-6 italic font-serif">Your journal is empty. Let's start your journey.</p>
                    <Button onClick={() => router.push('/booking')} size="lg">Begin Your Journey</Button>
                </div>
            ) : (
                <div className="grid gap-8">
                    {bookings.map((booking) => (
                        <div key={booking._id} className="group bg-white/5 hover:bg-white/[0.07] transition-all duration-300 rounded-2xl border border-white/10 overflow-hidden">
                            <div className="p-8">
                                <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
                                    <div className="flex gap-4 items-center">
                                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                                            <span className="text-primary text-xl font-bold">K</span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-1">
                                                Retreat Experience #{booking._id.slice(-6).toUpperCase()}
                                            </h3>
                                            <p className="text-sm text-white/40 flex items-center gap-2">
                                                <Calendar size={14} /> Created on {new Date(booking.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border ${booking.status === 'CONFIRMED' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                        booking.status === 'PENDING' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                            'bg-red-500/10 text-red-400 border-red-500/20'
                                        }`}>
                                        {booking.status}
                                    </div>
                                </div>

                                <div className="space-y-4 mb-8 bg-black/20 rounded-xl p-6 border border-white/5">
                                    {booking.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center text-white/80">
                                            <div className="flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                <span className="font-medium">{item.serviceName}</span>
                                            </div>
                                            <span className="text-white/60 font-mono">₹{item.price.toLocaleString()}</span>
                                        </div>
                                    ))}
                                    <div className="h-px bg-white/5 my-2" />
                                    <div className="flex justify-between items-center text-lg font-bold text-white">
                                        <span>Total Amount</span>
                                        <span className="text-primary text-2xl font-mono">₹{booking.totalAmount.toLocaleString()}</span>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Button variant="outline" size="sm" className="border-white/10 text-white/60 hover:text-white" disabled>
                                        View Details
                                    </Button>
                                    <Button variant="outline" size="sm" className="border-white/10 text-white/60 hover:text-white" disabled>
                                        Download Invoice
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
