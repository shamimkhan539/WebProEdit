import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Download } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string | null;
}

const exportFormSchema = z.object({
  format: z.enum(["mp4", "webm", "mov"]),
  quality: z.enum(["low", "medium", "high", "ultra"]),
});

type ExportFormData = z.infer<typeof exportFormSchema>;

export function ExportDialog({ open, onOpenChange, projectId }: ExportDialogProps) {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const form = useForm<ExportFormData>({
    resolver: zodResolver(exportFormSchema),
    defaultValues: {
      format: "mp4",
      quality: "high",
    },
  });

  const handleExport = async (data: ExportFormData) => {
    if (!projectId) return;
    
    setExporting(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setExporting(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Export Video</DialogTitle>
          <DialogDescription>
            Choose your export settings and render your video
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleExport)} className="space-y-4">
            <FormField
              control={form.control}
              name="format"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Format</FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger data-testid="select-format">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mp4" data-testid="select-format-mp4">MP4 (H.264)</SelectItem>
                        <SelectItem value="webm" data-testid="select-format-webm">WebM</SelectItem>
                        <SelectItem value="mov" data-testid="select-format-mov">MOV</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="quality"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quality</FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger data-testid="select-quality">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low" data-testid="select-quality-low">Low (720p)</SelectItem>
                        <SelectItem value="medium" data-testid="select-quality-medium">Medium (1080p)</SelectItem>
                        <SelectItem value="high" data-testid="select-quality-high">High (1080p, High Bitrate)</SelectItem>
                        <SelectItem value="ultra" data-testid="select-quality-ultra">Ultra (4K)</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {exporting && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground" data-testid="text-rendering-status">Rendering...</span>
                  <span className="font-mono" data-testid="text-export-progress">{progress}%</span>
                </div>
                <Progress value={progress} data-testid="progress-export" />
              </div>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="secondary"
                onClick={() => onOpenChange(false)}
                disabled={exporting}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!projectId || exporting}
                data-testid="button-export"
              >
                <Download className="w-4 h-4 mr-2" />
                {exporting ? "Exporting..." : "Export Video"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
