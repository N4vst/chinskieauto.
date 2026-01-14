import Link from 'next/link';
import { Home, Search, Car } from 'lucide-react';

/**
 * Custom 404 Not Found Page
 * 
 * Displays when user navigates to non-existent route
 */

export default function NotFound() {
    return (
        <main className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="container mx-auto container-padding py-20 text-center">
                <div className="max-w-2xl mx-auto">
                    {/* 404 Icon */}
                    <div className="mb-8">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary-100 text-primary-600 mb-6">
                            <Search className="h-12 w-12" />
                        </div>
                        <h1 className="text-6xl font-bold text-gray-900 mb-4">
                            404
                        </h1>
                        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
                            Strona nie znaleziona
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Wygląda na to, że strona, której szukasz, nie istnieje lub została przeniesiona.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all shadow-md hover:shadow-lg"
                        >
                            <Home className="h-5 w-5 mr-2" />
                            Strona główna
                        </Link>
                        <Link
                            href="/cars"
                            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-primary-700 bg-white border-2 border-primary-200 rounded-lg hover:border-primary-400 transition-all shadow-sm hover:shadow-md"
                        >
                            <Car className="h-5 w-5 mr-2" />
                            Przeglądaj auta
                        </Link>
                    </div>

                    {/* Helpful Links */}
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <h3 className="text-sm font-semibold text-gray-700 mb-4">
                            Popularne strony
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                            <Link
                                href="/cars?driveType=BEV"
                                className="text-primary-600 hover:text-primary-700 hover:underline"
                            >
                                Samochody elektryczne (BEV)
                            </Link>
                            <Link
                                href="/compare"
                                className="text-primary-600 hover:text-primary-700 hover:underline"
                            >
                                Porównywarka aut
                            </Link>
                            <Link
                                href="/cars?brand=BYD"
                                className="text-primary-600 hover:text-primary-700 hover:underline"
                            >
                                Auta marki BYD
                            </Link>
                            <Link
                                href="/cars?brand=MG"
                                className="text-primary-600 hover:text-primary-700 hover:underline"
                            >
                                Auta marki MG
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
