
import React from 'react';

const InfoCard = ({ icon, title, description }: { icon: string; title: string; description: React.ReactNode }) => (
    <div className="bg-[#feeff1] p-6 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-300 flex flex-col">
        <i className={`${icon} text-3xl text-[#B83A4B] mb-3`}></i>
        <h3 className="text-lg font-semibold text-[#4E040C] mb-2">{title}</h3>
        <p className="text-sm text-[#661922] leading-relaxed">{description}</p>
    </div>
);

const About: React.FC = () => {
    return (
        <section id="about" className="py-24 px-4 bg-white">
            <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                    <span className="text-sm font-semibold uppercase text-[#FA707F] tracking-wider">Discover</span>
                    <h2 className="text-4xl lg:text-5xl font-bold text-[#4E040C] my-4">The Beauty of Murudeshwar</h2>
                    <p className="text-base text-gray-600 leading-relaxed mb-8">
                        Murudeshwar, located on Karnataka's western coast, is famous for its beautiful Shiva temple, clean beaches, and rich local culture. Our agency helps you easily book the best local hotels and comfortable stays. Enjoy exciting scuba diving experiences at affordable prices.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6">
                        <InfoCard 
                            icon="ri-ancient-pavilion-line" 
                            title="Magnificent Temple" 
                            description="Marvel at the iconic 123-foot Shiva statue standing majestically against the Arabian Sea backdrop." 
                        />
                        <InfoCard 
                            icon="ri-sailboat-line" 
                            title="Breathtaking Beaches" 
                            description="Unwind on pristine golden beaches with crystal-clear waters, perfect for relaxation and aquatic adventures." 
                        />
                        <InfoCard 
                            icon="ri-restaurant-line" 
                            title="Authentic Cuisine" 
                            description="Indulge in the vibrant flavors of coastal Karnataka cuisine, featuring fresh-caught seafood." 
                        />
                    </div>
                </div>
                <div className="relative order-first lg:order-last">
                    <img src="https://picsum.photos/seed/shiva/600/700" alt="Murudeshwar Temple" className="rounded-2xl shadow-2xl w-full h-auto object-cover" />
                    <div className="absolute -bottom-4 -right-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg border-2 border-[#FA707F]">
                        <span className="block font-bold text-[#B83A4B]">Est. 1200+ Years</span>
                        <span className="text-sm text-[#4E040C]">Spiritual Heritage</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
