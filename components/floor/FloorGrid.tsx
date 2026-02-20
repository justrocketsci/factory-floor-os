'use client';

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoneCell } from './ZoneCell';
import { ProgramBlock } from './ProgramBlock';
import { useFloorPlan, usePrograms, useTimelineState, useConflicts, useSelectedProgramId, useFloorStore } from '@/store/useFloorStore';
import { getActiveProgramsAtDate } from '@/lib/conflicts';
import { calculateTotalFootprint } from '@/lib/conflicts';
import { staggerContainer } from '@/lib/animations';
import { getGridBounds } from '@/lib/grid';

export function FloorGrid() {
  const floorPlan = useFloorPlan();
  const programs = usePrograms();
  const timelineState = useTimelineState();
  const conflicts = useConflicts();
  const selectedProgramId = useSelectedProgramId();
  const setSelectedProgram = useFloorStore((state) => state.setSelectedProgram);

  // Get active programs at current date
  const activePrograms = useMemo(
    () => getActiveProgramsAtDate(programs, timelineState.currentDate),
    [programs, timelineState.currentDate]
  );

  // Get zones with conflict status and utilization
  const zonesWithStatus = useMemo(() => {
    if (!floorPlan) return [];

    const zones = floorPlan.zones.map((zone) => {
      const zoneProgramsActiveProgramsInZone = activePrograms.filter(
        (p) => p.zoneId === zone.id
      );
      const totalFootprint = calculateTotalFootprint(zoneProgramsActiveProgramsInZone);
      const utilization = (totalFootprint / zone.capacity) * 100;
      const hasConflict = conflicts.some((c) => c.zoneId === zone.id);

      if (hasConflict) {
        console.log('⚠️ Zone conflict:', {
          zone: zone.name,
          utilization: `${utilization.toFixed(1)}%`,
          programs: zoneProgramsActiveProgramsInZone.length,
        });
      }

      return {
        zone,
        utilization,
        hasConflict,
      };
    });

    return zones;
  }, [floorPlan, activePrograms, conflicts]);

  // Programs with conflict status
  const programsWithStatus = useMemo(() => {
    return activePrograms.map((program) => {
      const hasConflict = conflicts.some((c) =>
        c.programs.some((p) => p.id === program.id)
      );
      return {
        program,
        hasConflict,
      };
    });
  }, [activePrograms, conflicts]);

  if (!floorPlan) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-gray-400 mb-4">No floor plan loaded</p>
          <button
            onClick={() => {
              useFloorStore.getState().loadSampleData();
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Load Sample Data
          </button>
        </div>
      </div>
    );
  }

  const { gridDimensions, zones } = floorPlan;
  const { cellSize } = gridDimensions;
  const bounds = getGridBounds(gridDimensions);

  return (
    <div className="w-full h-full flex items-center justify-center p-8 overflow-auto">
      <motion.div
        className="relative bg-gray-900 rounded-lg border-2 border-gray-700 shadow-2xl"
        style={{
          width: bounds.width,
          height: bounds.height,
        }}
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Grid background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(75, 85, 99, 0.2) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(75, 85, 99, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: `${cellSize}px ${cellSize}px`,
          }}
        />

        {/* Zones */}
        {zonesWithStatus.map(({ zone, utilization, hasConflict }) => (
          <ZoneCell
            key={zone.id}
            zone={zone}
            cellSize={cellSize}
            hasConflict={hasConflict}
            utilization={utilization}
          />
        ))}

        {/* Programs */}
        <AnimatePresence mode="popLayout">
          {programsWithStatus.map(({ program, hasConflict }) => {
            const zone = zones.find((z) => z.id === program.zoneId);
            if (!zone) return null;

            return (
              <ProgramBlock
                key={program.id}
                program={program}
                zone={zone}
                cellSize={cellSize}
                isSelected={program.id === selectedProgramId}
                hasConflict={hasConflict}
                onClick={() => setSelectedProgram(program.id)}
              />
            );
          })}
        </AnimatePresence>

        {/* Date display */}
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
          <div className="text-xs text-gray-400">Current Date</div>
          <div className="text-lg font-bold text-white">
            {timelineState.currentDate.toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric',
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
          <div className="text-xs text-gray-400">Active Programs</div>
          <div className="text-2xl font-bold text-white">{activePrograms.length}</div>
          {conflicts.length > 0 && (
            <div className="mt-2 text-xs text-red-400">
              {conflicts.length} conflict{conflicts.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
