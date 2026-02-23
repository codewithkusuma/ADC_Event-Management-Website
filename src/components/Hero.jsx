import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const Hero = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    // Curtain Variants
    const leftCurtainVariants = {
        closed: {
            scaleX: 1,
            x: 0,
            transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] }
        },
        open: {
            scaleX: 0.1,
            x: "-45vw", // Move largely offscreen but keeping scrunch visible
            transition: { duration: 2.5, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const rightCurtainVariants = {
        closed: {
            scaleX: 1,
            x: 0,
            transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] }
        },
        open: {
            scaleX: 0.1,
            x: "45vw",
            transition: { duration: 2.5, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const contentVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { delay: 0.8, duration: 1 } // Show content as curtains open
        }
    };

    const handleCurtainClick = () => {
        setIsOpen(true);
    };

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">

            {/* 1. Background Video (z-0) */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 w-full h-full z-0"
            >
                <div className="absolute inset-0 bg-black/50 backdrop-filter backdrop-brightness-50 z-10" />
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    poster="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000"
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-marriage-hall-decoration-ready-for-wedding-41315-large.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </motion.div>

            {/* 2. Main Hero Content (z-40) */}
            <motion.div
                style={{ opacity }}
                variants={contentVariants}
                initial="hidden"
                animate={isOpen ? "visible" : "hidden"}
                className="relative z-40 text-center container mx-auto px-6 pointer-events-none"
            >
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="inline-block text-primary uppercase tracking-[0.3em] mb-4 text-sm font-semibold pointer-events-auto"
                >
                    Premium Event Management
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 30 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight mb-6 text-gradient-gold pointer-events-auto"
                >
                    Celebrating Tradition <br />
                    <span className="italic font-light text-secondary">Curating Joy.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 30 }}
                    transition={{ duration: 0.8, delay: 1.4 }}
                    className="max-w-2xl mx-auto text-muted text-lg font-light leading-relaxed mb-10 pointer-events-auto"
                >
                    From the grandeur of Indian weddings to the vibrant energy of modern parties.
                    We craft pure, authentic, and unforgettable moments.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
                    transition={{ duration: 0.8, delay: 1.6 }}
                    className="flex flex-col md:flex-row gap-6 justify-center pointer-events-auto"
                >
                    <a
                        href="#contact"
                        className="group relative px-8 py-3 bg-primary text-background font-semibold tracking-widest uppercase overflow-hidden"
                    >
                        <span className="relative z-10 transition-colors duration-300">Plan Your Event</span>
                        <div className="absolute inset-0 bg-white transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-in-out" />
                    </a>
                    <a
                        href="#gallery"
                        className="group px-8 py-3 border border-white text-white font-semibold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300"
                    >
                        View Gallery
                    </a>
                </motion.div>
            </motion.div>

            {/* 3. Interactive Curtains (z-50) */}
            <div
                className={`absolute inset-0 z-50 flex pointer-events-none ${!isOpen ? 'cursor-pointer pointer-events-auto' : ''}`}
                onClick={handleCurtainClick}
            >
                {/* Left Curtain */}
                <motion.div
                    initial="closed"
                    animate={isOpen ? "open" : "closed"}
                    variants={leftCurtainVariants}
                    style={{ transformOrigin: "left" }}
                    onClick={(e) => { e.stopPropagation(); handleCurtainClick(); }}
                    drag={!isOpen ? "x" : false}
                    dragConstraints={{ left: -100, right: 0 }}
                    onDragEnd={(e, { offset, velocity }) => {
                        if (offset.x < -50 || velocity.x < -10) setIsOpen(true);
                    }}
                    className="h-full w-1/2 bg-[#1a1a1a] relative border-r-2 border-primary pointer-events-auto"
                >
                    {/* Fabric Texture Gradient */}
                    <div
                        className="absolute inset-0 w-full h-full opacity-30"
                        style={{
                            backgroundImage: `repeating-linear-gradient(90deg, #111, #111 2px, #222 4px, #222 6px)`
                        }}
                    />
                    {/* Vertical Fold Gradients for realism */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

                    {/* Click Reminder Text */}
                    {!isOpen && (
                        <div className="absolute top-1/2 right-10 transform -translate-y-1/2 text-primary/50 text-sm uppercase tracking-widest rotate-90 flex items-center gap-2">
                            Drag or Click to Open
                        </div>
                    )}
                </motion.div>

                {/* Right Curtain */}
                <motion.div
                    initial="closed"
                    animate={isOpen ? "open" : "closed"}
                    variants={rightCurtainVariants}
                    style={{ transformOrigin: "right" }}
                    onClick={(e) => { e.stopPropagation(); handleCurtainClick(); }}
                    drag={!isOpen ? "x" : false}
                    dragConstraints={{ left: 0, right: 200 }}
                    onDragEnd={(e, { offset, velocity }) => {
                        if (offset.x > 50 || velocity.x > 10) setIsOpen(true);
                    }}
                    className="h-full w-1/2 bg-[#1a1a1a] relative border-l-2 border-primary pointer-events-auto"
                >
                    {/* Fabric Texture Gradient */}
                    <div
                        className="absolute inset-0 w-full h-full opacity-30"
                        style={{
                            backgroundImage: `repeating-linear-gradient(90deg, #111, #111 2px, #222 4px, #222 6px)`
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-black/60" />

                    {/* Click Reminder Text - Mirrored */}
                    {!isOpen && (
                        <div className="absolute top-1/2 left-10 transform -translate-y-1/2 text-primary/50 text-sm uppercase tracking-widest -rotate-90 flex items-center gap-2">
                            Drag or Click to Open
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, 10, 0] }}
                    transition={{ delay: 2, duration: 1.5, repeat: Infinity }}
                    className="absolute bottom-10 z-40 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] uppercase tracking-widest text-white/50">Scroll</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
                </motion.div>
            )}
        </section>
    );
};

export default Hero;
