# Factory Floor OS

A modern floor space management application for aerospace manufacturing operations, featuring real-time conflict detection and timeline-based visualization.

## 🎯 Overview

Factory Floor OS helps manufacturing operations managers visualize and plan factory floor space utilization across time. It provides instant visual feedback on space conflicts and allows easy schedule adjustments through an intuitive "playback" interface.

## ✨ Key Features

### 1. **Timeline Scrubber** (Playback Model)
- Drag the timeline scrubber to any month/quarter
- See instant floor state at that point in time
- Play/pause animation to watch floor utilization over time
- Adjustable playback speed (0.5x, 1x, 2x, 4x)

### 2. **Floor Grid Visualization**
- Simple grid-based floor plan with defined zones
- Program blocks that animate smoothly as they appear/move/disappear
- Real-time updates as you scrub through time
- Color-coded zones by type (manufacturing, assembly, storage, testing)

### 3. **Conflict Detection** ⚡
- Real-time detection when multiple programs exceed zone capacity
- Visual highlighting (red) of conflicted zones
- Conflict panel showing details and resolution suggestions
- Instant answer to: "Do I have a space problem in March 2027?"

### 4. **Interactive Sidebar**
- **Conflict Panel**: Lists all current conflicts with severity levels
- **Program List**: Shows active and inactive programs
- Click programs to select and highlight them
- Delete programs with confirmation

### 5. **Smooth Animations**
- Framer Motion powered animations
- Natural spring physics for block movements
- Fade in/out as programs enter/exit timeline
- Responsive and smooth at 60fps

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
factory-floor-os/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/
│   ├── floor/            # Floor visualization components
│   │   ├── FloorGrid.tsx    ⭐ Main floor visualization
│   │   ├── ZoneCell.tsx     # Individual zone cells
│   │   └── ProgramBlock.tsx # Animated program blocks
│   ├── timeline/         # Timeline components
│   │   └── TimelineScrubber.tsx ⭐ Timeline control
│   └── sidebar/          # Sidebar components
│       ├── ConflictPanel.tsx # Conflict detection UI
│       └── ProgramList.tsx   # Program list
├── lib/                  # Utility libraries
│   ├── conflicts.ts      ⭐ Conflict detection algorithm
│   ├── grid.ts          # Grid calculations
│   ├── date-utils.ts    # Date formatting and calculations
│   ├── animations.ts    # Framer Motion variants
│   └── utils.ts         # General utilities
├── store/
│   └── useFloorStore.ts ⭐ Zustand global state
├── types/
│   └── core.ts          ⭐ TypeScript type definitions
└── data/                # Sample data
    ├── sample-floor-plan.json
    └── sample-programs.json
```

## 🎨 Tech Stack

- **Framework**: Next.js 14 (App Router) with TypeScript
- **UI Library**: React 18
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Date Utilities**: date-fns

## 🔧 Usage

### Loading Sample Data

The application automatically loads sample data on startup. You can reload it anytime using the "Reload Sample Data" button in the header.

### Timeline Controls

- **Play/Pause**: Click the play button to auto-advance through time
- **Speed Control**: Click the speed button to cycle through playback speeds
- **Scrub**: Drag the timeline handle to any date
- **Date Range**: View the full timeline range at the bottom

### Floor Visualization

- **Zones**: Color-coded areas showing capacity and utilization
- **Programs**: Animated blocks representing programs/infrastructure
- **Conflicts**: Red highlighting indicates capacity conflicts
- **Selection**: Click any program block to select it

### Conflict Management

- **Severity Levels**: Low (yellow), Medium (orange), High (red)
- **Details**: View exact capacity overages and involved programs
- **Navigation**: Jump to conflict dates with one click
- **Resolution**: See which programs are conflicting and adjust accordingly

## 📊 Data Model

### FloorPlan
- Grid dimensions (rows, columns, cell size)
- Zones with capacity and type

### Zone
- Name, position, capacity
- Type: manufacturing, assembly, storage, testing

### Program
- Name, dates (start/end month)
- Zone assignment, footprint size
- Color, status, description

### Conflict
- Detected automatically when total footprint > zone capacity
- Shows programs involved, overlap amount, date range

## 🎯 Core Algorithm

The conflict detection algorithm:

1. Groups programs by zone
2. For each zone at the current date:
   - Finds active programs (current date within start/end range)
   - Sums their footprint sizes
   - If sum > zone capacity → CONFLICT
3. Returns list of conflicts with details

## 🚧 Future Enhancements

- Multi-floor support
- Resource tracking (equipment, personnel)
- Cost visualization
- Scenario comparison
- Real-time collaboration
- AI-powered space optimization
- PDF export and reporting
- Data persistence with localStorage
- Import/export functionality

## 📝 License

MIT

## 👥 Author

Built for aerospace manufacturing operations management.

---

**Quick Start**: Run `npm run dev` and open `http://localhost:3000` to see the application in action!
