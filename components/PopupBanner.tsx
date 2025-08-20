
import React, { useState, useEffect } from 'react';

const PopupBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const popupClosedTimestamp = localStorage.getItem('popupClosedTimestamp');
        const DONT_SHOW_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days

        if (!popupClosedTimestamp || (Date.now() - parseInt(popupClosedTimestamp)) > DONT_SHOW_DURATION) {
             const timer = setTimeout(() => {
                setIsVisible(true);
            }, 5000); // Show after 5 seconds
            return () => clearTimeout(timer);
        }
    }, []);

    const closePopup = (remember: boolean) => {
        setIsVisible(false);
        if (remember) {
            localStorage.setItem('popupClosedTimestamp', Date.now().toString());
        }
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="relative bg-white rounded-lg shadow-2xl max-w-lg w-full p-8 text-center animate-fade-in-up">
                <button onClick={() => closePopup(false)} className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl">
                    <i className="ri-close-line"></i>
                </button>
                <h3 className="text-2xl font-bold text-[#4E040C] mb-3">Welcome to Murudeshwar Tourism!</h3>
                <p className="text-gray-600 mb-6">
                    Book your best hotel stay, explore thrilling scuba diving adventures, and enjoy unforgettable experiences!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#explore" onClick={() => closePopup(true)} className="px-6 py-3 bg-gradient-to-r from-[#FA707F] to-[#B83A4B] text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-shadow">
                        View Packages
                    </a>
                    <button onClick={() => closePopup(true)} className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-full hover:bg-gray-300 transition-colors">
                        Don't Show for 7 Days
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PopupBanner;
