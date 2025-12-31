import Link from 'next/link';
import { Mountain, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
    return (
        <footer className="glass-card border-t border-white/20 dark:border-gray-800/50 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Mountain className="w-6 h-6 text-primary-600" />
                            <span className="font-bold text-xl gradient-text">Peaks & Pixels</span>
                        </div>
                        <p className="text-sm text-foreground-secondary mb-4">
                            Premium mountain photography tours in North Macedonia
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="p-2 rounded-lg glass-card hover:bg-white/20 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-lg glass-card hover:bg-white/20 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-lg glass-card hover:bg-white/20 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-foreground-secondary">
                            <li><Link href="/tours" className="hover:text-primary-600 transition-colors">All Tours</Link></li>
                            <li><Link href="/about" className="hover:text-primary-600 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-primary-600 transition-colors">Contact</Link></li>
                            <li><Link href="/login" className="hover:text-primary-600 transition-colors">Operator Login</Link></li>
                        </ul>
                    </div>

                    {/* Tours */}
                    <div>
                        <h3 className="font-semibold mb-4">Popular Tours</h3>
                        <ul className="space-y-2 text-sm text-foreground-secondary">
                            <li><Link href="/tours" className="hover:text-primary-600 transition-colors">Sunrise Tours</Link></li>
                            <li><Link href="/tours" className="hover:text-primary-600 transition-colors">Full Day Adventures</Link></li>
                            <li><Link href="/tours" className="hover:text-primary-600 transition-colors">Photography Workshops</Link></li>
                            <li><Link href="/tours" className="hover:text-primary-600 transition-colors">Multi-Day Expeditions</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-3 text-sm text-foreground-secondary">
                            <li className="flex items-start gap-2">
                                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                <span>Struga, North Macedonia</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="w-5 h-5 flex-shrink-0" />
                                <span>info@peaksandpixels.com</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="w-5 h-5 flex-shrink-0" />
                                <span>+389 XX XXX XXX</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/20 dark:border-gray-800/50 text-center text-sm text-foreground-secondary">
                    <p>&copy; {new Date().getFullYear()} Peaks & Pixels. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

