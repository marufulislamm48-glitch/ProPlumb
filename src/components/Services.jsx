import { Wrench, Droplets, Flame, Hammer, Thermometer, Shield } from 'lucide-react';

const services = [
    {
        icon: Droplets,
        title: 'Leak Detection & Repair',
        description: 'Pinpoint hidden leaks with advanced technology to prevent water damage.',
    },
    {
        icon: Flame,
        title: 'Water Heater Service',
        description: 'Installation and repair for tankless and traditional water heaters.',
    },
    {
        icon: Wrench,
        title: 'Drain Cleaning',
        description: 'Clear stubborn clogs and restore proper flow to your plumbing system.',
    },
    {
        icon: Hammer,
        title: 'Pipe Repiping',
        description: 'Complete home repiping services using durable, long-lasting materials.',
    },
    {
        icon: Thermometer,
        title: 'Emergency Plumbing',
        description: '24/7 rapid response for burst pipes, sewage backups, and more.',
    },
    {
        icon: Shield,
        title: 'Preventative Maintenance',
        description: 'Regular inspections to catch potential issues before they become disasters.',
    },
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Professional Services</h2>
                    <p className="text-lg text-slate-600">
                        We offer a comprehensive range of plumbing solutions tailored to your needs. Quality workmanship guaranteed.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300"
                        >
                            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                <service.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
