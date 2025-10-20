import { useRef, useEffect } from "react";
import type { Project } from "@shared/schema";

interface PreviewMonitorProps {
  currentTime: number;
  currentProject: Project | null;
}

export function PreviewMonitor({ currentTime, currentProject }: PreviewMonitorProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = currentTime;
    }
  }, [currentTime]);

  const formatTimecode = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const frames = Math.floor((seconds % 1) * 30);
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}:${frames.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-black relative">
      <div className="w-full h-full flex items-center justify-center p-4">
        <div className="relative w-full h-full max-w-full max-h-full flex items-center justify-center">
          {currentProject ? (
            <video
              ref={videoRef}
              className="max-w-full max-h-full"
              data-testid="preview-video"
            />
          ) : (
            <div
              className="text-muted-foreground text-sm"
              data-testid="text-no-video"
            >
              No video loaded
            </div>
          )}
        </div>
      </div>

      <div
        className="absolute top-3 right-3 px-2 py-1 rounded-sm font-mono text-xs"
        style={{ backgroundColor: "rgba(0,0,0,0.7)", color: "#fff" }}
        data-testid="text-timecode"
      >
        {formatTimecode(currentTime)}
      </div>
    </div>
  );
}
