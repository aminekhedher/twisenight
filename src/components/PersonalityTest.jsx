import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';

const statements = [
    'I would book a last-minute trip without planning everything.',
    'I prefer unpredictable experiences over safe and planned ones.',
    'I prefer new environments to familiar ones.',
    'I prefer exploring unknown destinations over famous tourist spots.',
    'I don’t mind basic accommodations if the experience is unique.',
    'I actively look for challenges that push my limits.',
];

const PersonalityTest = ({ onComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [direction, setDirection] = useState(1); // 1 for right, -1 for left

    const handleAnswer = () => {
        if (currentIndex < statements.length - 1) {
            setDirection(1);
            setCurrentIndex((prev) => prev + 1);
        } else {
            setIsAnalyzing(true);
        }
    };

    useEffect(() => {
        if (isAnalyzing) {
            const timer = setTimeout(() => {
                setIsAnalyzing(false);
                setShowResult(true);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [isAnalyzing]);

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 500 : -500,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 500 : -500,
            opacity: 0,
        }),
    };

    if (showResult) {
        return (
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative w-full max-w-md p-10 rounded-[40px] bg-neutral-900 border border-white/10 shadow-2xl overflow-hidden text-center"
                >
                    {/* Decorative Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-blue-500/20 blur-[60px] rounded-full" />

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <Sparkles className="w-16 h-16 text-blue-400 mx-auto mb-6" />
                        <p className="text-blue-400 font-bold tracking-[0.2em] uppercase text-xs mb-2">DNA Profile Found</p>
                        <h2 className="text-4xl font-black text-white tracking-tighter mb-8 leading-tight">
                            You are: <br />
                            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm">
                                The Fearless Explorer
                            </span>
                        </h2>

                        <button
                            onClick={onComplete}
                            className="group w-full py-5 bg-white text-black rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors active:scale-95 transition-all"
                        >
                            Start Exploring
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>
                </motion.div>
            </div>
        );
    }

    if (isAnalyzing) {
        return (
            <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center gap-6">
                <div className="relative">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="w-20 h-20 rounded-full border-t-2 border-r-2 border-blue-500/50"
                    />
                    <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-400 animate-spin" size={32} />
                </div>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-white/60 font-medium tracking-wide animate-pulse"
                >
                    Analyzing your Travel DNA...
                </motion.p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-6 sm:p-12 overflow-hidden relative">
            {/* Top Progress Bar */}
            <div className="fixed top-0 left-0 w-full h-1.5 bg-neutral-900 overflow-hidden">
                <motion.div
                    animate={{ width: `${((currentIndex + 1) / statements.length) * 100}%` }}
                    className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                />
            </div>

            <div className="fixed top-8 left-1/2 -translate-x-1/2 text-neutral-500 text-sm font-bold tracking-widest uppercase">
                {currentIndex + 1} / {statements.length}
            </div>

            {/* Background Ambience */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-2xl relative h-64 flex items-center justify-center mb-12">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.h1
                        key={currentIndex}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.4 }
                        }}
                        className="text-3xl md:text-5xl font-bold text-white text-center leading-tight tracking-tight px-4"
                    >
                        {statements[currentIndex]}
                    </motion.h1>
                </AnimatePresence>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-xl">
                {['Disagree', 'Neutral', 'Agree'].map((option) => (
                    <button
                        key={option}
                        onClick={handleAnswer}
                        className="group relative py-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-white font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 flex items-center justify-center overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="relative z-10">{option}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PersonalityTest;
