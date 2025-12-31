'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminRedirect() {
    const router = useRouter();

    useEffect(() => {
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => {
                if (data.user && data.user.role === 'SUPER_ADMIN') {
                    router.push('/dashboard/admin');
                } else {
                    router.push('/login?redirect=/admin');
                }
            })
            .catch(() => {
                router.push('/login?redirect=/admin');
            });
    }, [router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark">
            <div className="text-white flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="font-serif italic text-lg opacity-50">Verifying credentials...</p>
            </div>
        </div>
    );
}
