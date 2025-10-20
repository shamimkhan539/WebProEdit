import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { File, FolderOpen, Save, Download } from "lucide-react";
import type { Project } from "@shared/schema";

interface TopMenuProps {
  currentProject: Project | null;
  setCurrentProject: (project: Project | null) => void;
  projects: Project[];
  onNewProject: () => void;
  onExport: () => void;
}

export function TopMenu({
  currentProject,
  setCurrentProject,
  projects,
  onNewProject,
  onExport,
}: TopMenuProps) {
  return (
    <div
      className="h-10 flex items-center px-3 gap-1 border-b border-border"
      style={{ backgroundColor: "hsl(220 15% 10%)" }}
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs font-medium hover-elevate"
            data-testid="menu-file"
          >
            File
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={onNewProject} data-testid="menu-new-project">
            <File className="w-4 h-4 mr-2" />
            New Project
          </DropdownMenuItem>
          <DropdownMenuItem data-testid="menu-open-project">
            <FolderOpen className="w-4 h-4 mr-2" />
            Open Project
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled={!currentProject} data-testid="menu-save">
            <Save className="w-4 h-4 mr-2" />
            Save
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs font-medium hover-elevate"
            data-testid="menu-edit"
          >
            Edit
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem data-testid="menu-undo">Undo</DropdownMenuItem>
          <DropdownMenuItem data-testid="menu-redo">Redo</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem data-testid="menu-cut">Cut</DropdownMenuItem>
          <DropdownMenuItem data-testid="menu-copy">Copy</DropdownMenuItem>
          <DropdownMenuItem data-testid="menu-paste">Paste</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs font-medium hover-elevate"
            data-testid="menu-export"
          >
            Export
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={onExport} data-testid="menu-export-mp4">
            <Download className="w-4 h-4 mr-2" />
            Export as MP4
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex-1 flex items-center justify-center">
        <span
          className="text-xs font-medium text-foreground"
          data-testid="text-project-name"
        >
          {currentProject?.name || "Untitled Project"}
        </span>
      </div>

      <ThemeToggle />
    </div>
  );
}
