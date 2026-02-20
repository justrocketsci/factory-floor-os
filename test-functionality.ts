/**
 * Functionality Test Script
 * Run this in the browser console to test all features
 */

// Test utilities
const log = (title: string, passed: boolean, details?: string) => {
  const emoji = passed ? '✅' : '❌';
  console.log(`${emoji} ${title}`);
  if (details) console.log(`   ${details}`);
};

const testSection = (title: string) => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`🧪 ${title}`);
  console.log('='.repeat(60));
};

// Get store state
const getState = () => {
  // @ts-ignore - accessing window object
  return window.__ZUSTAND_STORE_STATE__;
};

// Main test suite
export async function runTests() {
  console.clear();
  console.log('🚀 Factory Floor OS - Functionality Tests\n');

  testSection('1. Data Loading Tests');

  // Test 1: Programs loaded
  const store = (await import('@/store/useFloorStore')).useFloorStore.getState();
  const programs = store.programs;
  log(
    'Programs loaded',
    programs.length === 15,
    `Found ${programs.length} programs (expected 15)`
  );

  // Test 2: Floor plan loaded
  const floorPlan = store.floorPlan;
  log(
    'Floor plan loaded',
    floorPlan !== null && floorPlan.zones.length === 5,
    `Found ${floorPlan?.zones.length || 0} zones (expected 5)`
  );

  testSection('2. Program Flow Tests');

  // Test 3: Satellite Alpha flow (4 phases)
  const satAlphaPhases = programs.filter((p) => p.name.includes('Satellite Alpha'));
  log(
    'Satellite Alpha has 4 phases',
    satAlphaPhases.length === 4,
    `Phases: ${satAlphaPhases.map((p) => p.zoneId).join(' → ')}`
  );

  // Test 4: Check phase progression
  const satAlphaZones = satAlphaPhases.map((p) => p.zoneId);
  const expectedFlow = ['zone-a', 'zone-b', 'zone-c', 'zone-d'];
  const flowCorrect = JSON.stringify(satAlphaZones) === JSON.stringify(expectedFlow);
  log(
    'Satellite Alpha follows correct flow',
    flowCorrect,
    `Expected: A→B→C→D, Got: ${satAlphaZones.join('→')}`
  );

  testSection('3. Conflict Detection Tests');

  // Test 5: March 2026 - Zone A (should have conflict)
  const marchDate = new Date('2026-03-15');
  store.setCurrentDate(marchDate);

  const { detectConflicts } = await import('@/lib/conflicts');
  const marchConflicts = detectConflicts(programs, floorPlan!.zones, marchDate);

  const zoneAConflict = marchConflicts.find((c) => c.zoneId === 'zone-a');
  log(
    'March 2026 - Zone A conflict detected',
    zoneAConflict !== undefined,
    zoneAConflict
      ? `Overage: ${zoneAConflict.overlapAmount} sq ft (${zoneAConflict.programs.length} programs)`
      : 'No conflict found'
  );

  // Test 6: August 2026 - Zone C (should have conflict)
  const augustDate = new Date('2026-08-15');
  const augustConflicts = detectConflicts(programs, floorPlan!.zones, augustDate);

  const zoneCConflict = augustConflicts.find((c) => c.zoneId === 'zone-c');
  log(
    'August 2026 - Zone C conflict detected',
    zoneCConflict !== undefined,
    zoneCConflict
      ? `Overage: ${zoneCConflict.overlapAmount} sq ft`
      : 'No conflict found'
  );

  // Test 7: January 2026 - Should have minimal conflicts
  const januaryDate = new Date('2026-01-15');
  const januaryConflicts = detectConflicts(programs, floorPlan!.zones, januaryDate);
  log(
    'January 2026 - No major conflicts',
    januaryConflicts.length === 0,
    `Found ${januaryConflicts.length} conflicts (expected 0)`
  );

  testSection('4. Timeline State Tests');

  // Test 8: Timeline bounds
  const timelineState = store.timelineState;
  const hasValidBounds =
    timelineState.minDate < timelineState.maxDate &&
    timelineState.currentDate >= timelineState.minDate &&
    timelineState.currentDate <= timelineState.maxDate;

  log('Timeline has valid bounds', hasValidBounds, `Range: ${timelineState.minDate.toDateString()} - ${timelineState.maxDate.toDateString()}`);

  // Test 9: Playback speed
  const validSpeed = [0.5, 1, 2, 4].includes(timelineState.playbackSpeed);
  log(
    'Playback speed is valid',
    validSpeed,
    `Speed: ${timelineState.playbackSpeed}x`
  );

  testSection('5. Capacity Calculation Tests');

  const { getActiveProgramsAtDate, calculateTotalFootprint } = await import('@/lib/conflicts');

  // Test 10: March 2026 Zone A utilization
  const marchZoneAPrograms = getActiveProgramsAtDate(programs, marchDate).filter(
    (p) => p.zoneId === 'zone-a'
  );
  const marchZoneAFootprint = calculateTotalFootprint(marchZoneAPrograms);
  const zoneA = floorPlan!.zones.find((z) => z.id === 'zone-a')!;

  log(
    'March Zone A capacity exceeded',
    marchZoneAFootprint > zoneA.capacity,
    `Usage: ${marchZoneAFootprint}/${zoneA.capacity} sq ft (${((marchZoneAFootprint / zoneA.capacity) * 100).toFixed(0)}%)`
  );

  testSection('6. Movement Visualization Tests');

  // Test 11: Program changes zones over time
  const satAlpha = satAlphaPhases[0];
  const janPrograms = getActiveProgramsAtDate(programs, new Date('2026-01-15'));
  const aprPrograms = getActiveProgramsAtDate(programs, new Date('2026-04-15'));

  const inZoneAInJan = janPrograms.some((p) => p.id === satAlpha.id);
  const notInZoneAInApr = !aprPrograms.some((p) => p.id === satAlpha.id);

  log(
    'Programs move between zones',
    inZoneAInJan && notInZoneAInApr,
    'Satellite Alpha visible in Jan (Zone A), not visible in Apr (moved to Zone B)'
  );

  testSection('7. Critical Conflict Points');

  // Test 12: Find month with most conflicts
  const months = [];
  for (let month = 0; month < 12; month++) {
    const date = new Date(2026, month, 15);
    const conflicts = detectConflicts(programs, floorPlan!.zones, date);
    months.push({
      month: date.toLocaleString('default', { month: 'long' }),
      conflicts: conflicts.length,
      totalOverage: conflicts.reduce((sum, c) => sum + c.overlapAmount, 0),
    });
  }

  const peakMonth = months.reduce((max, m) => (m.conflicts > max.conflicts ? m : max));
  log(
    'Peak conflict month identified',
    peakMonth.conflicts > 0,
    `${peakMonth.month}: ${peakMonth.conflicts} conflicts, ${peakMonth.totalOverage} sq ft overage`
  );

  testSection('8. Zone Utilization Tests');

  // Test 13: All zones used at some point
  const zonesUsed = new Set(programs.map((p) => p.zoneId));
  const allZonesUsed = floorPlan!.zones.every((z) => zonesUsed.has(z.id));

  log(
    'All zones utilized',
    allZonesUsed,
    `${zonesUsed.size}/5 zones have programs`
  );

  testSection('9. Data Consistency Tests');

  // Test 14: No programs with invalid zones
  const validZoneIds = floorPlan!.zones.map((z) => z.id);
  const invalidPrograms = programs.filter((p) => !validZoneIds.includes(p.zoneId));

  log(
    'All programs have valid zones',
    invalidPrograms.length === 0,
    invalidPrograms.length > 0 ? `Invalid: ${invalidPrograms.map((p) => p.id).join(', ')}` : 'All valid'
  );

  // Test 15: Programs have valid date ranges
  const invalidDates = programs.filter((p) => p.startMonth >= p.endMonth);
  log(
    'All programs have valid date ranges',
    invalidDates.length === 0,
    invalidDates.length > 0 ? `Invalid: ${invalidDates.map((p) => p.id).join(', ')}` : 'All valid'
  );

  testSection('Summary');

  console.log('\n✨ All tests completed!');
  console.log('📊 Check results above for any failures');
  console.log('🌐 Open http://localhost:3000 to visually verify\n');
}

// Auto-run if in browser
if (typeof window !== 'undefined') {
  console.log('Run runTests() to execute all tests');
}
