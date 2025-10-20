import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, Search, Video, Music } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Project, Clip } from "@shared/schema";
import { Card } from "@/components/ui/card";

interface MediaPanelProps {
  currentProject: Project | null;
}

export function MediaPanel({ currentProject }: MediaPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: clips } = useQuery<Clip[]>({
    queryKey: ["/api/clips", currentProject?.id],
    enabled: !!currentProject,
  });

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || !currentProject) return;
    
    // File upload will be implemented in backend integration phase
  };

  return (
    <div
      className="w-64 border-r border-border flex flex-col"
      style={{ backgroundColor: "hsl(220 15% 15%)" }}
    >
      <div className="p-3 border-b border-border">
        <h2 className="text-sm font-semibold mb-3">Project</h2>
        
        <div className="relative mb-3">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search media..."
            className="pl-8 text-xs"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-media"
          />
        </div>

        <label htmlFor="file-upload">
          <Button
            variant="secondary"
            size="sm"
            className="w-full text-xs"
            asChild
            data-testid="button-import-media"
          >
            <span>
              <Upload className="w-4 h-4 mr-2" />
              Import Media
            </span>
          </Button>
        </label>
        <input
          id="file-upload"
          type="file"
          accept="video/*,audio/*"
          multiple
          className="hidden"
          onChange={handleFileUpload}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {!currentProject ? (
          <div
            className="text-xs text-muted-foreground text-center py-8"
            data-testid="text-no-project"
          >
            Create or open a project to import media
          </div>
        ) : clips && clips.length > 0 ? (
          <div className="grid grid-cols-2 gap-2">
            {clips.map((clip) => (
              <Card
                key={clip.id}
                className="cursor-pointer hover-elevate"
                data-testid={`media-item-${clip.id}`}
              >
                <div className="aspect-video bg-black rounded-sm flex items-center justify-center">
                  <Video className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="p-2">
                  <p className="text-xs truncate">{clip.fileName}</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {clip.duration.toFixed(1)}s
                  </p>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div
            className="text-xs text-muted-foreground text-center py-8"
            data-testid="text-no-media"
          >
            No media files yet. Import videos or audio to get started.
          </div>
        )}
      </div>
    </div>
  );
}
