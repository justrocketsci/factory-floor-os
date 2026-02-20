# Sample Data Guide - Manufacturing Flow Visualization

## 🏭 Manufacturing Process Flow

The sample data models **3 complete aerospace programs** moving through the factory floor over time, plus a permanent storage system.

## 📋 Programs Overview

### **Program 1: Satellite Alpha** (Red 🔴)
**Total Timeline: Jan - Oct 2026 (10 months)**

```
Phase 1: Manufacturing (Zone A)     → Jan-Mar 2026 (3 months) → 800 sq ft
Phase 2: Integration (Zone B)       → Apr-Jun 2026 (3 months) → 800 sq ft
Phase 3: Testing (Zone C)            → Jul-Aug 2026 (2 months) → 800 sq ft
Phase 4: Ready for Launch (Zone D)  → Sep-Oct 2026 (2 months) → 800 sq ft
```

### **Program 2: Propulsion Beta** (Orange 🟠)
**Total Timeline: Feb - Sep 2026 (8 months)**

```
Phase 1: Manufacturing (Zone A)     → Feb-Apr 2026 (3 months) → 1,000 sq ft
Phase 2: Assembly (Zone E)          → May-Jul 2026 (3 months) → 1,000 sq ft
Phase 3: Hot Fire Testing (Zone C)  → Aug-Sep 2026 (2 months) → 1,000 sq ft
```

### **Program 3: Rocket Charlie** (Blue 🔵)
**Total Timeline: Mar - Nov 2026 (9 months)**

```
Phase 1: Fuselage Fab (Zone A)      → Mar-May 2026 (3 months) → 1,200 sq ft
Phase 2: Final Assembly (Zone E)    → Jun-Aug 2026 (3 months) → 1,200 sq ft
Phase 3: System Testing (Zone C)    → Sep-Nov 2026 (3 months) → 1,200 sq ft
```

### **Program 4: Satellite Delta** (Purple 🟣)
**Total Timeline: Apr 2026 - Jan 2027 (10 months)**

```
Phase 1: Manufacturing (Zone A)     → Apr-Jun 2026 (3 months) → 900 sq ft
Phase 2: Integration (Zone B)       → Jul-Sep 2026 (3 months) → 900 sq ft
Phase 3: Testing (Zone C)            → Oct-Nov 2026 (2 months) → 900 sq ft
Phase 4: Ready for Launch (Zone D)  → Dec 2026-Jan 2027 (2 months) → 900 sq ft
```

### **Infrastructure: Storage System** (Gray ⚪)
**Permanent Installation: Jan 2026 - Dec 2027**

```
Zone D - Storage → 1,500 sq ft (permanent)
```

---

## 🔥 Expected Conflicts

### **Zone A - Manufacturing** (Capacity: 2,000 sq ft)

#### **CONFLICT 1: February - March 2026**
- **Programs**: Satellite Alpha (800) + Propulsion Beta (1,000) = **1,800 sq ft**
- **Status**: ✅ **NO CONFLICT** (90% utilization)

#### **CONFLICT 2: March - April 2026**
- **Programs**:
  - Satellite Alpha (800)
  - Propulsion Beta (1,000)
  - Rocket Charlie (1,200)
- **Total**: **3,000 sq ft**
- **Status**: 🔴 **MAJOR CONFLICT** (150% utilization, +1,000 sq ft over)

#### **CONFLICT 3: April 2026**
- **Programs**: Propulsion Beta (1,000) + Rocket Charlie (1,200) = **2,200 sq ft**
- **Status**: 🟡 **MINOR CONFLICT** (110% utilization, +200 sq ft over)

#### **CONFLICT 4: April - May 2026**
- **Programs**:
  - Propulsion Beta (1,000)
  - Rocket Charlie (1,200)
  - Satellite Delta (900)
- **Total**: **3,100 sq ft**
- **Status**: 🔴 **MAJOR CONFLICT** (155% utilization, +1,100 sq ft over)

#### **CONFLICT 5: May - June 2026**
- **Programs**: Rocket Charlie (1,200) + Satellite Delta (900) = **2,100 sq ft**
- **Status**: 🟡 **MINOR CONFLICT** (105% utilization, +100 sq ft over)

---

### **Zone B - Assembly** (Capacity: 1,500 sq ft)

#### **CONFLICT 6: July - September 2026**
- **Programs**: Satellite Alpha (800) + Satellite Delta (900) = **1,700 sq ft**
- **Status**: 🟡 **MINOR CONFLICT** (113% utilization, +200 sq ft over)

---

### **Zone C - Testing** (Capacity: 1,200 sq ft)

#### **CONFLICT 7: August 2026**
- **Programs**: Satellite Alpha (800) + Propulsion Beta (1,000) = **1,800 sq ft**
- **Status**: 🔴 **MAJOR CONFLICT** (150% utilization, +600 sq ft over)

#### **CONFLICT 8: September 2026**
- **Programs**: Propulsion Beta (1,000) + Rocket Charlie (1,200) = **2,200 sq ft**
- **Status**: 🔴 **MAJOR CONFLICT** (183% utilization, +1,000 sq ft over)

#### **CONFLICT 9: October - November 2026**
- **Programs**: Rocket Charlie (1,200) + Satellite Delta (900) = **2,100 sq ft**
- **Status**: 🔴 **MAJOR CONFLICT** (175% utilization, +900 sq ft over)

---

### **Zone D - Storage** (Capacity: 2,500 sq ft)

#### **CONFLICT 10: September - October 2026**
- **Programs**: Storage System (1,500) + Satellite Alpha (800) = **2,300 sq ft**
- **Status**: ✅ **NO CONFLICT** (92% utilization)

#### **CONFLICT 11: December 2026**
- **Programs**: Storage System (1,500) + Satellite Delta (900) = **2,400 sq ft**
- **Status**: ✅ **NO CONFLICT** (96% utilization)

---

### **Zone E - Assembly** (Capacity: 1,800 sq ft)

#### **CONFLICT 12: June - July 2026**
- **Programs**: Propulsion Beta (1,000) + Rocket Charlie (1,200) = **2,200 sq ft**
- **Status**: 🔴 **MAJOR CONFLICT** (122% utilization, +400 sq ft over)

---

## 📊 Monthly Timeline Visualization

```
Month:      J   F   M   A   M   J   J   A   S   O   N   D   J
Year:      2026                                            2027
           │   │   │   │   │   │   │   │   │   │   │   │   │
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ZONE A (Manufacturing) - Capacity: 2000 sq ft
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sat Alpha  [🔴🔴🔴]─────────────────────────────────────────
Prop Beta  ───[🟠🟠🟠]────────────────────────────────────
Rocket C   ─────[🔵🔵🔵]─────────────────────────────────
Sat Delta  ──────[🟣🟣🟣]──────────────────────────────
           │   │   │   │   │   │   │   │   │   │   │   │   │
Conflicts:  -  ⚠️  🔥  🔥  🔥  ⚠️  -   -   -   -   -   -   -
Utilization:45% 90%155%155%105%105% 0%  0%  0%  0%  0%  0%  0%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ZONE B (Assembly) - Capacity: 1500 sq ft
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sat Alpha  ──────[🔴🔴🔴]────────────────────────────────
Sat Delta  ─────────────────[🟣🟣🟣]────────────────────
           │   │   │   │   │   │   │   │   │   │   │   │   │
Conflicts:  -   -   -   -   -   -  ⚠️  ⚠️  ⚠️  -   -   -   -
Utilization: 0%  0%  0% 53% 53% 53%113%113%113% 0%  0%  0%  0%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ZONE C (Testing) - Capacity: 1200 sq ft
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sat Alpha  ─────────────[🔴🔴]─────────────────────────────
Prop Beta  ──────────────────[🟠🟠]────────────────────────
Rocket C   ──────────────────────[🔵🔵🔵]───────────────────
Sat Delta  ──────────────────────────────[🟣🟣]────────────
           │   │   │   │   │   │   │   │   │   │   │   │   │
Conflicts:  -   -   -   -   -   -   -  🔥  🔥  🔥  🔥  -   -
Utilization: 0%  0%  0%  0%  0%  0% 67%150%183%175%175% 75% 0%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ZONE D (Storage) - Capacity: 2500 sq ft
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Storage    [⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪]→
Sat Alpha  ──────────────────[🔴🔴]────────────────────────
Sat Delta  ────────────────────────────────[🟣🟣]─────────
           │   │   │   │   │   │   │   │   │   │   │   │   │
Conflicts:  -   -   -   -   -   -   -   -   ✅  ✅  -   ✅  ✅
Utilization:60% 60% 60% 60% 60% 60% 60% 60% 92% 92% 60% 96% 96%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ZONE E (Assembly) - Capacity: 1800 sq ft
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Prop Beta  ────────[🟠🟠🟠]───────────────────────────────
Rocket C   ───────────[🔵🔵🔵]──────────────────────────────
           │   │   │   │   │   │   │   │   │   │   │   │   │
Conflicts:  -   -   -   -   -  🔥  🔥  -   -   -   -   -   -
Utilization: 0%  0%  0%  0% 56%122%122% 67% 0%  0%  0%  0%  0%
```

**Legend:**
- ✅ = No conflict (under capacity)
- ⚠️ = Minor conflict (1-20% over)
- 🔥 = Major conflict (20%+ over)

---

## 🧪 Testing Checklist

### **Visual Movement Tests**

- [ ] **Test 1**: Scrub from Jan → Dec 2026
  - Watch Satellite Alpha (red) move: Zone A → B → C → D
  - Verify smooth transitions between zones

- [ ] **Test 2**: Scrub to March 2026
  - See 3 programs in Zone A
  - Zone A should turn RED (conflict)
  - Program blocks should overlap/stack

- [ ] **Test 3**: Play animation at 2x speed
  - Watch all programs flow through zones
  - Conflicts appear and disappear
  - Smooth animations throughout

### **Conflict Detection Tests**

- [ ] **Test 4**: March 2026 - Zone A
  - Expected: 🔴 MAJOR CONFLICT
  - 3 programs: Sat Alpha, Prop Beta, Rocket Charlie
  - Total: 3,000 sq ft (capacity: 2,000)
  - Overage: +1,000 sq ft (50%)

- [ ] **Test 5**: August 2026 - Zone C
  - Expected: 🔴 MAJOR CONFLICT
  - 2 programs: Sat Alpha, Prop Beta
  - Total: 1,800 sq ft (capacity: 1,200)
  - Overage: +600 sq ft (50%)

- [ ] **Test 6**: September 2026 - Zone C
  - Expected: 🔴 MAJOR CONFLICT
  - 2 programs: Prop Beta, Rocket Charlie
  - Total: 2,200 sq ft (capacity: 1,200)
  - Overage: +1,000 sq ft (83%)

- [ ] **Test 7**: June 2026 - Zone E
  - Expected: 🔴 MAJOR CONFLICT
  - 2 programs: Prop Beta, Rocket Charlie
  - Total: 2,200 sq ft (capacity: 1,800)
  - Overage: +400 sq ft (22%)

### **Sidebar Tests**

- [ ] **Test 8**: Conflict Panel
  - Shows all active conflicts for current date
  - Click "Jump to Conflict" changes timeline
  - Severity colors match conflict levels

- [ ] **Test 9**: Program List
  - Active programs shown separately
  - Click program to highlight on floor
  - Delete program removes from visualization

### **Edge Cases**

- [ ] **Test 10**: Scrub to January 2026
  - Only Sat Alpha in Zone A
  - Only Storage in Zone D
  - No conflicts anywhere

- [ ] **Test 11**: Scrub to December 2026
  - Sat Delta in Zone D
  - Storage in Zone D
  - No conflict (under capacity)

- [ ] **Test 12**: Play/Pause
  - Animation starts/stops cleanly
  - No jitter or stuck states

---

## 🎯 Expected Behavior

### **When Scrubbing Timeline:**

1. **Programs appear** when timeline enters their date range
2. **Programs disappear** when timeline exits their date range
3. **Programs change zones** (disappear from one, appear in another)
4. **Zone colors change** (green → yellow → red) based on utilization
5. **Conflict panel updates** immediately with current conflicts

### **Animation Quality:**

- Smooth fade in/out (Framer Motion)
- Spring physics for position changes
- No sudden jumps or flickers
- Maintains 60fps throughout

### **Conflict Severity:**

- **Green/No highlight**: 0-100% utilization
- **Yellow border**: 100-120% utilization (minor)
- **Red border + background**: 120%+ utilization (major)
- **Pulsing effect**: Active conflicts

---

## 📝 Success Criteria

✅ **The application successfully demonstrates:**
1. Programs moving through manufacturing flow
2. Real-time conflict detection at every stage
3. Visual indication of space constraints
4. Smooth animations during transitions
5. Accurate capacity calculations
6. Intuitive timeline scrubbing

This sample data creates a **realistic aerospace manufacturing scenario** with intentional conflicts to showcase the app's core value: **instant visual feedback on space utilization problems**.
