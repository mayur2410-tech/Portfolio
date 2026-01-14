// components/Youtube.tsx
"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Youtube as YoutubeIcon, ExternalLink, Calendar, Eye } from "lucide-react";
import { cn } from "../../../lib/utils";
import { useTheme } from "../../../lib/theme";
import { Card, CardContent } from "./ui/Card";

interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  viewCount?: string;
}

const fadeInAnimationVariants = {
  initial: { opacity: 0, y: 50 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * index, duration: 0.5 },
  }),
};

export default function Youtube() {
  const { themeColor, themeColors } = useTheme();
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchYoutubeVideos = async () => {
      try {
        const API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
        const CHANNEL_ID = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;

        if (!API_KEY || !CHANNEL_ID) {
          throw new Error("YouTube API credentials not found");
        }

        // Fetch channel's uploads playlist
        const channelResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`
        );
        const channelData = await channelResponse.json();

        if (!channelData.items || channelData.items.length === 0) {
          throw new Error("Channel not found");
        }

        const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;

        // Fetch videos from uploads playlist
        const playlistResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=6&key=${API_KEY}`
        );
        const playlistData = await playlistResponse.json();

        if (!playlistData.items) {
          throw new Error("No videos found");
        }

        // Get video statistics
        const videoIds = playlistData.items.map((item: any) => item.snippet.resourceId.videoId).join(",");
        const statsResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${API_KEY}`
        );
        const statsData = await statsResponse.json();

        const formattedVideos: VideoItem[] = playlistData.items.map((item: any, index: number) => ({
          id: item.snippet.resourceId.videoId,
          title: item.snippet.title,
          description: item.snippet.description,
          thumbnail: item.snippet.thumbnails.high.url,
          publishedAt: item.snippet.publishedAt,
          viewCount: statsData.items[index]?.statistics?.viewCount || "0",
        }));

        setVideos(formattedVideos);
        setLoading(false);
      } catch (err: any) {
        console.error("Error fetching YouTube videos:", err);
        setError(err.message || "Failed to load videos");
        setLoading(false);
      }
    };

    fetchYoutubeVideos();
  }, []);

  const formatViewCount = (count: string) => {
    const num = parseInt(count);
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  const openVideo = (videoId: string) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
  };

  return (
    <section id="youtube" className="py-20 bg-slate-50/50 dark:bg-slate-900/50">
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
            YouTube Videos
          </h2>
          <div className={cn("h-1 w-20 bg-gradient-to-r mx-auto mb-8", themeColors[themeColor].primary)}></div>
          <p className="text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Check out my latest videos on web development, tutorials, and tech content
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 dark:border-white"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-500 mb-4">{error}</p>
            <p className="text-slate-600 dark:text-slate-400">Please check your API credentials</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                variants={fadeInAnimationVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                custom={index}
              >
                <Card
                  className={cn(
                    "overflow-hidden h-full flex flex-col cursor-pointer",
                    "bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700",
                    "transition-all duration-300 hover:shadow-xl hover:-translate-y-2",
                    "group"
                  )}
                  onClick={() => openVideo(video.id)}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div
                        className={cn(
                          "w-16 h-16 rounded-full flex items-center justify-center",
                          "bg-gradient-to-r",
                          themeColors[themeColor].primary
                        )}
                      >
                        <YoutubeIcon className="w-8 h-8 text-white fill-white" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm px-2 py-1 rounded text-white text-xs font-semibold flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {formatViewCount(video.viewCount || "0")}
                    </div>
                  </div>

                  <CardContent className="p-5 flex-grow flex flex-col">
                    {/* Title */}
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r transition-all duration-300"
                        style={{
                          backgroundImage: themeColors[themeColor].primary.includes('from-') 
                            ? `linear-gradient(to right, var(--tw-gradient-stops))` 
                            : undefined
                        }}>
                      {video.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3 flex-grow">
                      {video.description || "No description available"}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(video.publishedAt)}
                      </div>
                      <div className={cn(
                        "flex items-center gap-1 text-xs font-medium transition-all duration-300",
                        "group-hover:scale-110",
                        themeColors[themeColor].accent
                      )}>
                        <span>Watch</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* View All Button */}
        {!loading && !error && videos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => window.open(`https://www.youtube.com/channel/${process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID}`, "_blank")}
              className={cn(
                "px-8 py-3 rounded-lg font-semibold text-white",
                "bg-gradient-to-r transition-all duration-300",
                "hover:shadow-lg hover:-translate-y-1",
                "flex items-center gap-2 mx-auto",
                themeColors[themeColor].button
              )}
            >
              <YoutubeIcon className="w-5 h-5" />
              View All Videos on YouTube
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
