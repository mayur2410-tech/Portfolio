// components/ProjectCard.tsx
"use client";
import React from "react";
import { useState, useRef } from "react";
import { Card, CardContent } from "./ui/Card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Github, Play, Pause, Volume2, VolumeX, ExternalLink, Sparkles } from "lucide-react";
import { cn } from "../../../lib/utils";

interface Project {
  title: string;
  description: string;
  image?: string;
  video?: string;
  youtubeId?: string;
  technologies: string[];
  category: string;
  github: string;
  demo?: string;
  featured?: boolean;
}

interface ProjectCardProps {
  project: Project;
  themeColor: string;
  themeColors: Record<string, any>;
}

 function ProjectCard({ project, themeColor, themeColors }: ProjectCardProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <Card
      className={cn(
        "overflow-hidden h-full flex flex-col min-h-[500px]",
        "bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900",
        "border border-slate-200/50 dark:border-slate-700/50",
        "transition-all duration-500 ease-out",
        "hover:shadow-2xl hover:border-slate-300 dark:hover:border-slate-600",
        "transform hover:-translate-y-3",
        "group cursor-default"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header with Category Badge */}
      <div className="px-6 pt-6 flex items-center justify-between">
        <Badge 
          className={cn(
            "text-xs font-semibold uppercase tracking-wider",
            "bg-gradient-to-r px-3 py-1 rounded-full",
            "transition-all duration-300",
            isHovered && "scale-110",
            themeColors[themeColor]?.bg || "bg-slate-200 dark:bg-slate-700",
            themeColors[themeColor]?.text || "text-slate-700 dark:text-slate-300"
          )}
        >
          {project.category}
        </Badge>
        {project.featured && (
          <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
        )}
      </div>

      {/* Media Container */}
      <div className={cn(
        "h-72 relative overflow-hidden mx-6 mt-4 rounded-xl",
        "transition-all duration-500",
        isHovered && "shadow-xl"
      )}>
        {project.youtubeId ? (
          <iframe
            className={cn(
              "w-full h-full",
              "transition-transform duration-500",
              isHovered && "scale-110"
            )}
            src={`https://www.youtube.com/embed/${project.youtubeId}?modestbranding=1&controls=1`}
            title={project.title}
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        ) : project.video ? (
          <video
            ref={videoRef}
            src={project.video}
            className={cn(
              "w-full h-full object-cover",
              "transition-transform duration-500",
              isHovered && "scale-110"
            )}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className={cn(
              "w-full h-full object-cover",
              "transition-transform duration-500",
              isHovered && "scale-110"
            )}
            onError={(e) => {
              e.currentTarget.src = "/placeholder.svg";
            }}
          />
        )}
        
        {/* Gradient Overlay */}
        <div className={cn(
          "absolute inset-0 transition-opacity duration-500 pointer-events-none",
          "bg-gradient-to-b from-transparent via-transparent to-slate-900",
          isHovered ? "opacity-40" : "opacity-30"
        )}></div>

        {/* Title Overlay */}
        <div className={cn(
          "absolute inset-x-4 bottom-4 transition-all duration-500",
          isHovered && "bottom-6"
        )}>
          <h3 className={cn(
            "text-2xl font-bold text-white drop-shadow-lg",
            "line-clamp-2 transition-all duration-500"
          )}>
            {project.title}
          </h3>
        </div>

        {/* Video Controls */}
        {project.video && !project.youtubeId && (
          <div className={cn(
            "absolute top-3 right-3 flex gap-2 transition-all duration-300",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          )}>
            <button 
              onClick={togglePlay}
              className={cn(
                "p-2.5 rounded-full backdrop-blur-md transition-all duration-300",
                "bg-white/90 hover:bg-white shadow-lg hover:shadow-xl",
                "hover:scale-110 active:scale-95"
              )}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button 
              onClick={toggleMute}
              className={cn(
                "p-2.5 rounded-full backdrop-blur-md transition-all duration-300",
                "bg-white/90 hover:bg-white shadow-lg hover:shadow-xl",
                "hover:scale-110 active:scale-95"
              )}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>
        )}
      </div>

      <CardContent className="p-6 flex-grow flex flex-col gap-4">
        {/* Description */}
        <p className={cn(
          "text-sm leading-relaxed transition-colors duration-300",
          "text-slate-600 dark:text-slate-400",
          isHovered && "text-slate-700 dark:text-slate-300"
        )}>
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge 
              key={tech}
              variant="secondary"
              className={cn(
                "text-xs font-medium px-2.5 py-1 rounded-lg",
                "bg-gradient-to-r backdrop-blur-sm",
                "border border-slate-300/20 dark:border-slate-600/20",
                "transition-all duration-300",
                "hover:scale-105 hover:shadow-md",
                themeColors[themeColor]?.badge || "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              )}
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-grow"></div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          {project.demo && (
            <Button
              className={cn(
                "flex-1 h-10 font-semibold transition-all duration-300",
                "bg-gradient-to-r dark:from-slate-700 dark:to-slate-600",
                "hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0",
                "text-white border-0",
                themeColors[themeColor]?.button || "from-slate-800 to-slate-700 hover:from-slate-900 hover:to-slate-800"
              )}
              onClick={() => window.open(project.demo, "_blank")}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Live Demo
            </Button>
          )}
          <Button
            className={cn(
              "h-10 px-4 transition-all duration-300",
              project.demo ? "" : "flex-1",
              "bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100",
              "hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0",
              "border border-slate-300 dark:border-slate-600"
            )}
            onClick={() => window.open(project.github, "_blank")}
            title="View on GitHub"
          >
            <Github className="h-4 w-4" />
            {!project.demo && <span className="ml-2">View Code</span>}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
export default React.memo(ProjectCard);