import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Project, Clip } from "@shared/schema";

interface TimelineProps {
  currentProject: Project | null;
  currentTime: number;
  setCurrentTime: (time: number) => void;
  selectedClipId: string | null;
  setSelectedClipId: (id: string | null) => void;
  zoom: number;
  setZoom: (zoom: number) => void;
}

export function Timeline({
  currentProject,
  currentTime,
  setCurrentTime,
  selectedClipId,
  setSelectedClipId,
  zoom,
  setZoom,
}: TimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(60);

  const { data: clips } = useQuery<Clip[]>({
    queryKey: ["/api/clips", currentProject?.id],
    enabled: !!currentProject,
  });

  const pixelsPerSecond = 50 * zoom;
  const timelineWidth = duration * pixelsPerSecond;

  const formatTimecode = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const time = (x / pixelsPerSecond);
    setCurrentTime(Math.max(0, Math.min(duration, time)));
  };

  const renderRuler = () => {
    const markers = [];
    const markerInterval = 5;
    
    for (let i = 0; i <= duration; i += markerInterval) {
      const x = i * pixelsPerSecond;
      markers.push(
        <div
          key={i}
          className="absolute top-0 h-full flex flex-col"
          style={{ left: `${x}px` }}
        >
          <div className="w-px h-2 bg-muted-foreground" />
          <span className="text-xs font-mono text-muted-foreground ml-1">
            {formatTimecode(i)}
          </span>
        </div>
      );
    }
    return markers;
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: "hsl(220 15% 10%)" }}>
      <div className="h-8 flex items-center justify-between px-3 border-b border-border">
        <span className="text-xs font-semibold">Timeline</span>
        
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setZoom(Math.max(0.1, zoom - 0.2))}
            data-testid="button-timeline-zoom-out"
          >
            <ZoomOut className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setZoom(Math.min(3, zoom + 0.2))}
            data-testid="button-timeline-zoom-in"
          >
            <ZoomIn className="w-3 h-3" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-24 border-r border-border">
          <div className="h-12 border-b border-border" />
          
          <div className="h-16 border-b border-border flex items-center px-2">
            <span className="text-xs font-medium">Video 1</span>
          </div>
          
          <div className="h-16 border-b border-border flex items-center px-2">
            <span className="text-xs font-medium">Audio 1</span>
          </div>
        </div>

        <div className="flex-1 overflow-x-auto overflow-y-hidden relative" ref={timelineRef}>
          <div className="relative" style={{ width: `${timelineWidth}px`, minWidth: "100%" }}>
            <div
              className="h-12 border-b border-border relative"
              style={{ backgroundColor: "hsl(220 15% 8%)" }}
            >
              {renderRuler()}
            </div>

            <div
              className="h-16 border-b border-border relative"
              style={{ backgroundColor: "hsl(145 50% 35% / 0.15)" }}
              onClick={handleTimelineClick}
              data-testid="track-video-1"
            >
              {clips?.filter(c => c.trackIndex === 0).map((clip) => (
                <div
                  key={clip.id}
                  className={`absolute top-2 bottom-2 rounded-sm cursor-pointer ${
                    selectedClipId === clip.id
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                  style={{
                    left: `${clip.position * pixelsPerSecond}px`,
                    width: `${clip.duration * pixelsPerSecond}px`,
                    backgroundColor: "hsl(145 50% 35%)",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedClipId(clip.id);
                  }}
                  data-testid={`clip-${clip.id}`}
                >
                  <div className="px-2 py-1 text-xs truncate text-white">
                    {clip.fileName}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="h-16 border-b border-border relative"
              style={{ backgroundColor: "hsl(30 60% 40% / 0.15)" }}
              onClick={handleTimelineClick}
              data-testid="track-audio-1"
            >
              {clips?.filter(c => c.trackIndex === 1).map((clip) => (
                <div
                  key={clip.id}
                  className={`absolute top-2 bottom-2 rounded-sm cursor-pointer ${
                    selectedClipId === clip.id
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                  style={{
                    left: `${clip.position * pixelsPerSecond}px`,
                    width: `${clip.duration * pixelsPerSecond}px`,
                    backgroundColor: "hsl(30 60% 40%)",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedClipId(clip.id);
                  }}
                  data-testid={`clip-${clip.id}`}
                >
                  <div className="px-2 py-1 text-xs truncate text-white">
                    {clip.fileName}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="absolute top-0 bottom-0 w-0.5 pointer-events-none z-10"
              style={{
                left: `${currentTime * pixelsPerSecond}px`,
                backgroundColor: "hsl(210 100% 55%)",
              }}
              data-testid="playhead"
            >
              <div
                className="w-3 h-3 -ml-1.5 rounded-sm"
                style={{ backgroundColor: "hsl(210 100% 55%)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
