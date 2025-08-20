
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const navLinks = [
        { href: '#home', text: 'Home' },
        { href: '#about', text: 'About' },
        { href: '#explore', text: 'Explore' },
        { href: '#contact', text: 'Contact' },
    ];

    const NavLinkItems = ({ isMobile }: { isMobile: boolean }) => (
        <>
            {navLinks.map((link) => (
                <li key={link.href} className={isMobile ? 'nav__item' : ''}>
                    <a href={link.href} className="text-[#4E040C] hover:text-[#FA707F] font-medium transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                        {link.text}
                    </a>
                </li>
            ))}
            <li className={isMobile ? 'nav__item mt-4' : 'ml-4'}>
                <a 
                    href="https://wa.me/918792530290?text=Hi%2C%20I%20would%20like%20to%20book%20a%20hotel%20in%20Murudeshwar." 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white uppercase bg-gradient-to-r from-[#FA707F] to-[#B83A4B] rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                >
                    <span>Book Now</span>
                    <i className="ri-arrow-right-line"></i>
                </a>
            </li>
        </>
    );

    return (
        <header className="fixed top-0 left-0 w-full z-50 p-4 transition-all duration-500">
            <nav className={`mx-auto flex items-center justify-between transition-all duration-500 ease-in-out ${isScrolled ? 'max-w-4xl' : 'max-w-7xl'}`}>
                <div className={`w-full flex items-center justify-between px-6 py-2 rounded-full transition-all duration-500 ease-in-out ${isScrolled ? 'bg-white/30 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
                    <a href="#home" className="flex items-center gap-2 font-bold text-[#4E040C] text-lg">
                        <img src="https://murudeshwar.co.in/assets/img/book-murudeshwar-logo.png" alt="Book Murudeshwar Logo" className="h-8 w-8" />
                        Book Murudeshwar
                    </a>

                    {/* Desktop Menu */}
                    <ul className="hidden lg:flex items-center gap-8">
                        <NavLinkItems isMobile={false} />
                    </ul>

                    {/* Mobile Menu Toggle */}
                    <button className="lg:hidden text-2xl text-[#4E040C]" onClick={() => setIsMenuOpen(true)}>
                        <i className="ri-menu-line"></i>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`lg:hidden fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}>
                <div 
                    className={`absolute top-0 right-0 w-3/4 max-w-sm h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className="absolute top-6 right-6 text-2xl text-[#4E040C]" onClick={() => setIsMenuOpen(false)}>
                        <i className="ri-close-line"></i>
                    </button>
                    <ul className="flex flex-col items-center justify-center h-full gap-8 text-xl">
                        <NavLinkItems isMobile={true} />
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Header;
