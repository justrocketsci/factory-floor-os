'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConflicts, useFloorStore } from '@/store/useFloorStore';
import { getConflictSeverity } from '@/lib/conflicts';
import { slideInFromRight } from '@/lib/animations';
import { cn } from '@/lib/utils';

export function ConflictPanel() {
  const conflicts = useConflicts();
  const setCurrentDate = useFloorStore((state) => state.setCurrentDate);
  const setSelectedProgram = useFloorStore((state) => state.setSelectedProgram);

  if (conflicts.length === 0) {
    return (
      <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">
          Conflicts
        </h3>
        <div className="flex items-center gap-2 text-green-400 text-sm">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span>No conflicts detected</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-800 rounded-lg border border-red-500/50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-300">
          Conflicts Detected
        </h3>
        <div className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
          {conflicts.length}
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {conflicts.map((conflict) => {
            const severity = getConflictSeverity(conflict);

            return (
              <motion.div
                key={conflict.id}
                className={cn(
                  'p-3 rounded-lg border-l-4',
                  severity === 'high'
                    ? 'bg-red-900/20 border-red-500'
                    : severity === 'medium'
                    ? 'bg-orange-900/20 border-orange-500'
                    : 'bg-yellow-900/20 border-yellow-500'
                )}
                variants={slideInFromRight}
                initial="initial"
                animate="animate"
                exit="exit"
                layout
              >
                {/* Zone name */}
                <div className="font-medium text-white text-sm mb-2">
                  {conflict.zoneName}
                </div>

                {/* Capacity info */}
                <div className="text-xs text-gray-400 mb-2">
                  <div>
                    Used: {conflict.totalFootprint.toLocaleString()} sq ft
                  </div>
                  <div>
                    Capacity: {conflict.zoneCapacity.toLocaleString()} sq ft
                  </div>
                  <div className="text-red-400 font-medium mt-1">
                    Over by: {conflict.overlapAmount.toLocaleString()} sq ft (
                    {((conflict.overlapAmount / conflict.zoneCapacity) * 100).toFixed(1)}
                    %)
                  </div>
                </div>

                {/* Conflicting programs */}
                <div className="mt-2">
                  <div className="text-xs text-gray-400 mb-1">
                    Conflicting programs:
                  </div>
                  <div className="space-y-1">
                    {conflict.programs.map((program) => (
                      <button
                        key={program.id}
                        onClick={() => setSelectedProgram(program.id)}
                        className="block w-full text-left px-2 py-1 rounded bg-gray-700/50 hover:bg-gray-700 text-xs text-white transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: program.color }}
                          />
                          <span className="truncate">{program.name}</span>
                          <span className="text-gray-400 ml-auto">
                            {program.footprintSize.toLocaleString()} sq ft
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Jump to conflict */}
                <button
                  onClick={() => {
                    console.log('🔴 Jump to conflict:', {
                      zone: conflict.zoneName,
                      date: conflict.startDate,
                      programs: conflict.programs.length,
                    });
                    setCurrentDate(conflict.startDate);
                    // Highlight the zone by selecting one of the conflicting programs
                    if (conflict.programs.length > 0) {
                      setSelectedProgram(conflict.programs[0].id);
                      console.log('✅ Selected program:', conflict.programs[0].name);
                    }
                  }}
                  className="mt-3 w-full px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium transition-colors"
                >
                  Jump to Conflict Date
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
