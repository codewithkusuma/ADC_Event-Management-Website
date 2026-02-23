import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black py-12 border-t border-white/5">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <a href="#" className="text-2xl font-serif font-bold tracking-widest text-primary mb-2 block">
                        ADC<span className="text-white">.</span>
                    </a>
                    <p className="text-muted text-sm font-light">
                        Crafting Memories. Celebrating Tradition.
                    </p>
                </div>

                <div className="flex gap-8 text-sm uppercase tracking-widest text-muted">
                    <a href="#home" className="hover:text-primary transition-colors">Home</a>
                    <a href="#about" className="hover:text-primary transition-colors">About</a>
                    <a href="#services" className="hover:text-primary transition-colors">Services</a>
                    <a href="#gallery" className="hover:text-primary transition-colors">Gallery</a>
                </div>

                <div className="text-muted text-sm font-light">
                    &copy; {new Date().getFullYear()} Affordable Dream Creations.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
