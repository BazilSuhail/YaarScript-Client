'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
});

const Word = ({ word, progress, start, end }) => {
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(progress, [start, end], [-2, 0]);
  return (
    <motion.span
      style={{ opacity, x, WebkitTextStroke: '1.5px #0ea5e9' }}
      className="inline-block mr-2 text-transparent"
    >
      {word}
    </motion.span>
  );
};

const ScrollWordReveal = ({
  text = `YaarScript is a slang-infused Urdu styled programming language that turns regular code into cool slang. Perfect for coding as it makes every word carry personality and flair.`,
}) => {
  const sectionRef = useRef(null);
  const words = text.split(' ');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const SCROLL_END = 0.7;

  return (
    <section ref={sectionRef} className="relative h-[250vh] container-x px-6 md:mb-12">
      <div className="sticky top-0 flex h-screen items-center">
        <div
          className={`${poppins.className} relative mx-auto text-2xl sm:text-3xl lg:text-5xl font-bold leading-relaxed`}
        >
        {/* Static gray background */}
        <div className="absolute inset-0 flex flex-wrap justify-center pointer-events-none select-none">
          {words.map((word, i) => (
            <span 
              key={`bg-${i}`} 
              className="mr-2 text-transparent"
              style={{ WebkitTextStroke: '1px rgba(226, 232, 240, 0.1)' }} // Faint outline
            >
              {word}
            </span>
          ))}
        </div>

        {/* Animated linear foreground */}
        <div className="relative flex flex-wrap justify-center">
          {words.map((word, i) => (
            <Word
              key={`motion-${i}`}
              word={word}
              progress={scrollYProgress}
              start={(i / words.length) * SCROLL_END}
              end={((i + 1) / words.length) * SCROLL_END}
            />
          ))}
        </div>
        </div>
      </div>
    </section>

  );
};

export default ScrollWordReveal;
