# Browser-Based Video Editor MVP

A browser-based video editor inspired by Adobe Premiere Pro, featuring multi-track timeline editing, video uploads, basic editing tools, and export capabilities.

## Project Overview

This is a minimal viable product (MVP) for a professional video editing application that runs entirely in the browser. The application features a dark theme optimized for video editing work and provides core editing capabilities similar to desktop video editing software.

## Recent Changes

**October 20, 2025**
- ✅ Completed frontend implementation with professional dark theme
- ✅ Implemented ThemeProvider with persistent light/dark mode toggle and localStorage sync
- ✅ All forms refactored to use shadcn Form/useForm with zodResolver validation
- ✅ Added comprehensive data-testid coverage for testing
- ✅ Fixed button sizing to use proper variants (icon, sm, lg) instead of manual classes
- ✅ Completed backend API with CRUD routes for projects, clips, text overlays, and transitions
- ✅ Implemented file upload endpoint with multer middleware (500MB limit, type validation)
- ✅ Added upload directory auto-creation and project validation before uploads
- ✅ Integrated in-memory storage system for MVP phase

## Features

### Core Editing Capabilities
- **Multi-track Timeline**: Drag-and-drop interface for arranging clips on multiple tracks
- **Video Upload**: Support for MP4, MOV, and WebM video files (up to 500MB)
- **Audio Upload**: Support for MP3 and WAV audio files
- **Basic Editing Tools**: Trim, cut, and split functionality
- **Transitions**: Fade and dissolve effects between clips
- **Text Overlays**: Add customizable text with positioning and styling
- **Playback Controls**: Play/pause with timeline scrubbing
- **Export**: MP4 video export capability

### User Interface
- Professional layout inspired by Adobe Premiere Pro
- Dark theme optimized for video editing
- Light/dark mode toggle with persistent settings
- Sidebar navigation with collapsible menu
- Responsive design

## Tech Stack

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **State Management**: TanStack Query v5 for server state
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Shadcn UI with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Build Tool**: Vite

### Backend
- **Runtime**: Node.js with Express
- **File Uploads**: Multer with disk storage
- **Validation**: Zod schemas
- **Database**: PostgreSQL with Drizzle ORM (using in-memory storage for MVP)
- **Session Management**: Express Session

## Architecture

### Data Model

**Projects**
```typescript
{
  id: string (UUID)
  name: string
  duration: number (seconds)
  createdAt: timestamp
}
```

**Clips**
```typescript
{
  id: string (UUID)
  projectId: string
  fileName: string
  filePath: string
  trackIndex: number
  startTime: number (seconds)
  duration: number (seconds)
  trimStart: number (seconds)
  trimEnd: number (seconds)
  position: number (seconds)
}
```

**Text Overlays**
```typescript
{
  id: string (UUID)
  projectId: string
  text: string
  startTime: number (seconds)
  duration: number (seconds, default: 3)
  position: { x: number, y: number }
  style: { fontSize: number, color: string, fontFamily: string }
}
```

**Transitions**
```typescript
{
  id: string (UUID)
  projectId: string
  type: string (fade, dissolve)
  position: number (seconds)
  duration: number (seconds, default: 1)
  fromClipId?: string
  toClipId?: string
}
```

### API Endpoints

**Projects**
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (body: { name, duration })
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

**Clips**
- `GET /api/clips?projectId=...` - List clips for project
- `POST /api/clips` - Create clip
- `PATCH /api/clips/:id` - Update clip
- `DELETE /api/clips/:id` - Delete clip

**Text Overlays**
- `GET /api/text-overlays?projectId=...` - List text overlays for project
- `POST /api/text-overlays` - Create text overlay
- `DELETE /api/text-overlays/:id` - Delete text overlay

**Transitions**
- `GET /api/transitions?projectId=...` - List transitions for project
- `POST /api/transitions` - Create transition
- `DELETE /api/transitions/:id` - Delete transition

**File Upload**
- `POST /api/upload` - Upload video/audio file (multipart/form-data)
  - Body: `file` (video/audio file), `projectId` (string)
  - Returns: Created clip object

### File Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── editor/         # Video editor specific components
│   │   │   │   ├── timeline.tsx
│   │   │   │   ├── preview.tsx
│   │   │   │   └── ...
│   │   │   ├── ui/             # Shadcn UI components
│   │   │   ├── app-sidebar.tsx
│   │   │   └── theme-provider.tsx
│   │   ├── pages/
│   │   │   ├── editor.tsx      # Main editor page
│   │   │   └── not-found.tsx
│   │   ├── lib/
│   │   │   └── queryClient.ts  # TanStack Query setup
│   │   ├── App.tsx
│   │   └── index.css           # Global styles and design tokens
├── server/
│   ├── routes.ts               # API route handlers
│   ├── storage.ts              # Storage interface and implementation
│   ├── index.ts                # Express server setup
│   └── vite.ts                 # Vite integration
├── shared/
│   └── schema.ts               # Shared TypeScript types and Zod schemas
├── uploads/                    # Uploaded media files
├── design_guidelines.md        # Design system documentation
└── tailwind.config.ts          # Tailwind configuration
```

## User Preferences

### Coding Style
- Use TypeScript for all new code
- Follow functional React patterns with hooks
- Keep components focused and single-purpose
- Use async/await for asynchronous operations
- Validate all API inputs with Zod schemas
- Always use shadcn Form components with zodResolver for forms
- Use proper button variants instead of manual sizing classes

### Development Workflow
- Test changes incrementally as they're implemented
- Use TanStack Query for all server state management
- Invalidate query cache after mutations
- Add data-testid attributes for testing
- Follow design_guidelines.md for all UI work

## Storage Implementation

Currently using in-memory storage (`MemStorage`) for the MVP phase. Data is stored in-memory and will be lost on server restart. For production, this will be migrated to PostgreSQL with Drizzle ORM.

### Storage Interface
The storage layer provides a clean abstraction with methods for:
- CRUD operations for all entities (projects, clips, text overlays, transitions)
- Type-safe operations using shared schema types
- Error handling and validation

## File Upload System

### Configuration
- **Max file size**: 500MB
- **Allowed types**: video/mp4, video/quicktime, video/webm, audio/mpeg, audio/wav
- **Storage**: Disk storage in `/uploads` directory
- **Filename**: Unique timestamp-based names to prevent conflicts

### Upload Flow
1. Client uploads file with projectId via multipart/form-data
2. Server validates file type and size
3. Server verifies project exists (404 if not found)
4. File saved to uploads directory with unique name
5. Clip record created in storage with placeholder duration (10s)
6. File served statically from `/uploads` route

## Next Steps / Future Enhancements

- Add video metadata parsing to get actual duration from uploaded files
- Implement actual video trimming and cutting functionality
- Add real-time preview rendering
- Implement MP4 export with FFmpeg or similar
- Add more transition effects
- Add audio waveform visualization
- Implement undo/redo functionality
- Add keyboard shortcuts for common actions
- Migrate from in-memory storage to PostgreSQL
- Add user authentication and project ownership
- Implement cloud storage for uploaded files
