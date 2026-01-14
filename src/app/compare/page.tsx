import Link from 'next/link';
import { ChevronLeft, ArrowRightLeft, Plus, Zap, Battery, Gauge, Info, Check, X } from 'lucide-react';
import { db } from '@/db';
import { cars } from '@/db/schema';
import { inArray } from 'drizzle-orm';
import type { Car } from '@/db/schema';

interface ComparePageProps {
    searchParams: Promise<{
        slugs?: string;
    }>;
}

// Helper: Best value indices
function getBestValueIndices(values: (number | null)[], lowerIsBetter: boolean = false): number[] {
    const validValues = values.map((v, i) => ({ value: v, index: i })).filter(v => v.value !== null);
    if (validValues.length === 0) return [];

    const sortedValues = [...validValues].sort((a, b) =>
        lowerIsBetter ? a.value! - b.value! : b.value! - a.value!
    );

    const bestValue = sortedValues[0]?.value;
    if (bestValue === undefined) return [];

    return validValues.filter(v => v.value === bestValue).map(v => v.index);
}

// Helper: Comparison Bar
function ComparisonBar({ value, max, colorClass = "bg-emerald-500" }: { value: number | null, max: number, colorClass?: string }) {
    if (!value) return <span className="text-zinc-600">-</span>;
    const percentage = Math.min(100, Math.max(5, (value / max) * 100));

    return (
        <div className="w-full flex flex-col items-center gap-1.5">
            <span className="font-mono font-bold text-white">{value}</span>
            <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${colorClass} opacity-80`} style={{ width: `${percentage}%` }} />
            </div>
        </div>
    );
}

export default async function ComparePage({ searchParams }: ComparePageProps) {
    const params = await searchParams;
    const slugs = params.slugs?.split(',').filter(Boolean) || [];

    let carsList: Car[] = [];
    let errorMessage: string | null = null;

    if (slugs.length > 0) {
        if (slugs.length < 2) errorMessage = 'Wybierz min. 2 auta';
        else if (slugs.length > 4) errorMessage = 'Max 4 auta';
        else {
            const results = await db.select().from(cars).where(inArray(cars.slug, slugs));
            carsList = slugs.map(s => results.find(c => c.slug === s)).filter((c): c is Car => !!c);
            if (carsList.length !== slugs.length) errorMessage = 'Nie znaleziono niektórych aut';
        }
    }

    // Calculations
    const prices = carsList.map(c => c.pricePln);
    const powers = carsList.map(c => c.powerHp);
    const ranges = carsList.map(c => c.rangeKm);
    const accels = carsList.map(c => c.acceleration0To100 ? parseFloat(c.acceleration0To100) : null);

    const bestPrice = getBestValueIndices(prices, true);
    const bestPower = getBestValueIndices(powers);
    const bestRange = getBestValueIndices(ranges);
    const bestAccel = getBestValueIndices(accels, true);

    const maxPower = Math.max(...powers.filter(Number) as number[]) || 1;
    const maxRange = Math.max(...ranges.filter(Number) as number[]) || 1;

    return (
        <main className="min-h-screen bg-zinc-950 text-white selection:bg-emerald-500/20 pb-20">
            <div className="fixed inset-0 bg-grid-small-white bg-grid-small-mask z-0 pointer-events-none" />

            {/* Header */}
            <header className="sticky top-16 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center">
                <div className="container mx-auto container-padding flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center text-xs font-mono text-zinc-400 hover:text-white uppercase tracking-wider transition-colors">
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            Index
                        </Link>
                        <div className="h-4 w-px bg-zinc-800"></div>
                        <h1 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                            <ArrowRightLeft className="w-4 h-4 text-emerald-500" />
                            Porównywarka
                        </h1>
                    </div>

                    {carsList.length > 0 && carsList.length < 4 && (
                        <Link href="/cars" className="text-xs font-mono text-emerald-500 hover:text-emerald-400 border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 rounded flex items-center gap-2 hover:bg-emerald-500/20 transition-colors">
                            <Plus className="w-3 h-3" /> DODAJ MODEL
                        </Link>
                    )}
                </div>
            </header>

            <section className="relative z-10 py-12">
                <div className="container mx-auto container-padding">
                    {errorMessage && (
                        <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 flex items-center gap-3">
                            <Info className="w-5 h-5" /> {errorMessage}
                        </div>
                    )}

                    {carsList.length < 2 ? (
                        <div className="tech-card max-w-xl mx-auto p-12 text-center rounded-2xl border border-dashed border-zinc-800">
                            <ArrowRightLeft className="w-16 h-16 text-zinc-700 mx-auto mb-6" />
                            <h2 className="text-2xl font-bold text-white mb-2">Rozpocznij Analizę</h2>
                            <p className="text-zinc-500 mb-8 max-w-xs mx-auto">Wybierz minimum 2 modele z bazy danych, aby zestawić ich parametry techniczne.</p>
                            <Link href="/cars" className="inline-block px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition-colors">
                                Przeglądaj Katalog
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto pb-6 custom-scrollbar">
                            <div className="min-w-[800px] bg-zinc-900/50 rounded-xl border border-white/5 overflow-hidden backdrop-blur-sm">

                                {/* Header Row */}
                                <div className="grid divide-x divide-white/5 bg-zinc-950 border-b border-white/5 sticky top-0" style={{ gridTemplateColumns: `200px repeat(${carsList.length}, 1fr)` }}>
                                    <div className="p-6 flex items-end text-xs font-mono text-zinc-500 uppercase">SPEC_ID</div>
                                    {carsList.map((car) => (
                                        <div key={car.id} className="p-6 text-center relative group">
                                            <Link href={`/cars/${car.slug}`} className="block">
                                                <div className="text-xl font-bold text-white mb-1 group-hover:text-emerald-500 transition-colors">{car.model}</div>
                                                <div className="text-xs text-zinc-500 uppercase tracking-widest">{car.brand}</div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>

                                {/* Price Section */}
                                <div className="bg-white/5 px-6 py-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-y border-white/5">Cena</div>
                                <div className="grid divide-x divide-white/5 border-b border-white/5" style={{ gridTemplateColumns: `200px repeat(${carsList.length}, 1fr)` }}>
                                    <div className="p-4 text-sm text-zinc-400 flex items-center">Cena Katalogowa</div>
                                    {carsList.map((car, idx) => (
                                        <div key={car.id} className={`p-4 text-center flex flex-col justify-center ${bestPrice.includes(idx) ? 'bg-emerald-500/5' : ''}`}>
                                            <span className={`font-mono text-lg font-bold ${bestPrice.includes(idx) ? 'text-emerald-400' : 'text-white'}`}>
                                                {car.pricePln.toLocaleString('pl-PL')}
                                            </span>
                                            {bestPrice.includes(idx) && <span className="text-[9px] text-emerald-600 uppercase mt-1 font-bold tracking-wider">Najniższa</span>}
                                        </div>
                                    ))}
                                </div>

                                {/* Performance Section */}
                                <div className="bg-white/5 px-6 py-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-y border-white/5 mt-4">Osiągi</div>

                                {/* Power */}
                                <div className="grid divide-x divide-white/5 border-b border-white/5" style={{ gridTemplateColumns: `200px repeat(${carsList.length}, 1fr)` }}>
                                    <div className="p-4 text-sm text-zinc-400 flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> Moc (KM)</div>
                                    {carsList.map((car, idx) => (
                                        <div key={car.id} className={`p-4 ${bestPower.includes(idx) ? 'bg-amber-500/5' : ''}`}>
                                            <ComparisonBar value={car.powerHp} max={maxPower} colorClass={bestPower.includes(idx) ? 'bg-amber-500' : 'bg-zinc-600'} />
                                        </div>
                                    ))}
                                </div>

                                {/* Acceleration */}
                                <div className="grid divide-x divide-white/5 border-b border-white/5" style={{ gridTemplateColumns: `200px repeat(${carsList.length}, 1fr)` }}>
                                    <div className="p-4 text-sm text-zinc-400 flex items-center gap-2"><Gauge className="w-4 h-4 text-blue-500" /> 0-100 km/h</div>
                                    {carsList.map((car, idx) => (
                                        <div key={car.id} className={`p-4 text-center ${bestAccel.includes(idx) ? 'bg-blue-500/5' : ''}`}>
                                            <span className={`font-mono font-bold text-lg ${bestAccel.includes(idx) ? 'text-blue-400' : 'text-white'}`}>
                                                {car.acceleration0To100}s
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* Range */}
                                <div className="grid divide-x divide-white/5 border-b border-white/5" style={{ gridTemplateColumns: `200px repeat(${carsList.length}, 1fr)` }}>
                                    <div className="p-4 text-sm text-zinc-400 flex items-center gap-2"><Battery className="w-4 h-4 text-emerald-500" /> Zasięg WLTP</div>
                                    {carsList.map((car, idx) => (
                                        <div key={car.id} className={`p-4 ${bestRange.includes(idx) ? 'bg-emerald-500/5' : ''}`}>
                                            <ComparisonBar value={car.rangeKm} max={maxRange} colorClass={bestRange.includes(idx) ? 'bg-emerald-500' : 'bg-zinc-600'} />
                                        </div>
                                    ))}
                                </div>

                                {/* Specs Section */}
                                <div className="bg-white/5 px-6 py-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-y border-white/5 mt-4">Detale</div>

                                <div className="grid divide-x divide-white/5 border-b border-white/5" style={{ gridTemplateColumns: `200px repeat(${carsList.length}, 1fr)` }}>
                                    <div className="p-4 text-sm text-zinc-400">Bateria</div>
                                    {carsList.map((car) => (
                                        <div key={car.id} className="p-4 text-center font-mono text-white text-sm">
                                            {car.batteryKwh ? `${car.batteryKwh} kWh` : '-'}
                                        </div>
                                    ))}
                                </div>

                                <div className="grid divide-x divide-white/5 border-b border-white/5" style={{ gridTemplateColumns: `200px repeat(${carsList.length}, 1fr)` }}>
                                    <div className="p-4 text-sm text-zinc-400">Napęd</div>
                                    {carsList.map((car) => (
                                        <div key={car.id} className="p-4 text-center font-mono text-white text-sm">
                                            {car.driveType}
                                        </div>
                                    ))}
                                </div>
                                <div className="grid divide-x divide-white/5 border-b border-white/5" style={{ gridTemplateColumns: `200px repeat(${carsList.length}, 1fr)` }}>
                                    <div className="p-4 text-sm text-zinc-400">LPG</div>
                                    {carsList.map((car) => (
                                        <div key={car.id} className="p-4 text-center font-mono text-white text-sm flex justify-center">
                                            {car.hasLpg ? <Check className="w-4 h-4 text-emerald-500" /> : <span className="text-zinc-700">-</span>}
                                        </div>
                                    ))}
                                </div>

                            </div>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
