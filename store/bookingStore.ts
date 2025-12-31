import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type BookingService = {
    id: string; // Service ID or type
    name: string;
    price: number;
    type: 'AIRPORT' | 'YOGA' | 'ADVENTURE' | 'VEHICLE';
    details?: any; // Extra details like vehicle model or yoga plan
};

interface BookingState {
    services: BookingService[];
    addService: (service: BookingService) => void;
    removeService: (serviceId: string) => void;
    clearBooking: () => void;
    totalPrice: () => number;
}

export const useBookingStore = create<BookingState>()(
    persist(
        (set, get) => ({
            services: [],
            addService: (service) =>
                set((state) => {
                    // Prevent duplicates of same type if only 1 allowed? 
                    // Requirement says "Services one by one". 
                    // Assuming logical replacement for same type?
                    // For now, simple append, or filter out same type if needed.
                    const filtered = state.services.filter(s => s.type !== service.type);
                    return { services: [...filtered, service] };
                }),
            removeService: (id) =>
                set((state) => ({
                    services: state.services.filter((s) => s.id !== id),
                })),
            clearBooking: () => set({ services: [] }),
            totalPrice: () => get().services.reduce((acc, s) => acc + s.price, 0),
        }),
        {
            name: 'kshetra-booking-storage',
        }
    )
);
