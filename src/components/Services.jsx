import React from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, Music, Home, Crown, Baby, Sun, Flower2, Gift, Camera, Users, Sparkles } from 'lucide-react';

const services = [
    {
        title: "Marriages",
        description: "Traditional Indian weddings with grandeur.",
        icon: Crown,
        image: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?fm=jpg&q=60&w=800"
    },
    {
        title: "Sangeet & Party",
        description: "DJ, lights, and entertainment.",
        icon: Music,
        image: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?fm=jpg&q=60&w=800"
    },
    {
        title: "Birthdays",
        description: "Joyous celebrations for all ages.",
        icon: Gift,
        image: "https://images.unsplash.com/photo-1544155892-b2b6c64204fc?fm=jpg&q=60&w=800"
    },
    {
        title: "House Warming",
        description: "Gruhapravesam rituals & decor.",
        icon: Home,
        image: "https://images.unsplash.com/photo-1551979122-3a33d9391335?fm=jpg&q=60&w=800"
    },
    {
        title: "Half Saree / Dhoti",
        description: "Coming of age ceremonies.",
        icon: Star,
        image: "https://images.unsplash.com/photo-1679006831648-7c9ea12e5807?fm=jpg&q=60&w=800"
    },
    {
        title: "Baby Showers",
        description: "Welcoming the little one.",
        icon: Baby,
        image: "https://images.unsplash.com/photo-1594300907312-c6603f83b2c6?fm=jpg&q=60&w=800"
    },
    {
        title: "Haldhi & Mehendi",
        description: "Vibrant pre-wedding festivities.",
        icon: Sun,
        image: "https://images.unsplash.com/photo-1641699862936-be9f49b1c38d?fm=jpg&q=60&w=800"
    },
    {
        title: "Pooja & Decors",
        description: "Divine setups and floral elegance.",
        icon: Flower2,
        image: "https://images.unsplash.com/photo-1662852744966-143f1dde2634?fm=jpg&q=60&w=800"
    },
    {
        title: "Bride to Be",
        description: "Special moments for the bride.",
        icon: Heart,
        image: "https://images.unsplash.com/photo-1583878545126-2f1ca0142714?fm=jpg&q=60&w=800"
    },
    {
        title: "Anniversaries",
        description: "Celebrate your journey of love.",
        icon: Camera,
        image: "https://images.unsplash.com/photo-1601121868898-4581104b29de?fm=jpg&q=60&w=800"
    },
    {
        title: "Surprise Events",
        description: "Intimate moments crafted with love.",
        icon: Sparkles,
        image: "https://images.unsplash.com/photo-1608790672275-309c02d888ff?fm=jpg&q=60&w=800"
    },
    {
        title: "Small Celebrations",
        description: "Joy for every milestone.",
        icon: Users,
        image: "https://images.unsplash.com/photo-1685029965165-c7d07c4aa03d?fm=jpg&q=60&w=800"
    },
];

const Services = () => {

    return (
        <section id="services" className="py-24 bg-surface text-center">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Our Events</h2>
                    <div className="w-24 h-1 bg-primary mx-auto mb-4" />
                    <p className="text-muted tracking-wide">Curating joy across every milestone of life.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative h-80 rounded-xl overflow-hidden cursor-pointer"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500 z-10" />
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>

                            {/* Content */}
                            <div className="relative z-20 h-full flex flex-col items-center justify-center p-6 text-center">

                                <div className="mb-4 p-4 bg-white/10 backdrop-blur-md rounded-full text-white group-hover:bg-primary group-hover:text-background transition-all duration-300 transform group-hover:-translate-y-2">
                                    <service.icon size={32} strokeWidth={1.5} />
                                </div>

                                <h3 className="text-2xl font-serif text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">{service.title}</h3>

                                <p className="text-white/80 text-sm font-light leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                    {service.description}
                                </p>
                            </div>

                            {/* Border Animation */}
                            <div className="absolute inset-0 border border-white/10 rounded-xl z-30 pointer-events-none group-hover:border-primary/50 transition-colors duration-300" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
