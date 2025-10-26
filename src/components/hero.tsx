'use client'
import {AnimatePresence, motion} from "framer-motion";
import React from "react";

const layout = {
    h1: {
        text: "Stop Guessing. $Start Tracking Organically$"
    }
}

function textToHtml(text: string): React.ReactNode {
    const parts = text.split(/\$(.*?)\$/);

    return (
        <>
            {parts.map((part, i) => (
                <motion.span
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{
                        duration: 0.8,
                        delay: i * 0.5,
                        ease: [0.25, 0.4, 0.25, 1]
                    }}
                    key={i}
                    className={i % 2 === 1 ? "relative inline-block " : undefined}
                >
                    {i % 2 === 1 ? (
                        <>
                            {part.split(" ").map((s, idx) => (
                                <motion.span
                                    key={idx}
                                    initial={{opacity: 0, y: 10}}
                                    animate={{opacity: 1, y: 0}}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.4 + (idx * 0.15),
                                        ease: [0.25, 0.4, 0.25, 1]
                                    }}
                                    className={"text-black font-bold relative  z-10"}
                                >
                                    {s}{' '}
                                </motion.span>
                            ))}

                            <motion.span
                                initial={{scaleX: 0, opacity: 0}}
                                animate={{scaleX: 1, opacity: 1}}
                                transition={{
                                    scaleX: {duration: 0.7, delay: 0.9, ease: [0.25, 0.4, 0.25, 1]},
                                    opacity: {duration: 0.3, delay: 0.9}
                                }}
                                className="absolute bottom-1 left-0 w-full h-2 bg-black/15 -z-0 origin-left"
                            />
                        </>
                    ) : (
                        part
                    )}
                </motion.span>
            ))}
        </>
    );
}

export default function Home() {
    return (
        <>
        <section className="bg-white min-h-screen text-black w-full flex justify-center items-center flex-col px-6 py-20">
            <div className="max-w-4xl w-full space-y-8">
                {/* Eyebrow text */}
                <motion.div
                    initial={{opacity: 0, y: -10}}
                    animate={{opacity: 1, y: 0}}
                    transition={{
                        duration: 0.6,
                        ease: [0.25, 0.4, 0.25, 1]
                    }}
                    className="text-xs md:text-sm font-semibold tracking-wider uppercase text-black/50"
                >
                    The "Analytics Hero" of multi-platform marketing
                </motion.div>

                <AnimatePresence>
                    <h1 className="text-5xl md:text-7xl font-semibold leading-[1.1] tracking-tight">
                        {textToHtml(layout.h1.text)}
                    </h1>
                </AnimatePresence>

                <motion.div
                    initial={{scaleX: 0}}
                    animate={{scaleX: 1}}
                    transition={{
                        duration: 0.8,
                        delay: 1.3,
                        ease: [0.25, 0.4, 0.25, 1]
                    }}
                    className="w-24 h-0.5 bg-black origin-left"
                />

                <motion.h2
                    initial={{opacity: 0, y: 15}}
                    animate={{opacity: 1, y: 0}}
                    transition={{
                        duration: 0.8,
                        delay: 1.5,
                        ease: [0.25, 0.4, 0.25, 1]
                    }}
                    className="text-xl md:text-2xl font-normal leading-relaxed text-black/80 max-w-3xl"
                >
                    Track, compare, and grow across TikTok and Instagram.
                    <span className="block mt-4 text-black font-medium">
                        TrackingHero consolidates all of your content across multiple platforms
                    </span>
                    <span className="block mt-3 text-black/65">
                        Stop posting blindly. Start knowing exactly which videos bring clicks, clients, and revenue.
                    </span>
                </motion.h2>

                {/* CTA Section */}
                <motion.div
                    initial={{opacity: 0, y: 15}}
                    animate={{opacity: 1, y: 0}}
                    transition={{
                        duration: 0.8,
                        delay: 1.7,
                        ease: [0.25, 0.4, 0.25, 1]
                    }}
                    className="pt-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                >
                    <button className="bg-black text-white px-8 py-4 text-base font-semibold hover:bg-black/90 transition-all shadow-sm hover:shadow-md">
                        Get Started Free
                    </button>
                    <button className="text-black px-8 py-4 text-base font-semibold border border-black/20 hover:border-black/40 transition-all">
                        Book a Demo
                    </button>
                </motion.div>

                {/* Social Proof */}
                <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{
                        duration: 1,
                        delay: 1.9,
                        ease: [0.25, 0.4, 0.25, 1]
                    }}
                    className="pt-8 flex items-center gap-8 text-sm text-black/50"
                >
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                            <div className="w-8 h-8 rounded-full bg-black/10 border-2 border-white" />
                            <div className="w-8 h-8 rounded-full bg-black/20 border-2 border-white" />
                            <div className="w-8 h-8 rounded-full bg-black/15 border-2 border-white" />
                        </div>
                        <span className="font-medium">Trusted by 2,000+ creators</span>
                    </div>
                    <div className="hidden sm:block h-4 w-px bg-black/20" />
                    <div className="hidden sm:flex items-center gap-1">
                        <span className="text-black font-semibold">★★★★★</span>
                        <span className="font-medium">4.9/5 rating</span>
                    </div>
                </motion.div>
            </div>
        </section>
            <motion.hr initial={{width: 0}} whileInView={{width: "50%"}} className={"w-full flex justify-center items-center mx-auto border-t-2 bg-black"} />
        </>
    );
}