import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useQuery } from "@tanstack/react-query";
import type { Project, Clip } from "@shared/schema";

interface PropertiesPanelProps {
  selectedClipId: string | null;
  currentProject: Project | null;
}

export function PropertiesPanel({ selectedClipId, currentProject }: PropertiesPanelProps) {
  const { data: clips } = useQuery<Clip[]>({
    queryKey: ["/api/clips", currentProject?.id],
    enabled: !!currentProject,
  });

  const selectedClip = clips?.find((c) => c.id === selectedClipId);

  return (
    <div
      className="w-80 border-l border-border flex flex-col"
      style={{ backgroundColor: "hsl(220 15% 15%)" }}
    >
      <div className="p-3 border-b border-border">
        <h2 className="text-sm font-semibold">Properties</h2>
      </div>

      {selectedClip ? (
        <Tabs defaultValue="effects" className="flex-1 flex flex-col">
          <TabsList className="w-full rounded-none border-b border-border bg-transparent h-10">
            <TabsTrigger
              value="effects"
              className="flex-1 text-xs data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
              data-testid="tab-effects"
            >
              Effect Controls
            </TabsTrigger>
            <TabsTrigger
              value="audio"
              className="flex-1 text-xs data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
              data-testid="tab-audio"
            >
              Audio
            </TabsTrigger>
          </TabsList>

          <TabsContent value="effects" className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-semibold">Transform</Label>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <Label className="text-xs text-muted-foreground">Scale</Label>
                    <span className="text-xs font-mono">100%</span>
                  </div>
                  <Slider
                    defaultValue={[100]}
                    max={200}
                    step={1}
                    data-testid="slider-scale"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <Label className="text-xs text-muted-foreground">Opacity</Label>
                    <span className="text-xs font-mono">100%</span>
                  </div>
                  <Slider
                    defaultValue={[100]}
                    max={100}
                    step={1}
                    data-testid="slider-opacity"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-semibold">Timing</Label>
              
              <div className="space-y-2">
                <div>
                  <Label className="text-xs text-muted-foreground">Duration</Label>
                  <Input
                    type="text"
                    value={`${selectedClip.duration.toFixed(2)}s`}
                    readOnly
                    className="h-8 text-xs font-mono"
                    data-testid="input-duration"
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="audio" className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-semibold">Audio Levels</Label>
              
              <div>
                <div className="flex justify-between mb-1">
                  <Label className="text-xs text-muted-foreground">Volume</Label>
                  <span className="text-xs font-mono">0 dB</span>
                </div>
                <Slider
                  defaultValue={[0]}
                  min={-60}
                  max={12}
                  step={0.1}
                  data-testid="slider-volume"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        <div className="flex-1 flex items-center justify-center p-4">
          <p
            className="text-xs text-muted-foreground text-center"
            data-testid="text-no-clip-selected"
          >
            Select a clip on the timeline to view and edit its properties
          </p>
        </div>
      )}
    </div>
  );
}
