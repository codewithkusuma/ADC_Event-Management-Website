import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, ArrowRight } from 'lucide-react';

const Contact = () => {

    return (
        <section id="contact" className="py-24 bg-surface relative">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-secondary tracking-widest uppercase text-sm mb-2 block">Get in Touch</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                            Let's Create Your <br />
                            <span className="text-primary italic">Perfect Moment.</span>
                        </h2>
                        <p className="text-muted mb-10 font-light leading-relaxed">
                            Not ready to book? Let's talk first. Get a free 15-minute consultation with our event architects. We'll help you visualize your ideas before you commit.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-all duration-300">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-muted uppercase tracking-wider">Call Us / WhatsApp</p>
                                    <a href="tel:+919876543210" className="text-white text-lg font-serif group-hover:text-primary transition-colors">+91 98765 43210</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-all duration-300">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-muted uppercase tracking-wider">Email Us</p>
                                    <a href="mailto:hello@adc.com" className="text-white text-lg font-serif group-hover:text-primary transition-colors">hello@adc.com</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-all duration-300">
                                    <Instagram size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-muted uppercase tracking-wider">Follow Us</p>
                                    <a href="https://www.instagram.com/vanyatha_events" target="_blank" className="text-white text-lg font-serif group-hover:text-primary transition-colors">@adc_events</a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-background/50 p-8 md:p-10 rounded-2xl border border-white/5 backdrop-blur-sm"
                    >
                        <h3 className="text-2xl font-serif text-white mb-6">Send us a message</h3>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs text-muted uppercase tracking-wider">Your Name</label>
                                    <input type="text" className="w-full bg-surface border-b border-white/10 p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs text-muted uppercase tracking-wider">Phone Phone</label>
                                    <input type="tel" className="w-full bg-surface border-b border-white/10 p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="+91 ..." />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs text-muted uppercase tracking-wider">Event Type</label>
                                <select className="w-full bg-surface border-b border-white/10 p-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                                    <option>Marriage</option>
                                    <option>Sangeet</option>
                                    <option>Birthday</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs text-muted uppercase tracking-wider">Message</label>
                                <textarea rows="4" className="w-full bg-surface border-b border-white/10 p-3 text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell us about your dream event..."></textarea>
                            </div>

                            <button className="w-full bg-primary text-background py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2">
                                Send Request <ArrowRight size={18} />
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
