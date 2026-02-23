import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Palette, Heart } from 'lucide-react';

const pillars = [
    {
        title: "Visionary Planning",
        description: "Precision in every detail, from concept to execution. We handle the logistics so you can handle the joy.",
        icon: Compass,
    },
    {
        title: "Artistic Decor",
        description: "We blend ancient Indian aesthetics with modern design trends to create venues that leave guests spellbound.",
        icon: Palette,
    },
    {
        title: "Joyous Celebration",
        description: "Memories that last a lifetime. Our events are designed to be experienced with all your senses.",
        icon: Heart,
    },
];

const About = () => {
    return (
        <section id="about" className="py-24 bg-background relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-secondary tracking-widest uppercase text-sm mb-2 block">The ADC Signature</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">
                            We Are The Storytellers <br />
                            <span className="text-primary italic">of Your Joy.</span>
                        </h2>
                        <p className="text-muted leading-relaxed mb-6 font-light">
                            At Affordable Dream Creations (ADC), we believe every event is a story waiting to be told. Founded with a passion for bringing families together, we bridge the gap between timeless traditions and modern aspirations.
                        </p>
                        <p className="text-muted leading-relaxed mb-8 font-light">
                            Whether it's the sacred silence of a Jeelakarra Bellam or the electric beats of a Sangeet night, we pour our heart into every detail, so you can be the guest at your own event.
                        </p>

                        <div className="pl-6 border-l-2 border-primary">
                            <p className="text-xl font-serif italic text-white/90">
                                "Tradition is not the worship of ashes, but the preservation of fire."
                            </p>
                        </div>
                    </motion.div>

                    {/* Pillars */}
                    <div className="space-y-8">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="bg-surface/50 p-6 border border-white/5 hover:border-primary/30 transition-colors duration-300 rounded-lg group"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/5 rounded-full group-hover:bg-primary/20 transition-colors">
                                        <pillar.icon className="text-primary" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-serif text-white mb-2">{pillar.title}</h3>
                                        <p className="text-muted text-sm font-light leading-relaxed">
                                            {pillar.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
