// components/Header.tsx
"use client";
import { motion } from "framer-motion";
import { Home, User, Code, Award, FolderGit2, Mail, Sun, Moon, Briefcase } from "lucide-react";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useTheme } from "../../../lib/theme";
import { cn } from "../../../lib/utils";

export default function Header() {
  const { theme, themeColor, toggleTheme, setThemeColor, themeColors } = useTheme();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <h1 className={cn("text-2xl font-bold bg-gradient-to-r text-transparent bg-clip-text", themeColors[themeColor].primary)}>
            MW
          </h1>
        </motion.div>
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="hidden md:block"
        >
          <ul className="flex space-x-8">
            {[
              { name: "Home", icon: <Home className="w-4 h-4" /> },
              { name: "About", icon: <User className="w-4 h-4" /> },
              { name: "Experience", icon: <Briefcase className="w-4 h-4" /> },
              { name: "Skills", icon: <Code className="w-4 h-4" /> },
              { name: "Projects", icon: <FolderGit2 className="w-4 h-4" /> },
              { name: "Youtube", icon: <Award className="w-4 h-4" /> },
              { name: "Contact", icon: <Mail className="w-4 h-4" /> },
            ].map((item) => (
              <motion.li key={item.name} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <button
                  onClick={() => scrollToSection(item.name.toLowerCase())}
                  className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-2"
                >
                  {item.icon}
                  {item.name}
                </button>
              </motion.li>
            ))}
          </ul>
        </motion.nav>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="border-slate-200 dark:border-slate-800">
                <span className={cn("w-4 h-4 rounded-full bg-gradient-to-r", themeColors[themeColor].primary)} />
                <span className="sr-only">Toggle theme color</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setThemeColor("blue")}>
                <span className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 mr-2" />
                Blue
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setThemeColor("red")}>
                <span className="w-4 h-4 rounded-full bg-gradient-to-r from-red-500 to-orange-400 mr-2" />
                Red
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setThemeColor("purple")}>
                <span className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-400 mr-2" />
                Purple
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setThemeColor("green")}>
                <span className="w-4 h-4 rounded-full bg-gradient-to-r from-emerald-500 to-green-400 mr-2" />
                Green
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="icon" onClick={toggleTheme} className="border-slate-200 dark:border-slate-800">
            {theme === "light" ? (
              <Moon className="h-[1.2rem] w-[1.2rem] transition-all text-slate-700 dark:text-slate-200" />
            ) : (
              <Sun className="h-[1.2rem] w-[1.2rem] transition-all text-slate-700 dark:text-slate-200" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden border-slate-200 dark:border-slate-800">
                <span className="sr-only">Open menu</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {[
                { name: "Home", icon: <Home className="w-4 h-4 mr-2" /> },
                { name: "About", icon: <User className="w-4 h-4 mr-2" /> },
                { name: "Experience", icon: <Briefcase className="w-4 h-4 mr-2" /> },
                { name: "Skills", icon: <Code className="w-4 h-4 mr-2" /> },
                { name: "Projects", icon: <FolderGit2 className="w-4 h-4 mr-2" /> },
                { name: "Youtube", icon: <Award className="w-4 h-4 mr-2" /> },
                { name: "Contact", icon: <Mail className="w-4 h-4 mr-2" /> },
              ].map((item) => (
                <DropdownMenuItem key={item.name} onClick={() => scrollToSection(item.name.toLowerCase())}>
                  {item.icon}
                  {item.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </motion.div>
      </div>
    </header>
  );
}