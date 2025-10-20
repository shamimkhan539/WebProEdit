import { useEffect } from "react";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTextOverlaySchema, type TextOverlay, type InsertTextOverlay } from "@shared/schema";
import { z } from "zod";

interface TextOverlayDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  currentTime: number;
}

const textOverlayFormSchema = insertTextOverlaySchema.extend({
  duration: z.coerce.number().min(0.1).default(3),
});

export function TextOverlayDialog({
  open,
  onOpenChange,
  projectId,
  currentTime,
}: TextOverlayDialogProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof textOverlayFormSchema>>({
    resolver: zodResolver(textOverlayFormSchema),
    defaultValues: {
      projectId,
      text: "",
      startTime: currentTime,
      duration: 3,
      position: { x: 50, y: 50 },
      style: { fontSize: 32, color: "#ffffff", fontFamily: "Inter" },
    },
  });

  useEffect(() => {
    if (open) {
      form.reset({
        projectId,
        text: "",
        startTime: currentTime,
        duration: 3,
        position: { x: 50, y: 50 },
        style: { fontSize: 32, color: "#ffffff", fontFamily: "Inter" },
      });
    }
  }, [open, projectId, currentTime, form]);

  const createMutation = useMutation({
    mutationFn: async (data: InsertTextOverlay) => {
      const res = await apiRequest("POST", "/api/text-overlays", data);
      return await res.json() as TextOverlay;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/text-overlays", projectId] });
      toast({
        title: "Text added",
        description: "Text overlay has been added to the timeline.",
      });
      onOpenChange(false);
      form.reset();
    },
  });

  const handleSubmit = (data: z.infer<typeof textOverlayFormSchema>) => {
    createMutation.mutate(data as InsertTextOverlay);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Text Overlay</DialogTitle>
          <DialogDescription>
            Add text to appear in your video
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Text</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Enter your text..."
                      rows={3}
                      data-testid="input-text-content"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration (seconds)</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="number"
                      min="0.1"
                      step="0.1"
                      data-testid="input-text-duration"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="secondary"
                onClick={() => onOpenChange(false)}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending}
                data-testid="button-add-text"
              >
                {createMutation.isPending ? "Adding..." : "Add Text"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
