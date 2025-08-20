
import React from 'react';

interface ExploreCardProps {
    image: string;
    title: string;
    description: string;
    price: string;
    isPopular?: boolean;
    icons: string[];
}

const ExploreCard: React.FC<ExploreCardProps> = ({ image, title, description, price, isPopular, icons }) => (
    <div className="relative rounded-2xl overflow-hidden shadow-lg group transform hover:-translate-y-2 transition-transform duration-300 h-[450px]">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        {isPopular && (
            <div className="absolute top-4 left-4 bg-[#FA707F] text-white text-xs font-bold py-1 px-3 rounded-full">
                Most Popular
            </div>
        )}
        <div className="absolute bottom-0 left-0 p-6 text-white">
            <div className="flex gap-3 mb-3">
                {icons.map((icon, index) => <i key={index} className={`${icon} text-xl text-[#FA707F]`}></i>)}
            </div>
            <h3 className="text-2xl font-bold mb-2">{title}</h3>
            <p className="text-sm text-gray-200 mb-4">{description}</p>
            <div className="flex items-baseline justify-between">
                <div>
                    <span className="text-2xl font-bold">{price}</span>
                    <span className="text-sm text-gray-300">/person</span>
                </div>
                 <a href="#contact" className="font-semibold text-white group-hover:text-[#FA707F] transition-colors">
                    Book Now <i className="ri-arrow-right-line transform group-hover:translate-x-1 transition-transform"></i>
                </a>
            </div>
        </div>
    </div>
);

const Explore: React.FC = () => {
    return (
        <section id="explore" className="py-24 px-4 bg-gray-50">
            <div className="container mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-sm font-semibold uppercase text-[#FA707F] tracking-wider">Experience</span>
                    <h2 className="text-4xl lg:text-5xl font-bold text-[#4E040C] my-4">Travel Packages & Experiences</h2>
                    <p className="text-base text-gray-600 leading-relaxed">
                        Discover our thoughtfully designed packages that showcase the best of Murudeshwar. Each experience is crafted for adventure, relaxation, and cultural immersion.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ExploreCard
                        image="https://picsum.photos/seed/beach/500/700"
                        title="Beach Getaway"
                        description="3-day premium package with beachside accommodation, water sports, and a guided temple tour."
                        price="₹2,999"
                        isPopular={true}
                        icons={['ri-hotel-bed-line', 'ri-ship-line', 'ri-restaurant-line']}
                    />
                    <ExploreCard
                        image="https://picsum.photos/seed/adventure/500/700"
                        title="Adventure Package"
                        description="5-day adrenaline-packed experience with scuba diving, snorkeling, and beach camping."
                        price="₹4,999"
                        icons={['ri-ship-line', 'ri-compass-3-line', 'ri-moon-clear-line']}
                    />
                    <ExploreCard
                        image="https://picsum.photos/seed/culture/500/700"
                        title="Cultural Experience"
                        description="4-day immersive journey with temple visits, coastal cuisine tasting, and local craft workshops."
                        price="₹3,499"
                        icons={['ri-ancient-pavilion-line', 'ri-restaurant-line', 'ri-palette-line']}
                    />
                </div>
            </div>
        </section>
    );
};

export default Explore;
