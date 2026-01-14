// components/Hero.tsx
"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "../../../lib/utils";
import { useTheme } from "../../../lib/theme";
import TypewriterComponent from "typewriter-effect";
import Image from "next/image";

export default function Hero() {
  const { themeColor, themeColors } = useTheme();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden" ref={ref}>
      <motion.div style={{ y: textY }} className="container mx-auto px-4 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center md:text-left"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className={cn("inline-block px-4 py-1 rounded-full text-sm font-medium mb-6", themeColors[themeColor].secondary)}
            >
              Full Stack Developer
            </motion.span>
            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white"
              >
                Hey, I'm
                <span className={cn("bg-gradient-to-r text-transparent bg-clip-text", themeColors[themeColor].primary)}>
                  <TypewriterComponent
                    options={{
                      strings: [" Mayur Waykar", "a Developer", "a Creator"],
                      autoStart: true,
                      loop: true,
                      wrapperClassName: `text-transparent bg-clip-text bg-gradient-to-r ${themeColors[themeColor].primary}`,
                      cursorClassName: themeColors[themeColor].accent,
                    }}
                  />
                </span>
              </motion.h1>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg text-slate-700 dark:text-slate-300 mb-8 max-w-lg"
            >
              A passionate B.Tech CSE student with a drive for creating innovative web solutions and exploring cutting-edge technologies.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-nowrap justify-center md:justify-start gap-4 w-full"
            >
              <Button
                size="lg"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "https://drive.google.com/uc?export=download&id=1xhkT14rh46J_oDGI2ArlnUT8JYCoZhII";
                  link.download = "Resume MW.pdf";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className={cn("min-w-[50%] sm:min-w-0 bg-gradient-to-r", themeColors[themeColor].button)}
              >
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className={cn("min-w-[50%] sm:min-w-0", themeColors[themeColor].border, themeColors[themeColor].accent)}
              >
                Contact Me
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex justify-center md:justify-start mt-10 gap-4"
            >
              <a
                href="https://github.com/mayur2410-tech"
                target="_blank"
                rel="noopener noreferrer"
                className={cn("bg-slate-200 dark:bg-slate-800 p-3 rounded-full hover:scale-110 transition-transform", themeColors[themeColor].hover)}
              >
                <Github className={cn("w-5 h-5", themeColors[themeColor].accent)} />
              </a>
              <a
                href="https://www.linkedin.com/in/mayur-a-waykar/"
                target="_blank"
                rel="noopener noreferrer"
                className={cn("bg-slate-200 dark:bg-slate-800 p-3 rounded-full hover:scale-110 transition-transform", themeColors[themeColor].hover)}
              >
                <Linkedin className={cn("w-5 h-5", themeColors[themeColor].accent)} />
              </a>
              <a
                href="mailto:mayurwaykar9@gmail.com"
                className={cn("bg-slate-200 dark:bg-slate-800 p-3 rounded-full hover:scale-110 transition-transform", themeColors[themeColor].hover)}
              >
                <Mail className={cn("w-5 h-5", themeColors[themeColor].accent)} />
              </a>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <motion.div
              className={cn(
                "relative w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full overflow-hidden border-4 border-white",
                `border-gradient-to-r ${themeColors[themeColor].primary}`
              )}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
             <Image
  src="https://github.com/mayur2410-tech/Portfolio-Website/blob/main/src/assests/profilephoto.jpg?raw=true"
  alt="Mayur Waykar"
  width={320}
  height={320}
  className="w-full h-full object-cover relative z-10"
/>
              <div className="absolute inset-0 bg-white/5 z-20"></div>
            </motion.div>
            <motion.div
              initial={{ x: 0, y: 0 }}
              animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 5, ease: "easeInOut" }}
              className={cn(
                "absolute top-0 right-0 md:right-20 p-3 rounded-lg shadow-lg",
                "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              )}
            >
              <div className="flex items-center gap-2">
                <span className={cn("w-3 h-3 rounded-full", `bg-gradient-to-r ${themeColors[themeColor].primary}`)}></span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">React</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ x: 0, y: 0 }}
              animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4, ease: "easeInOut" }}
              className={cn(
                "absolute bottom-10 left-0 md:left-10 p-3 rounded-lg shadow-lg",
                "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              )}
            >
              <div className="flex items-center gap-2">
                <span className={cn("w-3 h-3 rounded-full", `bg-gradient-to-r ${themeColors[themeColor].primary}`)}></span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Node.js</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ x: 0, y: 0 }}
              animate={{ x: [0, 15, 0], y: [0, 5, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 6, ease: "easeInOut" }}
              className={cn(
                "absolute top-20 left-0 md:left-0 p-3 rounded-lg shadow-lg",
                "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              )}
            >
              <div className="flex items-center gap-2">
                <span className={cn("w-3 h-3 rounded-full", `bg-gradient-to-r ${themeColors[themeColor].primary}`)}></span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">MongoDB</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6 text-slate-400"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
        </svg>
      </div>
    </section>
  );
}