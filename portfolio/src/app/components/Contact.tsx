// components/Contact.tsx
"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "../../../hooks/use-toast";
import { cn } from "../../../lib/utils";
import { useTheme } from "../../../lib/theme";

export default function Contact() {
  const { toast } = useToast();
  const { themeColor, themeColors } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

// Update handleSubmit in components/Contact.tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (response.ok) {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      throw new Error("Failed to send message");
    }
  } catch (error) {
    toast({
      title: "Failed to send message",
      description: "Please try again later or contact me directly via email.",
      variant: "destructive",
    });
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <section id="contact" className="py-20 bg-slate-50/50 dark:bg-slate-900/50">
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
            Get In Touch
          </h2>
          <div className={cn("h-1 w-20 bg-gradient-to-r mx-auto mb-8", themeColors[themeColor].primary)}></div>
          <p className="text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out to me through the form below or via my contact information.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className={cn("bg-white dark:bg-slate-800/50 p-8 rounded-2xl border shadow-xl", "border-slate-200 dark:border-slate-700")}
          >
            <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">Contact Information</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className={cn("bg-slate-100 dark:bg-slate-700 p-3 rounded-full mt-1", themeColors[themeColor].hover)}>
                  <Mail className={cn("w-5 h-5", themeColors[themeColor].accent)} />
                </span>
                <div>
                  <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Email</h4>
                  <p className="text-slate-700 dark:text-slate-300">
                    <a href="mailto:mayurwaykar9@gmail.com" className="hover:underline">mayurwaykar9@gmail.com</a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className={cn("bg-slate-100 dark:bg-slate-700 p-3 rounded-full mt-1", themeColors[themeColor].hover)}>
                  <Github className={cn("w-5 h-5", themeColors[themeColor].accent)} />
                </span>
                <div>
                  <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-1">GitHub</h4>
                  <p className="text-slate-700 dark:text-slate-300">
                    <a href="https://github.com/mayur2410-tech" target="_blank" rel="noopener noreferrer" className="hover:underline">
                      github.com/mayur2410-tech
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className={cn("bg-slate-100 dark:bg-slate-700 p-3 rounded-full mt-1", themeColors[themeColor].hover)}>
                  <Linkedin className={cn("w-5 h-5", themeColors[themeColor].accent)} />
                </span>
                <div>
                  <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-1">LinkedIn</h4>
                  <p className="text-slate-700 dark:text-slate-300">
                    <a href="https://www.linkedin.com/in/mayur-a-waykar/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                      linkedin.com/in/mayur-a-waykar
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className={cn("bg-slate-100 dark:bg-slate-700 p-3 rounded-full mt-1", themeColors[themeColor].hover)}>
                  <MapPin className={cn("w-5 h-5", themeColors[themeColor].accent)} />
                </span>
                <div>
                  <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-1">Location</h4>
                  <p className="text-slate-700 dark:text-slate-300">Gujarat, Ahmedabad</p>
                </div>
              </li>
            </ul>
            <div className="mt-10">
              <h4 className="text-lg font-medium text-slate-900 dark:text-white mb-4">Connect With Me</h4>
              <div className="flex space-x-4">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://github.com/mayur2410-tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("bg-slate-100 dark:bg-slate-700 p-3 rounded-full transition-colors", themeColors[themeColor].hover)}
                >
                  <Github className={cn("w-5 h-5", themeColors[themeColor].accent)} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://www.linkedin.com/in/mayur-a-waykar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("bg-slate-100 dark:bg-slate-700 p-3 rounded-full transition-colors", themeColors[themeColor].hover)}
                >
                  <Linkedin className={cn("w-5 h-5", themeColors[themeColor].accent)} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="mailto:mayurwaykar9@gmail.com"
                  className={cn("bg-slate-100 dark:bg-slate-700 p-3 rounded-full transition-colors", themeColors[themeColor].hover)}
                >
                  <Mail className={cn("w-5 h-5", themeColors[themeColor].accent)} />
                </motion.a>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className={cn("bg-white dark:bg-slate-800/50 p-8 rounded-2xl border shadow-xl", "border-slate-200 dark:border-slate-700")}
          >
            <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">Send Me a Message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-slate-700 dark:text-slate-300 block">Name</label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 focus:border-slate-400 dark:focus:border-slate-500 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-slate-700 dark:text-slate-300 block">Email</label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    className="bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 focus:border-slate-400 dark:focus:border-slate-500 text-slate-900 dark:text-white"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-slate-700 dark:text-slate-300 block">Subject</label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Subject"
                  className="bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 focus:border-slate-400 dark:focus:border-slate-500 text-slate-900 dark:text-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-slate-700 dark:text-slate-300 block">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your Message"
                  rows={5}
                  className="bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 focus:border-slate-400 dark:focus:border-slate-500 text-slate-900 dark:text-white"
                  required
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className={cn("w-full bg-gradient-to-r", themeColors[themeColor].button)}>
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}