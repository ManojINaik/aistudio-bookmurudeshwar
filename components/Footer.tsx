
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#feeff1] text-[#4E040C] pt-20 pb-10 px-4">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                <div>
                    <h3 className="text-lg font-bold mb-4">Book Murudeshwar</h3>
                    <p className="text-sm mb-4">Your gateway to unforgettable adventures in coastal Karnataka. Made with ❤️ for travelers.</p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 bg-[#B83A4B] text-white rounded-full flex items-center justify-center hover:bg-[#FA707F] transition-colors"><i className="ri-instagram-line"></i></a>
                        <a href="#" className="w-10 h-10 bg-[#B83A4B] text-white rounded-full flex items-center justify-center hover:bg-[#FA707F] transition-colors"><i className="ri-facebook-fill"></i></a>
                        <a href="#" className="w-10 h-10 bg-[#B83A4B] text-white rounded-full flex items-center justify-center hover:bg-[#FA707F] transition-colors"><i className="ri-whatsapp-line"></i></a>
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-bold mb-4">About</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#about" className="hover:text-[#FA707F] transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-[#FA707F] transition-colors">Our Blog</a></li>
                        <li><a href="#" className="hover:text-[#FA707F] transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-[#FA707F] transition-colors">Terms & Conditions</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-bold mb-4">Services</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#services" className="hover:text-[#FA707F] transition-colors">Hotel Booking</a></li>
                        <li><a href="#services" className="hover:text-[#FA707F] transition-colors">Scuba Diving</a></li>
                        <li><a href="#explore" className="hover:text-[#FA707F] transition-colors">Budget Stays</a></li>
                        <li><a href="#contact" className="hover:text-[#FA707F] transition-colors">Book Now</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-bold mb-4">Contact</h3>
                     <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2"><i className="ri-phone-fill text-[#B83A4B]"></i> +91 8792530290</li>
                        <li className="flex items-center gap-2"><i className="ri-mail-fill text-[#B83A4B]"></i> bookings@murudeshwartravels.com</li>
                        <li className="flex items-center gap-2"><i className="ri-map-pin-fill text-[#B83A4B]"></i> Sea View Road, Near Temple</li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-xs text-gray-500 border-t border-[#feccd2] mt-10 pt-6">
                &copy; {new Date().getFullYear()} Book Murudeshwar. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
