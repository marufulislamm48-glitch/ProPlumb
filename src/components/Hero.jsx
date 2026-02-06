import { Phone, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative bg-slate-900 text-white overflow-hidden">
            {/* Background Pattern/Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-0" />
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500 via-slate-900 to-black" />

            <div className="container-custom relative z-10 py-20 md:py-32 lg:py-40">
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm font-semibold mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Available 24/7 for Emergency Service
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
                        Trusted Licensed Plumbers <br />
                        <span className="text-blue-400">At Your Doorstep</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
                        We handle everything from leaky faucets to complete pipe replacements. Fast, reliable, and upfront pricing. Don't let a small leak become a big problem.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="tel:+1234567890" className="btn-secondary text-lg px-8 py-4 justify-center">
                            <Phone className="w-5 h-5" />
                            Request Emergency Service
                        </a>
                        <a href="#booking" className="btn-primary text-lg px-8 py-4 justify-center bg-white text-slate-900 hover:bg-slate-100 hover:text-slate-900">
                            Book Online
                            <ArrowRight className="w-5 h-5 ml-1" />
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-6 text-sm font-medium text-slate-400">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-green-400" />
                            Fully Licensed & Insured
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-blue-400" />
                            1-Hour Response Time
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
