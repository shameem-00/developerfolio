'use client';

import React, { useState, useRef, useEffect } from 'react';
import { GENERAL_INFO } from '@/lib/data';
import { Terminal as TerminalIcon, Sparkles, CornerDownLeft } from 'lucide-react';

interface HistoryItem {
    command: string;
    output: React.ReactNode;
}

const QUICK_COMMANDS = ['help', 'skills', 'vitals', 'projects', 'ai', 'contact', 'clear'];

export default function InteractiveTerminal() {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<HistoryItem[]>([
        {
            command: 'welcome',
            output: (
                <div className="space-y-1.5 text-muted-foreground">
                    <p className="text-emerald-400 font-semibold flex items-center gap-1.5">
                        <Sparkles size={14} className="animate-spin text-emerald-400" />
                        ShameemOS Dev Console [v2.4.0 — Apple M-Series / zsh]
                    </p>
                    <p className="text-xs">
                        Senior Software Engineer · Mobile (Flutter/iOS/Android) · FastAPI · Web · AI
                    </p>
                    <p className="text-xs text-foreground/80 pt-1">
                        💡 Type <span className="text-emerald-400 font-bold">help</span> or tap a quick command below to run:
                    </p>
                </div>
            ),
        },
    ]);
    const [commandHistory, setCommandHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState<number>(-1);

    const terminalBodyRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const scrollToBottom = () => {
        if (terminalBodyRef.current) {
            terminalBodyRef.current.scrollTo({
                top: terminalBodyRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [history]);

    const handleCommand = (rawCmd: string) => {
        const cmd = rawCmd.trim().toLowerCase();
        if (!cmd) return;

        setCommandHistory((prev) => [...prev, rawCmd]);
        setHistoryIndex(-1);

        let output: React.ReactNode = null;

        switch (cmd) {
            case 'help':
                output = (
                    <div className="space-y-1 text-xs">
                        <p className="text-foreground font-semibold mb-1">Available Commands:</p>
                        <div className="grid grid-cols-[100px_1fr] gap-y-1 gap-x-2">
                            <span className="text-emerald-400 font-mono">skills</span>
                            <span className="text-muted-foreground">Mobile, backend, web & AI tech stack</span>
                            <span className="text-emerald-400 font-mono">vitals</span>
                            <span className="text-muted-foreground">Simulate live Apple Watch / HealthKit stream</span>
                            <span className="text-emerald-400 font-mono">projects</span>
                            <span className="text-muted-foreground">Production platforms (Carenexs, QWQER, YOWAY)</span>
                            <span className="text-emerald-400 font-mono">ai</span>
                            <span className="text-muted-foreground">AI-assisted engineering & Groq LLM workflows</span>
                            <span className="text-emerald-400 font-mono">contact</span>
                            <span className="text-muted-foreground">Email, LinkedIn, GitHub details</span>
                            <span className="text-emerald-400 font-mono">hire-me</span>
                            <span className="text-muted-foreground">Initiate direct collaboration</span>
                            <span className="text-emerald-400 font-mono">clear</span>
                            <span className="text-muted-foreground">Clear console buffer</span>
                        </div>
                    </div>
                );
                break;

            case 'skills':
                output = (
                    <div className="space-y-1 text-xs font-mono">
                        <p className="text-cyan-400 font-semibold mb-1">⚡ Core Competencies & Architecture:</p>
                        <p><span className="text-emerald-400">📱 Mobile:</span> Flutter, Dart, Swift, SwiftUI, Kotlin, Jetpack Compose</p>
                        <p><span className="text-emerald-400">⚙️ Backend:</span> FastAPI, Python, PostgreSQL, TimescaleDB, Redis, Celery</p>
                        <p><span className="text-emerald-400">🌐 Web:</span> Next.js 15, React 19, TypeScript, Tailwind CSS</p>
                        <p><span className="text-emerald-400">🤖 AI / DevOps:</span> Groq LLMs, Cursor AI, Claude Code, Docker, Fastlane</p>
                    </div>
                );
                break;

            case 'vitals':
                output = (
                    <div className="space-y-1 text-xs font-mono bg-black/40 p-2.5 rounded border border-emerald-500/20">
                        <p className="text-emerald-400 font-semibold flex items-center justify-between">
                            <span>📡 Carenexs Health Telemetry Bridge</span>
                            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded animate-pulse">STREAMING</span>
                        </p>
                        <p className="text-muted-foreground">Device: Apple Watch Series 9 · HealthKit Native Bridge</p>
                        <div className="grid grid-cols-2 gap-2 pt-1 text-foreground">
                            <div>❤️ Heart Rate: <span className="text-emerald-400 font-bold">72 bpm</span> (Normal)</div>
                            <div>🫁 SpO2: <span className="text-emerald-400 font-bold">99%</span></div>
                            <div>👣 Steps: <span className="text-emerald-400 font-bold">8,420</span></div>
                            <div>🔋 Watch Battery: <span className="text-emerald-400 font-bold">82%</span></div>
                        </div>
                        <p className="text-[11px] text-muted-foreground pt-1 border-t border-white/5">
                            ⚡ Sync latency: 14ms → FastAPI TimescaleDB ingest · DPDP/GDPR encrypted
                        </p>
                    </div>
                );
                break;

            case 'projects':
                output = (
                    <div className="space-y-1.5 text-xs font-mono">
                        <p className="text-cyan-400 font-semibold">🚀 Selected Shipped Architectures:</p>
                        <div>
                            <span className="text-emerald-400 font-semibold">1. Carenexs:</span> Full-stack healthcare ecosystem (Flutter app, async FastAPI backend, Groq Care Assistant, Next.js operations consoles).
                        </div>
                        <div>
                            <span className="text-emerald-400 font-semibold">2. QWQER Customer & Partner:</span> Hyperlocal delivery network (Kotlin, Swift, Cashfree payments, Google Maps, 100K+ installs, ~99% crash-free).
                        </div>
                        <div>
                            <span className="text-emerald-400 font-semibold">3. YOWAY:</span> Real-time logistics fleet dispatch (Flutter, Clean Architecture, BLoC, Geofencing).
                        </div>
                    </div>
                );
                break;

            case 'ai':
                output = (
                    <div className="space-y-1 text-xs font-mono">
                        <p className="text-cyan-400 font-semibold">🤖 AI-Native Engineering Workflow:</p>
                        <p>• <span className="text-emerald-400">Groq LLM Service:</span> Designed Care Assistant with structured prompt engineering & multilingual (Malayalam/English) support.</p>
                        <p>• <span className="text-emerald-400">AI Accelerated Delivery:</span> Use Cursor AI & Claude Code for rapid platform-channel bridging, high test coverage, and clean architectural refactoring.</p>
                    </div>
                );
                break;

            case 'contact':
                output = (
                    <div className="space-y-1 text-xs font-mono">
                        <p className="text-emerald-400 font-semibold">📬 Get in Touch:</p>
                        <p>Email: <a href={`mailto:${GENERAL_INFO.email}`} className="text-primary hover:underline">{GENERAL_INFO.email}</a></p>
                        <p>LinkedIn: <a href={GENERAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-primary hover:underline">linkedin.com/in/s-mohammed-shameem</a></p>
                        <p>GitHub: <a href={GENERAL_INFO.github} target="_blank" rel="noreferrer" className="text-primary hover:underline">github.com/smohammedshameem</a></p>
                        <p>Location: {GENERAL_INFO.location}</p>
                    </div>
                );
                break;

            case 'hire-me':
            case 'sudo hire-me':
                output = (
                    <div className="space-y-1 text-xs font-mono text-emerald-400 bg-emerald-500/10 p-2 rounded border border-emerald-500/30">
                        <p className="font-bold">✨ Match Found: Senior Software Engineer (Mobile · Web · APIs)</p>
                        <p className="text-muted-foreground">Opening email client to connect with Mohammed Shameem...</p>
                    </div>
                );
                if (typeof window !== 'undefined') {
                    window.location.href = `mailto:${GENERAL_INFO.email}?subject=${encodeURIComponent(GENERAL_INFO.emailSubject)}`;
                }
                break;

            case 'clear':
                setHistory([]);
                return;

            default:
                output = (
                    <p className="text-xs text-rose-400 font-mono">
                        zsh: command not found: {rawCmd}. Type <span className="text-emerald-400 underline cursor-pointer" onClick={() => handleCommand('help')}>help</span> for options.
                    </p>
                );
                break;
        }

        setHistory((prev) => [...prev, { command: rawCmd, output }]);
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        handleCommand(input);
        setInput('');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length === 0) return;
            const nextIdx = historyIndex + 1;
            if (nextIdx < commandHistory.length) {
                setHistoryIndex(nextIdx);
                setInput(commandHistory[commandHistory.length - 1 - nextIdx]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                const nextIdx = historyIndex - 1;
                setHistoryIndex(nextIdx);
                setInput(commandHistory[commandHistory.length - 1 - nextIdx]);
            } else if (historyIndex === 0) {
                setHistoryIndex(-1);
                setInput('');
            }
        }
    };

    return (
        <div
            className="w-full bg-[#0a0f0d]/85 backdrop-blur-xl border border-emerald-500/20 rounded-2xl shadow-2xl overflow-hidden font-mono flex flex-col transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(0,255,102,0.12)] cursor-text"
            onClick={() => inputRef.current?.focus({ preventScroll: true })}
        >
            {/* macOS Style Window Header */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-black/60 border-b border-white/5 select-none">
                <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-[#ff5f56] inline-block shadow-sm"></span>
                    <span className="size-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm"></span>
                    <span className="size-3 rounded-full bg-[#27c93f] inline-block shadow-sm"></span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground/80 font-medium">
                    <TerminalIcon size={13} className="text-emerald-400" />
                    <span>shameem@dev:~</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-semibold">Active</span>
                </div>
            </div>

            {/* Quick Command Chips */}
            <div className="px-3 py-2 bg-white/[0.02] border-b border-white/5 flex flex-wrap gap-1.5 items-center">
                <span className="text-[11px] text-muted-foreground mr-1 hidden sm:inline">Run:</span>
                {QUICK_COMMANDS.map((cmd) => (
                    <button
                        key={cmd}
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleCommand(cmd);
                        }}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 hover:bg-emerald-500/20 text-muted-foreground hover:text-emerald-400 border border-white/5 hover:border-emerald-500/30 transition-all active:scale-95"
                    >
                        {cmd}
                    </button>
                ))}
            </div>

            {/* Terminal Body */}
            <div
                ref={terminalBodyRef}
                className="p-4 h-[240px] overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
            >
                {history.map((item, index) => (
                    <div key={index} className="space-y-1">
                        {item.command !== 'welcome' && (
                            <div className="flex items-center gap-2 text-xs">
                                <span className="text-emerald-400">➜</span>
                                <span className="text-cyan-400 font-semibold">~</span>
                                <span className="text-foreground">{item.command}</span>
                            </div>
                        )}
                        <div className="text-xs leading-relaxed">{item.output}</div>
                    </div>
                ))}
            </div>

            {/* Terminal Input Line */}
            <form
                onSubmit={onSubmit}
                className="px-4 py-2.5 bg-black/40 border-t border-white/5 flex items-center gap-2"
            >
                <span className="text-emerald-400 text-xs">➜</span>
                <span className="text-cyan-400 text-xs font-semibold">~</span>
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type command ('help', 'vitals', 'skills')..."
                    className="grow bg-transparent text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none font-mono"
                    autoComplete="off"
                    spellCheck="false"
                />
                <button
                    type="submit"
                    className="text-muted-foreground hover:text-emerald-400 transition-colors p-1"
                    title="Run"
                >
                    <CornerDownLeft size={13} />
                </button>
            </form>
        </div>
    );
}
