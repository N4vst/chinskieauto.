'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Clock, X } from 'lucide-react';
import Fuse from 'fuse.js';
import type { Car } from '@/db/schema';

/**
 * Advanced SearchBar Component
 * 
 * Features:
 * - Autocomplete with fuzzy matching (Fuse.js)
 * - Search history stored in localStorage
 * - Real-time suggestions
 * - Keyboard navigation (Arrow up/down, Enter, Escape)
 */

interface SearchBarProps {
    cars: Car[];
}

interface SearchHistory {
    term: string;
    timestamp: number;
}

export default function SearchBar({ cars }: SearchBarProps) {
    const router = useRouter();
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<Car[]>([]);
    const [searchHistory, setSearchHistory] = useState<SearchHistory[]>([]);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const searchRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Initialize Fuse.js for fuzzy matching
    const fuse = new Fuse(cars, {
        keys: ['brand', 'model', 'driveType', 'segment'],
        threshold: 0.3, // Adjust for tolerance (0 = exact match, 1 = match anything)
        includeScore: true,
        minMatchCharLength: 2,
    });

    // Load search history from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem('searchHistory');
        if (stored) {
            try {
                const history = JSON.parse(stored) as SearchHistory[];
                setSearchHistory(history.slice(0, 5)); // Keep only last 5
            } catch (e) {
                console.error('Failed to parse search history', e);
            }
        }
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle search query changes
    useEffect(() => {
        if (query.trim().length >= 2) {
            const results = fuse.search(query);
            setSuggestions(results.slice(0, 5).map(r => r.item));
            setIsOpen(true);
            setSelectedIndex(-1);
        } else {
            setSuggestions([]);
            setIsOpen(false);
        }
    }, [query, fuse]);

    // Save search to history
    const saveToHistory = (term: string) => {
        const newHistory: SearchHistory[] = [
            { term, timestamp: Date.now() },
            ...searchHistory.filter(h => h.term.toLowerCase() !== term.toLowerCase()),
        ].slice(0, 5);

        setSearchHistory(newHistory);
        localStorage.setItem('searchHistory', JSON.stringify(newHistory));
    };

    // Navigate to car page
    const navigateToCar = (slug: string, brand: string, model: string) => {
        const searchTerm = `${brand} ${model}`;
        saveToHistory(searchTerm);
        setQuery('');
        setIsOpen(false);
        router.push(`/cars/${slug}`);
    };

    // Perform search (navigate to /cars with query)
    const performSearch = (searchTerm: string) => {
        if (searchTerm.trim()) {
            saveToHistory(searchTerm.trim());
            setQuery('');
            setIsOpen(false);
            router.push(`/cars?search=${encodeURIComponent(searchTerm.trim())}`);
        }
    };

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev < suggestions.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
                break;
            case 'Enter':
                e.preventDefault();
                if (selectedIndex >= 0 && suggestions[selectedIndex]) {
                    const car = suggestions[selectedIndex];
                    navigateToCar(car.slug, car.brand, car.model);
                } else {
                    performSearch(query);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                inputRef.current?.blur();
                break;
        }
    };

    // Clear search history
    const clearHistory = () => {
        setSearchHistory([]);
        localStorage.removeItem('searchHistory');
    };

    return (
        <div ref={searchRef} className="relative w-full max-w-2xl">
            {/* Search Input */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => query.length >= 2 && setIsOpen(true)}
                    placeholder="Szukaj marki, modelu lub typu napędu..."
                    className="w-full pl-12 pr-12 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                {query && (
                    <button
                        onClick={() => {
                            setQuery('');
                            setIsOpen(false);
                            inputRef.current?.focus();
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        <X className="h-5 w-5" />
                    </button>
                )}
            </div>

            {/* Dropdown with suggestions and history */}
            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
                    {/* Suggestions */}
                    {suggestions.length > 0 && (
                        <div>
                            <div className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50">
                                Wyniki wyszukiwania
                            </div>
                            {suggestions.map((car, index) => (
                                <button
                                    key={car.id}
                                    onClick={() => navigateToCar(car.slug, car.brand, car.model)}
                                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors ${selectedIndex === index ? 'bg-primary-50' : ''
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                {car.brand} {car.model}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                {car.driveType} • {car.segment || 'Auto'} • {car.pricePln.toLocaleString('pl-PL')} zł
                                            </p>
                                        </div>
                                        <Search className="h-4 w-4 text-gray-400" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Search History */}
                    {suggestions.length === 0 && searchHistory.length > 0 && (
                        <div>
                            <div className="px-4 py-2 flex items-center justify-between bg-gray-50">
                                <span className="text-xs font-semibold text-gray-500">
                                    Historia wyszukiwań
                                </span>
                                <button
                                    onClick={clearHistory}
                                    className="text-xs text-primary-600 hover:text-primary-700"
                                >
                                    Wyczyść
                                </button>
                            </div>
                            {searchHistory.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setQuery(item.term);
                                        performSearch(item.term);
                                    }}
                                    className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-4 w-4 text-gray-400 flex-shrink-0" />
                                        <span className="text-gray-700">{item.term}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* No results */}
                    {query.length >= 2 && suggestions.length === 0 && (
                        <div className="px-4 py-8 text-center text-gray-500">
                            <p>Brak wyników dla "{query}"</p>
                            <p className="text-sm mt-1">Spróbuj wpisać markę lub model auta</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
