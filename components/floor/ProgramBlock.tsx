'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Program, Zone } from '@/types/core';
import { programBlockVariants } from '@/lib/animations';
import { cn } from '@/lib/utils';
import { formatDateRange } from '@/lib/date-utils';

interface ProgramBlockProps {
  program: Program;
  zone: Zone;
  cellSize: number;
  isSelected?: boolean;
  hasConflict?: boolean;
  onClick?: () => void;
}

export function ProgramBlock({
  program,
  zone,
  cellSize,
  isSelected = false,
  hasConflict = false,
  onClick,
}: ProgramBlockProps) {
  const { gridPosition } = zone;
  const { name, footprintSize, color, startMonth, endMonth } = program;

  // Calculate size based on footprint (simplified - could be more sophisticated)
  const blockSize = Math.min(
    Math.sqrt(footprintSize / 100) * cellSize,
    gridPosition.width * cellSize * 0.8,
    gridPosition.height * cellSize * 0.8
  );

  // Position within zone (centered)
  const pixelX = gridPosition.x * cellSize + (gridPosition.width * cellSize - blockSize) / 2;
  const pixelY = gridPosition.y * cellSize + (gridPosition.height * cellSize - blockSize) / 2;

  return (
    <motion.div
      layoutId={program.id}
      className={cn(
        'absolute rounded-lg cursor-pointer overflow-hidden',
        'border-2 shadow-lg',
        hasConflict
          ? 'border-red-500 bg-red-500'
          : isSelected
          ? 'border-white'
          : 'border-transparent'
      )}
      style={{
        left: pixelX,
        top: pixelY,
        width: blockSize,
        height: blockSize,
        backgroundColor: color || '#3b82f6',
      }}
      variants={programBlockVariants}
      initial="initial"
      animate={hasConflict ? 'conflict' : 'animate'}
      exit="exit"
      whileHover="hover"
      onClick={onClick}
    >
      {/* Content */}
      <div className="p-2 h-full flex flex-col justify-between text-white">
        <div>
          <div className="text-xs font-bold line-clamp-2">{name}</div>
          <div className="text-[10px] opacity-90 mt-1">
            {footprintSize.toLocaleString()} sq ft
          </div>
        </div>

        <div className="text-[9px] opacity-75">
          {formatDateRange(startMonth, endMonth)}
        </div>
      </div>

      {/* Conflict badge */}
      {hasConflict && (
        <div className="absolute top-0 right-0 bg-red-700 text-white px-1 text-[8px] font-bold">
          ⚠
        </div>
      )}

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 border-2 border-white rounded-lg pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.div>
  );
}
