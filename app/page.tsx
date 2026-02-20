'use client';

import { useEffect } from 'react';
import { FloorGrid } from '@/components/floor/FloorGrid';
import { TimelineScrubber } from '@/components/timeline/TimelineScrubber';
import { ConflictPanel } from '@/components/sidebar/ConflictPanel';
import { ProgramList } from '@/components/sidebar/ProgramList';
import { useFloorStore } from '@/store/useFloorStore';

export default function Home() {
  // Load sample data on mount
  useEffect(() => {
    const { floorPlan, loadSampleData } = useFloorStore.getState();
    // Only load if no data exists
    if (!floorPlan) {
      loadSampleData();
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Factory Floor OS</h1>
            <p className="text-sm text-gray-400">
              Floor Space Management & Conflict Detection
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => useFloorStore.getState().loadSampleData()}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition-colors"
            >
              Reload Sample Data
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Floor visualization */}
        <div className="flex-1 overflow-hidden">
          <FloorGrid />
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-gray-900 border-l border-gray-700 overflow-y-auto">
          <div className="p-4 space-y-4">
            <ConflictPanel />
            <ProgramList />
          </div>
        </div>
      </div>

      {/* Timeline scrubber */}
      <TimelineScrubber />
    </div>
  );
}
