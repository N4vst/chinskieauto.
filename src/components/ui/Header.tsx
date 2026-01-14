'use client';

import Link from 'next/link';
import { Menu, X, Car } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navLinks = [
        { href: '/cars', label: 'Baza Aut' },
        { href: '/compare', label: 'Porównywarka' },
        { href: '/rankings', label: 'Rankingi' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/5">
            <div className="container-padding max-w-7xl mx-auto flex items-center justify-between h-16">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-white/10 to-white/5 border border-white/10 group-hover:border-white/20 transition-all">
                        <Car className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-semibold text-lg tracking-tight text-white/90 group-hover:text-white transition-colors">
                        Chińskie<span className="text-white/40">Auto</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-all"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="w-px h-6 bg-white/10 mx-2" />
                    <Link
                        href="/login"
                        className="ml-2 px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all"
                    >
                        Zaloguj
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                    {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-zinc-950 border-b border-white/10 animate-fade-in">
                    <nav className="flex flex-col p-4 gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-base font-medium p-3 text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};


