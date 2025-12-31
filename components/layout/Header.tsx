'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Menu, X, LogOut, User as UserIcon, ShoppingBag } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => setUser(data.user))
            .catch(() => setUser(null));
    }, []);

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            setUser(null);
            router.push('/');
            setIsOpen(false);
        } catch (error) {
            console.error('Logout failed', error);
        }
    };

    const navLinks = [
        { name: 'Kshetra', href: '/' },
        { name: 'Services', href: '/services' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-md border-b border-white/10">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold flex items-center gap-2 text-white">
                        <span className="text-primary text-3xl">🌸</span>
                        <span className="tracking-wide">Kshetra</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8 text-white/70">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium hover:text-primary transition-colors hover:text-white"
                            >
                                {link.name}
                            </Link>
                        ))}
                        {user ? (
                            <Link
                                href={user.role === 'SUPER_ADMIN' ? '/dashboard/admin' : '/dashboard/customer'}
                                className="text-sm font-medium hover:text-primary transition-colors"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
                                Login
                            </Link>
                        )}
                    </nav>

                    {/* CTA & User */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link href="/booking">
                            <Button variant="primary" size="sm">
                                Start Your Booking
                            </Button>
                        </Link>
                        {user && (
                            <button
                                onClick={handleLogout}
                                className="p-2 text-white/40 hover:text-white transition-colors"
                                title="Logout"
                            >
                                <LogOut size={20} />
                            </button>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

            </header>

            {/* Mobile Drawer (Moved outside header for absolute isolation) */}
            <div
                className={`fixed inset-0 min-h-screen w-full z-[9999] transition-transform duration-500 md:hidden ${isOpen ? 'translate-y-0' : '-translate-y-full'
                    }`}
                style={{ backgroundColor: '#1F1522', opacity: 1 }}
            >
                <div className="container mx-auto px-6 h-full flex flex-col">
                    {/* Drawer Header */}
                    <div className="h-20 flex items-center justify-between border-b border-white/5">
                        <Link href="/" className="text-2xl font-bold flex items-center gap-2 text-white" onClick={() => setIsOpen(false)}>
                            <span className="text-primary text-3xl">🌸</span>
                            <span className="tracking-wide">Kshetra</span>
                        </Link>
                        <button
                            className="text-white p-2 hover:bg-white/5 rounded-full transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            <X className="w-8 h-8" />
                        </button>
                    </div>

                    <div className="flex-1 py-12 flex flex-col">
                        <nav className="flex flex-col gap-8 mb-12">
                            {navLinks.map((link, idx) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-4xl font-serif text-white hover:text-primary transition-all duration-300 transform ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                                        }`}
                                    style={{ transitionDelay: `${isOpen ? idx * 100 + 200 : 0}ms` }}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            {user ? (
                                <Link
                                    href={user.role === 'SUPER_ADMIN' ? '/dashboard/admin' : '/dashboard/customer'}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-4xl font-serif text-white hover:text-primary transition-all duration-300 transform flex items-center gap-4 ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                                        }`}
                                    style={{ transitionDelay: `${isOpen ? navLinks.length * 100 + 200 : 0}ms` }}
                                >
                                    <UserIcon size={32} className="text-primary" /> Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    onClick={() => setIsOpen(false)}
                                    className={`text-4xl font-serif text-white hover:text-primary transition-all duration-300 transform ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                                        }`}
                                    style={{ transitionDelay: `${isOpen ? navLinks.length * 100 + 200 : 0}ms` }}
                                >
                                    Login
                                </Link>
                            )}
                        </nav>

                        <div className={`mt-auto pb-12 flex flex-col gap-5 transform transition-all duration-500 delay-500 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <Link href="/booking" onClick={() => setIsOpen(false)}>
                                <Button variant="primary" size="lg" className="w-full text-xl h-16 shadow-2xl shadow-primary/30 active:scale-[0.98] transition-transform">
                                    <ShoppingBag size={24} className="mr-3" /> Start Your Booking
                                </Button>
                            </Link>
                            {user && (
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="w-full h-16 text-xl border-white/10 text-white hover:bg-white/5 active:scale-[0.98] transition-transform"
                                    onClick={handleLogout}
                                >
                                    <LogOut size={24} className="mr-3" /> Logout
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
