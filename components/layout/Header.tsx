import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Menu, X } from 'lucide-react';

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-md border-b border-white/10">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold flex items-center gap-2 text-white">
                    <span className="text-primary text-3xl">🌸</span>
                    <span className="tracking-wide">Kshetra</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                        Kshetra
                    </Link>
                    <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">
                        Services
                    </Link>
                    <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                        Contact
                    </Link>
                    <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
                        Login
                    </Link>
                </nav>

                {/* CTA */}
                <div className="hidden md:block">
                    <Link href="/booking">
                        <Button variant="primary" size="md">
                            Start Your Booking
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle (Simplified) */}
                <button className="md:hidden text-white">
                    <Menu className="w-6 h-6" />
                </button>
            </div>
        </header>
    );
}
