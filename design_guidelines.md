# Video Editor MVP - Design Guidelines

## Design Approach
**Selected Approach:** Professional Video Editing Interface (Reference-Based)
**Primary Reference:** Adobe Premiere Pro, DaVinci Resolve, Final Cut Pro
**Justification:** Video editing tools require a specialized interface optimized for timeline-based workflows, precise control, and information density. The dark theme reduces eye strain during extended editing sessions.

## Core Design Principles
1. **Timeline-Centric Design:** All UI elements support timeline interaction
2. **Professional Dark Theme:** Industry standard for video work
3. **Information Density:** Maximize workspace while maintaining clarity
4. **Contextual Tools:** Show relevant controls based on selected elements

## Color Palette

**Dark Mode (Primary):**
- Background Base: 220 15% 8% (darkest panels)
- Background Elevated: 220 15% 12% (main workspace)
- Background Panel: 220 15% 15% (tool panels, timeline tracks)
- Border/Divider: 220 10% 25%
- Text Primary: 0 0% 95%
- Text Secondary: 220 5% 65%

**Accent Colors:**
- Primary Blue: 210 100% 55% (selection, playhead, active states)
- Success Green: 145 70% 50% (video tracks, positive actions)
- Warning Orange: 30 95% 60% (audio tracks, warnings)
- Danger Red: 0 85% 60% (delete, record)
- Purple: 270 75% 60% (effects, transitions)

**Timeline Track Colors:**
- Video Track: 145 50% 35% (muted green)
- Audio Track: 30 60% 40% (muted orange)
- Selected Clip: 210 100% 55% (bright blue outline)

## Typography
**Font Families:**
- Primary: 'Inter' (UI, controls, labels)
- Monospace: 'JetBrains Mono' (timecodes, frame numbers)

**Scale:**
- Timecodes/Metrics: 11px, medium weight, monospace
- Tool Labels: 12px, medium weight
- Panel Headers: 13px, semibold
- Button Text: 13px, medium weight
- Section Titles: 14px, semibold

## Layout System
**Spacing Primitives:** Use Tailwind units of 1, 2, 3, 4, 6, 8 for consistent spacing
- Tight spacing: p-1, gap-2 (tool groups, timeline controls)
- Standard spacing: p-3, p-4, gap-4 (panels, sections)
- Generous spacing: p-6, p-8 (major panel separation)

**Application Structure:**
```
├── Top Menu Bar (h-10) - File, Edit, Sequence, Clip operations
├── Toolbar (h-12) - Selection, razor, text, shape tools
├── Main Workspace (flex-1)
│   ├── Left Panel (w-64) - Project files, media browser
│   ├── Center Area (flex-1)
│   │   ├── Preview Monitor (60% height) - Video playback
│   │   └── Timeline (40% height) - Multi-track editing
│   └── Right Panel (w-80) - Properties, effects, controls
└── Bottom Status Bar (h-8) - Zoom, resolution, rendering status
```

## Component Library

### Navigation & Controls
**Top Menu Bar:**
- Dark background (220 15% 10%)
- Menu items with hover states (220 15% 20%)
- Compact height (h-10) with text-xs

**Toolbar:**
- Icon buttons (w-10 h-10) with active state highlighting
- Tool groups separated by 1px dividers
- Tooltips on hover for tool descriptions

### Timeline Components
**Timeline Container:**
- Horizontal scrollable area with vertical track lanes
- Ruler showing timecodes at top (h-8)
- Playhead: 2px wide vertical blue line (210 100% 55%)
- Zoom controls: bottom-right corner

**Track Headers:**
- Left sidebar (w-24) showing track names
- Mute/Solo buttons (small, circular toggles)
- Lock icon for track locking

**Clips:**
- Rounded rectangles (rounded-sm) with track-specific colors
- Clip name overlay (text-xs, truncated)
- Handles on edges for trimming (2px colored borders)
- Transitions shown as diagonal overlays between clips

**Playback Controls:**
- Centered below timeline
- Play/Pause (large, w-12 h-12)
- Skip forward/back (w-10 h-10)
- Loop, markers buttons (w-8 h-8)

### Panels
**Project Panel (Left):**
- File browser with thumbnail grid view
- Search bar at top (h-9)
- Folder tree navigation
- Drag indicators for importing to timeline

**Properties Panel (Right):**
- Tabbed interface (Effect Controls, Audio Mixer, Lumetri)
- Collapsible sections with chevron indicators
- Sliders for numerical adjustments (w-full)
- Color pickers for effects
- Keyframe diamond buttons next to animatable properties

**Preview Monitor:**
- 16:9 aspect ratio video display
- Black letterboxing when needed
- Overlay controls: safe margins, grid options
- Timecode display (top-right corner)

### Forms & Inputs
**Sliders:**
- Track: h-1, background (220 15% 25%)
- Thumb: w-3 h-3, rounded-full, blue accent
- Label above, current value to right

**Dropdowns:**
- Dark background with subtle border
- Chevron down icon
- Options list with hover states

**Number Inputs:**
- Monospace font for timecodes
- Scrub capability (drag to adjust)
- Small increment/decrement buttons

### Data Display
**Thumbnails:**
- Video clips: aspect ratio preserved, max h-16
- Audio: waveform visualization (green)
- Rounded corners (rounded-sm)
- File duration overlay (bottom-right)

**Waveforms:**
- Rendered inside audio clips on timeline
- Smooth curves in orange/green tones
- Amplitude represented by height

## Interactions & States

**Hover States:**
- Buttons: Lighten by 5% (220 15% 20%)
- Timeline clips: Subtle glow effect
- Tool icons: Background highlight

**Active/Selected States:**
- Clips: Blue outline (2px, 210 100% 55%)
- Tools: Filled blue background
- Panels: Highlighted tab with blue underline

**Drag & Drop:**
- Ghost preview of dragged item (opacity-50)
- Drop zones highlighted with blue border
- Snap indicators (vertical lines) when aligning clips

**Loading States:**
- Rendering: Progress bar overlay (blue)
- Processing: Spinner with percentage
- Thumbnail generation: Skeleton placeholder

## Accessibility
- Keyboard shortcuts displayed in tooltips
- High contrast text (95% white on dark backgrounds)
- Focus indicators (blue ring) for keyboard navigation
- ARIA labels for icon-only buttons
- Maintain WCAG AA contrast standards

## Animation Philosophy
**Minimal, Purposeful Animations:**
- Panel transitions: 150ms ease-in-out
- Button hover: 100ms
- Timeline scrubbing: Immediate, no delay
- Modal overlays: 200ms fade
- Avoid distracting effects - efficiency is paramount

## Responsive Considerations
This is a desktop-first application. Minimum viewport: 1280x720
- Below 1440px: Hide right panel, show as overlay when needed
- Panels should be collapsible for more timeline space
- Maintain timeline and preview monitor at all breakpoints