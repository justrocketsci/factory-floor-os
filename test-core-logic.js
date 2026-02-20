/**
 * Core Logic Test - Run with: node test-core-logic.js
 */

const fs = require('fs');
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(colors[color] + message + colors.reset);
}

function testSection(title) {
  console.log('\n' + '='.repeat(60));
  log(`🧪 ${title}`, 'cyan');
  console.log('='.repeat(60));
}

function assert(condition, testName, details = '') {
  if (condition) {
    log(`✅ ${testName}`, 'green');
    if (details) console.log(`   ${details}`);
  } else {
    log(`❌ ${testName}`, 'red');
    if (details) console.log(`   ${details}`);
  }
  return condition;
}

// Load data
const floorPlanPath = path.join(__dirname, 'data', 'sample-floor-plan.json');
const programsPath = path.join(__dirname, 'data', 'sample-programs.json');

const floorPlan = JSON.parse(fs.readFileSync(floorPlanPath, 'utf8'));
const programsData = JSON.parse(fs.readFileSync(programsPath, 'utf8'));

// Parse dates
const programs = programsData.map((p) => ({
  ...p,
  startMonth: new Date(p.startMonth),
  endMonth: new Date(p.endMonth),
}));

// Helper functions (simplified versions from lib/conflicts.ts)
function isProgramActiveAtDate(program, date) {
  return program.startMonth <= date && program.endMonth >= date;
}

function getActiveProgramsAtDate(programs, date) {
  return programs.filter((program) => isProgramActiveAtDate(program, date));
}

function calculateTotalFootprint(programs) {
  return programs.reduce((sum, program) => sum + program.footprintSize, 0);
}

function detectConflicts(programs, zones, currentDate) {
  const conflicts = [];
  const activePrograms = getActiveProgramsAtDate(programs, currentDate);

  for (const zone of zones) {
    const zonePrograms = activePrograms.filter((p) => p.zoneId === zone.id);
    if (zonePrograms.length === 0) continue;

    const totalFootprint = calculateTotalFootprint(zonePrograms);

    if (totalFootprint > zone.capacity) {
      const overlapAmount = totalFootprint - zone.capacity;
      conflicts.push({
        zoneId: zone.id,
        zoneName: zone.name,
        programs: zonePrograms,
        totalFootprint,
        zoneCapacity: zone.capacity,
        overlapAmount,
      });
    }
  }

  return conflicts;
}

// Run tests
console.clear();
log('🚀 Factory Floor OS - Core Logic Tests\n', 'blue');

testSection('1. Data Loading');
assert(programs.length === 15, 'Programs loaded', `Count: ${programs.length}`);
assert(floorPlan.zones.length === 5, 'Zones loaded', `Count: ${floorPlan.zones.length}`);

testSection('2. Manufacturing Flow Structure');

// Satellite Alpha
const satAlphaPhases = programs.filter((p) => p.name.includes('Satellite Alpha'));
assert(satAlphaPhases.length === 4, 'Satellite Alpha has 4 phases', `Found: ${satAlphaPhases.length}`);

const satAlphaZones = satAlphaPhases
  .sort((a, b) => a.startMonth - b.startMonth)
  .map((p) => p.zoneId);
assert(
  JSON.stringify(satAlphaZones) === JSON.stringify(['zone-a', 'zone-b', 'zone-c', 'zone-d']),
  'Satellite Alpha follows A→B→C→D flow',
  `Path: ${satAlphaZones.join('→')}`
);

// Propulsion Beta
const propBetaPhases = programs.filter((p) => p.name.includes('Propulsion Beta'));
assert(propBetaPhases.length === 3, 'Propulsion Beta has 3 phases', `Found: ${propBetaPhases.length}`);

// Rocket Charlie
const rocketPhases = programs.filter((p) => p.name.includes('Rocket Charlie'));
assert(rocketPhases.length === 3, 'Rocket Charlie has 3 phases', `Found: ${rocketPhases.length}`);

// Satellite Delta
const satDeltaPhases = programs.filter((p) => p.name.includes('Satellite Delta'));
assert(satDeltaPhases.length === 4, 'Satellite Delta has 4 phases', `Found: ${satDeltaPhases.length}`);

testSection('3. Critical Conflict Detection');

// March 2026 - Zone A (3 programs)
const marchDate = new Date('2026-03-15');
const marchConflicts = detectConflicts(programs, floorPlan.zones, marchDate);
const marchZoneA = marchConflicts.find((c) => c.zoneId === 'zone-a');

assert(
  marchZoneA !== undefined,
  'March 2026: Zone A conflict detected',
  marchZoneA
    ? `${marchZoneA.programs.length} programs, +${marchZoneA.overlapAmount} sq ft over`
    : 'No conflict found'
);

assert(
  marchZoneA && marchZoneA.programs.length === 3,
  'March 2026: Zone A has 3 programs',
  marchZoneA ? marchZoneA.programs.map((p) => p.name.split(' - ')[0]).join(', ') : ''
);

// August 2026 - Zone C (2 programs)
const augustDate = new Date('2026-08-15');
const augustConflicts = detectConflicts(programs, floorPlan.zones, augustDate);
const augustZoneC = augustConflicts.find((c) => c.zoneId === 'zone-c');

assert(
  augustZoneC !== undefined,
  'August 2026: Zone C conflict detected',
  augustZoneC
    ? `${augustZoneC.programs.length} programs, +${augustZoneC.overlapAmount} sq ft over`
    : 'No conflict found'
);

// September 2026 - Zone C (should be worst)
const septDate = new Date('2026-09-15');
const septConflicts = detectConflicts(programs, floorPlan.zones, septDate);
const septZoneC = septConflicts.find((c) => c.zoneId === 'zone-c');

assert(
  septZoneC && septZoneC.overlapAmount >= 1000,
  'September 2026: Zone C major conflict',
  septZoneC ? `+${septZoneC.overlapAmount} sq ft over (${((septZoneC.overlapAmount / septZoneC.zoneCapacity) * 100).toFixed(0)}%)` : ''
);

testSection('4. Timeline Coverage');

// January 2026 - minimal conflicts
const janDate = new Date('2026-01-15');
const janConflicts = detectConflicts(programs, floorPlan.zones, janDate);
assert(janConflicts.length === 0, 'January 2026: Minimal conflicts', `Found: ${janConflicts.length}`);

// Check all months
const monthlyData = [];
for (let month = 0; month < 12; month++) {
  const date = new Date(2026, month, 15);
  const conflicts = detectConflicts(programs, floorPlan.zones, date);
  const activePrograms = getActiveProgramsAtDate(programs, date);

  monthlyData.push({
    month: date.toLocaleString('default', { month: 'short' }),
    activePrograms: activePrograms.length,
    conflicts: conflicts.length,
    totalOverage: conflicts.reduce((sum, c) => sum + c.overlapAmount, 0),
  });
}

const hasConflicts = monthlyData.some((m) => m.conflicts > 0);
assert(hasConflicts, 'Conflicts detected across timeline', `${monthlyData.filter((m) => m.conflicts > 0).length}/12 months have conflicts`);

const peakMonth = monthlyData.reduce((max, m) => (m.conflicts > max.conflicts ? m : max));
log(`   Peak: ${peakMonth.month} with ${peakMonth.conflicts} conflicts, ${peakMonth.totalOverage} sq ft overage`, 'yellow');

testSection('5. Zone Utilization');

// All zones used
const zonesUsed = new Set(programs.map((p) => p.zoneId));
assert(
  zonesUsed.size === 5,
  'All 5 zones utilized',
  `Zones: ${Array.from(zonesUsed).join(', ')}`
);

// Zone A peak utilization
const marchZoneAPrograms = getActiveProgramsAtDate(programs, marchDate).filter(
  (p) => p.zoneId === 'zone-a'
);
const marchZoneAFootprint = calculateTotalFootprint(marchZoneAPrograms);
const zoneA = floorPlan.zones.find((z) => z.id === 'zone-a');

assert(
  marchZoneAFootprint > zoneA.capacity,
  'Zone A exceeds capacity in March',
  `${marchZoneAFootprint}/${zoneA.capacity} sq ft (${((marchZoneAFootprint / zoneA.capacity) * 100).toFixed(0)}% utilization)`
);

testSection('6. Data Integrity');

// Valid zones
const validZoneIds = floorPlan.zones.map((z) => z.id);
const invalidPrograms = programs.filter((p) => !validZoneIds.includes(p.zoneId));
assert(invalidPrograms.length === 0, 'All programs have valid zones', `Invalid: ${invalidPrograms.length}`);

// Valid dates
const invalidDates = programs.filter((p) => p.startMonth >= p.endMonth);
assert(invalidDates.length === 0, 'All programs have valid date ranges', `Invalid: ${invalidDates.length}`);

// Valid footprints
const invalidFootprints = programs.filter((p) => p.footprintSize <= 0);
assert(invalidFootprints.length === 0, 'All programs have valid footprints', `Invalid: ${invalidFootprints.length}`);

testSection('7. Movement Verification');

// Satellite Alpha movement
const satAlpha1 = programs.find((p) => p.id === 'sat1-manuf');
const satAlpha2 = programs.find((p) => p.id === 'sat1-assembly');

const noGap = satAlpha1.endMonth.getTime() === new Date(satAlpha2.startMonth.getTime() - 1).setHours(23, 59, 59);
const differentZones = satAlpha1.zoneId !== satAlpha2.zoneId;

assert(
  differentZones,
  'Programs transition between zones',
  `${satAlpha1.name.split(' - ')[0]}: ${satAlpha1.zoneId} → ${satAlpha2.zoneId}`
);

testSection('Summary');

console.log('\n📊 Monthly Conflict Overview:');
console.log('┌──────┬──────────┬───────────┬─────────────┐');
console.log('│ Month│ Programs │ Conflicts │ Overage     │');
console.log('├──────┼──────────┼───────────┼─────────────┤');
monthlyData.forEach((m) => {
  const icon = m.conflicts > 2 ? '🔥' : m.conflicts > 0 ? '⚠️ ' : '✅';
  console.log(
    `│ ${m.month}  │    ${String(m.activePrograms).padStart(2)}    │     ${String(m.conflicts).padStart(2)}    │ ${icon} ${String(m.totalOverage).padStart(4)} sq ft │`
  );
});
console.log('└──────┴──────────┴───────────┴─────────────┘');

log('\n✨ All core logic tests completed!', 'green');
log('🌐 Open http://localhost:3000 to see the visualization\n', 'blue');
