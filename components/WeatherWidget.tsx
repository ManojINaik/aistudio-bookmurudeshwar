
import React from 'react';

const WeatherWidget: React.FC = () => {
    // In a real app, this data would come from an API call
    const weather = {
        temp: 29,
        description: 'Clear Sky',
        icon: 'ri-sun-line',
    };

    return (
        <div className="absolute top-24 right-6 md:top-28 md:right-10 bg-white/30 backdrop-blur-md p-4 rounded-2xl shadow-lg z-10 flex items-center gap-4 text-[#4E040C]">
            <div className="text-4xl">
                <i className={weather.icon}></i>
            </div>
            <div>
                <div className="font-bold text-2xl">{weather.temp}°C</div>
                <div className="text-sm">Murudeshwar</div>
                <div className="text-xs capitalize">{weather.description}</div>
            </div>
        </div>
    );
};

export default WeatherWidget;
