import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  MousePointer2,
  Scissors,
  Type,
  Square,
  Hand,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useState } from "react";

type Tool = "select" | "razor" | "text" | "shape" | "hand";

interface ToolbarProps {
  onAddText?: () => void;
}

export function Toolbar({ onAddText }: ToolbarProps) {
  const [activeTool, setActiveTool] = useState<Tool>("select");

  const tools: { id: Tool; icon: any; label: string }[] = [
    { id: "select", icon: MousePointer2, label: "Selection Tool (V)" },
    { id: "razor", icon: Scissors, label: "Razor Tool (C)" },
    { id: "text", icon: Type, label: "Text Tool (T)" },
    { id: "shape", icon: Square, label: "Shape Tool" },
    { id: "hand", icon: Hand, label: "Hand Tool (H)" },
  ];

  return (
    <div
      className="h-12 flex items-center px-3 gap-2 border-b border-border"
      style={{ backgroundColor: "hsl(220 15% 12%)" }}
    >
      <div className="flex gap-1">
        {tools.map((tool) => (
          <Tooltip key={tool.id}>
            <TooltipTrigger asChild>
              <Button
                variant={activeTool === tool.id ? "default" : "ghost"}
                size="icon"
                onClick={() => {
                  setActiveTool(tool.id);
                  if (tool.id === "text" && onAddText) {
                    onAddText();
                  }
                }}
                data-testid={`tool-${tool.id}`}
              >
                <tool.icon className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs">{tool.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <Separator orientation="vertical" className="h-8" />

      <div className="flex gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              data-testid="button-zoom-in"
            >
              <ZoomIn className="w-5 h-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">Zoom In</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              data-testid="button-zoom-out"
            >
              <ZoomOut className="w-5 h-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">Zoom Out</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
