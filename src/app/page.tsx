import Link from 'next/link';
import { Car, Zap, TrendingUp, Search, ArrowRight, Activity, Battery, Gauge } from 'lucide-react';
import { db } from '@/db';
import { cars } from '@/db/schema';


export default async function HomePage() {
    return (
        <main className="min-h-screen bg-zinc-950 text-white overflow-hidden relative selection:bg-white/20">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-grid-small-white bg-grid-small-mask z-0 pointer-events-none" />

            <div className="container-padding max-w-7xl mx-auto relative z-10 pt-24 pb-12">

                {/* Dashboard-like Hero Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-400 mb-4">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            SYSTEM_ONLINE
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-white">
                            Chińskie<span className="text-zinc-600">Auto</span>
                            <span className="text-emerald-500 text-6xl">.</span>
                        </h1>
                        <p className="text-zinc-400 text-lg max-w-xl leading-relaxed">
                            Baza danych i specyfikacji technicznych chińskich samochodów elektrycznych dostępnych w Polsce. Analiza zasięgu, baterii i osiągów.
                        </p>
                    </div>

                    <div className="flex gap-4 mt-8 md:mt-0">
                        <Link href="/cars" className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-zinc-200 transition-colors">
                            Baza Modeli <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link href="/compare" className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold border border-white/20 hover:bg-white/5 transition-colors">
                            Porównywarka
                        </Link>
                    </div>
                </div>

                {/* Dashboard Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                    {/* Main Flow - Left Column (Navigation/Stats) */}
                    <div className="md:col-span-8 space-y-6">
                        {/* Status Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="tech-card p-6 rounded-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Car className="w-16 h-16" />
                                </div>
                                <div className="text-zinc-400 text-xs font-mono mb-2 uppercase tracking-wider">Dostępne Modele</div>
                                <div className="text-4xl font-bold text-white">60+</div>
                                <div className="mt-4 flex items-center text-xs text-emerald-400">
                                    <TrendingUp className="w-3 h-3 mr-1" /> +5 w tym mies.
                                </div>
                            </div>

                            <div className="tech-card p-6 rounded-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Zap className="w-16 h-16" />
                                </div>
                                <div className="text-zinc-400 text-xs font-mono mb-2 uppercase tracking-wider">Średni Zasięg</div>
                                <div className="text-4xl font-bold text-white">450 <span className="text-lg text-zinc-500 font-normal">km</span></div>
                                <div className="mt-4 text-xs text-zinc-500">WLTP Combined</div>
                            </div>

                            <div className="tech-card p-6 rounded-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Activity className="w-16 h-16" />
                                </div>
                                <div className="text-zinc-400 text-xs font-mono mb-2 uppercase tracking-wider">Aktualizacje</div>
                                <div className="text-4xl font-bold text-white">24h</div>
                                <div className="mt-4 text-xs text-zinc-500">Ostatnia: Dzisiaj</div>
                            </div>
                        </div>

                        {/* Recent Brands */}
                        <div className="tech-card rounded-xl p-8 relative min-h-[300px] border-l-4 border-l-emerald-500">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                                Aktywne Marki
                            </h3>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                                {['MG', 'BYD', 'NIO', 'Omoda', 'XPeng', 'Zeekr', 'Leapmotor', 'Hongqi'].map((brand, i) => (
                                    <Link key={brand} href={`/cars?brand=${brand}`} className="group bg-zinc-900/50 border border-white/5 hover:border-emerald-500/50 p-4 rounded-lg transition-all hover:-translate-y-1 relative">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                {/* Green dot on hover */}
                                                <span className="w-2 h-2 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                                <span className="font-semibold text-zinc-300 group-hover:text-white">{brand}</span>
                                            </div>
                                            <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-emerald-500 transition-colors" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Quick Actions / Search */}
                    <div className="md:col-span-4 space-y-6">
                        {/* Search Module */}
                        <div className="tech-card p-6 rounded-xl border-t-4 border-t-white/20">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <Search className="w-4 h-4 text-zinc-400" />
                                Szukaj Modelu
                            </h3>
                            <div className="relative group">
                                <input
                                    type="text"
                                    placeholder="np. NIO ET5..."
                                    className="w-full bg-black/50 border border-white/10 rounded-lg py-3 px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-colors"
                                />
                                <div className="absolute right-3 top-3.5 text-xs text-zinc-600 border border-white/5 px-1.5 rounded bg-white/5">CMD+K</div>
                            </div>
                            <div className="mt-4 flex flex-wrap gap-2">
                                <span className="text-xs text-zinc-500 uppercase">Popularne:</span>
                                {['MG4', 'Seal', 'Omoda 5'].map(tag => (
                                    <Link key={tag} href={`/cars/${tag.toLowerCase().replace(' ', '-')}`} className="text-xs px-2 py-1 bg-white/5 hover:bg-white/10 rounded text-zinc-300 transition-colors">
                                        {tag}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Feature Promo */}
                        <div className="tech-card p-6 rounded-xl bg-gradient-to-b from-zinc-900 to-black relative overflow-hidden">
                            <div className="absolute inset-0 bg-grid-small-white opacity-50 mix-blend-overlay"></div>

                            <h3 className="text-lg font-bold mb-2 relative z-10">Porównywarka Specs</h3>
                            <p className="text-sm text-zinc-400 mb-6 relative z-10">
                                Zestaw kluczowe parametry techniczne samochodów obok siebie.
                            </p>

                            <div className="space-y-3 relative z-10">
                                <div className="flex items-center gap-3 text-sm text-zinc-300">
                                    <Battery className="w-4 h-4 text-emerald-500" />
                                    <span>Pojemność Baterii</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-zinc-300">
                                    <Gauge className="w-4 h-4 text-blue-500" />
                                    <span>Przyspieszenie 0-100</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-zinc-300">
                                    <Zap className="w-4 h-4 text-amber-500" />
                                    <span>Moc silnika (KM)</span>
                                </div>
                            </div>

                            <Link href="/compare" className="mt-6 block w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-center text-sm font-medium transition-colors relative z-10">
                                Otwórz Porównywarkę
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
