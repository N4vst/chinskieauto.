import Link from 'next/link';
import { Car, ChevronLeft, Battery, Zap, Gauge, ArrowRight } from 'lucide-react';
import { db } from '@/db';
import { cars } from '@/db/schema';
import { eq, and, gte, lte, inArray, desc, asc } from 'drizzle-orm';
import type { DriveType, Segment } from '@/db/schema';
import FilterSidebar from '@/components/FilterSidebar';

interface CarsPageProps {
    searchParams: Promise<{
        brand?: string;
        driveType?: string;
        minPrice?: string;
        maxPrice?: string;
        segment?: string;
        sortBy?: string;
        sortOrder?: string;
    }>;
}

export default async function CarsPage({ searchParams }: CarsPageProps) {
    const params = await searchParams;

    // Parse filters from URL
    const brandFilter = params.brand?.split(',');
    const driveTypeFilter = params.driveType as DriveType | undefined;
    const minPrice = params.minPrice ? parseInt(params.minPrice, 10) : undefined;
    const maxPrice = params.maxPrice ? parseInt(params.maxPrice, 10) : undefined;
    const segmentFilter = params.segment as Segment | undefined;
    const sortBy = params.sortBy || 'price';
    const sortOrder = params.sortOrder || 'asc';

    // Build query conditions
    const conditions = [];

    if (brandFilter && brandFilter.length > 0) {
        conditions.push(inArray(cars.brand, brandFilter));
    }

    if (driveTypeFilter) {
        conditions.push(eq(cars.driveType, driveTypeFilter));
    }

    if (minPrice) {
        conditions.push(gte(cars.pricePln, minPrice));
    }

    if (maxPrice) {
        conditions.push(lte(cars.pricePln, maxPrice));
    }

    if (segmentFilter) {
        conditions.push(eq(cars.segment, segmentFilter));
    }

    // Determine sort column
    const sortColumnMap: Record<string, any> = {
        price: cars.pricePln,
        power: cars.powerHp,
        range: cars.rangeKm,
        acceleration: cars.acceleration0To100,
    };

    const sortColumn = sortColumnMap[sortBy] || cars.pricePln;
    const sortFn = sortOrder === 'desc' ? desc : asc;

    // Fetch cars from database
    const carsList = await db
        .select()
        .from(cars)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(sortFn(sortColumn));

    return (
        <main className="min-h-screen bg-zinc-950 text-white pb-20 selection:bg-emerald-500/20">
            {/* Background Grid */}
            <div className="fixed inset-0 bg-grid-small-white bg-grid-small-mask z-0 pointer-events-none" />

            {/* Header */}
            <section className="relative z-10 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl sticky top-16 md:top-[64px]">
                <div className="container mx-auto container-padding py-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <Link
                                href="/"
                                className="inline-flex items-center text-xs font-mono text-zinc-500 hover:text-white mb-2 transition-colors uppercase tracking-wider"
                            >
                                <ChevronLeft className="h-3 w-3 mr-1" />
                                Index
                            </Link>
                            <h1 className="text-3xl font-bold tracking-tight">
                                Baza Danych <span className="text-emerald-500">.</span>
                            </h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg">
                                STATUS: <strong className="text-emerald-500">ONLINE</strong>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg">
                                WYNIKÓW: <strong className="text-white">{carsList.length}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="relative z-10 py-8 md:py-12">
                <div className="container mx-auto container-padding">
                    <div className="grid lg:grid-cols-4 gap-8 items-start">
                        {/* Filters Sidebar */}
                        <aside className="lg:col-span-1 sticky top-36">
                            <FilterSidebar />
                        </aside>

                        {/* Cars Grid */}
                        <div className="lg:col-span-3">
                            {carsList.length === 0 ? (
                                <div className="tech-card p-12 text-center rounded-2xl border border-dashed border-zinc-800">
                                    <Car className="h-16 w-16 text-zinc-700 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        Brak wyników
                                    </h3>
                                    <p className="text-zinc-500 max-w-md mx-auto">
                                        System nie znalazł pojazdów spełniających podane kryteria. Zresetuj filtry aby zobaczyć pełną bazę.
                                    </p>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {carsList.map((car) => (
                                        <Link
                                            key={car.id}
                                            href={`/cars/${car.slug}`}
                                            className="group flex flex-col tech-card rounded-xl overflow-hidden hover:border-emerald-500/50 transition-all duration-500 hover:-translate-y-1 relative"
                                        >
                                            {/* Top Bar / Status */}
                                            <div className="absolute top-3 right-3 z-20">
                                                <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border backdrop-blur-md ${car.driveType === 'BEV' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                        car.driveType === 'PHEV' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                                            'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                                    }`}>
                                                    {car.driveType}
                                                </span>
                                            </div>

                                            {/* Image Area - Abstraction for now */}
                                            <div className="aspect-[16/10] bg-zinc-900 relative overflow-hidden group-hover:bg-zinc-800 transition-colors border-b border-white/5">
                                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950/0 to-zinc-950/0 opacity-50 group-hover:opacity-100 transition-opacity"></div>

                                                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-zinc-700 group-hover:text-zinc-500 transition-colors">
                                                    <Car className="h-16 w-16 mb-4 opacity-50 group-hover:scale-110 transition-transform duration-500" />
                                                    <span className="text-xs font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Wizualizacja</span>
                                                </div>

                                                {/* Price Overlay */}
                                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent flex items-end justify-between">
                                                    <div>
                                                        <div className="text-[10px] text-zinc-400 uppercase tracking-wider mb-0.5">Cena Katalogowa</div>
                                                        <div className="font-mono text-xl text-white font-bold tracking-tight">
                                                            {car.pricePln.toLocaleString('pl-PL')} <span className="text-sm font-normal text-zinc-500">PLN</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Content Area */}
                                            <div className="p-5 flex flex-col flex-1 bg-zinc-950">
                                                <div className="mb-6">
                                                    <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                                                        {car.brand}
                                                        <div className="h-px bg-zinc-800 flex-1"></div>
                                                    </div>
                                                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                                                        {car.model}
                                                    </h3>
                                                </div>

                                                {/* Specs Grid */}
                                                <div className="grid grid-cols-3 gap-2 mt-auto">
                                                    <div className="bg-white/5 rounded p-2 border border-white/5">
                                                        <Battery className="w-3 h-3 text-emerald-500 mb-1" />
                                                        <div className="text-lg font-bold text-white leading-none mb-0.5">{car.rangeKm}</div>
                                                        <div className="text-[9px] text-zinc-500 uppercase tracking-wider">Km (WLTP)</div>
                                                    </div>
                                                    <div className="bg-white/5 rounded p-2 border border-white/5">
                                                        <Gauge className="w-3 h-3 text-blue-500 mb-1" />
                                                        <div className="text-lg font-bold text-white leading-none mb-0.5">{car.acceleration0To100}</div>
                                                        <div className="text-[9px] text-zinc-500 uppercase tracking-wider">Sec 0-100</div>
                                                    </div>
                                                    <div className="bg-white/5 rounded p-2 border border-white/5">
                                                        <Zap className="w-3 h-3 text-amber-500 mb-1" />
                                                        <div className="text-lg font-bold text-white leading-none mb-0.5">{car.powerHp}</div>
                                                        <div className="text-[9px] text-zinc-500 uppercase tracking-wider">KM</div>
                                                    </div>
                                                </div>

                                                {/* Action Hint */}
                                                <div className="mt-4 pt-4 border-t border-dashed border-white/10 flex items-center justify-between text-xs text-zinc-500 group-hover:text-white transition-colors">
                                                    <span className="font-mono">Szczegóły techniczne</span>
                                                    <ArrowRight className="w-3 h-3 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
