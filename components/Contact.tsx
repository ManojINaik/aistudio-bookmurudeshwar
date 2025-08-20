
import React, { useState } from 'react';

const ContactInfoCard = ({ icon, title, description, link }: { icon: string; title:string; description: string; link?: string }) => {
    const content = (
        <div className="bg-[#feeff1] p-6 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
            <div className="inline-block text-[#B83A4B] text-3xl mb-3">
                <i className={icon}></i>
            </div>
            <h3 className="font-bold text-[#4E040C]">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
        </div>
    );
    return link ? <a href={link} target="_blank" rel="noopener noreferrer">{content}</a> : content;
};

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', guests: '', date: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!termsAccepted) {
            alert("Please accept the terms and conditions.");
            return;
        }

        setIsSubmitting(true);
        const whatsappMessage = `Hello! I would like to book a service:\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Service:* ${formData.service}\n*Guests:* ${formData.guests}\n*Date:* ${formData.date}\n*Requirements:* ${formData.message}`;
        const whatsappUrl = `https://wa.me/918792530290?text=${encodeURIComponent(whatsappMessage)}`;
        
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            setIsSubmitting(false);
        }, 1000);
    };

    return (
        <section id="contact" className="py-24 px-4 bg-gray-50">
            <div className="container mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-sm font-semibold uppercase text-[#FA707F] tracking-wider">Start Your Journey</span>
                    <h2 className="text-4xl lg:text-5xl font-bold text-[#4E040C] my-4">Book Your Murudeshwar Trip</h2>
                    <p className="text-base text-gray-600 leading-relaxed">
                        Ready to experience the magic of Murudeshwar? Reach out to us and our team will craft the perfect trip for you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        <ContactInfoCard icon="ri-map-pin-line" title="Our Location" description="Beach Road, Murudeshwar, Karnataka 581350" />
                        <ContactInfoCard icon="ri-whatsapp-line" title="WhatsApp" description="+91 8792530290" link="https://wa.me/918792530290" />
                        <ContactInfoCard icon="ri-mail-line" title="Email Us" description="bookings@murudeshwartravels.com" link="mailto:bookings@murudeshwartravels.com" />
                    </div>

                    <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-lg space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <input type="text" name="name" placeholder="Full Name" onChange={handleInputChange} required className="w-full p-4 bg-gray-100 rounded-lg border-2 border-transparent focus:border-[#FA707F] focus:bg-white outline-none transition-colors" />
                            <input type="email" name="email" placeholder="Email Address" onChange={handleInputChange} required className="w-full p-4 bg-gray-100 rounded-lg border-2 border-transparent focus:border-[#FA707F] focus:bg-white outline-none transition-colors" />
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            <input type="tel" name="phone" placeholder="Phone Number" onChange={handleInputChange} required className="w-full p-4 bg-gray-100 rounded-lg border-2 border-transparent focus:border-[#FA707F] focus:bg-white outline-none transition-colors" />
                            <select name="service" onChange={handleInputChange} required defaultValue="" className="w-full p-4 bg-gray-100 rounded-lg border-2 border-transparent focus:border-[#FA707F] focus:bg-white outline-none transition-colors text-gray-500">
                                <option value="" disabled>Select Service</option>
                                <option value="hotel">Hotel Booking</option>
                                <option value="scuba">Scuba Diving</option>
                                <option value="package">Travel Package</option>
                            </select>
                             <select name="guests" onChange={handleInputChange} required defaultValue="" className="w-full p-4 bg-gray-100 rounded-lg border-2 border-transparent focus:border-[#FA707F] focus:bg-white outline-none transition-colors text-gray-500">
                                <option value="" disabled>Number of Guests</option>
                                <option value="1">1 Person</option>
                                <option value="2">2 People</option>
                                <option value="3-4">3-4 People</option>
                                <option value="5+">5+ People</option>
                            </select>
                        </div>
                        <input type="date" name="date" onChange={handleInputChange} required className="w-full p-4 bg-gray-100 rounded-lg border-2 border-transparent focus:border-[#FA707F] focus:bg-white outline-none transition-colors text-gray-500" />
                        <textarea name="message" placeholder="Special Requirements..." rows={4} onChange={handleInputChange} className="w-full p-4 bg-gray-100 rounded-lg border-2 border-transparent focus:border-[#FA707F] focus:bg-white outline-none transition-colors resize-none"></textarea>
                        
                        <div className="flex items-start gap-3">
                            <input type="checkbox" id="terms" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="mt-1 h-5 w-5 accent-[#FA707F]" required />
                            <label htmlFor="terms" className="text-sm text-gray-600">I agree to the <a href="#" className="text-[#B83A4B] underline">Terms & Conditions</a> and <a href="#" className="text-[#B83A4B] underline">Privacy Policy</a>.</label>
                        </div>
                        
                        <button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#FA707F] to-[#B83A4B] text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                            {isSubmitting ? (
                                <>
                                    <i className="ri-loader-4-line animate-spin text-xl"></i>
                                    <span>Submitting...</span>
                                </>
                            ) : (
                                <>
                                    <i className="ri-send-plane-fill"></i>
                                    <span>Request Booking</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
