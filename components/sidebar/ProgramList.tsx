'use client';

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrograms, useTimelineState, useSelectedProgramId, useFloorStore, useFloorPlan } from '@/store/useFloorStore';
import { getActiveProgramsAtDate } from '@/lib/conflicts';
import { formatDateRange, getDurationString } from '@/lib/date-utils';
import { slideInFromRight } from '@/lib/animations';
import { cn } from '@/lib/utils';

export function ProgramList() {
  const programs = usePrograms();
  const timelineState = useTimelineState();
  const selectedProgramId = useSelectedProgramId();
  const floorPlan = useFloorPlan();
  const setSelectedProgram = useFloorStore((state) => state.setSelectedProgram);
  const deleteProgram = useFloorStore((state) => state.deleteProgram);

  const activePrograms = useMemo(
    () => getActiveProgramsAtDate(programs, timelineState.currentDate),
    [programs, timelineState.currentDate]
  );

  // Separate active and inactive programs
  const activeProgramsList = programs.filter((p) =>
    activePrograms.some((ap) => ap.id === p.id)
  );
  const inactiveProgramsList = programs.filter(
    (p) => !activePrograms.some((ap) => ap.id === p.id)
  );

  const getZoneName = (zoneId: string) => {
    if (!floorPlan) return zoneId;
    const zone = floorPlan.zones.find((z) => z.id === zoneId);
    return zone?.name || zoneId;
  };

  const handleDelete = (e: React.MouseEvent, programId: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this program?')) {
      deleteProgram(programId);
    }
  };

  return (
    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
      <h3 className="text-sm font-semibold text-gray-300 mb-3">Programs</h3>

      {programs.length === 0 ? (
        <div className="text-sm text-gray-400">No programs yet</div>
      ) : (
        <div className="space-y-4">
          {/* Active programs */}
          {activeProgramsList.length > 0 && (
            <div>
              <div className="text-xs font-medium text-green-400 mb-2">
                Active ({activeProgramsList.length})
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                <AnimatePresence mode="popLayout">
                  {activeProgramsList.map((program) => (
                    <motion.div
                      key={program.id}
                      className={cn(
                        'p-2 rounded-lg border cursor-pointer transition-all',
                        program.id === selectedProgramId
                          ? 'bg-blue-900/30 border-blue-500'
                          : 'bg-gray-700/30 border-gray-600 hover:bg-gray-700/50'
                      )}
                      onClick={() => setSelectedProgram(program.id)}
                      variants={slideInFromRight}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      layout
                    >
                      <div className="flex items-start gap-2">
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0 mt-0.5"
                          style={{ backgroundColor: program.color }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-white truncate">
                            {program.name}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            {getZoneName(program.zoneId)}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {formatDateRange(program.startMonth, program.endMonth)}
                          </div>
                          <div className="text-xs text-gray-500">
                            {program.footprintSize.toLocaleString()} sq ft •{' '}
                            {getDurationString(program.startMonth, program.endMonth)}
                          </div>
                        </div>
                        <button
                          onClick={(e) => handleDelete(e, program.id)}
                          className="text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Inactive programs */}
          {inactiveProgramsList.length > 0 && (
            <div>
              <div className="text-xs font-medium text-gray-500 mb-2">
                Inactive ({inactiveProgramsList.length})
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <AnimatePresence mode="popLayout">
                  {inactiveProgramsList.map((program) => (
                    <motion.div
                      key={program.id}
                      className={cn(
                        'p-2 rounded-lg border cursor-pointer opacity-60 transition-all',
                        program.id === selectedProgramId
                          ? 'bg-blue-900/30 border-blue-500'
                          : 'bg-gray-700/30 border-gray-600 hover:bg-gray-700/50'
                      )}
                      onClick={() => setSelectedProgram(program.id)}
                      variants={slideInFromRight}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      layout
                    >
                      <div className="flex items-start gap-2">
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0 mt-0.5"
                          style={{ backgroundColor: program.color }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-white truncate">
                            {program.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {getZoneName(program.zoneId)}
                          </div>
                        </div>
                        <button
                          onClick={(e) => handleDelete(e, program.id)}
                          className="text-gray-500 hover:text-red-400 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
