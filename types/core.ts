/**
 * Core type definitions for Factory Floor OS
 */

// Zone types representing different areas of the factory floor
export type ZoneType = 'manufacturing' | 'assembly' | 'storage' | 'testing';

// Timeline view modes
export type TimelineViewMode = 'month' | 'quarter' | 'year';

// Program status
export type ProgramStatus = 'planned' | 'active' | 'completed';

/**
 * Grid position on the floor plan
 */
export interface GridPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Zone - A defined area on the factory floor with specific capacity
 */
export interface Zone {
  id: string;
  name: string;
  gridPosition: GridPosition;
  capacity: number; // Square units of available space
  type: ZoneType;
  color?: string; // Optional custom color for visualization
}

/**
 * Program - A hardware/infrastructure project that occupies floor space
 */
export interface Program {
  id: string;
  name: string;
  startMonth: Date;
  endMonth: Date;
  zoneId: string;
  footprintSize: number; // Square units occupied
  color?: string; // Optional custom color
  status?: ProgramStatus;
  description?: string;
}

/**
 * Grid dimensions for the floor plan
 */
export interface GridDimensions {
  rows: number;
  cols: number;
  cellSize: number; // Size in pixels for rendering
}

/**
 * Floor plan containing zones and grid configuration
 */
export interface FloorPlan {
  id: string;
  name: string;
  gridDimensions: GridDimensions;
  zones: Zone[];
}

/**
 * Timeline state for controlling the current view
 */
export interface TimelineState {
  currentDate: Date;
  minDate: Date;
  maxDate: Date;
  viewMode: TimelineViewMode;
  isPlaying: boolean;
  playbackSpeed: number; // Multiplier: 0.5x, 1x, 2x, 4x
}

/**
 * Conflict - Detected when programs exceed zone capacity
 */
export interface Conflict {
  id: string;
  zoneId: string;
  zoneName: string;
  programs: Program[];
  startDate: Date;
  endDate: Date;
  overlapAmount: number; // How much capacity is exceeded
  totalFootprint: number; // Total space required
  zoneCapacity: number; // Available space
}

/**
 * Application state (for Zustand store)
 */
export interface FloorState {
  floorPlan: FloorPlan | null;
  programs: Program[];
  timelineState: TimelineState;
  conflicts: Conflict[];
  selectedProgramId: string | null;

  // Actions
  setFloorPlan: (floorPlan: FloorPlan) => void;
  setPrograms: (programs: Program[]) => void;
  addProgram: (program: Program) => void;
  updateProgram: (id: string, updates: Partial<Program>) => void;
  deleteProgram: (id: string) => void;
  setCurrentDate: (date: Date) => void;
  setTimelineState: (updates: Partial<TimelineState>) => void;
  setSelectedProgram: (id: string | null) => void;
  detectConflicts: () => void;
  loadSampleData: () => void;
  resetState: () => void;
}

/**
 * Helper type for program with zone information
 */
export interface ProgramWithZone extends Program {
  zone: Zone;
}

/**
 * Playback control state
 */
export interface PlaybackControls {
  isPlaying: boolean;
  speed: number;
  onPlayPause: () => void;
  onSpeedChange: (speed: number) => void;
  onJumpToDate: (date: Date) => void;
  onJumpToNextConflict: () => void;
  onJumpToPreviousConflict: () => void;
}
