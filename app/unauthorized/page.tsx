'use client';

import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { ShieldAlert } from 'lucide-react';

export default function UnauthorizedPage() {
    const router = useRouter();

    return (
        <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-6 text-center">
            <div className="bg-white/5 p-12 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col items-center max-w-lg w-full">
                <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center text-red-400 mb-6">
                    <ShieldAlert size={40} />
                </div>

                <h1 className="text-3xl font-bold mb-4 font-serif text-white">Access Denied</h1>
                <p className="text-white/60 mb-8 text-lg">
                    You do not have permission to view this page. This area is restricted to authorized personnel only.
                </p>

                <div className="flex gap-4 w-full">
                    <Button
                        variant="outline"
                        onClick={() => router.back()}
                        className="flex-1"
                    >
                        Go Back
                    </Button>
                    <Button
                        onClick={() => router.push('/login')}
                        className="flex-1"
                    >
                        Login
                    </Button>
                </div>
            </div>
        </div>
    );
}
