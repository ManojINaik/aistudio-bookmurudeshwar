
import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Explore from './components/Explore';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTopButton from './components/BackToTopButton';
import PopupBanner from './components/PopupBanner';

const App: React.FC = () => {
    return (
        <main className="w-full relative">
            {/* The Home section is fixed to create the background effect */}
            <Home />
            
            {/* The Header is separate to float on top */}
            <Header />

            {/* This div contains the scrollable content that appears on top of the Home section */}
            <div className="relative z-[2] bg-white mt-[100vh] rounded-t-3xl shadow-2xl">
                <About />
                <Explore />
                <Services />
                <Contact />
                <Footer />
            </div>

            {/* Utility components */}
            <BackToTopButton />
            <PopupBanner />
        </main>
    );
};

export default App;
