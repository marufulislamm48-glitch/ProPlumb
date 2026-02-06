import { Star } from 'lucide-react';

const reviews = [
    {
        name: "Sarah Johnson",
        role: "Homeowner",
        content: "Absolutely amazing service. The pipe burst at 2 AM and they were here within 45 minutes. Highly recommended!",
        stars: 5
    },
    {
        name: "Mike Peters",
        role: "Business Owner",
        content: "Use them for all my rental properties. Fair pricing and they never leave a mess behind.",
        stars: 5
    },
    {
        name: "Emily Davis",
        role: "Homeowner",
        content: "Fixed a leak that two other plumbers couldn't find. ProPlumb is the real deal.",
        stars: 5
    }
];

const Testimonials = () => {
    return (
        <section id="reviews" className="py-20 bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
                    <div className="flex justify-center items-center gap-2 mb-2">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-5 h-5" />)}
                        </div>
                        <span className="text-slate-600 font-medium">5.0 Average Rating</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex text-yellow-400 mb-4">
                                {[...Array(review.stars)].map((_, i) => <Star key={i} fill="currentColor" className="w-4 h-4" />)}
                            </div>
                            <p className="text-slate-700 mb-6 italic">"{review.content}"</p>
                            <div>
                                <div className="font-bold text-slate-900">{review.name}</div>
                                <div className="text-sm text-slate-500">{review.role}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
