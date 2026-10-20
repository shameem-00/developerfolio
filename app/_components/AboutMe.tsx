'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
    const container = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 70%',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up-and-fade', {
                y: 150,
                opacity: 0,
                stagger: 0.05,
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.5,
                },
            });

            tl.to('.slide-up-and-fade', {
                y: -150,
                opacity: 0,
                stagger: 0.02,
            });
        },
        { scope: container },
    );

    return (
        <section className="pb-section" id="about-me">
            <div className="container" ref={container}>
                <h2 className="text-4xl md:text-6xl font-thin mb-20 slide-up-and-fade">
                    I build full-stack digital ecosystems — from resilient mobile apps
                    and high-throughput backend APIs to AI-driven services and reactive web portals.
                </h2>

                <p className="pb-3 border-b text-muted-foreground slide-up-and-fade">
                    This is me.
                </p>

                <div className="grid md:grid-cols-12 mt-9">
                    <div className="md:col-span-5">
                        <p className="text-5xl slide-up-and-fade font-anton">
                            Hi, I&apos;m Shameem.
                        </p>
                    </div>
                    <div className="md:col-span-7">
                        <div className="text-lg text-muted-foreground max-w-[520px]">
                            <p className="slide-up-and-fade">
                                I&apos;m a Senior Software Engineer with 4+ years of
                                experience building production-grade iOS (Swift), Android (Kotlin),
                                and Flutter mobile apps, scalable FastAPI backends & REST APIs, PostgreSQL databases,
                                and Next.js web applications.
                            </p>
                            <p className="mt-3 slide-up-and-fade">
                                My expertise spans the entire product lifecycle: architecting real-time
                                logistics and healthcare platforms, designing asynchronous background workers (Celery, Redis),
                                integrating Apple HealthKit & Android Health Connect, and engineering LLM-powered features with Groq.
                            </p>
                            <p className="mt-3 slide-up-and-fade">
                                I actively leverage modern AI-assisted engineering tools like Cursor AI and Claude Code
                                to accelerate delivery velocity, scaffold robust test suites, and maintain clean, testable codebases.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
