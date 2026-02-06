import { Wrench, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300">
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                                <Wrench className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-xl text-white">
                                Pro<span className="text-primary">Plumb</span>
                            </span>
                        </div>
                        <p className="text-sm">
                            Professional plumbing services you can trust. Available 24/7 for all your emergency needs.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                            <li><a href="#reviews" className="hover:text-primary transition-colors">Reviews</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Services</h3>
                        <ul className="space-y-2 text-sm">
                            <li>Leak Detection</li>
                            <li>Pipe Repair</li>
                            <li>Water Heaters</li>
                            <li>Drain Cleaning</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Contact Us</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                                <span>123 Plumber Lane, Cityville, ST 12345</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                                <a href="tel:+1234567890" className="hover:text-white">(555) 123-4567</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                                <a href="mailto:info@proplumb.com" className="hover:text-white">info@proplumb.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} ProPlumb Services. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
