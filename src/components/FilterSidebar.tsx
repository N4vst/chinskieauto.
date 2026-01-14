'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Filter, X, Check, Search } from 'lucide-react';
import type { DriveType, Segment, Brand } from '@/db/schema';

const BRANDS: Brand[] = [
    'MG', 'BYD', 'Omoda', 'Jaecoo', 'Maxus',
    'BAIC', 'Exlantix', 'Jetour', 'Chery', 'Leapmotor',
    'NIO', 'Hongqi', 'Seres', 'XPeng', 'Denza'
];

const DRIVE_TYPES: DriveType[] = ['BEV', 'PHEV', 'HEV', 'ICE', 'ICE+LPG'];

const SEGMENTS: Segment[] = ['SUV', 'Sedan', 'Kombi', 'Hatchback', 'Coupe'];

export default function FilterSidebar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Parse current filters from URL
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [selectedDriveType, setSelectedDriveType] = useState<string>('');
    const [selectedSegment, setSelectedSegment] = useState<string>('');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 400000]);

    // Initialize from URL on mount
    useEffect(() => {
        const brandParam = searchParams.get('brand');
        if (brandParam) {
            setSelectedBrands(brandParam.split(','));
        }

        const driveTypeParam = searchParams.get('driveType');
        if (driveTypeParam) {
            setSelectedDriveType(driveTypeParam);
        }

        const segmentParam = searchParams.get('segment');
        if (segmentParam) {
            setSelectedSegment(segmentParam);
        }

        const minPrice = searchParams.get('minPrice');
        const maxPrice = searchParams.get('maxPrice');
        if (minPrice || maxPrice) {
            setPriceRange([
                minPrice ? parseInt(minPrice, 10) : 0,
                maxPrice ? parseInt(maxPrice, 10) : 400000
            ]);
        }
    }, [searchParams]);

    // Build URL from current filters
    const buildUrl = (
        brands: string[],
        driveType: string,
        segment: string,
        [minPrice, maxPrice]: [number, number]
    ) => {
        const params = new URLSearchParams();

        if (brands.length > 0) {
            params.set('brand', brands.join(','));
        }

        if (driveType) {
            params.set('driveType', driveType);
        }

        if (segment) {
            params.set('segment', segment);
        }

        if (minPrice > 0) {
            params.set('minPrice', minPrice.toString());
        }

        if (maxPrice < 400000) {
            params.set('maxPrice', maxPrice.toString());
        }

        return `/cars${params.toString() ? `?${params.toString()}` : ''}`;
    };

    // Update URL when filters change
    const updateFilters = (
        brands: string[],
        driveType: string,
        segment: string,
        priceRange: [number, number]
    ) => {
        const url = buildUrl(brands, driveType, segment, priceRange);
        router.push(url);
    };

    // Brand checkbox toggle
    const toggleBrand = (brand: string) => {
        const newBrands = selectedBrands.includes(brand)
            ? selectedBrands.filter(b => b !== brand)
            : [...selectedBrands, brand];
        setSelectedBrands(newBrands);
        updateFilters(newBrands, selectedDriveType, selectedSegment, priceRange);
    };

    // Drive type selection
    const selectDriveType = (driveType: string) => {
        const newDriveType = selectedDriveType === driveType ? '' : driveType;
        setSelectedDriveType(newDriveType);
        updateFilters(selectedBrands, newDriveType, selectedSegment, priceRange);
    };

    // Segment selection
    const selectSegment = (segment: string) => {
        const newSegment = selectedSegment === segment ? '' : segment;
        setSelectedSegment(newSegment);
        updateFilters(selectedBrands, selectedDriveType, newSegment, priceRange);
    };

    // Price range update
    const updatePriceRange = (newRange: [number, number]) => {
        setPriceRange(newRange);
        updateFilters(selectedBrands, selectedDriveType, selectedSegment, newRange);
    };

    // Clear all filters
    const clearAllFilters = () => {
        setSelectedBrands([]);
        setSelectedDriveType('');
        setSelectedSegment('');
        setPriceRange([0, 400000]);
        router.push('/cars');
    };

    const hasActiveFilters = selectedBrands.length > 0 || selectedDriveType || selectedSegment || priceRange[0] > 0 || priceRange[1] < 400000;

    return (
        <div className="tech-card rounded-xl border border-white/5 p-5">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-emerald-500" />
                    <h2 className="font-bold text-sm text-white uppercase tracking-wider">Konfigurator</h2>
                </div>
                {hasActiveFilters && (
                    <button
                        onClick={clearAllFilters}
                        className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 transition-colors px-2 py-1 rounded bg-white/5 hover:bg-white/10"
                    >
                        <X className="h-3 w-3" />
                        Reset
                    </button>
                )}
            </div>

            {/* Brands */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">Marka</h3>
                    <span className="text-xs text-zinc-600 bg-white/5 px-1.5 rounded">{BRANDS.length}</span>
                </div>

                <div className="space-y-1 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {BRANDS.map((brand) => (
                        <label
                            key={brand}
                            className={`flex items-center justify-between cursor-pointer p-2 rounded-lg transition-all border border-transparent ${selectedBrands.includes(brand)
                                    ? 'bg-white/10 border-white/10'
                                    : 'hover:bg-white/5'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedBrands.includes(brand)
                                        ? 'bg-emerald-500 border-emerald-500'
                                        : 'border-zinc-700 bg-zinc-900 group-hover:border-zinc-500'
                                    }`}>
                                    {selectedBrands.includes(brand) && <Check className="w-3 h-3 text-black" />}
                                </div>
                                <span className={`text-sm font-medium ${selectedBrands.includes(brand) ? 'text-white' : 'text-zinc-400'}`}>
                                    {brand}
                                </span>
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            {/* Drive Type */}
            <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4">Napęd</h3>
                <div className="flex flex-wrap gap-2">
                    {DRIVE_TYPES.map((driveType) => (
                        <button
                            key={driveType}
                            onClick={() => selectDriveType(driveType)}
                            className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${selectedDriveType === driveType
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.1)]'
                                : 'bg-black/20 text-zinc-500 border-white/5 hover:border-white/20 hover:text-zinc-300'
                                }`}
                        >
                            {driveType}
                        </button>
                    ))}
                </div>
            </div>

            {/* Segment */}
            <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4">Nadwozie</h3>
                <div className="space-y-1">
                    {SEGMENTS.map((segment) => (
                        <button
                            key={segment}
                            onClick={() => selectSegment(segment)}
                            className={`w-full text-left px-3 py-2 text-sm font-medium rounded-lg transition-all flex justify-between items-center ${selectedSegment === segment
                                ? 'bg-white/10 text-white'
                                : 'text-zinc-500 hover:bg-white/5 hover:text-zinc-300'
                                }`}
                        >
                            {segment}
                            {selectedSegment === segment && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div className="mb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4">
                    Budżet (PLN)
                </h3>
                <div className="space-y-6">
                    <div className="flex items-center justify-between text-xs font-mono">
                        <div className="bg-black/30 border border-white/5 px-2 py-1 rounded text-zinc-300">
                            {priceRange[0] / 1000}k
                        </div>
                        <div className="text-zinc-600">-</div>
                        <div className="bg-black/30 border border-white/5 px-2 py-1 rounded text-zinc-300">
                            {priceRange[1] / 1000}k
                        </div>
                    </div>
                    <div className="px-1">
                        <div className="relative h-1 bg-zinc-800 rounded-full">
                            <div
                                className="absolute h-full bg-emerald-500 rounded-full opacity-70"
                                style={{
                                    left: `${(priceRange[0] / 400000) * 100}%`,
                                    right: `${100 - (priceRange[1] / 400000) * 100}%`
                                }}
                            />
                        </div>
                        <div className="relative -mt-1">
                            <input
                                type="range"
                                min="0"
                                max="400000"
                                step="10000"
                                value={priceRange[0]}
                                onChange={(e) => {
                                    const newMin = parseInt(e.target.value, 10);
                                    if (newMin <= priceRange[1]) {
                                        setPriceRange([newMin, priceRange[1]]);
                                    }
                                }}
                                onMouseUp={() => updatePriceRange(priceRange)}
                                onTouchEnd={() => updatePriceRange(priceRange)}
                                className="absolute pointer-events-none appearance-none z-20 h-1 w-full bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500 [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(16,185,129,0.5)] [&::-webkit-slider-thumb]:appearance-none"
                            />
                            <input
                                type="range"
                                min="0"
                                max="400000"
                                step="10000"
                                value={priceRange[1]}
                                onChange={(e) => {
                                    const newMax = parseInt(e.target.value, 10);
                                    if (newMax >= priceRange[0]) {
                                        setPriceRange([priceRange[0], newMax]);
                                    }
                                }}
                                onMouseUp={() => updatePriceRange(priceRange)}
                                onTouchEnd={() => updatePriceRange(priceRange)}
                                className="absolute pointer-events-none appearance-none z-20 h-1 w-full bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500 [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(16,185,129,0.5)] [&::-webkit-slider-thumb]:appearance-none"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
