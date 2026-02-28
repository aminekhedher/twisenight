import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Layers, Navigation, Compass, Map as MapIcon, User } from 'lucide-react';

const Map = ({ onNavigate }) => {
    return (
        <div className="min-h-screen bg-neutral-950 text-white relative overflow-hidden">
            {/* Background Map Simulation */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/9.5375,33.8869,6,0/1200x800?access_token=foo')] bg-cover bg-center grayscale contrast-125" />
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-transparent to-neutral-950" />
            </div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

            {/* Header UI */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 p-6 pt-12"
            >
                <div className="flex items-center gap-4 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-2 pl-4">
                    <Search size={20} className="text-neutral-500" />
                    <input
                        type="text"
                        placeholder="Search destinations..."
                        className="bg-transparent border-none outline-none text-white placeholder:text-neutral-500 flex-1 py-2 font-medium"
                    />
                    <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
                        <Navigation size={20} />
                    </div>
                </div>
            </motion.div>

            {/* Map Points (Mock) */}
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="relative"
                >
                    {/* Pulsing Core */}
                    <div className="w-6 h-6 bg-blue-500 rounded-full shadow-[0_0_20px_#3b82f6]" />
                    <div className="absolute inset-0 w-6 h-6 bg-blue-500 rounded-full animate-ping opacity-40" />

                    {/* Label Card */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-2xl flex items-center gap-3 whitespace-nowrap">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Current Goal</p>
                            <p className="font-bold text-sm">Sidi Bou Said</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Side Controls */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
                {[Layers, Search, Compass].map((Icon, i) => (
                    <button key={i} className="p-4 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-2xl text-neutral-400 hover:text-white transition-colors">
                        <Icon size={20} />
                    </button>
                ))}
            </div>

            {/* Floating Bottom Navigation Pill */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-20 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-around px-4 z-[100]">
                <button
                    onClick={() => onNavigate('home')}
                    className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors"
                >
                    <Compass size={24} />
                </button>
                <button className="flex flex-col items-center gap-1 group relative">
                    <div className="absolute -top-4 w-1 h-1 bg-blue-400 rounded-full blur-[2px] opacity-100 shadow-[0_0_10px_#60a5fa]" />
                    <MapIcon className="text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" size={28} strokeWidth={2.5} />
                </button>
                <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors">
                    <User size={24} />
                </button>
            </nav>
        </div>
    );
};

export default Map;
