import { useState } from "react";
import { TopMenu } from "@/components/editor/top-menu";
import { Toolbar } from "@/components/editor/toolbar";
import { Timeline } from "@/components/editor/timeline";
import { PreviewMonitor } from "@/components/editor/preview-monitor";
import { MediaPanel } from "@/components/editor/media-panel";
import { PropertiesPanel } from "@/components/editor/properties-panel";
import { PlaybackControls } from "@/components/editor/playback-controls";
import { CreateProjectDialog } from "@/components/editor/create-project-dialog";
import { TextOverlayDialog } from "@/components/editor/text-overlay-dialog";
import { ExportDialog } from "@/components/editor/export-dialog";
import { useQuery } from "@tanstack/react-query";
import type { Project } from "@shared/schema";

export default function Editor() {
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [showTextOverlay, setShowTextOverlay] = useState(false);
  const [showExport, setShowExport] = useState(false);

  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  if (isLoading) {
    return (
      <div className="h-screen w-full bg-background flex items-center justify-center">
        <div className="text-muted-foreground" data-testid="text-loading">
          Loading editor...
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col bg-background overflow-hidden">
      <TopMenu
        currentProject={currentProject}
        setCurrentProject={setCurrentProject}
        projects={projects || []}
        onNewProject={() => setShowCreateProject(true)}
        onExport={() => setShowExport(true)}
      />
      
      <Toolbar onAddText={() => setShowTextOverlay(true)} />
      
      <div className="flex-1 flex overflow-hidden">
        <MediaPanel currentProject={currentProject} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-[6] border-b border-border">
            <PreviewMonitor
              currentTime={currentTime}
              currentProject={currentProject}
            />
          </div>
          
          <div className="flex-[4] flex flex-col">
            <PlaybackControls
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
              currentTime={currentTime}
              setCurrentTime={setCurrentTime}
            />
            
            <Timeline
              currentProject={currentProject}
              currentTime={currentTime}
              setCurrentTime={setCurrentTime}
              selectedClipId={selectedClipId}
              setSelectedClipId={setSelectedClipId}
              zoom={zoom}
              setZoom={setZoom}
            />
          </div>
        </div>
        
        <PropertiesPanel
          selectedClipId={selectedClipId}
          currentProject={currentProject}
        />
      </div>

      <CreateProjectDialog
        open={showCreateProject}
        onOpenChange={setShowCreateProject}
        onProjectCreated={setCurrentProject}
      />

      <TextOverlayDialog
        open={showTextOverlay}
        onOpenChange={setShowTextOverlay}
        projectId={currentProject?.id || ""}
        currentTime={currentTime}
      />

      <ExportDialog
        open={showExport}
        onOpenChange={setShowExport}
        projectId={currentProject?.id || null}
      />
    </div>
  );
}
