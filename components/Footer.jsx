"use client";

import React from "react";
import Link from "next/link";
import { RiGithubFill, RiUser3Line, RiCodeSSlashLine, RiPuzzleLine, RiBracesLine, RiGitRepositoryLine } from "react-icons/ri";
import { Poppins } from "next/font/google";
import { usePathname } from "next/navigation";

const poppins = Poppins({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Shared footer body; HomeFooter reuses it so both pages look identical.
export const FooterBody = () => {
  const links = [
    {
      icon: <RiUser3Line className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />,
      label: "Bazil Suhail",
      href: "https://bazilsuhail.dev",
      description: "Creator",
    },
     {
      icon: <RiCodeSSlashLine className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />,
      label: "Compiler Repo",
      href: "https://github.com/BazilSuhail/YaarScript",
      description: "Rust Backend",
    },
    {
      icon: <RiGithubFill className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />,
      label: "Client Repo",
      href: "https://github.com/BazilSuhail/YaarScript-Client",
      description: "Frontend",
    },
   
     {
      icon: <RiPuzzleLine className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />,
      label: "VsCode Support",
      href: "vscode:extension/9b44e0ea-284e-6202-b075-e936e0da1bff.yaarscript",
      description: "VSCode Extension",
    },
     {
      icon: <RiBracesLine className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />,
      label: "Code Snippets",
      href: "vscode:extension/9b44e0ea-284e-6202-b075-e936e0da1bff.yaarscript-snippets",
      description: "VSCode Snippets",
    },
     {
      icon: <RiGitRepositoryLine className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />,
      label: "Extension Repo",
      href: "https://github.com/BazilSuhail/yaarscript-vscode-extensions",
      description: "VSCode Extension",
    },
  ];

  return (
    <footer className="relative">
      <div className="container-x bg-linear-to-l from-slate-300 via-slate-400 to-slate-300 h-1"></div>

      <div className="container-x py-10 px-6">
        <div className="flex flex-col items-center justify-center gap-8">
          {/* Logo / Brand */}
          <div className="text-center">
            <h3
              className={`${poppins.className} font-bold bg-linear-to-r from-white via-sky-400 via-60% to-sky-600 bg-clip-text text-transparent animate-gradient bg-size-[200%_200%]`}
              style={{ fontSize: "clamp(2.25rem, 9vw, 6.875rem)" }}
            >
              YaarScript
            </h3>

            <p className={`${poppins.className} text-lg lg:text-2xl mt-4 text-sky-200 font-medium`}>
              Apki Zuban, Apki Marzi wala Code
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 lg:grid-cols-3 items-center justify-center gap-4 md:gap-6 lg:mt-12 lg:gap-8">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full sm:w-auto"
              >
                <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-5 px-5 py-4 sm:px-6 md:px-10 md:py-6 bg-slate-800/50 hover:bg-slate-800/70 border border-slate-800/50 hover:border-sky-500/50 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-sky-500/25 h-full">
                  <div className="text-sky-400 group-hover:text-sky-300 transition-colors shrink-0">
                    {link.icon}
                  </div>

                  <div className="text-left overflow-hidden">
                    <div
                      className={`${poppins.className} text-sm sm:text-base md:text-lg lg:text-xl text-slate-200 group-hover:text-white transition-colors truncate`}
                    >
                      {link.label}
                    </div>
                    <div
                      className={`${poppins.className} text-xs sm:text-sm md:text-base text-slate-400 group-hover:text-slate-300 transition-colors truncate`}
                    >
                      {link.description}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full max-w-md h-px bg-linear-to-r from-transparent via-slate-700 to-transparent" />

          {/* Copyright */}
          <div className="text-center">
            <p className={`${poppins.className} text-xs text-slate-300`}>
              &copy; {new Date().getFullYear()} YaarScript. Built with{" "}
              <span className="text-sky-400">&hearts;</span> by Bazil Suhail
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Footer = () => {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/not-found" || pathname === "/editor") return null;
  return <FooterBody />;
};

export default Footer;
