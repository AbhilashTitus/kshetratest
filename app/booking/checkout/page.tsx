'use client';

import { Button } from '@/components/ui/Button';
import { useBookingStore } from '@/store/bookingStore';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import Script from 'next/script';

export default function CheckoutPage() {
    const router = useRouter();
    const { services, removeService, totalPrice, clearBooking } = useBookingStore();
    const total = totalPrice();
    const [loading, setLoading] = useState(false);

    const handlePayment = async () => {
        setLoading(true);
        try {
            // 1. Initialize Booking
            const res = await fetch('/api/bookings/init', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items: services }),
            });

            const data = await res.json();

            if (!res.ok) {
                if (res.status === 401) {
                    router.push('/login?redirect=/booking/checkout');
                    return;
                }
                throw new Error(data.error || 'Failed to initialize booking');
            }

            // 2. Open Razorpay
            const options = {
                key: data.keyId,
                amount: data.amount,
                currency: data.currency,
                name: 'Kshetra Retreat',
                description: 'Retreat Booking',
                order_id: data.orderId,
                handler: async function (response: any) {
                    const verifyRes = await fetch('/api/bookings/confirm', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            bookingId: data.bookingId
                        })
                    });
                    const verifyData = await verifyRes.json();

                    if (verifyData.success) {
                        clearBooking();
                        alert('Booking Confirmed! Check your dashboard.');
                        router.push('/dashboard/customer');
                    } else {
                        alert('Payment verification failed.');
                    }
                },
                theme: {
                    color: '#D946EF'
                }
            };

            const rzp1 = new (window as any).Razorpay(options);
            rzp1.on('payment.failed', function (response: any) {
                alert(response.error.description);
            });
            rzp1.open();

        } catch (error: any) {
            console.error(error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (services.length === 0) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold mb-4">Your retreat is empty</h2>
                <Button onClick={() => router.push('/booking/airport')}>Start Over</Button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <Script src="https://checkout.razorpay.com/v1/checkout.js" />
            <h1 className="text-3xl font-bold mb-8 text-center font-serif">Review Your Retreat</h1>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Items List */}
                <div className="md:col-span-2 space-y-4">
                    {services.map((service) => (
                        <div key={service.id} className="bg-white/5 p-4 rounded-lg flex justify-between items-center border border-white/10">
                            <div>
                                <h3 className="font-bold">{service.name}</h3>
                                <p className="text-sm text-white/50">{service.details}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-mono font-bold">₹{service.price}</span>
                                <button onClick={() => removeService(service.id)} className="text-white/40 hover:text-red-400">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary Card */}
                <div className="md:col-span-1">
                    <div className="bg-white/10 p-6 rounded-xl border border-white/20 sticky top-24">
                        <h3 className="text-xl font-bold mb-4">Summary</h3>
                        <div className="space-y-2 mb-4 text-sm">
                            <div className="flex justify-between">
                                <span className="text-white/60">Subtotal</span>
                                <span>₹{total}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-white/60">Taxes (5%)</span>
                                <span>₹{(total * 0.05).toFixed(0)}</span>
                            </div>
                        </div>
                        <div className="h-px bg-white/20 my-4" />
                        <div className="flex justify-between text-lg font-bold mb-6">
                            <span>Total</span>
                            <span className="text-primary">₹{(total * 1.05).toFixed(0)}</span>
                        </div>

                        <Button onClick={handlePayment} size="lg" className="w-full" disabled={loading}>
                            {loading ? 'Processing...' : 'Proceed to Payment'}
                        </Button>
                        <p className="text-xs text-center mt-4 text-white/30">
                            You will be redirected to Razorpay securely.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
