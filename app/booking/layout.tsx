'use client';

import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
    { path: '/booking', label: 'Start' },
    { path: '/booking/airport', label: 'Arrival' },
    { path: '/booking/yoga', label: 'Yoga' },
    { path: '/booking/adventure', label: 'Adventure' },
    { path: '/booking/vehicle', label: 'Vehicle' },
    { path: '/booking/checkout', label: 'Review' },
];

export default function BookingLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const currentStepIndex = steps.findIndex((step) => step.path === pathname);

    return (
        <div className="min-h-screen pt-24 pb-12 bg-dark text-white">
            <div className="container mx-auto px-6">
                {/* Progress Bar */}
                <div className="mb-8 max-w-2xl mx-auto">
                    <div className="flex justify-between items-center text-xs font-medium text-white/40 mb-2">
                        <span>Start</span>
                        <span>Checkout</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-primary to-secondary"
                            initial={{ width: 0 }}
                            animate={{
                                width: `${((currentStepIndex + 1) / steps.length) * 100}%`,
                            }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>

                {/* Content with Transition */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="max-w-4xl mx-auto"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
