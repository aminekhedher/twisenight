import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Milestone, History, Calendar, Compass, Map as MapIcon } from 'lucide-react';

const visitedPlaces = [
    { id: 1, name: 'Sidi Bou Said', date: 'Jan 15, 2026', image: '/passport/sidi_bou_said.png' },
    { id: 2, name: 'Djerba Island', date: 'Dec 22, 2025', image: '/passport/djerba.png' },
    { id: 3, name: 'Grand Erg Oriental', date: 'Nov 30, 2025', image: '/passport/sahara.png' },
    { id: 4, name: 'Matmata Star Wars', date: 'Oct 12, 2025', image: '/passport/matmata.png' },
    { id: 5, name: 'Ancient Dougga', date: 'Sep 05, 2025', image: '/passport/dougga.png' }
];

const todoList = [
    { id: 6, name: 'Zaghouan Water Temple', status: 'Empty Today', color: 'text-emerald-500' },
    { id: 7, name: 'Kerkennah Islands', status: 'Perfect Weather', color: 'text-blue-500' }
];

const stats = [
    { label: 'Places Visited', value: '5', icon: MapPin, color: 'text-blue-400' },
    { label: 'Total Distance', value: '1.2k km', icon: Milestone, color: 'text-emerald-400' },
    { label: 'Travel Days', value: '28', icon: History, color: 'text-amber-400' },
];

const Profile = ({ onNavigate }) => {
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
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-white p-6 pb-32 font-sans selection:bg-blue-500/30">
            {/* Header / Avatar Section */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center pt-12 mb-10"
            >
                <div className="relative mb-4">
                    <div className="w-24 h-24 bg-neutral-900 border border-white/10 rounded-full flex items-center justify-center shadow-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <User size={48} className="text-neutral-400" />
                    </div>
                    {/* Glowing Ring */}
                    <div className="absolute inset-x-0 inset-y-0 border border-blue-500/20 rounded-full animate-pulse scale-110" />
                </div>

                <h1 className="text-3xl font-black tracking-tight mb-2">Amine</h1>

                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full">
                    <span className="text-xs font-black uppercase tracking-widest text-blue-400">🧬 Travel DNA:</span>
                    <span className="text-xs font-bold text-white/80">The Authentic Explorer</span>
                </div>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-10"
            >
                {/* Stats Grid */}
                <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-white/5 border border-white/5 rounded-2xl py-6 flex flex-col items-center justify-center gap-2 backdrop-blur-md hover:bg-white/10 transition-colors">
                            <stat.icon size={20} className={stat.color} />
                            <span className="text-xl font-black text-white leading-none">{stat.value}</span>
                            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest whitespace-nowrap">{stat.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Travel Passport */}
                <motion.section variants={itemVariants}>
                    <div className="flex items-center gap-2 mb-6">
                        <History size={18} className="text-blue-400" />
                        <h2 className="text-xl font-black tracking-tight">My Travel Passport</h2>
                    </div>

                    <div className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar">
                        {visitedPlaces.map((place) => (
                            <div
                                key={place.id}
                                className="min-w-[160px] h-40 relative rounded-2xl overflow-hidden snap-center border border-white/10 group shadow-lg"
                            >
                                <img src={place.image} alt={place.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-4 left-4">
                                    <p className="text-sm font-bold text-white leading-tight mb-0.5">{place.name}</p>
                                    <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">{place.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.section>

                {/* Next Adventures */}
                <motion.section variants={itemVariants}>
                    <div className="flex items-center gap-2 mb-6">
                        <Compass size={18} className="text-emerald-400" />
                        <h2 className="text-xl font-black tracking-tight">Next Adventures</h2>
                    </div>

                    <div className="space-y-3">
                        {todoList.map((item) => (
                            <div
                                key={item.id}
                                className="bg-neutral-900/40 border border-white/5 rounded-2xl p-4 flex justify-between items-center hover:border-white/10 transition-all group"
                            >
                                <div>
                                    <h4 className="text-sm font-bold text-white mb-1">{item.name}</h4>
                                    <p className={`text-[10px] font-black uppercase tracking-widest ${item.color}`}>{item.status}</p>
                                </div>
                                <button className="bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 border border-white/5">
                                    Plan Trip
                                </button>
                            </div>
                        ))}
                    </div>
                </motion.section>
            </motion.div>

            {/* Floating Bottom Navigation Pill */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-20 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-around px-4 z-[100]">
                <button
                    onClick={() => onNavigate('home')}
                    className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors outline-none"
                >
                    <Compass size={24} />
                </button>
                <button
                    onClick={() => onNavigate('map')}
                    className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors outline-none"
                >
                    <MapIcon size={24} />
                </button>
                <button className="flex flex-col items-center gap-1 group relative outline-none">
                    <div className="absolute -top-4 w-1 h-1 bg-blue-400 rounded-full blur-[2px] opacity-100 shadow-[0_0_10px_#60a5fa]" />
                    <User className="text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" size={28} strokeWidth={2.5} />
                </button>
            </nav>
        </div>
    );
};

export default Profile;
