import { CheckCircle2 } from 'lucide-react';

const benefits = [
    "Licensed & Insured Professionals",
    "24/7 Emergency Availability",
    "Upfront Pricing - No Surprises",
    "100% Satisfaction Guarantee",
    "Latest Leak Detection Tech",
    "Locally Owned & Operated"
];

const WhyChooseUs = () => {
    return (
        <section className="py-20 bg-slate-900 text-white">
            <div className="container-custom">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Homeowners Trust ProPlumb</h2>
                        <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                            When disaster strikes, you need a team you can rely on. We've built our reputation on honesty, speed, and quality workmanship. We treat your home like our own.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {benefits.map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0" />
                                    <span className="font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative">
                        <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
                        <div className="relative bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <div className="text-4xl font-bold text-blue-400 mb-1">15+</div>
                                    <div className="text-sm text-slate-400">Years Experience</div>
                                </div>
                                <div className="h-12 w-px bg-slate-600"></div>
                                <div>
                                    <div className="text-4xl font-bold text-blue-400 mb-1">5k+</div>
                                    <div className="text-sm text-slate-400">Jobs Completed</div>
                                </div>
                                <div className="h-12 w-px bg-slate-600"></div>
                                <div>
                                    <div className="text-4xl font-bold text-blue-400 mb-1">4.9</div>
                                    <div className="text-sm text-slate-400">Star Rating</div>
                                </div>
                            </div>
                            <p className="italic text-slate-300 border-l-4 border-blue-500 pl-4">
                                "We pride ourselves on getting the job done right the first time. No shortcuts, just quality plumbing."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
