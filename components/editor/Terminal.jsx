import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { RiDeleteBack2Line, RiTerminalBoxLine } from "react-icons/ri";

const mono = { fontFamily: 'var(--font-jetbrains), "JetBrains Mono", monospace' };
const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100 dark:focus-visible:ring-offset-slate-900";
const Kbd = ({ children }) => (
    <kbd className="rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400 not-italic" style={mono}>
        {children}
    </kbd>
);

const Terminal = React.forwardRef(({ output, setOutput, formatTerminal, isAwaitingInput, provideInput }, ref) => {
    const inputRef = React.useRef(null);
    const outputRef = React.useRef(null);

    React.useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
    }, [output]);
    React.useEffect(() => {
        if (isAwaitingInput && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isAwaitingInput]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const val = inputRef.current.innerText.trim();
            inputRef.current.innerText = "";
            provideInput(val);
        }
    };

    // Lines are formatted one by one so each can animate in; keys are indexes so only new lines animate.
    const lines = output ? output.split("\n") : [];
    const hasContent = output || isAwaitingInput;

    return (
        <div ref={ref} className="editor-panel-in w-full min-w-0 flex flex-col bg-slate-50 dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="h-10 shrink-0 px-3 md:px-4 flex items-center justify-between gap-3 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 min-w-0">
                    <RiTerminalBoxLine className="w-3 h-3 shrink-0 text-slate-400" aria-hidden="true" />
                    <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        Output
                    </h2>
                    <AnimatePresence>
                        {isAwaitingInput && (
                            <motion.span
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="flex items-center gap-1 rounded-md bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 whitespace-nowrap"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
                                Input
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>
                <button
                    type="button"
                    onClick={() => setOutput("")}
                    disabled={!output}
                    aria-label="Clear output"
                    title="Clear output"
                    className={`flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 dark:hover:text-slate-300 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors ${focusRing}`}
                >
                    <RiDeleteBack2Line className="w-3 h-3" aria-hidden="true" />
                    Clear
                </button>
            </div>

            <div
                ref={outputRef}
                role="log"
                aria-live="polite"
                aria-label="Program output"
                className="flex-1 p-3 md:p-4 overflow-auto bg-white dark:bg-slate-950 cursor-text"
                onClick={() => isAwaitingInput && inputRef.current?.focus()}
            >
                <AnimatePresence mode="wait" initial={false}>
                    {hasContent ? (
                        <motion.div
                            key="output"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="text-[13px] leading-6 text-slate-800 dark:text-slate-300 whitespace-pre-wrap break-words"
                            style={mono}
                        >
                            {lines.map((line, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                    className="min-h-6"
                                >
                                    <span dangerouslySetInnerHTML={{ __html: formatTerminal(line) }} />
                                    {isAwaitingInput && i === lines.length - 1 && (
                                        <span className="inline-flex items-center">
                                            <span
                                                ref={inputRef}
                                                role="textbox"
                                                aria-label="Program input. Type a value and press Enter."
                                                contentEditable="true"
                                                suppressContentEditableWarning
                                                onKeyDown={handleKeyDown}
                                                className="text-sky-500 dark:text-sky-400 outline-none min-w-px whitespace-pre"
                                                style={{ caretColor: 'transparent' }}
                                            ></span>
                                            <span className="terminal-cursor"></span>
                                        </span>
                                    )}
                                </motion.div>
                            ))}
                            {isAwaitingInput && (
                                <motion.p
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500"
                                >
                                    Type a value, then press <Kbd>Enter</Kbd>
                                </motion.p>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col gap-3 text-[13px] leading-6"
                            style={mono}
                        >
                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                <span className="text-emerald-500 font-bold" aria-hidden="true">$</span>
                                <span>yaar run main.yr</span>
                                <span className="terminal-cursor" aria-hidden="true"></span>
                            </div>
                            <p className="text-slate-400 dark:text-slate-600 italic">
                                Awaiting execution... Output appears here.
                            </p>
                            <p className="flex flex-wrap items-center gap-2 not-italic text-slate-500 dark:text-slate-400">
                                Press <span className="font-semibold text-sky-500">Run</span> or <Kbd>Ctrl/⌘ + Enter</Kbd> to compile.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <style jsx>{`
                .terminal-cursor {
                    display: inline-block;
                    width: 8px;
                    height: 1.2em;
                    background: #10b981;
                    margin-left: 4px;
                    animation: blink 1s step-end infinite;
                    vertical-align: middle;
                }
                @keyframes blink { 50% { opacity: 0; } }
                @media (prefers-reduced-motion: reduce) {
                    .terminal-cursor { animation: none; }
                }
            `}</style>
        </div>
    );
});

Terminal.displayName = "Terminal";

export default Terminal;
