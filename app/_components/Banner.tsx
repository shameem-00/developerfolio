'use client';
import ArrowAnimation from '@/components/ArrowAnimation';
import Button from '@/components/Button';
import { GENERAL_INFO } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

import InteractiveTerminal from './InteractiveTerminal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    // move the content a little up on scroll
    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 70%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.fromTo(
                '.slide-up-and-fade',
                { y: 0 },
                { y: -150, opacity: 0, stagger: 0.02 },
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="relative overflow-hidden" id="banner">
            <ArrowAnimation />
            <div
                className="container min-h-[100svh] py-16 flex justify-between items-center max-lg:flex-col max-lg:justify-center gap-10"
                ref={containerRef}
            >
                {/* Left Column: Heading, Bio, CTAs */}
                <div className="flex flex-col justify-center items-start max-w-[520px] xl:max-w-[550px] shrink-0">
                    <h1 className="banner-title slide-up-and-fade leading-[.95] text-6xl sm:text-[76px] font-anton">
                        <span className="text-primary">SENIOR</span>
                        <br /> <span className="ml-4">ENGINEER</span>
                    </h1>
                    <p className="banner-description slide-up-and-fade mt-6 text-base sm:text-lg text-muted-foreground">
                        Hi! I&apos;m{' '}
                        <span className="font-medium text-foreground">
                            Mohammed Shameem
                        </span>
                        . A Senior Software Engineer with 4+ years of
                        experience building end-to-end mobile apps (iOS, Android,
                        Flutter), high-throughput FastAPI backends, and modern Next.js
                        web portals — accelerated by AI-assisted workflows (Cursor AI,
                        Claude Code, Groq/LLMs).
                    </p>
                    <div className="flex flex-wrap gap-4 items-center mt-8 banner-button slide-up-and-fade">
                        <Button
                            as="link"
                            href={`mailto:${GENERAL_INFO.email}`}
                            variant="primary"
                        >
                            Let&apos;s Connect
                        </Button>
                        <Button
                            as="link"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={GENERAL_INFO.resumeUrl}
                            variant="secondary"
                        >
                            View Resume
                        </Button>
                    </div>

                    <div className="flex items-center gap-2 mt-4 slide-up-and-fade">
                        <span className="size-3 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-sm text-muted-foreground">
                            Available for full-time opportunities · Mobile · Web · APIs
                        </span>
                    </div>
                </div>

                {/* Right Column: Interactive Terminal + Stats */}
                <div className="w-full max-w-[480px] xl:max-w-[520px] flex flex-col gap-4 slide-up-and-fade z-[1]">
                    <InteractiveTerminal />

                    {/* Integrated Stat Cards */}
                    <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                        <div className="bg-black/40 backdrop-blur-sm border border-white/5 rounded-xl p-3 hover:border-emerald-500/30 transition-colors">
                            <h5 className="text-2xl sm:text-3xl font-anton text-primary">
                                4+
                            </h5>
                            <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">
                                Years Experience
                            </p>
                        </div>
                        <div className="bg-black/40 backdrop-blur-sm border border-white/5 rounded-xl p-3 hover:border-emerald-500/30 transition-colors">
                            <h5 className="text-lg sm:text-xl font-anton text-primary uppercase leading-tight">
                                Mobile · Web
                            </h5>
                            <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">
                                APIs · Cloud · AI
                            </p>
                        </div>
                        <div className="bg-black/40 backdrop-blur-sm border border-white/5 rounded-xl p-3 hover:border-emerald-500/30 transition-colors">
                            <h5 className="text-2xl sm:text-3xl font-anton text-primary">
                                ~99%
                            </h5>
                            <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">
                                Crash-Free Rate
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
