import {
  type Project,
  type InsertProject,
  type Clip,
  type InsertClip,
  type TextOverlay,
  type InsertTextOverlay,
  type Transition,
  type InsertTransition,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  getClips(projectId: string): Promise<Clip[]>;
  getClip(id: string): Promise<Clip | undefined>;
  createClip(clip: InsertClip): Promise<Clip>;
  updateClip(id: string, clip: Partial<InsertClip>): Promise<Clip | undefined>;
  deleteClip(id: string): Promise<boolean>;

  getTextOverlays(projectId: string): Promise<TextOverlay[]>;
  createTextOverlay(overlay: InsertTextOverlay): Promise<TextOverlay>;
  deleteTextOverlay(id: string): Promise<boolean>;

  getTransitions(projectId: string): Promise<Transition[]>;
  createTransition(transition: InsertTransition): Promise<Transition>;
  deleteTransition(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private projects: Map<string, Project>;
  private clips: Map<string, Clip>;
  private textOverlays: Map<string, TextOverlay>;
  private transitions: Map<string, Transition>;

  constructor() {
    this.projects = new Map();
    this.clips = new Map();
    this.textOverlays = new Map();
    this.transitions = new Map();
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      id,
      name: insertProject.name,
      duration: insertProject.duration || 0,
      createdAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, data: Partial<InsertProject>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    
    const updated = { ...project, ...data };
    this.projects.set(id, updated);
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  async getClips(projectId: string): Promise<Clip[]> {
    return Array.from(this.clips.values()).filter(
      (clip) => clip.projectId === projectId
    );
  }

  async getClip(id: string): Promise<Clip | undefined> {
    return this.clips.get(id);
  }

  async createClip(insertClip: InsertClip): Promise<Clip> {
    const id = randomUUID();
    const clip: Clip = {
      id,
      projectId: insertClip.projectId,
      fileName: insertClip.fileName,
      filePath: insertClip.filePath,
      trackIndex: insertClip.trackIndex ?? 0,
      startTime: insertClip.startTime ?? 0,
      duration: insertClip.duration,
      trimStart: insertClip.trimStart ?? 0,
      trimEnd: insertClip.trimEnd ?? 0,
      position: insertClip.position ?? 0,
    };
    this.clips.set(id, clip);
    return clip;
  }

  async updateClip(id: string, data: Partial<InsertClip>): Promise<Clip | undefined> {
    const clip = this.clips.get(id);
    if (!clip) return undefined;
    
    const updated = { ...clip, ...data };
    this.clips.set(id, updated);
    return updated;
  }

  async deleteClip(id: string): Promise<boolean> {
    return this.clips.delete(id);
  }

  async getTextOverlays(projectId: string): Promise<TextOverlay[]> {
    return Array.from(this.textOverlays.values()).filter(
      (overlay) => overlay.projectId === projectId
    );
  }

  async createTextOverlay(insertOverlay: InsertTextOverlay): Promise<TextOverlay> {
    const id = randomUUID();
    const overlay: TextOverlay = {
      id,
      projectId: insertOverlay.projectId,
      text: insertOverlay.text,
      startTime: insertOverlay.startTime,
      duration: insertOverlay.duration ?? 3,
      position: insertOverlay.position ?? { x: 50, y: 50 },
      style: insertOverlay.style ?? { fontSize: 32, color: "#ffffff", fontFamily: "Inter" },
    };
    this.textOverlays.set(id, overlay);
    return overlay;
  }

  async deleteTextOverlay(id: string): Promise<boolean> {
    return this.textOverlays.delete(id);
  }

  async getTransitions(projectId: string): Promise<Transition[]> {
    return Array.from(this.transitions.values()).filter(
      (transition) => transition.projectId === projectId
    );
  }

  async createTransition(insertTransition: InsertTransition): Promise<Transition> {
    const id = randomUUID();
    const transition: Transition = {
      id,
      projectId: insertTransition.projectId,
      type: insertTransition.type,
      position: insertTransition.position,
      duration: insertTransition.duration ?? 1,
      fromClipId: insertTransition.fromClipId ?? null,
      toClipId: insertTransition.toClipId ?? null,
    };
    this.transitions.set(id, transition);
    return transition;
  }

  async deleteTransition(id: string): Promise<boolean> {
    return this.transitions.delete(id);
  }
}

export const storage = new MemStorage();
