import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Map as MapIcon, User, Sparkles, X, MapPin, Wallet, Clock, ArrowRight, AlertTriangle } from 'lucide-react';

const destinations = [
    {
        id: 1,
        name: 'Café des Délices',
        description: 'The iconic blue-and-white village perched above the Mediterranean. Known for its cobblestone streets and breathtaking views.',
        crowd: 'Crowded',
        color: 'bg-red-500',
        match: '98%',
        image: '/landmarks/cafe.png',
        distance: '18km',
        cost: '$$',
        time: '45m',
        alternativeId: 3,
    },
    {
        id: 2,
        name: 'Roman Colosseum',
        description: 'A colossal Roman amphitheatre, one of the best-preserved in the world, standing as a testament to the grandeur of Thysdrus.',
        crowd: 'Moderate',
        color: 'bg-amber-500',
        match: '85%',
        image: '/landmarks/el_jem.png',
        distance: '210km',
        cost: '$$$',
        time: '2h 30m',
    },
    {
        id: 3,
        name: 'Temple of Waters',
        description: 'A serene hidden gem at the foot of Djebel Zaghouan. The starting point of the Roman-era Carthage Aqueduct.',
        crowd: 'Empty',
        color: 'bg-emerald-500',
        match: '92%',
        image: '/landmarks/zaghouan.png',
        distance: '55km',
        cost: '$',
        time: '1h',
    },
    {
        id: 4,
        name: 'The Sahara Gates',
        description: 'Known as the "Gateway to the Sahara," Douz offers a magical entrance to the vast golden dunes of the Great Oriental Erg.',
        crowd: 'Empty',
        color: 'bg-emerald-500',
        match: '95%',
        image: '/landmarks/sahara.png',
        distance: '480km',
        cost: '$$$',
        time: '6h',
    },
];

const MainFeed = ({ onNavigate, showRecommendedOnly, setShowRecommendedOnly, selectedId, setSelectedId }) => {

    const filteredDestinations = showRecommendedOnly
        ? destinations.filter(d => d.crowd !== 'Crowded')
        : destinations;

    const selectedDestination = destinations.find(d => d.id === selectedId);
    const alternativeDestination = selectedDestination?.alternativeId
        ? destinations.find(d => d.id === selectedDestination.alternativeId)
        : null;

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-neutral-900 to-black text-white p-6 pb-32">
            {/* Header */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10 pt-8"
            >
                <h1 className="text-3xl font-black tracking-tight mb-2">
                    Welcome, <span className="text-blue-400">Fearless Explorer</span>.
                </h1>
                <p className="text-neutral-400 font-medium tracking-tight">Here is your real-time map of Tunisia.</p>

                {showRecommendedOnly && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => setShowRecommendedOnly(false)}
                        className="inline-flex items-center gap-2 px-4 py-2 mt-4 text-sm font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full cursor-pointer hover:bg-emerald-500/20 transition-colors"
                    >
                        <span>✨ AI Filter Active: Low Crowd Only</span>
                        <span className="text-emerald-400/50">(Click to Clear ✕)</span>
                    </motion.div>
                )}
            </motion.header>

            {/* Cinematic Cards Container */}
            <div className="max-w-2xl mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="space-y-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredDestinations.map((dest) => (
                            <motion.div
                                key={dest.id}
                                variants={itemVariants}
                                initial="hidden"
                                animate="show"
                                exit={{ opacity: 0, scale: 0.9 }}
                                onClick={() => setSelectedId(dest.id)}
                                className="relative h-96 rounded-[40px] overflow-hidden group shadow-2xl border border-white/5 cursor-pointer active:scale-[0.98] transition-all bg-neutral-800"
                            >
                                <img
                                    src={dest.image}
                                    alt={dest.name}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 z-0"
                                    loading="eager"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

                                <div className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
                                    <div className={`${dest.color} h-2.5 w-2.5 rounded-full animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.5)]`} />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/90">
                                        {dest.crowd}
                                    </span>
                                </div>

                                <div className="absolute bottom-10 left-10 pr-10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Sparkles size={14} className="text-blue-400" />
                                        <span className="text-blue-400 font-black text-xs uppercase tracking-widest">
                                            {dest.match} Match
                                        </span>
                                    </div>
                                    <h2 className="text-3xl font-bold tracking-tight mb-2">{dest.name}</h2>
                                    <p className="text-sm text-neutral-300 line-clamp-2 leading-relaxed opacity-80">
                                        {dest.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Detail Overlay */}
            <AnimatePresence>
                {selectedId && selectedDestination && (
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[200] bg-neutral-950 flex flex-col overflow-y-auto"
                    >
                        {/* Hero Section */}
                        <div className="relative h-[40vh] w-full shrink-0">
                            <img
                                src={selectedDestination.image}
                                alt={selectedDestination.name}
                                className="w-full h-full object-cover"
                            />
                            <button
                                onClick={() => setSelectedId(null)}
                                className="absolute top-8 left-6 p-3 bg-black/20 backdrop-blur-xl border border-white/10 rounded-full hover:bg-black/40 transition-colors"
                            >
                                <X size={24} className="text-white" />
                            </button>
                        </div>

                        {/* Content Section */}
                        <div className="flex-1 bg-neutral-950 rounded-t-[40px] -mt-10 relative px-6 pt-10 pb-12">
                            <div className="max-w-xl mx-auto">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className={`${selectedDestination.color} h-2 w-2 rounded-full animate-pulse`} />
                                    <span className="text-blue-400 font-black text-xs uppercase tracking-[0.2em]">
                                        {selectedDestination.match} Persona Match
                                    </span>
                                </div>

                                <h2 className="text-4xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                                    {selectedDestination.name}
                                </h2>

                                {/* AI Smart Detour Alert */}
                                {selectedDestination.crowd === 'Crowded' && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="mb-8 p-6 rounded-3xl bg-red-500/10 border border-red-500/20 relative overflow-hidden group"
                                    >
                                        <div className="absolute top-0 right-0 p-4 opacity-10">
                                            <AlertTriangle size={80} className="text-red-500" />
                                        </div>

                                        <div className="relative z-10">
                                            <div className="flex items-center gap-3 mb-3 text-red-500 font-bold">
                                                <AlertTriangle size={20} />
                                                <span className="uppercase tracking-widest text-xs">AI Smart Detour</span>
                                            </div>
                                            <p className="text-white font-bold text-lg mb-6 leading-relaxed">
                                                Severe Crowds Detected. <br />
                                                <span className="text-white/60 font-medium text-sm">Save 2 hours of waiting with our AI reroute.</span>
                                            </p>

                                            <button
                                                onClick={() => {
                                                    setShowRecommendedOnly(true);
                                                    setSelectedId(null);
                                                }}
                                                className="w-full py-4 bg-red-500 text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-red-600 transition-all group active:scale-[0.98]"
                                            >
                                                Spark AI: See Recommended Places ➔
                                            </button>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Stats Grid */}
                                <div className="grid grid-cols-3 gap-3 mb-8">
                                    {[
                                        { icon: MapPin, label: selectedDestination.distance, color: "text-blue-400" },
                                        { icon: Wallet, label: selectedDestination.cost, color: "text-emerald-400" },
                                        { icon: Clock, label: selectedDestination.time, color: "text-amber-400" },
                                    ].map((stat, i) => (
                                        <div key={i} className="bg-white/5 border border-white/5 rounded-2xl py-4 flex flex-col items-center justify-center gap-2 backdrop-blur-md">
                                            <stat.icon size={18} className={stat.color} />
                                            <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">{stat.label}</span>
                                        </div>
                                    ))}
                                </div>

                                <p className="text-neutral-300 leading-relaxed text-lg font-medium opacity-80">
                                    {selectedDestination.description}
                                </p>

                                <button
                                    onClick={() => onNavigate('map')}
                                    className="mt-12 w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all"
                                >
                                    Get Directions
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Bottom Navigation Pill */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-20 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-around px-4 z-[100]">
                <button
                    onClick={() => onNavigate('home')}
                    className="flex flex-col items-center gap-1 group relative outline-none"
                >
                    <div className="absolute -top-4 w-1 h-1 bg-blue-400 rounded-full blur-[2px] opacity-100 shadow-[0_0_10px_#60a5fa]" />
                    <Compass className="text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" size={28} strokeWidth={2.5} />
                </button>
                <button
                    onClick={() => onNavigate('map')}
                    className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors outline-none"
                >
                    <MapIcon size={24} />
                </button>
                <button
                    onClick={() => onNavigate('profile')}
                    className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors outline-none"
                >
                    <User size={24} />
                </button>
            </nav>
        </div>
    );
};

export default MainFeed;
