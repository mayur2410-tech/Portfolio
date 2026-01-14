// components/About.tsx
"use client";
import { motion } from "framer-motion";
import { BookOpen, Award } from "lucide-react";
import { cn } from "../../../lib/utils";
import { useTheme } from "../../../lib/theme";

export default function About() {
  const { themeColor, themeColors } = useTheme();

  return (
    <section id="about" className="py-20 bg-slate-50/50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className={cn("text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r text-transparent bg-clip-text inline-block", themeColors[themeColor].primary)}
          >
            My Journey
          </h2>
          <div className={cn("h-1 w-20 bg-gradient-to-r mx-auto", themeColors[themeColor].primary)}></div>
          <p className="text-slate-700 dark:text-slate-300 max-w-2xl mx-auto mt-4">
            A passionate full stack developer crafting exceptional digital experiences through code and creativity
          </p>
        </motion.div>
        <div className="max-w-4xl mx-auto">
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent md:before:mx-auto md:before:translate-x-0">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div
                className={cn(
                  "flex items-center justify-center w-12 h-12 rounded-full shadow-lg bg-gradient-to-r",
                  themeColors[themeColor].primary,
                  "md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"
                )}
              >
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between space-x-2 mb-3">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">B.Tech in Computer Science</h3>
                </div>
                <div className={cn("text-lg font-medium mb-3", themeColors[themeColor].accent)}>Coding Gita X Rai University</div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Currently pursuing Bachelor's in Computer Science with focus on web development and software engineering.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div
                className={cn(
                  "flex items-center justify-center w-12 h-12 rounded-full shadow-lg bg-gradient-to-r",
                  themeColors[themeColor].primary,
                  "md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"
                )}
              >
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between space-x-2 mb-3">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Higher Secondary (HSC)</h3>
                </div>
                <div className={cn("text-lg font-medium mb-3", themeColors[themeColor].accent)}>G.R.P.Sabnis</div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Completed HSC with focus on Science and Mathematics, laying the foundation for my technical education.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}