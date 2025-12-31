'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useRouter } from 'next/navigation';
import { Users, Calendar, Award, TrendingUp, Search, PlusCircle, LayoutDashboard } from 'lucide-react';

type Tab = 'overview' | 'teachers' | 'bookings' | 'users';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<Tab>('overview');
    const [teachers, setTeachers] = useState<any[]>([]);
    const [bookings, setBookings] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);
    const [form, setForm] = useState({ name: '', email: '', specialization: '', payoutRate: '70' });
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const fetchData = async () => {
        try {
            const [tRes, bRes, uRes] = await Promise.all([
                fetch('/api/admin/teachers'),
                fetch('/api/admin/bookings'),
                fetch('/api/admin/users')
            ]);

            if (tRes.status === 401 || tRes.status === 403) {
                router.push('/login');
                return;
            }

            const [tData, bData, uData] = await Promise.all([
                tRes.json(),
                bRes.json(),
                uRes.json()
            ]);

            if (tData.teachers) setTeachers(tData.teachers);
            if (bData.bookings) setBookings(bData.bookings);
            if (uData.users) setUsers(uData.users);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateTeacher = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const res = await fetch('/api/admin/teachers', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });
        setLoading(false);
        if (res.ok) {
            setForm({ name: '', email: '', specialization: '', payoutRate: '70' });
            fetchData();
        }
    };

    const stats = [
        { label: 'Total Revenue', value: `₹${bookings.reduce((acc, b) => acc + b.totalAmount, 0).toLocaleString()}`, icon: TrendingUp, color: 'text-green-400' },
        { label: 'Active Bookings', value: bookings.filter(b => b.status === 'CONFIRMED').length, icon: Calendar, color: 'text-primary' },
        { label: 'Total Users', value: users.length, icon: Users, color: 'text-blue-400' },
        { label: 'Specialists', value: teachers.length, icon: Award, color: 'text-purple-400' },
    ];

    return (
        <div className="container mx-auto px-6 py-12 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-white mb-2 tracking-tight">System Control</h1>
                    <p className="text-white/40">Manage your resort operations and specialists here.</p>
                </div>
                <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                    {(['overview', 'teachers', 'bookings', 'users'] as Tab[]).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 capitalize ${activeTab === tab ? 'bg-primary text-white shadow-lg' : 'text-white/40 hover:text-white'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center gap-4 group hover:bg-white/[0.07] transition-colors">
                        <div className={`p-4 rounded-xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">{stat.label}</p>
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {activeTab === 'overview' && (
                    <div className="grid lg:grid-cols-2 gap-8 text-white">
                        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                            <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                <TrendingUp className="text-green-400" /> Recent Activity
                            </h2>
                            <div className="space-y-6">
                                {bookings.slice(0, 5).map((b, idx) => (
                                    <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                                        <div className="flex gap-4 items-center">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-primary font-bold">
                                                {b.userId?.name?.[0] || 'U'}
                                            </div>
                                            <div>
                                                <p className="font-bold text-white/90">{b.userId?.name || 'Guest'}</p>
                                                <p className="text-xs text-white/40">{new Date(b.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-mono text-primary">₹{b.totalAmount}</p>
                                            <p className={`text-[10px] uppercase font-bold ${b.status === 'CONFIRMED' ? 'text-green-400' : 'text-yellow-400'}`}>{b.status}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                            <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                <Award className="text-purple-400" /> Specialist Performance
                            </h2>
                            <div className="space-y-6">
                                {teachers.slice(0, 5).map((t, idx) => (
                                    <div key={idx} className="flex justify-between items-center bg-black/20 p-4 rounded-2xl">
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                                                <Award size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold">{t.userId?.name}</p>
                                                <p className="text-xs text-white/30 uppercase tracking-tighter">{t.specialization}</p>
                                            </div>
                                        </div>
                                        <div className="text-right font-mono">
                                            <p className="text-sm font-bold">₹{t.totalEarnings}</p>
                                            <p className="text-[10px] text-white/40">EARNED</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'teachers' && (
                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 h-fit">
                            <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                <PlusCircle className="text-primary" /> Onboard Specialist
                            </h2>
                            <form onSubmit={handleCreateTeacher} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-xs text-white/40 font-bold uppercase ml-1">Full Name</label>
                                    <Input placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs text-white/40 font-bold uppercase ml-1">Email Address</label>
                                    <Input placeholder="john@kshetra.com" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs text-white/40 font-bold uppercase ml-1">Expertise</label>
                                        <Input placeholder="Yoga" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs text-white/40 font-bold uppercase ml-1">Payout %</label>
                                        <Input placeholder="70" type="number" value={form.payoutRate} onChange={e => setForm({ ...form, payoutRate: e.target.value })} required />
                                    </div>
                                </div>
                                <Button type="submit" className="w-full h-14 text-lg shadow-xl shadow-primary/20" disabled={loading}>
                                    {loading ? 'Processing...' : 'Complete Onboarding'}
                                </Button>
                            </form>
                        </div>

                        <div className="lg:col-span-2 space-y-6">
                            <h2 className="text-2xl font-serif font-bold text-white flex items-center gap-3">
                                Registered Specialists <span className="text-sm font-sans font-normal text-white/30 ml-auto">{teachers.length} Active</span>
                            </h2>
                            <div className="grid gap-4">
                                {teachers.map((t) => (
                                    <div key={t._id} className="bg-white/5 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center border border-white/10 hover:border-white/20 transition-all">
                                        <div className="flex gap-5 items-center">
                                            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary text-2xl font-serif">
                                                {t.userId?.name?.[0]}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white">{t.userId?.name || 'Unknown Specialist'}</h3>
                                                <div className="flex gap-3 text-sm text-white/40">
                                                    <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] uppercase font-bold text-white/60">{t.specialization}</span>
                                                    <span>{t.userId?.email}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-4 sm:mt-0 text-right bg-white/5 px-6 py-3 rounded-xl">
                                            <p className="text-primary font-bold text-lg">{t.payoutRate}%</p>
                                            <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Commission</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'bookings' && (
                    <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                        <div className="p-8 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                            <h2 className="text-2xl font-serif font-bold text-white">Full Booking Archive</h2>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                <input className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors" placeholder="Filter records..." />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-white/5 text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">
                                        <th className="px-8 py-6">Reference</th>
                                        <th className="px-8 py-6">Customer</th>
                                        <th className="px-8 py-6">Package</th>
                                        <th className="px-8 py-6">Amount</th>
                                        <th className="px-8 py-6">Status</th>
                                        <th className="px-8 py-6 text-right">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="text-white/80 divide-y divide-white/5">
                                    {bookings.map((b) => (
                                        <tr key={b._id} className="hover:bg-white/[0.02] transition-colors group">
                                            <td className="px-8 py-6 font-mono text-xs text-primary font-bold">#{b._id.slice(-6).toUpperCase()}</td>
                                            <td className="px-8 py-6">
                                                <p className="font-bold text-white">{b.userId?.name || 'Guest'}</p>
                                                <p className="text-xs text-white/30 italic">{b.userId?.email || 'No email'}</p>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-wrap gap-1 max-w-[200px]">
                                                    {b.items.map((i: any, idx: number) => (
                                                        <span key={idx} className="bg-white/5 px-2 py-1 rounded text-[10px] border border-white/10">{i.serviceName}</span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 font-mono text-white/90">₹{b.totalAmount}</td>
                                            <td className="px-8 py-6">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${b.status === 'CONFIRMED' ? 'border-green-500/20 text-green-400 bg-green-500/5' : 'border-yellow-500/20 text-yellow-400 bg-yellow-500/5'}`}>
                                                    {b.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right text-xs text-white/30">{new Date(b.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {users.map((u) => (
                            <div key={u._id} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center justify-between hover:border-primary/20 transition-all group">
                                <div className="flex gap-4 items-center">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/30 transition-colors">
                                        <Users className="text-white/20 group-hover:text-primary transition-colors" size={24} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-white text-lg">{u.name || 'Incognito User'}</p>
                                        <p className="text-xs text-white/40 italic font-mono">{u.email}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`px-2 py-1 rounded text-[8px] font-black tracking-widest uppercase mb-2 block ${u.role === 'SUPER_ADMIN' ? 'bg-primary text-white' : 'bg-white/10 text-white/60'}`}>
                                        {u.role}
                                    </span>
                                    <p className="text-[10px] text-white/20">Member since {new Date(u.createdAt).getFullYear()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
