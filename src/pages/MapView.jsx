import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Compass, Map as MapIcon, User, Search, Navigation, AlertCircle } from 'lucide-react';

const mapLocations = [
    { id: 1, name: 'Café des Délices', status: 'Crowded', color: 'bg-red-500', shadow: 'shadow-red-500/50', coords: [36.87, 10.34] },
    { id: 2, name: 'Roman Colosseum', status: 'Moderate', color: 'bg-amber-500', shadow: 'shadow-amber-500/50', coords: [34.93, 10.71] },
    { id: 3, name: 'Temple of Waters', status: 'Empty', color: 'bg-emerald-500', shadow: 'shadow-emerald-500/50', coords: [36.4, 10.14] },
    { id: 4, name: 'The Sahara Gates', status: 'Empty', color: 'bg-emerald-500', shadow: 'shadow-emerald-500/50', coords: [33.46, 9.02] },
];

// Haversine formula to calculate distance in km
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
};

const userLocation = { coords: [36.8065, 10.1815], name: 'Your Location' }; // Tunis Center

const MapView = ({ onNavigate, setShowRecommendedOnly, setSelectedId }) => {
    const [selectedPin, setSelectedPin] = useState(null);

    const handleFindAlternatives = () => {
        setShowRecommendedOnly(true);
        onNavigate('home');
    };

    const handleNavigateHere = () => {
        setSelectedId(selectedPin.id);
        onNavigate('home');
    };

    // Custom Pulsing DivIcon
    const createCustomIcon = (loc, isUser = false) => {
        const colorClass = isUser ? 'bg-cyan-400' : loc.color;
        const shadowClass = isUser ? 'shadow-cyan-400/50' : loc.shadow;

        return L.divIcon({
            className: 'custom-div-icon',
            html: `
        <div style="position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; transform: translate(-50%, -50%);">
          <!-- Pulse -->
          <div style="position: absolute; width: 100%; height: 100%; border-radius: 50%; opacity: 0.4;" class="${colorClass} animate-ping"></div>
          <!-- Inner Glow -->
          <div style="position: absolute; width: ${isUser ? '14px' : '12px'}; height: ${isUser ? '14px' : '12px'}; border-radius: 50%; border: 2px solid rgba(255,255,255,0.4); display: flex; align-items: center; justify-content: center;" class="${colorClass} ${shadowClass}">
            ${isUser ? '<span style="position: absolute; top: -18px; color: #22d3ee; font-size: 8px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px;">You</span>' : ''}
            ${isUser ? '<div style="width: 4px; height: 4px; background: white; border-radius: 50%;"></div>' : ''}
          </div>
        </div>
      `,
            iconSize: [40, 40],
            iconAnchor: [20, 20],
        });
    };

    return (
        <div className="h-screen w-full bg-neutral-950 relative overflow-hidden text-white font-sans">
            {/* Header Overlay */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-12 inset-x-0 px-6 z-[1000] pointer-events-none"
            >
                <div className="max-w-md mx-auto bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-[32px] p-6 shadow-2xl pointer-events-auto">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-xl font-black tracking-tighter text-white">Live Crowd Heatmap</h1>
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
                            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                            <span className="text-[10px] uppercase font-bold text-blue-400 tracking-widest">Real-time</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        {[
                            { label: 'Peak', color: 'bg-red-500' },
                            { label: 'Moderate', color: 'bg-amber-500' },
                            { label: 'Empty', color: 'bg-emerald-500' }
                        ].map((item) => (
                            <div key={item.label} className="flex items-center gap-2">
                                <div className={`${item.color} w-2 h-2 rounded-full shadow-[0_0_8px]`} />
                                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.header>

            {/* Real Map Engine (Leaflet) */}
            <div className="absolute inset-0 z-0 h-full w-full grayscale-[0.4] contrast-[1.1] brightness-[0.9]">
                <MapContainer
                    center={[34.0, 9.5]}
                    zoom={6}
                    minZoom={6}
                    maxBounds={[[30.0, 7.0], [37.5, 12.0]]}
                    maxBoundsViscosity={1.0}
                    scrollWheelZoom={true}
                    style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
                    zoomControl={false}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    />

                    {/* User Location Marker */}
                    <Marker
                        position={userLocation.coords}
                        icon={createCustomIcon(null, true)}
                    />

                    {mapLocations.map((loc) => (
                        <Marker
                            key={loc.id}
                            position={loc.coords}
                            icon={createCustomIcon(loc)}
                            eventHandlers={{
                                click: () => setSelectedPin(loc),
                            }}
                        />
                    ))}
                </MapContainer>
            </div>

            {/* Interactive Tooltip Card */}
            <AnimatePresence>
                {selectedPin && (
                    <motion.div
                        initial={{ y: 200, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 200, opacity: 0 }}
                        className="absolute bottom-32 inset-x-6 z-[1001] max-w-sm mx-auto"
                    >
                        <div className="bg-neutral-900/80 backdrop-blur-2xl border border-white/20 rounded-[40px] p-8 shadow-2xl relative overflow-hidden group">
                            {/* Decorative Glow */}
                            <div className={`absolute -top-24 -right-24 w-48 h-48 ${selectedPin.color} opacity-20 blur-3xl`} />

                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h3 className="text-2xl font-black mb-1 tracking-tight">{selectedPin.name}</h3>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-2">
                                            <div className={`${selectedPin.color} w-2 h-2 rounded-full animate-pulse`} />
                                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                                                Status: {selectedPin.status}
                                            </span>
                                        </div>
                                        <div className="w-1 h-1 bg-white/20 rounded-full" />
                                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1">
                                            <Navigation size={10} />
                                            {calculateDistance(userLocation.coords[0], userLocation.coords[1], selectedPin.coords[0], selectedPin.coords[1])} km away
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedPin(null)}
                                    className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors"
                                >
                                    <Search className="rotate-45" size={20} />
                                </button>
                            </div>

                            {selectedPin.status === 'Crowded' ? (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                                        <AlertCircle className="text-red-500 shrink-0" size={20} />
                                        <p className="text-xs font-medium text-red-500 leading-relaxed">
                                            AI Alert: Critical congestion at {selectedPin.name}. Spark AI suggests exploring peaceful zones instead.
                                        </p>
                                    </div>
                                    <button
                                        onClick={handleFindAlternatives}
                                        className="w-full py-4 bg-red-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-600 transition-all active:scale-95"
                                    >
                                        Find Alternatives
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={handleNavigateHere}
                                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                                >
                                    <Navigation size={18} strokeWidth={3} />
                                    Navigate Here
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Bottom Navigation Pill */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-20 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-around px-4 z-[1002]">
                <button
                    onClick={() => onNavigate('home')}
                    className="flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors outline-none"
                >
                    <Compass size={24} />
                </button>
                <button className="flex flex-col items-center gap-1 group relative outline-none">
                    <div className="absolute -top-4 w-1 h-1 bg-blue-400 rounded-full blur-[2px] opacity-100 shadow-[0_0_10px_#60a5fa]" />
                    <MapIcon className="text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" size={28} strokeWidth={2.5} />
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

export default MapView;
