import { MapPin } from 'lucide-react';

const areas = [
    "Downtown", "Westside", "North Hills", "Lakeview",
    "Riverdale", "Oakwood", "Pine heights", "Maple Valley"
];

const ServiceAreas = () => {
    return (
        <section id="areas" className="py-20 bg-slate-50 border-t border-slate-200">
            <div className="container-custom text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">Serving Our Local Community</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {areas.map((area, index) => (
                        <div key={index} className="flex items-center bg-white px-6 py-3 rounded-full shadow-sm border border-slate-200">
                            <MapPin className="w-4 h-4 text-primary mr-2" />
                            <span className="font-medium text-slate-700">{area}</span>
                        </div>
                    ))}
                </div>
                <p className="mt-8 text-slate-500">
                    Not sure if we cover your area? <a href="tel:+1234567890" className="text-primary hover:underline">Give us a call</a> to check.
                </p>
            </div>
        </section>
    );
};

export default ServiceAreas;
