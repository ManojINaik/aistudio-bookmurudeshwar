
import React from 'react';

const ServiceBox = ({ icon, title, description }: { icon: string; title: string; description: string }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
        <div className="inline-block p-4 bg-gradient-to-br from-[#feeff1] to-[#feccd2] rounded-full mb-4">
            <i className={`${icon} text-4xl text-[#B83A4B]`}></i>
        </div>
        <h3 className="text-xl font-bold text-[#4E040C] mb-3">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
);

const Services: React.FC = () => {
    return (
        <section id="services" className="py-24 px-4 bg-white">
            <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div className="relative">
                    <img src="https://picsum.photos/seed/service/600/750" alt="Murudeshwar Services" className="rounded-2xl shadow-2xl w-full h-auto object-cover" />
                     <div className="absolute -top-4 -left-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg border-2 border-[#FA707F]">
                        <span className="block font-bold text-[#B83A4B]">Premium Quality</span>
                        <span className="text-sm text-[#4E040C]">Certified Services</span>
                    </div>
                </div>
                <div>
                    <div className="text-center lg:text-left">
                        <span className="text-sm font-semibold uppercase text-[#FA707F] tracking-wider">What We Offer</span>
                        <h2 className="text-4xl lg:text-5xl font-bold text-[#4E040C] my-4">Our Top Services</h2>
                        <p className="text-base text-gray-600 leading-relaxed mb-10">
                            Experience Murudeshwar like never before with our carefully curated services designed to create unforgettable memories and provide exceptional value.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        <ServiceBox
                            icon="ri-hotel-line"
                            title="Premium Hotel Booking"
                            description="Book beachside rooms and luxury accommodations at special rates. We partner with the finest hotels for your comfort."
                        />
                        <ServiceBox
                            icon="ri-ship-line"
                            title="Scuba Diving"
                            description="Explore vibrant marine life with certified instructors and quality equipment. Perfect for all skill levels."
                        />
                         <ServiceBox
                            icon="ri-user-voice-line"
                            title="Expert Tour Guides"
                            description="Discover Murudeshwar with knowledgeable local guides who provide rich historical and cultural insights."
                        />
                         <ServiceBox
                            icon="ri-road-map-line"
                            title="Custom Itineraries"
                            description="Let us craft a personalized travel plan tailored to your interests, budget, and schedule."
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
