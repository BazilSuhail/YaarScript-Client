"use client";

import React, { useState } from "react";
import { RiFileCopyLine, RiCheckLine } from "react-icons/ri";

const TOKEN_COLORS = [
    "[&_.code-token-comment]:text-slate-500 [&_.code-token-comment]:italic",
    "[&_.code-token-string]:text-amber-400",
    "[&_.code-token-keyword]:text-sky-400 [&_.code-token-keyword]:font-semibold",
    "[&_.code-token-type]:text-violet-400",
    "[&_.code-token-builtin]:text-cyan-400",
    "[&_.code-token-function]:text-green-400 [&_.code-token-function]:font-medium",
    "[&_.code-token-boolean]:text-rose-400 [&_.code-token-boolean]:font-medium",
    "[&_.code-token-number]:text-red-400",
    "[&_.code-token-operator]:text-slate-400",
    "[&_.code-token-command]:text-green-400 [&_.code-token-command]:font-semibold",
    "[&_.code-token-flag]:text-violet-400",
    "[&_.code-token-rule]:text-amber-400 [&_.code-token-rule]:font-semibold",
].join(" ");

const CodeBlock = ({ code, language = "yaarscript" }) => {
    const [copied, setCopied] = useState(false);

    const copyCode = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const highlightCode = (text) => {
        if (language === "text") {
            return text; // No highlighting for plain text
        }

        if (language === "bash" || language === "shell") {
            const bashTokens = [
                { type: 'comment', regex: /#.*/ },
                { type: 'string', regex: /"(?:\\"|[^"])*"|'(?:\\'|[^'])*'/ },
                { type: 'command', regex: /\b(?:git|npm|cd|wasm-pack|cargo|node|mkdir|touch|ls|cat|echo|export|source)\b/ },
                { type: 'flag', regex: /--[\w-]+|-[\w]/ },
                { type: 'keyword', regex: /\b(?:build|install|run|clone|add|commit|push|pull|dev|start)\b/ },
            ];

            const escapeHTML = (str) => str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
            const bigRegex = new RegExp(bashTokens.map(t => `(${t.regex.source})`).join('|'), 'g');

            let html = "";
            let lastIndex = 0;

            text.replace(bigRegex, (match, ...args) => {
                const offset = args[args.length - 2];
                html += escapeHTML(text.slice(lastIndex, offset));
                const tokenIndex = args.slice(0, bashTokens.length).findIndex(val => val !== undefined);
                if (tokenIndex !== -1) {
                    html += `<span class="code-token-${bashTokens[tokenIndex].type}">${escapeHTML(match)}</span>`;
                } else {
                    html += escapeHTML(match);
                }
                lastIndex = offset + match.length;
                return match;
            });

            html += escapeHTML(text.slice(lastIndex));
            return html;
        }

        if (language === "ebnf") {
            const ebnfTokens = [
                { type: 'rule', regex: /\b[A-Z][a-zA-Z]*\b(?=\s*::=)/ },
                { type: 'operator', regex: /::=|\||\(|\)|\*|\+|\?|;/ },
                { type: 'string', regex: /"[^"]*"|'[^']*'/ },
                { type: 'keyword', regex: /\b(?:Type|Identifier|Expression|Block|Statement)\b/ },
            ];

            const escapeHTML = (str) => str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
            const bigRegex = new RegExp(ebnfTokens.map(t => `(${t.regex.source})`).join('|'), 'g');

            let html = "";
            let lastIndex = 0;

            text.replace(bigRegex, (match, ...args) => {
                const offset = args[args.length - 2];
                html += escapeHTML(text.slice(lastIndex, offset));
                const tokenIndex = args.slice(0, ebnfTokens.length).findIndex(val => val !== undefined);
                if (tokenIndex !== -1) {
                    html += `<span class="code-token-${ebnfTokens[tokenIndex].type}">${escapeHTML(match)}</span>`;
                } else {
                    html += escapeHTML(match);
                }
                lastIndex = offset + match.length;
                return match;
            });

            html += escapeHTML(text.slice(lastIndex));
            return html;
        }

        // YaarScript highlighting
        const tokens = [
            { type: 'comment', regex: /\/\/.*|\/\*[\s\S]*?\*\// },
            { type: 'string', regex: /"(?:\\"|[^"])*"|'(?:\\'|[^'])*'/ },
            { type: 'keyword', regex: /\b(?:agar|warna|jabtak|wapsi|yaar|karo|mangwao|pakka|sab_ke_liye|bas_kar|dohrao|aakhir|agar_ho|intekhab)\b/ },
            { type: 'type', regex: /\b(?:number|float|double|char|khaali|faisla|lafz|qism)\b/ },
            { type: 'builtin', regex: /\b(?:suno|waqt|ittifaq)\b/ },
            { type: 'function', regex: /\b(?:bolo)\b/ },
            { type: 'boolean', regex: /\b(?:sahi|galat)\b/ },
            { type: 'number', regex: /\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/ },
            { type: 'operator', regex: /[+\-*/%=!<>|&^:?~.,;{}()[\]]+/ }
        ];

        const escapeHTML = (str) => str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const bigRegex = new RegExp(tokens.map(t => `(${t.regex.source})`).join('|'), 'g');

        let html = "";
        let lastIndex = 0;

        text.replace(bigRegex, (match, ...args) => {
            const offset = args[args.length - 2];
            html += escapeHTML(text.slice(lastIndex, offset));
            const tokenIndex = args.slice(0, tokens.length).findIndex(val => val !== undefined);
            if (tokenIndex !== -1) {
                html += `<span class="code-token-${tokens[tokenIndex].type}">${escapeHTML(match)}</span>`;
            } else {
                html += escapeHTML(match);
            }
            lastIndex = offset + match.length;
            return match;
        });

        html += escapeHTML(text.slice(lastIndex));
        return html;
    };

    return (
        <div className="relative group my-6 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/50 backdrop-blur-sm">
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/80">
                <span className="caption">
                    {language === "yaarscript" ? "YaarScript" : language}
                </span>
                <button
                    onClick={copyCode}
                    aria-label={copied ? "Copied" : "Copy code"}
                    className="inline-flex items-center gap-2 p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 focus-visible:outline-offset-2"
                >
                    {copied && <span className="text-xs">Copied</span>}
                    {copied ? <RiCheckLine className="w-4 h-4" /> : <RiFileCopyLine className="w-4 h-4" />}
                </button>
                <span className="sr-only" aria-live="polite">{copied ? "Code copied" : ""}</span>
            </div>
            <pre className={`text-slate-100 text-sm leading-relaxed p-4 sm:p-5 overflow-x-auto code-scroll ${TOKEN_COLORS}`}>
                <code
                    className="font-code"
                    dangerouslySetInnerHTML={{ __html: highlightCode(code) }}
                />
            </pre>
        </div>
    );
};

export default CodeBlock;
