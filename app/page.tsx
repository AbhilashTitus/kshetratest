import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      {/* Background Gradient & Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-brand-dark/50 z-0" />
      {/* <div className="absolute inset-0 bg-[url('/palm-silhouette.png')] bg-no-repeat bg-bottom bg-cover opacity-20 pointer-events-none z-0">
         Placeholder for palm tree image if we had one, using gradient for now 
      </div> */}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center md:text-left md:flex md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-xl md:text-2xl font-light text-white/80 mb-2 tracking-widest uppercase">
            Book Rooms & Services
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-serif">
            All In <span className="text-primary italic font-serif">One Place</span>
          </h1>
          <p className="text-lg text-white/60 mb-8 max-w-lg font-light leading-relaxed">
            Find the perfect stay and trusted services in seconds. Browse rooms, book instantly, and get reliable help at your fingertips.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link href="/booking">
              <Button size="lg" className="w-full sm:w-auto px-8 py-6 rounded-full text-lg shadow-xl shadow-primary/30">
                Start Your Booking
              </Button>
            </Link>
            <Link href="/track">
              <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 py-6 rounded-full text-lg border-white/20 text-white hover:bg-white/10">
                Track Your Booking
              </Button>
            </Link>
          </div>
        </div>

        {/* Abstract Circle/Moon visualization */}
        <div className="hidden md:block absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
      </div>
    </div>
  );
}
