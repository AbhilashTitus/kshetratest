import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-dark-lighter py-12 border-t border-white/10">
            <div className="container mx-auto px-6 text-center text-white/60 text-sm">
                <div className="mb-4 flex justify-center gap-6">
                    <Link href="#" className="hover:text-primary">
                        Terms
                    </Link>
                    <Link href="#" className="hover:text-primary">
                        Privacy
                    </Link>
                    <Link href="#" className="hover:text-primary">
                        Support
                    </Link>
                </div>
                <p>&copy; {new Date().getFullYear()} Kshetra Retreat. All rights reserved.</p>
            </div>
        </footer>
    );
}
