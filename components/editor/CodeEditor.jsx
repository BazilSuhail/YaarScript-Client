import React from "react";
import { motion } from "motion/react";
import { RiCpuLine, RiTerminalBoxLine } from "react-icons/ri";

// Code metrics shared by gutter, highlight layer and textarea so they stay aligned.
const LINE_HEIGHT = 24;
const PAD = 16;
const monoStyle = {
    fontSize: '13px',
    lineHeight: `${LINE_HEIGHT}px`,
    tabSize: 4,
    fontFamily: 'var(--font-jetbrains), "JetBrains Mono", monospace',
};

const CodeEditor = ({
    code,
    setCode,
    lineCol,
    highlightCode,
    handleScroll,
    handleKeyDown,
    updateLineCol,
    lineCount,
    textareaRef,
    highlightRef,
    gutterRef,
    execTime,
    isCompiling
}) => {
    const [scrollTop, setScrollTop] = React.useState(0);
    const [focused, setFocused] = React.useState(false);

    const onScroll = (e) => {
        handleScroll(e);
        setScrollTop(e.target.scrollTop);
    };

    return (
        <div className="flex h-full min-h-0 flex-1 flex-col min-w-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="flex-1 relative overflow-hidden">
                {/* Active line highlight: outer layer follows scroll instantly, inner bar glides between lines */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ transform: `translateY(${PAD - scrollTop}px)` }}
                    aria-hidden="true"
                >
                    <motion.div
                        className={`absolute left-0 right-0 border-l-2 transition-colors ${focused ? 'border-sky-500 bg-sky-500/[0.06] dark:bg-sky-400/[0.06]' : 'border-transparent bg-slate-500/[0.04]'}`}
                        style={{ height: LINE_HEIGHT }}
                        initial={false}
                        animate={{ y: (lineCol.line - 1) * LINE_HEIGHT }}
                        transition={{ type: "spring", stiffness: 600, damping: 40 }}
                    />
                </div>

                {/* Line Numbers Gutter */}
                <div
                    ref={gutterRef}
                    className="absolute left-0 top-0 bottom-0 w-10 md:w-12 bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-600 border-r border-slate-200 dark:border-slate-800 text-right select-none overflow-hidden z-10"
                    style={{ ...monoStyle, fontSize: '12px', paddingTop: PAD, paddingBottom: PAD }}
                    aria-hidden="true"
                >
                    {Array.from({ length: lineCount }).map((_, i) => (
                        <div
                            key={i}
                            className={`pr-2 md:pr-3 transition-colors ${i + 1 === lineCol.line ? 'text-sky-500 dark:text-sky-400 font-semibold' : ''}`}
                        >
                            {i + 1}
                        </div>
                    ))}
                </div>

                {/* Syntax Highlighted Code (background layer) */}
                <pre
                    ref={highlightRef}
                    className="absolute top-0 bottom-0 left-10 md:left-12 right-0 m-0 p-4 text-slate-900 dark:text-slate-100 pointer-events-none whitespace-pre overflow-hidden z-10"
                    aria-hidden="true"
                    style={monoStyle}
                    dangerouslySetInnerHTML={{ __html: highlightCode(code) + "\n" }}
                />

                {/* Transparent Textarea (input layer) */}
                <textarea
                    ref={textareaRef}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onScroll={onScroll}
                    onKeyDown={handleKeyDown}
                    onClick={updateLineCol}
                    onKeyUp={updateLineCol}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    aria-label="YaarScript code. Press Ctrl or Cmd plus Enter to run."
                    spellCheck="false"
                    autoCapitalize="off"
                    autoCorrect="off"
                    wrap="off"
                    className="absolute top-0 bottom-0 left-10 md:left-12 right-0 m-0 p-4 bg-transparent text-transparent resize-none outline-none overflow-auto whitespace-pre z-20 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                    style={{ ...monoStyle, caretColor: 'rgb(56, 189, 248)', border: 0 }}
                />
            </div>

            {/* Editor Footer */}
            <div className="h-10 shrink-0 px-3 md:px-4 flex items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="whitespace-nowrap tabular-nums">Ln {lineCol.line}</span>
                    <span className="hidden sm:inline whitespace-nowrap tabular-nums">Col {lineCol.col}</span>
                    <div className="hidden sm:block w-px h-3 bg-slate-300 dark:bg-slate-700"></div>
                    <div className="flex items-center gap-2" aria-live="polite">
                        <RiTerminalBoxLine className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span className={`tabular-nums ${isCompiling ? 'text-sky-500 animate-pulse motion-reduce:animate-none' : 'text-slate-500'}`}>
                            {isCompiling ? 'Compiling...' : execTime}
                        </span>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-3 min-w-0 text-slate-400">
                    <span className="hidden lg:inline whitespace-nowrap normal-case tracking-normal font-medium">
                        <kbd className="rounded-md border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 font-sans">Ctrl/⌘ + Enter</kbd> to run
                    </span>
                    <span className="flex items-center gap-2 whitespace-nowrap">
                        <RiCpuLine className="w-3 h-3" aria-hidden="true" />
                        YaarScript v1.0
                    </span>
                </div>
            </div>
        </div>
    );
};

export default CodeEditor;
