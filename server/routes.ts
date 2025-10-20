import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import path from "path";
import { existsSync, mkdirSync } from "fs";
import { insertProjectSchema, insertClipSchema, insertTextOverlaySchema, insertTransitionSchema } from "@shared/schema";

if (!existsSync("uploads")) {
  mkdirSync("uploads", { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
      cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["video/mp4", "video/quicktime", "video/webm", "audio/mpeg", "audio/wav"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type"));
    }
  },
  limits: {
    fileSize: 500 * 1024 * 1024,
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const data = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(data);
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  app.patch("/api/projects/:id", async (req, res) => {
    try {
      const data = insertProjectSchema.partial().parse(req.body);
      const project = await storage.updateProject(req.params.id, data);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const success = await storage.deleteProject(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete project" });
    }
  });

  app.get("/api/clips", async (req, res) => {
    try {
      const projectId = req.query.projectId as string;
      if (!projectId) {
        return res.status(400).json({ error: "projectId required" });
      }
      const clips = await storage.getClips(projectId);
      res.json(clips);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch clips" });
    }
  });

  app.post("/api/clips", async (req, res) => {
    try {
      const data = insertClipSchema.parse(req.body);
      const clip = await storage.createClip(data);
      res.status(201).json(clip);
    } catch (error) {
      res.status(400).json({ error: "Invalid clip data" });
    }
  });

  app.patch("/api/clips/:id", async (req, res) => {
    try {
      const data = insertClipSchema.partial().parse(req.body);
      const clip = await storage.updateClip(req.params.id, data);
      if (!clip) {
        return res.status(404).json({ error: "Clip not found" });
      }
      res.json(clip);
    } catch (error) {
      res.status(400).json({ error: "Invalid clip data" });
    }
  });

  app.delete("/api/clips/:id", async (req, res) => {
    try {
      const success = await storage.deleteClip(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Clip not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete clip" });
    }
  });

  app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const { projectId } = req.body;
      if (!projectId) {
        return res.status(400).json({ error: "projectId required" });
      }

      const project = await storage.getProject(projectId);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      const filePath = `/uploads/${req.file.filename}`;
      const clip = await storage.createClip({
        projectId,
        fileName: req.file.originalname,
        filePath,
        duration: 10,
        trackIndex: 0,
        startTime: 0,
        trimStart: 0,
        trimEnd: 0,
        position: 0,
      });

      res.status(201).json(clip);
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ error: "Failed to process upload" });
    }
  });

  app.get("/api/text-overlays", async (req, res) => {
    try {
      const projectId = req.query.projectId as string;
      if (!projectId) {
        return res.status(400).json({ error: "projectId required" });
      }
      const overlays = await storage.getTextOverlays(projectId);
      res.json(overlays);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch text overlays" });
    }
  });

  app.post("/api/text-overlays", async (req, res) => {
    try {
      const data = insertTextOverlaySchema.parse(req.body);
      const overlay = await storage.createTextOverlay(data);
      res.status(201).json(overlay);
    } catch (error) {
      res.status(400).json({ error: "Invalid text overlay data" });
    }
  });

  app.delete("/api/text-overlays/:id", async (req, res) => {
    try {
      const success = await storage.deleteTextOverlay(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Text overlay not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete text overlay" });
    }
  });

  app.get("/api/transitions", async (req, res) => {
    try {
      const projectId = req.query.projectId as string;
      if (!projectId) {
        return res.status(400).json({ error: "projectId required" });
      }
      const transitions = await storage.getTransitions(projectId);
      res.json(transitions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transitions" });
    }
  });

  app.post("/api/transitions", async (req, res) => {
    try {
      const data = insertTransitionSchema.parse(req.body);
      const transition = await storage.createTransition(data);
      res.status(201).json(transition);
    } catch (error) {
      res.status(400).json({ error: "Invalid transition data" });
    }
  });

  app.delete("/api/transitions/:id", async (req, res) => {
    try {
      const success = await storage.deleteTransition(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Transition not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete transition" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
