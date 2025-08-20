
import React from 'react';
import WeatherWidget from './WeatherWidget';

const Home: React.FC = () => {
    return (
        <section id="home" className="fixed top-0 left-0 w-full h-screen">
            <img src="https://picsum.photos/seed/bg/1920/1080" alt="Scenic panoramic view of Murudeshwar" className="absolute top-0 left-0 w-full h-full object-cover" />
            
            <WeatherWidget />

            <div className="container mx-auto px-6 h-full flex items-center relative z-[2]">
                <div className="home__data text-center lg:text-left max-w-xl mx-auto lg:mx-0">
                    <h1 className="text-4xl md:text-6xl font-bold text-[#4E040C] leading-tight mb-4">
                        Book your Best Hotel Stay in <br /> Murudeshwar
                    </h1>
                    <p className="text-base md:text-lg text-[#4E040C] mb-8">
                        Book the Best Hotels, Comfortable Stays, Exciting Scuba Diving, and Boating Adventures in Murudeshwar—All at Affordable Prices!
                    </p>
                    <a href="#explore" className="inline-block bg-gradient-to-r from-[#FA707F] to-[#B83A4B] text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                        View Lodges & Hotels
                    </a>
                </div>
            </div>

            {/* Decorative Images */}
            <div className="hidden lg:block">
                <img src="https://picsum.photos/seed/img1/800/600" alt="Murudeshwar Temple" className="absolute bottom-0 right-[-9rem] w-[800px] z-[1]" />
                <img src="https://picsum.photos/seed/img4/1000/600" alt="Luxury hotel rooms" className="absolute bottom-16 right-[-5rem] w-[1000px] z-[2]" />
                <img src="https://picsum.photos/seed/img5/300/400" alt="Water sports" className="absolute bottom-72 right-[-7rem] w-[300px] z-[3]" />
                <img src="https://picsum.photos/seed/img7/400/300" alt="Temple night view" className="absolute bottom-20 right-[-4rem] w-[400px] z-[2]" />
            </div>
        </section>
    );
};

export default Home;
