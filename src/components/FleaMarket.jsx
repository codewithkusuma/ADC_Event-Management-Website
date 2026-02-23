import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Store, MapPin, User, Mail, Phone, Calendar, ArrowRight, Loader2 } from 'lucide-react';

const Stall = ({ id, status, onSelect, selected }) => {
    const isOccupied = status === 'occupied';

    return (
        <button
            onClick={() => !isOccupied && onSelect(id)}
            disabled={isOccupied}
            className={`
                relative h-16 w-16 rounded-lg border-2 flex items-center justify-center text-xs font-bold transition-all duration-300
                ${isOccupied
                    ? 'border-red-500/30 bg-red-500/10 text-red-500/50 cursor-not-allowed'
                    : selected
                        ? 'border-primary bg-primary text-background scale-110 shadow-[0_0_20px_rgba(212,175,55,0.5)] z-10'
                        : 'border-white/20 bg-white/5 text-muted hover:border-primary/50 hover:bg-white/10'
                }
            `}
        >
            {id}
            {isOccupied && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-[1px] bg-red-500/30 rotate-45 absolute" />
                    <div className="w-full h-[1px] bg-red-500/30 -rotate-45 absolute" />
                </div>
            )}
        </button>
    );
};

const FleaMarket = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [step, setStep] = useState(1);
    const [selectedStall, setSelectedStall] = useState(null);
    const [stallTier, setStallTier] = useState('standard');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Mock data for stalls (1-20)
    const stalls = Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        status: [3, 7, 8, 12, 15, 19].includes(i + 1) ? 'occupied' : 'available'
    }));

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => {
                setIsModalOpen(false);
                setIsSuccess(false);
                setStep(1);
                setSelectedStall(null);
            }, 3000);
        }, 2000);
    };

    return (
        <section id="flea-market" className="py-24 bg-surface text-center relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <span className="text-secondary tracking-widest uppercase text-sm mb-2 block">Join The Community</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">ADC Flea Market</h2>
                    <p className="text-muted leading-relaxed mb-10 font-light">
                        Showcase your unique creations at our exclusive events. Connect with a premium audience and grow your brand in a luxurious setting.
                    </p>

                    <motion.div
                        whileHover={{ y: -5 }}
                        className="max-w-md mx-auto mt-12 p-8 glass-card rounded-2xl border border-primary/20 relative group overflow-hidden text-center cursor-pointer"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <Store className="mx-auto text-primary mb-4" size={32} />
                            <h3 className="text-2xl font-serif text-gradient-gold mb-2">Stall Reservation</h3>
                            <p className="text-sm text-muted mb-6 font-light">Secure your premium spot for the upcoming Grand Bazaar.</p>
                            <button
                                className="px-8 py-3 bg-primary text-background font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300 w-full"
                            >
                                Book My Stall
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Booking Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            onClick={() => setIsModalOpen(false)}
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-4xl bg-[#0a0a0a] border border-primary/30 rounded-2xl shadow-[0_0_50px_rgba(212,175,55,0.1)] overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-4 right-4 z-50 p-2 text-white/50 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>

                            {/* Sidebar / Progress */}
                            <div className="w-full md:w-1/3 bg-surface p-8 border-r border-white/5 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-2xl font-serif text-white mb-2">Book a Stall</h3>
                                    <p className="text-muted text-sm mb-8">Secure your spot at our upcoming event.</p>

                                    <div className="space-y-6">
                                        <div className={`flex items-center gap-4 ${step >= 1 ? 'text-primary' : 'text-muted'}`}>
                                            <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm font-bold ${step >= 1 ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/5'}`}>1</div>
                                            <span className="uppercase tracking-wider text-xs font-semibold">Select Stall</span>
                                        </div>
                                        <div className={`flex items-center gap-4 ${step >= 2 ? 'text-primary' : 'text-muted'}`}>
                                            <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm font-bold ${step >= 2 ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/5'}`}>2</div>
                                            <span className="uppercase tracking-wider text-xs font-semibold">Details</span>
                                        </div>
                                        <div className={`flex items-center gap-4 ${step >= 3 ? 'text-primary' : 'text-muted'}`}>
                                            <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm font-bold ${step >= 3 ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/5'}`}>3</div>
                                            <span className="uppercase tracking-wider text-xs font-semibold">Confirm</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-8 border-t border-white/5">
                                    <p className="text-xs text-muted leading-relaxed">
                                        Need help? Contact our support team for bulk bookings or special requirements.
                                    </p>
                                </div>
                            </div>

                            {/* Main Content */}
                            <div className="flex-1 p-8 overflow-y-auto bg-black/40">
                                {isSuccess ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center">
                                        <div className="w-20 h-20 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mb-6">
                                            <Check size={40} />
                                        </div>
                                        <h3 className="text-2xl font-serif text-white mb-2">Booking Requested!</h3>
                                        <p className="text-muted max-w-xs mx-auto">
                                            We've received your request for Stall #{selectedStall}. Our team will review and contact you shortly.
                                        </p>
                                    </div>
                                ) : (
                                    <>
                                        {step === 1 && (
                                            <div className="space-y-8">
                                                <div>
                                                    <h4 className="text-white font-serif text-xl mb-4">Select Your Spot</h4>
                                                    <div className="flex gap-4 text-xs text-muted mb-6">
                                                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-white/5 border border-white/20" /> Available</div>
                                                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-primary text-background" /> Selected</div>
                                                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-red-500/10 border border-red-500/30" /> Occupied</div>
                                                    </div>

                                                    <div className="grid grid-cols-5 gap-3 max-w-sm mx-auto p-4 bg-white/5 rounded-xl border border-white/10">
                                                        {stalls.map((s) => (
                                                            <Stall
                                                                key={s.id}
                                                                {...s}
                                                                selected={selectedStall === s.id}
                                                                onSelect={setSelectedStall}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>

                                                <div>
                                                    <h4 className="text-white font-serif text-xl mb-4">Choose Tier</h4>
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <button
                                                            onClick={() => setStallTier('standard')}
                                                            className={`p-4 rounded-xl border text-left transition-all ${stallTier === 'standard' ? 'border-primary bg-primary/5' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                                                        >
                                                            <div className="font-serif text-white text-lg mb-1">Standard</div>
                                                            <div className="text-primary font-bold mb-2">₹5,000</div>
                                                            <p className="text-xs text-muted">Basic stall setup (6x6). Standard lighting.</p>
                                                        </button>
                                                        <button
                                                            onClick={() => setStallTier('gold')}
                                                            className={`p-4 rounded-xl border text-left transition-all ${stallTier === 'gold' ? 'border-primary bg-primary/5' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                                                        >
                                                            <div className="font-serif text-white text-lg mb-1">Premium Gold</div>
                                                            <div className="text-primary font-bold mb-2">₹8,000</div>
                                                            <p className="text-xs text-muted">Prime location (8x8). Extra branding spotlight.</p>
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="flex justify-end pt-4">
                                                    <button
                                                        onClick={() => setStep(2)}
                                                        disabled={!selectedStall}
                                                        className="px-8 py-3 bg-primary text-background font-bold tracking-widest uppercase hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                                    >
                                                        Next Step <ArrowRight size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {step === 2 && (
                                            <form onSubmit={handleSubmit} className="space-y-6">
                                                <div>
                                                    <h4 className="text-white font-serif text-xl mb-6">Vendor Details</h4>

                                                    <div className="space-y-4">
                                                        <div className="space-y-2">
                                                            <label className="text-xs text-muted uppercase tracking-wider">Brand Name</label>
                                                            <div className="relative">
                                                                <Store className="absolute left-3 top-3 text-muted" size={18} />
                                                                <input
                                                                    type="text"
                                                                    required
                                                                    className="w-full bg-surface border border-white/10 rounded-lg p-3 pl-10 text-white input-gold-focus transition-all placeholder:text-white/20"
                                                                    placeholder="Your Business Name"
                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="grid md:grid-cols-2 gap-4">
                                                            <div className="space-y-2">
                                                                <label className="text-xs text-muted uppercase tracking-wider">Contact Name</label>
                                                                <div className="relative">
                                                                    <User className="absolute left-3 top-3 text-muted" size={18} />
                                                                    <input
                                                                        type="text"
                                                                        required
                                                                        className="w-full bg-surface border border-white/10 rounded-lg p-3 pl-10 text-white input-gold-focus transition-all placeholder:text-white/20"
                                                                        placeholder="John Doe"
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="space-y-2">
                                                                <label className="text-xs text-muted uppercase tracking-wider">Merchandise Type</label>
                                                                <select className="w-full bg-surface border border-white/10 rounded-lg p-3 text-white input-gold-focus transition-all appearance-none">
                                                                    <option>Fashion & Apparel</option>
                                                                    <option>Jewelry</option>
                                                                    <option>Home Decor</option>
                                                                    <option>Food & Beverages</option>
                                                                    <option>Art & Crafts</option>
                                                                </select>
                                                            </div>
                                                            <div className="space-y-2">
                                                                <label className="text-xs text-muted uppercase tracking-wider">Event Date</label>
                                                                <div className="relative">
                                                                    <Calendar className="absolute left-3 top-3 text-muted" size={18} />
                                                                    <input
                                                                        type="date"
                                                                        required
                                                                        className="w-full bg-surface border border-white/10 rounded-lg p-3 pl-10 text-white input-gold-focus transition-all placeholder:text-white/20 [&::-webkit-calendar-picker-indicator]:invert"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="grid md:grid-cols-2 gap-4">
                                                            <div className="space-y-2">
                                                                <label className="text-xs text-muted uppercase tracking-wider">Email</label>
                                                                <div className="relative">
                                                                    <Mail className="absolute left-3 top-3 text-muted" size={18} />
                                                                    <input
                                                                        type="email"
                                                                        required
                                                                        className="w-full bg-surface border border-white/10 rounded-lg p-3 pl-10 text-white input-gold-focus transition-all placeholder:text-white/20"
                                                                        placeholder="hello@example.com"
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="space-y-2">
                                                                <label className="text-xs text-muted uppercase tracking-wider">Phone</label>
                                                                <div className="relative">
                                                                    <Phone className="absolute left-3 top-3 text-muted" size={18} />
                                                                    <input
                                                                        type="tel"
                                                                        required
                                                                        className="w-full bg-surface border border-white/10 rounded-lg p-3 pl-10 text-white input-gold-focus transition-all placeholder:text-white/20"
                                                                        placeholder="+91..."
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex justify-between items-center pt-6 border-t border-white/10">
                                                    <button
                                                        type="button"
                                                        onClick={() => setStep(1)}
                                                        className="text-muted hover:text-white text-sm uppercase tracking-wider transition-colors"
                                                    >
                                                        Back
                                                    </button>
                                                    <button
                                                        type="submit"
                                                        disabled={isSubmitting}
                                                        className="px-8 py-3 bg-primary text-background font-bold tracking-widest uppercase hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 min-w-[160px] justify-center"
                                                    >
                                                        {isSubmitting ? (
                                                            <>
                                                                <Loader2 size={18} className="animate-spin" /> Processing
                                                            </>
                                                        ) : (
                                                            'Confirm Booking'
                                                        )}
                                                    </button>
                                                </div>
                                            </form>
                                        )}
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default FleaMarket;
