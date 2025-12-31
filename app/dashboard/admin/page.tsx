'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const [teachers, setTeachers] = useState<any[]>([]);
    const [form, setForm] = useState({ name: '', email: '', specialization: '', payoutRate: '70' });
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const fetchTeachers = async () => {
        try {
            const res = await fetch('/api/admin/teachers');
            if (res.status === 401 || res.status === 403) {
                router.push('/login');
                return;
            }
            const data = await res.json();
            if (data.teachers) setTeachers(data.teachers);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const res = await fetch('/api/admin/teachers', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });
        setLoading(false);
        if (res.ok) {
            alert('Teacher created!');
            setForm({ name: '', email: '', specialization: '', payoutRate: '70' });
            fetchTeachers();
        } else {
            alert('Failed to create teacher');
        }
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold mb-8 text-white">Super Admin Dashboard</h1>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Create Teacher */}
                <div className="bg-white/5 p-6 rounded-xl border border-white/10 h-fit">
                    <h2 className="text-xl font-bold mb-4">Add New Teacher</h2>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <Input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                        <Input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                        <Input placeholder="Specialization (Yoga, etc.)" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} required />
                        <Input placeholder="Payout Rate (%)" type="number" value={form.payoutRate} onChange={e => setForm({ ...form, payoutRate: e.target.value })} required />
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Teacher'}
                        </Button>
                    </form>
                </div>

                {/* List Teachers */}
                <div className="md:col-span-2 space-y-4">
                    <h2 className="text-xl font-bold mb-4">Manage Teachers</h2>
                    {teachers.length === 0 ? <p className="text-white/50">No teachers found.</p> : (
                        <div className="grid gap-4">
                            {teachers.map((t) => (
                                <div key={t._id} className="bg-white/5 p-4 rounded-lg flex justify-between items-center border border-white/10">
                                    <div>
                                        <h3 className="font-bold">{t.userId?.name || 'Unknown'}</h3>
                                        <p className="text-sm text-white/50">{t.specialization} | {t.userId?.email}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-primary font-bold">{t.payoutRate}% Payout</p>
                                        <p className="text-xs text-white/30">Earned: ₹{t.totalEarnings}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
