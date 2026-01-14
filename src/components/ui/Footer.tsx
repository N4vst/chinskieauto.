import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-muted/30 border-t border-border mt-auto">
            <div className="container-padding max-w-7xl mx-auto py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="font-bold text-xl tracking-tight">
                            Chińskie<span className="text-primary">Auto</span>.pl
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Największa baza wiedzy i porównywarka chińskich samochodów w Polsce.
                            Pomagamy wybrać najlepsze auto elektryczne i hybrydowe.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Na Skróty</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/cars" className="hover:text-primary transition-colors">Wszystkie Modele</Link></li>
                            <li><Link href="/compare" className="hover:text-primary transition-colors">Porównywarka</Link></li>
                            <li><Link href="/rankings" className="hover:text-primary transition-colors">Rankingi</Link></li>
                            <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Popular Brands */}
                    <div>
                        <h4 className="font-semibold mb-4">Popularne Marki</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/cars?brand=MG" className="hover:text-primary transition-colors">MG</Link></li>
                            <li><Link href="/cars?brand=BYD" className="hover:text-primary transition-colors">BYD</Link></li>
                            <li><Link href="/cars?brand=Omoda" className="hover:text-primary transition-colors">Omoda</Link></li>
                            <li><Link href="/cars?brand=NIO" className="hover:text-primary transition-colors">NIO</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold mb-4">Informacje</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary transition-colors">O Nas</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Kontakt</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Polityka Prywatności</Link></li>
                            <li><Link href="/cookies" className="hover:text-primary transition-colors">Pliki Cookies</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} ChińskieAuto.pl. Wszelkie prawa zastrzeżone.
                    </p>
                    <div className="flex gap-4">
                        {/* Social Icons could go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
