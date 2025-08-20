
import React, { useState, useEffect } from 'react';

const BackToTopButton: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);

        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-8 right-8 bg-gradient-to-r from-[#FA707F] to-[#B83A4B] text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 z-50 ${
                isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label="Go to top"
        >
            <i className="ri-arrow-up-s-line"></i>
        </button>
    );
};

export default BackToTopButton;
