'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { DollarSign, User } from 'lucide-react';

export default function TeacherDashboard() {
    const [profile, setProfile] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        fetch('/api/teacher/stats')
            .then((res) => {
                if (res.status === 401 || res.status === 403) router.push('/login');
                return res.json();
            })
            .then((data) => {
                if (data.profile) setProfile(data.profile);
            });
    }, [router]);

    if (!profile) return <div className="text-center py-20 text-white">Loading Dashboard...</div>;

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold mb-8 text-white">Instructor Dashboard</h1>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/5 p-8 rounded-xl border border-white/10 flex items-center gap-6">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                        <DollarSign size={32} />
                    </div>
                    <div>
                        <p className="text-white/50 text-sm mb-1">Total Earnings</p>
                        <h2 className="text-4xl font-bold text-white">₹{profile.totalEarnings}</h2>
                    </div>
                </div>

                <div className="bg-white/5 p-8 rounded-xl border border-white/10 flex items-center gap-6">
                    <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center text-secondary">
                        <User size={32} />
                    </div>
                    <div>
                        <p className="text-white/50 text-sm mb-1">My Profile</p>
                        <h3 className="text-xl font-bold text-white">{profile.specialization} Expert</h3>
                        <p className="text-sm font-mono mt-1">Payout Rate: {profile.payoutRate}%</p>
                    </div>
                </div>
            </div>

            <div className="mt-12">
                <h2 className="text-2xl font-bold mb-4">Payout History</h2>
                <div className="bg-white/5 p-8 rounded-xl border border-white/10 text-center text-white/40">
                    No payouts functionality in V1. Contact Admin for details.
                </div>
            </div>
        </div>
    );
}
