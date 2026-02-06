import { useState } from 'react';
import { Send, AlertCircle } from 'lucide-react';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: '',
        urgency: 'normal',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate submission
        console.log('Form Submitted:', formData);
        alert('Request received! We will contact you shortly.');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="booking" className="py-20 bg-slate-50">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                    <div className="md:w-1/2 bg-slate-900 p-10 text-white flex flex-col justify-between">
                        <div>
                            <h3 className="text-3xl font-bold mb-4">Request Service</h3>
                            <p className="text-slate-300 mb-8">
                                Fill out the form and we'll get back to you within minutes for emergency requests.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-xl font-bold text-blue-400">1</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Tell us the problem</h4>
                                        <p className="text-sm text-slate-400">Simple leaks or major bursts?</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-xl font-bold text-blue-400">2</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Get matched</h4>
                                        <p className="text-sm text-slate-400">We assign the nearest available plumber.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                        <span className="text-xl font-bold text-blue-400">3</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Problem Solved</h4>
                                        <p className="text-sm text-slate-400">Fast, efficient service guaranteed.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-1/2 p-10">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    placeholder="John Doe"
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    placeholder="(555) 123-4567"
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Service Needed</label>
                                <select
                                    name="service"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    onChange={handleChange}
                                >
                                    <option value="">Select a service...</option>
                                    <option value="emergency">Emergency Plumbing</option>
                                    <option value="leak">Leak Repair</option>
                                    <option value="clog">Drain Clog</option>
                                    <option value="heater">Water Heater</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Urgency Level</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="urgency"
                                            value="normal"
                                            defaultChecked
                                            className="text-primary focus:ring-primary"
                                            onChange={handleChange}
                                        />
                                        <span className="text-sm text-slate-600">Standard</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="urgency"
                                            value="high"
                                            className="text-red-500 focus:ring-red-500"
                                            onChange={handleChange}
                                        />
                                        <span className="text-sm text-red-600 font-medium">Emergency (ASAP)</span>
                                    </label>
                                </div>
                            </div>

                            <button type="submit" className="w-full btn-primary justify-center py-3 mt-4 text-lg">
                                <Send className="w-5 h-5" />
                                Submit Request
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookingForm;
