"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import {
    RiHome4Line,
    RiBookReadLine,
    RiSunLine,
    RiMoonLine,
    RiCodeBoxLine,
    RiTerminalBoxLine,
    RiPlayFill,
    RiDeleteBin6Line,
    RiFileCopyLine,
    RiCheckLine,
    RiErrorWarningLine
} from "react-icons/ri";
import CodeEditor from "./CodeEditor";
import Terminal from "./Terminal";

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900";
const iconBtn = `inline-flex items-center justify-center p-2 rounded-md text-slate-500 transition-colors ${focusRing}`;
const navLink = `flex items-center gap-2 px-2 md:px-3 py-2 rounded-md text-sm font-medium text-slate-500 hover:text-sky-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${focusRing}`;
const ease = [0.22, 1, 0.36, 1];
const shellVariants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeDown = { hidden: { opacity: 0, y: -8 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } } };
const fadeUp = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } };

const RUN_STATES = {
    idle: { label: "Run", Icon: RiPlayFill, className: "bg-sky-500 hover:bg-sky-600 text-white shadow-sm" },
    running: { label: "Running", Icon: null, className: "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed" },
    success: { label: "Done", Icon: RiCheckLine, className: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm" },
    error: { label: "Failed", Icon: RiErrorWarningLine, className: "bg-rose-500 hover:bg-rose-600 text-white shadow-sm" },
};

const EditorClient = () => {
    const [isDark, setIsDark] = useState(false);
    const [code, setCode] = useState(`/* 
   YaarScript: Comprehensive Feature Demo
   This code covers loops, functions, variables, and logic.
*/

// pakka means constant, sab_ke_liye means global
pakka number TARGET = 100;

// qism creates an Enum
qism Mausam { Garmi, Sardi, Barish };

// Functions are defined with ReturnType Name(Params)
number calculate_bonus(number level) {
    agar (level > 5) {
        wapsi level * 10;
    } warna {
        wapsi level * 2;
    }
}

// yaar is the entry point (main function)
yaar {
    // 1. The Numerical Diamond (Nested For Loops)
    number size = 5 ;
    bolo("\\n[1] Generating Numeric Diamond:\\n");
    
    // Top Half
    dohrao (number i = 1; i <= size; i++) {
        dohrao (number s = 1; s <= (size - i); s++) { bolo(" "); }
        dohrao (number j = 1; j <= i; j++) { 
            bolo(" ");
            bolo(i); 
         }
        bolo("\\n");
    }
    // Bottom Half
    dohrao (number i = (size - 1); i >= 1; i--) {
        dohrao (number s = 1; s <= (size - i); s++) { bolo(" "); }
        dohrao (number j = 1; j <= i; j++) {
            bolo(" ");
            bolo(i); 
         }
        bolo("\\n");
    }

    // 2. Input daalso:
    bolo("Apni pehli umar likho:");

    number umar = suno();
    agar (umar >= 18) {
        bolo("Aap bade ho gaye hain!");
    } warna agar(umar==18){
        bolo("Kya baat he aapki");
    } warna {
        bolo("Abhi aap chote hain.");
    }

    bolo("\\n\\n--- YaarScript Pro Mission Control ---\\n");

    // Variables: number (int), float, lafz (string), faisla (bool)
    number counter = 0;
    float gravity = 9.81;
    lafz mission = "Mars Rover";
    faisla is_active = sahi; // sahi = true, galat = false

    // 1. dohrao loop (For Loop)
    bolo("Starting Iteration:\\n");
    dohrao (number i = 1; i <= 5; i++) {
        counter = counter + (i * 2);
        bolo("Step ", i, ": Counter is ", counter, "\\n");

        // Conditional break
        agar (counter > 20) {
            bolo("Threshold crossed, stopping.\\n");
            bas_kar; // bas_kar = break
        }
    }

    // 2. jabtak loop (While Loop)
    bolo("\\nWaiting for systems...\\n");
    number wait_time = 3;
    jabtak (wait_time > 0) {
        bolo("T-minus: ", wait_time, "\\n");
        wait_time = wait_time - 1;
    }

    // 3. karo-jabtak loop (Do-While Loop)
    number attempts = 0;
    karo {
        attempts = attempts + 1;
        bolo("Attempt #", attempts, " successful. Kya dobara koshish karni hai? (1 for Yes, 0 for No): ");
        number choice = suno();
        agar (choice == 0) {
            attempts = 5; // Manually failing the 'attempts < 5' condition
        }
    } jabtak (attempts < 5);

    // 4. intekhab (Switch Case)
    number status_code = 1;
    bolo("\\nSystem Status check: ");
    intekhab (status_code) {
        agar_ho 0:
            bolo("CRITICAL ERROR\\n");
            bas_kar;
        agar_ho 1:
            bolo("SYSTEMS NOMINAL\\n");
            bas_kar;
        aakhir:
            bolo("UNKNOWN STATE\\n");
    }

    // Function call and constant usage
    number bonus = calculate_bonus(7);
    bolo("\\nFinal Mission Report:");
    bolo("\\n- Mission Name: ", mission);
    bolo("\\n- Bonus Points: ", bonus);
    bolo("\\n- Global Target: ", TARGET);
    bolo("\\n\\nKaam khatam ho gaya! (Execution Finished)\\n");
}`);
    const [output, setOutput] = useState("");
    const [execTime, setExecTime] = useState("0ms");
    const [isCompiling, setIsCompiling] = useState(false);
    const [wasmStatus, setWasmStatus] = useState("connecting");
    const [lineCol, setLineCol] = useState({ line: 1, col: 1 });
    const [copied, setCopied] = useState(false);
    const [isAwaitingInput, setIsAwaitingInput] = useState(false);
    const [mobilePanel, setMobilePanel] = useState("editor");
    const [editorWidth, setEditorWidth] = useState(62);
    const [isResizing, setIsResizing] = useState(false);
    const [runResult, setRunResult] = useState("idle");
    const runState = isCompiling ? "running" : runResult;

    const textareaRef = useRef(null);
    const highlightRef = useRef(null);
    const gutterRef = useRef(null);
    const vmRef = useRef(null);
    const terminalRef = useRef(null);
    const statusEnumRef = useRef(null);
    const lastOutputLengthRef = useRef(0);

    useEffect(() => {
        const initWasm = async () => {
            try {
                const mod = await import("@/pkg/compiler.js");
                await mod.default();
                vmRef.current = null;
                statusEnumRef.current = mod.WasmVMStatus;
                setWasmStatus("online");
            } catch (e) {
                console.error("WASM Init error:", e);
                setWasmStatus("offline");
            }
        };
        initWasm();
        // Sync the theme icon with the class the site's theme script already applied.
        setIsDark(document.documentElement.classList.contains("dark"));
    }, []);

    // Success/error is a transient badge on the Run button; fall back to idle.
    useEffect(() => {
        if (runResult === "idle") return undefined;
        const t = setTimeout(() => setRunResult("idle"), 2200);
        return () => clearTimeout(t);
    }, [runResult]);

    const toggleTheme = () => {
        const isDarkMode = document.documentElement.classList.contains("dark");
        if (isDarkMode) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setIsDark(false);
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setIsDark(true);
        }
    };

    const highlightCode = (text) => {
        const tokens = [
            { type: 'comment', regex: /\/\/.*|\/\*[\s\S]*?\*\// },
            { type: 'string', regex: /"(?:\\"|[^"])*"|'(?:\\'|[^'])*'/ },
            { type: 'keyword', regex: /\b(?:agar|warna|jabtak|wapsi|yaar|karo|mangwao|pakka|sab_ke_liye|bas_kar|dohrao|aakhir|agar_ho|intekhab)\b/ },
            { type: 'type', regex: /\b(?:number|float|double|char|khaali|faisla|lafz|qism)\b/ },
            { type: 'function', regex: /\b(?:bolo)\b/ },
            { type: 'builtin', regex: /\b(?:suno|waqt|ittifaq)\b/ },
            { type: 'boolean', regex: /\b(?:sahi|galat)\b/ },
            { type: 'number', regex: /\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/ },
            { type: 'operator', regex: /[+\-*/%=!<>|&^:?~.,]+/ }
        ];

        const escapeHTML = (str) => str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const bigRegex = new RegExp(tokens.map(t => "(" + t.regex.source + ")").join('|'), 'g');

        let html = "";
        let lastIndex = 0;

        text.replace(bigRegex, (match, ...args) => {
            const offset = args[args.length - 2];
            html += escapeHTML(text.slice(lastIndex, offset));
            const tokenIndex = args.slice(0, tokens.length).findIndex(val => val !== undefined);
            if (tokenIndex !== -1) {
                html += `<span class="token-${tokens[tokenIndex].type}">${escapeHTML(match)}</span>`;
            } else {
                html += escapeHTML(match);
            }
            lastIndex = offset + match.length;
            return match;
        });

        html += escapeHTML(text.slice(lastIndex));
        return html;
    };

    const formatTerminal = (text) => {
        if (!text) return "";
        const escapeHTML = (str) => str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        let escaped = escapeHTML(text);

        return escaped
            .replace(/(\b\w+ Error:)/g, '<span class="term-error-header">$1</span>')
            .replace(/(error:)/g, '<span class="term-error-label">$1</span>')
            .replace(/(--&gt; \d+:\d+)/g, '<span class="term-arrow">$1</span>')
            .replace(/(^|[\r\n])(\s*&gt;\s*)/g, '$1<span class="term-pointer">$2</span>')
            .replace(/(\s+\^)/g, '<span class="term-caret">$1</span>')
            .replace(/(\d+\s+\|\s+)/g, '<span class="term-gutter">$1</span>');
    };

    const handleScroll = (e) => {
        const { scrollTop, scrollLeft } = e.target;
        if (highlightRef.current) {
            highlightRef.current.scrollTop = scrollTop;
            highlightRef.current.scrollLeft = scrollLeft;
        }
        if (gutterRef.current) {
            gutterRef.current.scrollTop = scrollTop;
        }
    };

    const handleKeyDown = (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            runCode();
            return;
        }
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = e.target.selectionStart;
            const end = e.target.selectionEnd;
            const newValue = code.substring(0, start) + "    " + code.substring(end);
            setCode(newValue);
            setTimeout(() => {
                if (textareaRef.current) {
                    textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
                }
            }, 0);
        }
    };

    useEffect(() => {
        const handleGlobalKeyDown = (e) => {
            // defaultPrevented: the textarea handler already ran the code for this keypress.
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !e.defaultPrevented) {
                e.preventDefault();
                runCode();
            }
        };
        window.addEventListener('keydown', handleGlobalKeyDown);
        return () => window.removeEventListener('keydown', handleGlobalKeyDown);
    }, [code, wasmStatus]);

    const updateLineCol = (e) => {
        if (!e?.target) return;
        const textBefore = e.target.value.substring(0, e.target.selectionStart);
        const lines = textBefore.split('\n');
        setLineCol({ line: lines.length, col: lines[lines.length - 1].length + 1 });
    };

    const handleVMStatus = (status) => {
        const WasmVMStatus = statusEnumRef.current;
        const fullOutput = vmRef.current.get_output();
        const newOutput = fullOutput.substring(lastOutputLengthRef.current);
        
        if (newOutput) {
            setOutput(prev => prev + newOutput);
            lastOutputLengthRef.current = fullOutput.length;
        }

        if (status === WasmVMStatus.AwaitingInput) {
            setIsAwaitingInput(true);
        } else if (status === WasmVMStatus.Finished) {
            setIsAwaitingInput(false);
            setOutput(prev => prev + "\nProgram exited successfully.");
            setRunResult("success");
        } else if (status === WasmVMStatus.Error) {
            setIsAwaitingInput(false);
            setOutput(prev => prev + "\nRuntime Error occurred.");
            setRunResult("error");
        }
    };

    const provideInput = (input) => {
        if (!vmRef.current) return;
        setIsAwaitingInput(false);
        setOutput(prev => prev + input + "\n");
        const nextStatus = vmRef.current.provide_input(input);
        handleVMStatus(nextStatus);
    };

    const runCode = async () => {
        if (wasmStatus !== "online") {
            setOutput(">> Error: Compiler not initialized. Please wait or refresh.");
            setRunResult("error");
            return;
        }

        setRunResult("idle");
        setIsCompiling(true);
        const start = performance.now();
        setOutput("Compiling and running...\n");
        lastOutputLengthRef.current = 0;

        try {
            const mod = await import("@/pkg/compiler.js");
            vmRef.current = mod.init_vm(code);
            const status = vmRef.current.start();
            handleVMStatus(status);
            setExecTime(`${Math.round(performance.now() - start)}ms`);
        } catch (err) {
            setOutput(prev => prev + `BUILD FAILED:\n${err.message || err}`);
            setRunResult("error");
        }
        
        setIsCompiling(false);
        if (window.innerWidth < 1024) setMobilePanel("terminal");
    };

    useEffect(() => {
        if (!isResizing) return undefined;

        const handlePointerMove = (event) => {
            if (window.innerWidth < 1024) return;
            const editorShell = document.getElementById('editor-workspace');
            if (!editorShell) return;

            const bounds = editorShell.getBoundingClientRect();
            const nextWidth = ((event.clientX - bounds.left) / bounds.width) * 100;
            setEditorWidth(Math.min(80, Math.max(20, nextWidth)));
        };

        const stopResizing = () => setIsResizing(false);
        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', stopResizing);
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';

        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', stopResizing);
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
        };
    }, [isResizing]);

    const copyCode = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const lineCount = code.split('\n').length;

    const run = RUN_STATES[runState];
    const tabBtn = (panel, label, Icon) => (
        <button
            type="button"
            onClick={() => setMobilePanel(panel)}
            className={`relative flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${focusRing} ${mobilePanel === panel ? "text-white" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"}`}
            aria-pressed={mobilePanel === panel}
        >
            {mobilePanel === panel && (
                <motion.span
                    layoutId="editor-mobile-tab"
                    className="absolute inset-0 rounded-md bg-sky-500 shadow-sm"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
            )}
            <Icon className="relative h-4 w-4" />
            <span className="relative">{label}</span>
        </button>
    );

    return (
        <MotionConfig reducedMotion="user">
        <motion.div
            initial="hidden"
            animate="show"
            variants={shellVariants}
            className="flex flex-col h-dvh bg-slate-50 dark:bg-slate-950 overflow-hidden"
            style={{ fontFamily: 'var(--font-outfit), "Outfit", sans-serif' }}
        >
            <h1 className="sr-only">YaarScript Online Editor</h1>
            <motion.header variants={fadeDown} className="h-14 shrink-0 flex items-center justify-between gap-3 px-3 md:px-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
                <div className="flex items-center gap-1 md:gap-3 min-w-0">
                    <nav aria-label="Site" className="flex items-center gap-1">
                        <Link href="/" className={navLink} title="Go Home" aria-label="Home">
                            <RiHome4Line className="w-4 h-4" />
                            <span className="hidden md:inline">Home</span>
                        </Link>
                        <Link href="/docs" className={navLink} title="Documentation" aria-label="Docs">
                            <RiBookReadLine className="w-4 h-4" />
                            <span className="hidden md:inline">Docs</span>
                        </Link>
                    </nav>
                    <div className="hidden md:block h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
                    <div className="hidden md:flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-sky-500"></div>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">main.yr</span>
                    </div>
                    <div
                        role="status"
                        className={`hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md transition-colors ${wasmStatus === 'online' ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400' : 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400'}`}
                    >
                        <span className="relative flex w-1.5 h-1.5">
                            {wasmStatus === 'connecting' && <span className="absolute inset-0 rounded-full bg-amber-500 animate-ping motion-reduce:animate-none" />}
                            <span className={`relative w-1.5 h-1.5 rounded-full ${wasmStatus === 'online' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider"><span className="sr-only">Compiler </span>{wasmStatus}</span>
                    </div>
                </div>

                <div className="flex items-center gap-1 md:gap-2 shrink-0">
                    <button type="button" onClick={toggleTheme} className={`${iconBtn} hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800`} aria-label="Toggle theme" title="Toggle theme">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={isDark ? "sun" : "moon"}
                                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                                transition={{ duration: 0.2 }}
                                className="flex"
                            >
                                {isDark ? <RiSunLine className="w-4 h-4" /> : <RiMoonLine className="w-4 h-4" />}
                            </motion.span>
                        </AnimatePresence>
                    </button>
                    <div className="hidden md:block w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                    <button type="button" onClick={copyCode} className={`${iconBtn} hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 ${copied ? 'text-emerald-500' : ''}`} aria-label={copied ? "Code copied" : "Copy code"} title="Copy code">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span key={copied ? "ok" : "copy"} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.15 }} className="flex">
                                {copied ? <RiCheckLine className="w-4 h-4" /> : <RiFileCopyLine className="w-4 h-4" />}
                            </motion.span>
                        </AnimatePresence>
                    </button>
                    <button type="button" onClick={() => { setCode(""); setOutput(""); }} className={`${iconBtn} hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20`} aria-label="Clear code and output" title="Clear code and output">
                        <RiDeleteBin6Line className="w-4 h-4" />
                    </button>
                    <div className="hidden md:block w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
                    <motion.button
                        type="button"
                        layout
                        onClick={runCode}
                        disabled={isCompiling}
                        whileTap={isCompiling ? undefined : { scale: 0.95 }}
                        title="Run code (Ctrl/Cmd + Enter)"
                        aria-keyshortcuts="Control+Enter Meta+Enter"
                        className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-md font-semibold text-sm transition-colors ${focusRing} ${run.className}`}
                    >
                        <AnimatePresence mode="popLayout" initial={false}>
                            <motion.span
                                key={runState}
                                initial={{ y: 10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -10, opacity: 0 }}
                                transition={{ duration: 0.18, ease }}
                                className="flex items-center gap-2"
                                aria-live="polite"
                            >
                                {run.Icon ? (
                                    <run.Icon className="w-4 h-4" />
                                ) : (
                                    <span className="w-4 h-4 border-2 border-slate-300 dark:border-slate-600 border-t-slate-500 dark:border-t-slate-400 rounded-full animate-spin" />
                                )}
                                <span>{run.label}</span>
                            </motion.span>
                        </AnimatePresence>
                    </motion.button>
                </div>
            </motion.header>

            <motion.div variants={fadeDown} role="group" aria-label="Choose panel" className="flex lg:hidden items-center gap-1 shrink-0 border-b border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
                {tabBtn("editor", "Code", RiCodeBoxLine)}
                {tabBtn("terminal", "Terminal", RiTerminalBoxLine)}
            </motion.div>

            <main id="editor-workspace" className={`flex-1 flex overflow-hidden lg:flex-row flex-col ${isResizing ? 'cursor-col-resize' : ''}`}>
                <motion.section
                    variants={fadeUp}
                    aria-label="Code editor"
                    className={`${mobilePanel === "editor" ? "flex" : "hidden"} flex-1 min-h-0 min-w-0 w-full lg:flex-none lg:flex lg:h-full lg:w-(--editor-width) lg:shrink-0`}
                    style={{ '--editor-width': `${editorWidth}%` }}
                >
                    <div className="editor-panel-in flex h-full min-h-0 min-w-0 flex-1">
                        <CodeEditor
                            code={code}
                            setCode={setCode}
                            lineCol={lineCol}
                            highlightCode={highlightCode}
                            handleScroll={handleScroll}
                            handleKeyDown={handleKeyDown}
                            updateLineCol={updateLineCol}
                            lineCount={lineCount}
                            textareaRef={textareaRef}
                            highlightRef={highlightRef}
                            gutterRef={gutterRef}
                            execTime={execTime}
                            isCompiling={isCompiling}
                        />
                    </div>
                    <button
                        type="button"
                        aria-label="Resize code editor and terminal"
                        onPointerDown={() => setIsResizing(true)}
                        className={`group hidden lg:flex w-1 shrink-0 cursor-col-resize items-center justify-center bg-slate-200 transition-colors hover:bg-sky-400 dark:bg-slate-800 dark:hover:bg-sky-500 ${focusRing} ${isResizing ? 'bg-sky-400 dark:bg-sky-500' : ''}`}
                    >
                        <span className="h-10 w-px bg-slate-400/70 transition-all group-hover:h-16 dark:bg-slate-600" />
                    </button>
                </motion.section>
                <motion.section
                    variants={fadeUp}
                    aria-label="Terminal"
                    className={`${mobilePanel === "terminal" ? "flex" : "hidden"} min-h-0 min-w-0 flex-1 lg:flex`}
                >
                    <Terminal
                        ref={terminalRef}
                        output={output}
                        setOutput={setOutput}
                        formatTerminal={formatTerminal}
                        isAwaitingInput={isAwaitingInput}
                        provideInput={provideInput}
                    />
                </motion.section>
            </main>
            {/* Global Styles */}
            <style jsx global>{`
                .token-comment { color: #475569; font-style: italic; }
                .token-string { color: #fbbf24; }
                .token-keyword { color: #38bdf8; font-weight: 500; }
                .token-type { color: #818cf8; }
                .token-function { color: #4ade80; }
                .token-builtin { color: #22d3ee; }
                .token-boolean { color: #fb7185; }
                .token-number { color: #f87171; }
                .token-operator { color: #94a3b8; }

                html:not(.dark) .token-keyword { color: #0284c7; font-weight: 500; }
                html:not(.dark) .token-type { color: #4f46e5; }
                html:not(.dark) .token-string { color: #b45309; }
                html:not(.dark) .token-number { color: #dc2626; }
                html:not(.dark) .token-comment { color: #94a3b8; font-style: italic; }
                html:not(.dark) .token-function { color: #16a34a; }
                html:not(.dark) .token-builtin { color: #0891b2; }
                html:not(.dark) .token-operator { color: #64748b; }
                html:not(.dark) .token-boolean { color: #be123c; }

                .term-error-header { color: #facc15; font-weight: bold; }
                .term-error-label { color: #f87171; font-weight: bold; }
                .term-arrow { color: #22d3ee; }
                .term-pointer { color: #ef4444; font-weight: bold; }
                .term-caret { color: #ef4444; font-weight: bold; }
                .term-gutter { color: #475569; }

                html:not(.dark) .term-arrow { color: #0891b2; }
                html:not(.dark) .term-error-header { color: #a16207; }

                html:not(.dark) textarea {
                    caret-color: #0f172a !important;
                }

                @media (prefers-reduced-motion: no-preference) {
                    .editor-panel-in { animation: editor-panel-in 0.28s cubic-bezier(0.22, 1, 0.36, 1); }
                }
                @keyframes editor-panel-in {
                    from { opacity: 0; transform: translateY(6px); }
                    to { opacity: 1; transform: none; }
                }

                ::-webkit-scrollbar {
                    width: 10px;
                    height: 10px;
                }
                ::-webkit-scrollbar-track { background: transparent; }
                .dark ::-webkit-scrollbar-thumb {
                    background: #1e293b;
                    border-radius: 5px;
                    border: 2px solid #0f172a;
                }
                html:not(.dark) ::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 5px;
                    border: 2px solid #ffffff;
                }
                ::-webkit-scrollbar-thumb:hover { background: #334155; }
            `}</style>
        </motion.div>
        </MotionConfig>
    );
};

export default EditorClient;
