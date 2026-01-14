import Link from 'next/link';
import {
    ChevronLeft,
    Car as CarIcon,
    Zap,
    Gauge,
    Battery,
    Fuel,
    Check,
    Info,
    Calendar,
    MapPin,
    ArrowRight,
    Activity,
    Share2,
    Download
} from 'lucide-react';
import { db } from '@/db';
import { cars } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface CarDetailPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: CarDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const result = await db.select().from(cars).where(eq(cars.slug, slug)).limit(1);
    const car = result[0];

    if (!car) return { title: 'Auto nie znalezione' };

    return {
        title: `${car.brand} ${car.model} - Dane Techniczne | ChińskieAuto.pl`,
        description: `Sprawdź detale ${car.brand} ${car.model}. Cena: ${car.pricePln} PLN. Zasięg: ${car.rangeKm} km. Bateria: ${car.batteryKwh} kWh.`,
    };
}

export default async function CarDetailPage({ params }: CarDetailPageProps) {
    const { slug } = await params;
    const result = await db.select().from(cars).where(eq(cars.slug, slug)).limit(1);
    const car = result[0];

    if (!car) notFound();

    return (
        <main className="min-h-screen bg-zinc-950 text-white selection:bg-emerald-500/20 pb-20 pt-16">
            {/* Background Texture */}
            <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />

            {/* Navigation Header */}
            <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center">
                <div className="container mx-auto container-padding flex items-center justify-between">
                    <Link href="/cars" className="flex items-center text-xs font-mono text-zinc-400 hover:text-white uppercase tracking-wider transition-colors">
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Powrót do bazy
                    </Link>
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-white/5 rounded-full text-zinc-400 hover:text-white transition-colors">
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto container-padding pt-10">
                {/* Hero / Header Node */}
                <div className="grid md:grid-cols-12 gap-8 mb-12">
                    <div className="md:col-span-8">
                        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-xs font-bold text-emerald-400 uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Dostępny w Polsce
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-2">
                            {car.brand} <span className="text-zinc-600">{car.model}</span>
                        </h1>
                        <p className="text-lg text-zinc-400 max-w-2xl font-light">
                            {car.segment} / {car.driveType} / Model 2024
                        </p>
                    </div>
                    <div className="md:col-span-4 flex flex-col justify-center items-end text-right">
                        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Cena Katalogowa</div>
                        <div className="text-4xl font-mono font-bold text-white tracking-tight">
                            {car.pricePln.toLocaleString('pl-PL')} <span className="text-lg text-zinc-600">PLN</span>
                        </div>
                        <div className="text-xs text-emerald-500 mt-2 flex items-center gap-1 justify-end">
                            <Check className="w-3 h-3" /> Cena brutto (VAT 23%)
                        </div>
                    </div>
                </div>

                {/* Main Dashboard Grid */}
                <div className="grid md:grid-cols-12 gap-6 items-start">

                    {/* Left Column - Visuals & Specs Node Graph */}
                    <div className="md:col-span-8 space-y-6">

                        {/* Hero Image Block */}
                        <div className="aspect-video bg-zinc-900 rounded-2xl border border-white/5 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 via-transparent to-zinc-900/50 z-10" />

                            {/* Placeholder Car Visual */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <CarIcon className="w-32 h-32 text-zinc-800" />
                            </div>

                            <div className="absolute bottom-6 left-6 z-20">
                                <div className="text-xs font-mono text-zinc-500 mb-1">VISUAL_ID: {car.slug.toUpperCase()}</div>
                                <div className="flex gap-2">
                                    <div className="w-2 h-2 rounded-full bg-white/20" />
                                    <div className="w-2 h-2 rounded-full bg-white/20" />
                                    <div className="w-2 h-2 rounded-full bg-white" />
                                </div>
                            </div>
                        </div>

                        {/* Specs Node Graph */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Node 1: Range */}
                            <div className="tech-card p-6 rounded-xl border-t-2 border-t-emerald-500 relative">
                                <div className="absolute top-4 right-4 opacity-20">
                                    <Battery className="w-8 h-8 text-emerald-500" />
                                </div>
                                <div className="text-sm text-zinc-500 uppercase tracking-wider mb-2">Zasięg (WLTP)</div>
                                <div className="text-4xl font-bold text-white mb-1">{car.rangeKm} <span className="text-lg text-zinc-600">km</span></div>
                                <div className="h-1 w-full bg-zinc-800 rounded-full mt-4 overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[80%]" />
                                </div>
                            </div>

                            {/* Node 2: Performance */}
                            <div className="tech-card p-6 rounded-xl border-t-2 border-t-blue-500 relative">
                                <div className="absolute top-4 right-4 opacity-20">
                                    <Gauge className="w-8 h-8 text-blue-500" />
                                </div>
                                <div className="text-sm text-zinc-500 uppercase tracking-wider mb-2">0-100 km/h</div>
                                <div className="text-4xl font-bold text-white mb-1">{car.acceleration0To100} <span className="text-lg text-zinc-600">s</span></div>
                                <div className="h-1 w-full bg-zinc-800 rounded-full mt-4 overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[65%]" />
                                </div>
                            </div>

                            {/* Node 3: Power */}
                            <div className="tech-card p-6 rounded-xl border-t-2 border-t-amber-500 relative">
                                <div className="absolute top-4 right-4 opacity-20">
                                    <Zap className="w-8 h-8 text-amber-500" />
                                </div>
                                <div className="text-sm text-zinc-500 uppercase tracking-wider mb-2">Moc Silnika</div>
                                <div className="text-4xl font-bold text-white mb-1">{car.powerHp} <span className="text-lg text-zinc-600">KM</span></div>
                                <div className="h-1 w-full bg-zinc-800 rounded-full mt-4 overflow-hidden">
                                    <div className="h-full bg-amber-500 w-[90%]" />
                                </div>
                            </div>
                        </div>

                        {/* Detailed Data Table */}
                        <div className="tech-card p-8 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Activity className="w-5 h-5 text-zinc-400" />
                                Dane Szczegółowe
                            </h3>

                            <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <span className="text-zinc-500">Pojemność Baterii</span>
                                    <span className="text-white font-mono">{car.batteryKwh} kWh</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <span className="text-zinc-500">Moment Obrotowy</span>
                                    <span className="text-white font-mono">{car.torqueNm} Nm</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <span className="text-zinc-500">Napęd</span>
                                    <span className="text-white font-mono">{car.driveType}</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-white/5">
                                    <span className="text-zinc-500">Segment</span>
                                    <span className="text-white font-mono">{car.segment}</span>
                                </div>
                                {car.hasLpg && (
                                    <div className="flex justify-between py-3 border-b border-white/5">
                                        <span className="text-zinc-500">Instalacja LPG</span>
                                        <span className="text-emerald-500 font-mono">TAK</span>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>

                    {/* Right Column - Action Panel */}
                    <div className="md:col-span-4 space-y-6">
                        {/* Dealer / Action Card */}
                        <div className="tech-card p-6 rounded-xl bg-zinc-900/50 border border-white/10 sticky top-24">
                            <div className="mb-6">
                                <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Dostępność</div>
                                <div className="flex items-center gap-2 text-white">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                    Autoryzowani Dealerzy
                                </div>
                            </div>

                            <div className="space-y-3">
                                {car.dealerUrl ? (
                                    <a
                                        href={car.dealerUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block w-full py-4 bg-white text-black font-bold text-center rounded-lg hover:bg-zinc-200 transition-colors uppercase tracking-wider text-sm"
                                    >
                                        Oferta Dealera
                                    </a>
                                ) : (
                                    <button disabled className="block w-full py-4 bg-zinc-800 text-zinc-500 font-bold text-center rounded-lg cursor-not-allowed uppercase tracking-wider text-sm">
                                        Niedostępne
                                    </button>
                                )}

                                <button className="block w-full py-4 bg-transparent border border-white/10 text-white font-bold text-center rounded-lg hover:bg-white/5 transition-colors uppercase tracking-wider text-sm">
                                    Umów Jazdę Próbną
                                </button>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5">
                                <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Finansowanie</div>
                                <div className="flex justify-between items-end mb-1">
                                    <span className="text-zinc-400 text-sm">Leasing od</span>
                                    <span className="text-xl font-mono text-white">
                                        {Math.round(car.pricePln / 60 * 1.1).toLocaleString('pl-PL')} <span className="text-sm text-zinc-600">PLN/mc</span>
                                    </span>
                                </div>
                                <div className="text-[10px] text-zinc-600">
                                    *Kalkulacja poglądowa: 10% wpłaty, 60 m-cy.
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
}
