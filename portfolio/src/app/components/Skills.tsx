// components/Skills.tsx
"use client";
import { motion } from "framer-motion";
import { SiReact, SiMongodb, SiNodedotjs, SiExpress, SiCss3, SiTailwindcss, SiGit, SiJavascript, SiFigma, SiHtml5 } from "react-icons/si";
import { cn } from "../../../lib/utils";
import { useTheme } from "../../../lib/theme";

export default function Skills() {
  const { themeColor, themeColors } = useTheme();

  const skills = [
    { name: "React", icon: <SiReact className="text-[#61DAFB]" />, level: 90 },
    { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" />, level: 85 },
    { name: "Express", icon: <SiExpress className="text-[#000000] dark:text-[#FFFFFF]" />, level: 85 },
    { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" />, level: 75 },
    { name: "Tailwind", icon: <SiTailwindcss className="text-[#06B6D4]" />, level: 95 },
    { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" />, level: 90 },
    { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" />, level: 95 },
    { name: "CSS", icon: <SiCss3 className="text-[#1572B6]" />, level: 90 },
    { name: "Git", icon: <SiGit className="text-[#F05032]" />, level: 85 },
    { name: "Figma", icon: <SiFigma className="text-[#F24E1E]" />, level: 75 },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50/50 dark:bg-slate-900/50">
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
            Technical Skills
          </h2>
          <div className={cn("h-1 w-20 bg-gradient-to-r mx-auto", themeColors[themeColor].primary)}></div>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className={cn(
                "bg-white dark:bg-slate-800/50 p-4 rounded-xl border shadow-lg",
                "border-slate-200 dark:border-slate-700",
                "flex flex-col items-center justify-center gap-2",
                "hover:shadow-xl transition-all duration-300",
                "md:col-span-1",
                index >= 5 ? "sm:col-start-1 sm:col-end-4 md:col-auto" : ""
              )}
            >
              <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mb-2 p-3", "bg-white/20 dark:bg-slate-800/20", "shadow-md")}>
                <div className="text-3xl">{skill.icon}</div>
              </div>
              <h3 className="text-sm font-medium text-center text-slate-900 dark:text-white">{skill.name}</h3>
              <div className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.1 }}
                  viewport={{ once: true }}
                  className={cn("h-full rounded-full", `bg-gradient-to-r ${themeColors[themeColor].progress}`)}
                ></motion.div>
              </div>
              <span className={cn("text-xs font-semibold", themeColors[themeColor].accent)}>{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}