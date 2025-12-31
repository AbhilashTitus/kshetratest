import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function BookingIntroPage() {
    return (
        <div className="text-center py-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
                Your Journey Begins Here
            </h1>
            <p className="text-lg text-white/70 mb-12 max-w-xl mx-auto leading-relaxed">
                Let us craft the perfect retreat for you. We'll walk through a few simple choices
                to customize your stay—from arrival to adventure.
            </p>

            <div className="flex justify-center gap-4">
                <Link href="/booking/airport">
                    <Button size="lg" className="rounded-full px-10 py-6 text-lg">
                        Let's Begin
                    </Button>
                </Link>
            </div>
        </div>
    );
}
