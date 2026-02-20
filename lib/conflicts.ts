/**
 * Conflict detection logic for Factory Floor OS
 *
 * Detects when multiple programs exceed zone capacity at any given point in time
 */

import { Program, Zone, Conflict } from '@/types/core';

/**
 * Check if two date ranges overlap
 */
export function hasTimeOverlap(
  start1: Date,
  end1: Date,
  start2: Date,
  end2: Date
): boolean {
  return start1 <= end2 && start2 <= end1;
}

/**
 * Check if a program is active at a given date
 */
export function isProgramActiveAtDate(program: Program, date: Date): boolean {
  return program.startMonth <= date && program.endMonth >= date;
}

/**
 * Get the overlap period between two date ranges
 */
export function getOverlapPeriod(
  start1: Date,
  end1: Date,
  start2: Date,
  end2: Date
): { start: Date; end: Date } | null {
  if (!hasTimeOverlap(start1, end1, start2, end2)) {
    return null;
  }

  return {
    start: start1 > start2 ? start1 : start2,
    end: end1 < end2 ? end1 : end2,
  };
}

/**
 * Get all programs active at a specific date
 */
export function getActiveProgramsAtDate(
  programs: Program[],
  date: Date
): Program[] {
  return programs.filter((program) => isProgramActiveAtDate(program, date));
}

/**
 * Get programs in a specific zone
 */
export function getProgramsInZone(programs: Program[], zoneId: string): Program[] {
  return programs.filter((program) => program.zoneId === zoneId);
}

/**
 * Calculate total footprint of programs
 */
export function calculateTotalFootprint(programs: Program[]): number {
  return programs.reduce((sum, program) => sum + program.footprintSize, 0);
}

/**
 * Find overlapping programs in a zone
 */
export function findOverlappingPrograms(
  programs: Program[],
  zoneId: string
): Program[][] {
  const zoneProgramsProgramsInZone = getProgramsInZone(programs, zoneId);
  const overlaps: Program[][] = [];

  // Check each pair of programs for time overlap
  for (let i = 0; i < zoneProgramsProgramsInZone.length; i++) {
    const overlapGroup: Program[] = [zoneProgramsProgramsInZone[i]];

    for (let j = 0; j < zoneProgramsProgramsInZone.length; j++) {
      if (i === j) continue;

      if (
        hasTimeOverlap(
          zoneProgramsProgramsInZone[i].startMonth,
          zoneProgramsProgramsInZone[i].endMonth,
          zoneProgramsProgramsInZone[j].startMonth,
          zoneProgramsProgramsInZone[j].endMonth
        )
      ) {
        if (!overlapGroup.find((p) => p.id === zoneProgramsProgramsInZone[j].id)) {
          overlapGroup.push(zoneProgramsProgramsInZone[j]);
        }
      }
    }

    if (overlapGroup.length > 1) {
      // Check if this overlap group is already recorded
      const exists = overlaps.some(
        (existing) =>
          existing.length === overlapGroup.length &&
          existing.every((p) => overlapGroup.find((op) => op.id === p.id))
      );

      if (!exists) {
        overlaps.push(overlapGroup);
      }
    }
  }

  return overlaps;
}

/**
 * Detect all conflicts for a given date
 *
 * A conflict occurs when the total footprint of active programs in a zone
 * exceeds the zone's capacity
 */
export function detectConflicts(
  programs: Program[],
  zones: Zone[],
  currentDate: Date
): Conflict[] {
  const conflicts: Conflict[] = [];

  // Get programs active at current date
  const activePrograms = getActiveProgramsAtDate(programs, currentDate);

  // Check each zone for capacity conflicts
  for (const zone of zones) {
    const zoneProgramsActiveProgramsInZone = activePrograms.filter(
      (p) => p.zoneId === zone.id
    );

    if (zoneProgramsActiveProgramsInZone.length === 0) continue;

    // Calculate total footprint
    const totalFootprint = calculateTotalFootprint(zoneProgramsActiveProgramsInZone);

    // Check if capacity is exceeded
    if (totalFootprint > zone.capacity) {
      const overlapAmount = totalFootprint - zone.capacity;

      // Find the conflict period (when do all these programs overlap?)
      let conflictStart = new Date(
        Math.max(...zoneProgramsActiveProgramsInZone.map((p) => p.startMonth.getTime()))
      );
      let conflictEnd = new Date(
        Math.min(...zoneProgramsActiveProgramsInZone.map((p) => p.endMonth.getTime()))
      );

      // For current date view, use the date as both start and end
      conflictStart = currentDate;
      conflictEnd = currentDate;

      conflicts.push({
        id: `conflict-${zone.id}-${currentDate.getTime()}`,
        zoneId: zone.id,
        zoneName: zone.name,
        programs: zoneProgramsActiveProgramsInZone,
        startDate: conflictStart,
        endDate: conflictEnd,
        overlapAmount,
        totalFootprint,
        zoneCapacity: zone.capacity,
      });
    }
  }

  return conflicts;
}

/**
 * Detect all conflicts across the entire timeline
 * Useful for analytics and reporting
 */
export function detectAllConflicts(
  programs: Program[],
  zones: Zone[]
): Conflict[] {
  const allConflicts: Conflict[] = [];
  const conflictMap = new Map<string, Conflict>();

  // Get all unique dates from program starts and ends
  const uniqueDates = new Set<number>();
  programs.forEach((program) => {
    uniqueDates.add(program.startMonth.getTime());
    uniqueDates.add(program.endMonth.getTime());
  });

  // Check for conflicts at each unique date
  Array.from(uniqueDates)
    .sort()
    .forEach((timestamp) => {
      const date = new Date(timestamp);
      const conflicts = detectConflicts(programs, zones, date);

      conflicts.forEach((conflict) => {
        const key = `${conflict.zoneId}-${conflict.programs
          .map((p) => p.id)
          .sort()
          .join('-')}`;

        if (!conflictMap.has(key)) {
          conflictMap.set(key, conflict);
        } else {
          // Extend the conflict period if it's continuous
          const existing = conflictMap.get(key)!;
          if (conflict.endDate > existing.endDate) {
            existing.endDate = conflict.endDate;
          }
        }
      });
    });

  return Array.from(conflictMap.values());
}

/**
 * Check if a specific zone has conflicts at a given date
 */
export function hasZoneConflict(
  programs: Program[],
  zone: Zone,
  date: Date
): boolean {
  const activePrograms = getActiveProgramsAtDate(programs, date).filter(
    (p) => p.zoneId === zone.id
  );

  const totalFootprint = calculateTotalFootprint(activePrograms);
  return totalFootprint > zone.capacity;
}

/**
 * Get conflict severity level (for color coding)
 */
export function getConflictSeverity(conflict: Conflict): 'low' | 'medium' | 'high' {
  const percentageOver = (conflict.overlapAmount / conflict.zoneCapacity) * 100;

  if (percentageOver > 50) return 'high';
  if (percentageOver > 20) return 'medium';
  return 'low';
}
