'use client'
import { motion } from 'framer-motion';
import React from 'react';

const About = () => {
    return (
        <section className="bg-white text-black w-full flex justify-center items-center py-32 px-6">
            <div className="max-w-5xl w-full">
                {/* Section Label */}
                <motion.div
                    initial={{opacity: 0}}
                    whileInView={{opacity: 1}}
                    viewport={{once: true}}
                    transition={{duration: 0.8}}
                    className="text-xs tracking-widest uppercase text-black/40 mb-12"
                >
                    What We Do
                </motion.div>

                {/* Main Content */}
                <motion.div
                    initial={{opacity: 0, y: 20}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true}}
                    transition={{duration: 0.8, delay: 0.2}}
                    className="space-y-16"
                >
                    {/* Primary Statement */}
                    <p className="text-3xl md:text-4xl font-light leading-relaxed text-black/90 max-w-4xl">
                        We turn scattered social media metrics into a unified dashboard that shows you what's actually working.
                    </p>

                    {/* Divider */}
                    <div className="w-12 h-px bg-black/20" />

                    {/* Key Points Grid */}
                    <div className="grid md:grid-cols-3 gap-12 md:gap-8">
                        <motion.div
                            initial={{opacity: 0, y: 10}}
                            whileInView={{opacity: 1, y: 0}}
                            viewport={{once: true}}
                            transition={{duration: 0.6, delay: 0.3}}
                            className="space-y-3"
                        >
                            <h3 className="text-base font-medium text-black">Unified Tracking</h3>
                            <p className="text-sm font-light leading-relaxed text-black/60">
                                Connect TikTok and Instagram. See all your content performance in one place without switching platforms.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{opacity: 0, y: 10}}
                            whileInView={{opacity: 1, y: 0}}
                            viewport={{once: true}}
                            transition={{duration: 0.6, delay: 0.4}}
                            className="space-y-3"
                        >
                            <h3 className="text-base font-medium text-black">Clear Insights</h3>
                            <p className="text-sm font-light leading-relaxed text-black/60">
                                Identify which videos drive real engagement and revenue. No more guessing what content resonates.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{opacity: 0, y: 10}}
                            whileInView={{opacity: 1, y: 0}}
                            viewport={{once: true}}
                            transition={{duration: 0.6, delay: 0.5}}
                            className="space-y-3"
                        >
                            <h3 className="text-base font-medium text-black">Smarter Strategy</h3>
                            <p className="text-sm font-light leading-relaxed text-black/60">
                                Make data-driven decisions about what to post next. Optimize your content strategy with confidence.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;