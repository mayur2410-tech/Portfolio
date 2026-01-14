// components/Projects.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Github } from "lucide-react";
import { cn } from "../../../lib/utils";
import { useTheme } from "../../../lib/theme";
import ProjectCard from "./ProjectCard";
import { projects } from "../../../lib/data";

const fadeInAnimationVariants = {
  initial: { opacity: 0, y: 100 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * index, duration: 0.5 },
  }),
};

export default function Projects() {
  const { themeColor, themeColors } = useTheme();

  return (
    <section id="projects" className="py-20">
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
            My Projects
          </h2>
          <div className={cn("h-1 w-20 bg-gradient-to-r mx-auto mb-8", themeColors[themeColor].primary)}></div>
          <p className="text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each project demonstrates different skills and technologies I've mastered.
          </p>
        </motion.div>
        <Tabs defaultValue="all" className="w-full mb-10">
          <TabsList className="flex flex-wrap justify-center w-full max-w-3xl mx-auto bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
            <TabsTrigger value="mern" className="flex-1">Full Stack</TabsTrigger>
            <TabsTrigger value="apk" className="flex-1">Mobile Development</TabsTrigger>
            <TabsTrigger value="react" className="flex-1">React</TabsTrigger>
            <TabsTrigger value="html-css" className="flex-1">HTML/CSS</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div key={project.title} variants={fadeInAnimationVariants} initial="initial" whileInView="animate" viewport={{ once: true }} custom={index}>
                  <ProjectCard project={project} themeColor={themeColor} themeColors={themeColors} />
                </motion.div>
              ))}
            </div>
          </TabsContent>
            {["mern", "apk", "react", "html-css"].map((category) => (
            <TabsContent key={category} value={category} className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.filter((project) => project.category === category).map((project, index) => (
                  <motion.div key={project.title} variants={fadeInAnimationVariants} initial="initial" whileInView="animate" viewport={{ once: true }} custom={index}>
                    <ProjectCard project={project} themeColor={themeColor} themeColors={themeColors} />
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Button size="lg" className={cn("bg-gradient-to-r", themeColors[themeColor].button)} onClick={() => window.open("https://github.com/mayur2410-tech", "_blank")}>
            <Github className="mr-2 h-4 w-4" />
            View All Projects on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  );
}