/**
 * Zustand store for Factory Floor OS global state
 */
import { create } from 'zustand';
import { FloorState, FloorPlan, Program, TimelineState } from '@/types/core';
import { detectConflicts as detectConflictsUtil } from '@/lib/conflicts';
import sampleFloorPlan from '@/data/sample-floor-plan.json';
import samplePrograms from '@/data/sample-programs.json';

// Default timeline state
const getDefaultTimelineState = (): TimelineState => ({
  currentDate: new Date('2026-01-01'),
  minDate: new Date('2026-01-01'),
  maxDate: new Date('2027-12-31'),
  viewMode: 'month',
  isPlaying: false,
  playbackSpeed: 1,
});

// Initial state
const initialState = {
  floorPlan: null,
  programs: [],
  timelineState: getDefaultTimelineState(),
  conflicts: [],
  selectedProgramId: null,
};

export const useFloorStore = create<FloorState>((set, get) => ({
  ...initialState,

  // Set the floor plan
  setFloorPlan: (floorPlan: FloorPlan) => {
    set({ floorPlan });
    get().detectConflicts();
  },

  // Set programs
  setPrograms: (programs: Program[]) => {
    set({ programs });
    get().detectConflicts();
  },

  // Add a new program
  addProgram: (program: Program) => {
    set((state) => ({
      programs: [...state.programs, program],
    }));
    get().detectConflicts();
  },

  // Update an existing program
  updateProgram: (id: string, updates: Partial<Program>) => {
    set((state) => ({
      programs: state.programs.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
    get().detectConflicts();
  },

  // Delete a program
  deleteProgram: (id: string) => {
    set((state) => ({
      programs: state.programs.filter((p) => p.id !== id),
      selectedProgramId: state.selectedProgramId === id ? null : state.selectedProgramId,
    }));
    get().detectConflicts();
  },

  // Set the current date on the timeline
  setCurrentDate: (date: Date) => {
    set((state) => ({
      timelineState: {
        ...state.timelineState,
        currentDate: date,
      },
    }));
    get().detectConflicts();
  },

  // Update timeline state
  setTimelineState: (updates: Partial<TimelineState>) => {
    set((state) => ({
      timelineState: {
        ...state.timelineState,
        ...updates,
      },
    }));
    get().detectConflicts();
  },

  // Set selected program
  setSelectedProgram: (id: string | null) => {
    set({ selectedProgramId: id });
  },

  // Detect conflicts
  detectConflicts: () => {
    const state = get();
    if (!state.floorPlan) {
      set({ conflicts: [] });
      return;
    }

    const conflicts = detectConflictsUtil(
      state.programs,
      state.floorPlan.zones,
      state.timelineState.currentDate
    );

    set({ conflicts });
  },

  // Load sample data
  loadSampleData: () => {
    // Parse dates in sample programs
    const programs: Program[] = samplePrograms.map((p) => ({
      ...p,
      startMonth: new Date(p.startMonth),
      endMonth: new Date(p.endMonth),
      status: p.status as Program['status'],
    }));

    // Calculate min and max dates from programs
    const allDates = programs.flatMap((p) => [p.startMonth, p.endMonth]);
    const minDate = new Date(Math.min(...allDates.map((d) => d.getTime())));
    const maxDate = new Date(Math.max(...allDates.map((d) => d.getTime())));

    set({
      floorPlan: sampleFloorPlan as FloorPlan,
      programs,
      timelineState: {
        ...getDefaultTimelineState(),
        minDate,
        maxDate,
        currentDate: minDate,
      },
    });

    get().detectConflicts();
  },

  // Reset to initial state
  resetState: () => {
    set({
      ...initialState,
      timelineState: getDefaultTimelineState(),
    });
  },
}));

// Selector hooks for better performance
export const useFloorPlan = () => useFloorStore((state) => state.floorPlan);
export const usePrograms = () => useFloorStore((state) => state.programs);
export const useTimelineState = () => useFloorStore((state) => state.timelineState);
export const useConflicts = () => useFloorStore((state) => state.conflicts);
export const useSelectedProgramId = () => useFloorStore((state) => state.selectedProgramId);

// Action selectors - using a stable selector to avoid infinite loops
export const useFloorActions = () => {
  const setFloorPlan = useFloorStore((state) => state.setFloorPlan);
  const setPrograms = useFloorStore((state) => state.setPrograms);
  const addProgram = useFloorStore((state) => state.addProgram);
  const updateProgram = useFloorStore((state) => state.updateProgram);
  const deleteProgram = useFloorStore((state) => state.deleteProgram);
  const setCurrentDate = useFloorStore((state) => state.setCurrentDate);
  const setTimelineState = useFloorStore((state) => state.setTimelineState);
  const setSelectedProgram = useFloorStore((state) => state.setSelectedProgram);
  const detectConflicts = useFloorStore((state) => state.detectConflicts);
  const loadSampleData = useFloorStore((state) => state.loadSampleData);
  const resetState = useFloorStore((state) => state.resetState);

  return {
    setFloorPlan,
    setPrograms,
    addProgram,
    updateProgram,
    deleteProgram,
    setCurrentDate,
    setTimelineState,
    setSelectedProgram,
    detectConflicts,
    loadSampleData,
    resetState,
  };
};
