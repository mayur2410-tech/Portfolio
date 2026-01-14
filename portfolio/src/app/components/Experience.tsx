// components/Experience.tsx
"use client";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { cn } from "../../../lib/utils";
import { useTheme } from "../../../lib/theme";

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Frontend Intern",
    company: "LearnHyve",
    location: "Remote",
    period: "Apr 2025 - Jun 2025",
    description: [
      "Developed responsive web pages using React.js and Tailwind CSS, ensuring cross-device compatibility",
      "Integrated RESTful APIs and implemented UI/UX improvements in Agile environment with daily stand-ups and code reviews",
      "Collaborated within an Agile environment by participating in daily stand-ups, sprint planning, and code reviews to ensure timely, high-quality deliverables",
      "Refactored codebase improving component reusability by 40%, enhancing maintainability using Git version control"
    ],
    technologies: ["React.js", "Tailwind CSS", "RESTful APIs", "Git", "Agile"]
  }
];

const fadeInAnimationVariants = {
  initial: { opacity: 0, y: 50 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * index, duration: 0.5 },
  }),
};

export default function Experience() {
  const { themeColor, themeColors } = useTheme();

  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className={cn(
              "text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r text-transparent bg-clip-text inline-block",
              themeColors[themeColor].primary
            )}
          >
            Work Experience
          </h2>
          <div className={cn("h-1 w-20 bg-gradient-to-r mx-auto mb-8", themeColors[themeColor].primary)}></div>
          <p className="text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            My professional journey and contributions to various organizations
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px md:before:ml-[8.75rem] before:bg-gradient-to-b before:from-transparent md:before:via-slate-300 dark:md:before:via-slate-700 before:to-transparent">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                variants={fadeInAnimationVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                custom={index}
                className="relative"
              >
                <div className="md:flex items-center md:space-x-4 mb-3">
                  <div className="flex items-center space-x-4 md:space-x-2 md:space-x-reverse">
                    {/* Icon */}
                    <div
                      className={cn(
                        "flex items-center justify-center w-10 h-10 rounded-full shadow-lg",
                        "bg-gradient-to-r",
                        themeColors[themeColor].primary
                      )}
                    >
                      <Briefcase className="w-5 h-5 text-white" />
                    </div>
                    {/* Date */}
                    <time className="text-sm font-medium text-slate-500 dark:text-slate-400 md:w-28 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {experience.period}
                    </time>
                  </div>
                </div>

                {/* Card */}
                <div className="ml-14 md:ml-40">
                  <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                          {experience.title}
                        </h3>
                        <p className={cn("text-lg font-semibold mb-2", themeColors[themeColor].accent)}>
                          {experience.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
                        <MapPin className="w-4 h-4" />
                        {experience.location}
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {experience.description.map((item, idx) => (
                        <li key={idx} className="flex items-start text-slate-700 dark:text-slate-300">
                          <span className={cn("mr-2 mt-2 h-1.5 w-1.5 rounded-full flex-shrink-0 bg-gradient-to-r", themeColors[themeColor].primary)}></span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={cn(
                            "px-3 py-1 text-xs font-medium rounded-full",
                            "bg-gradient-to-r backdrop-blur-sm",
                            "border border-slate-300/20 dark:border-slate-600/20",
                            "transition-all duration-300 hover:scale-105",
                            themeColors[themeColor].badge || "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          )}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
